/* Current profiles and immutable battle snapshots. */
(() => {
  'use strict';
  const publicView = () => window.CATALOG?.public === true;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[ch]);
  const empty = v => v == null || v === '';
  const text = (v, unit = '') => empty(v) ? '—' : escape(v) + unit;
  const elements = ['火','水','风','雷','草','冰','岩','物理'];
  const pieces = [
    ['flower','生之花'], ['plume','死之羽'], ['sands','时之沙'],
    ['goblet','空之杯'], ['circlet','理之冠']
  ];
  const simpleStats = [
    ['hp','生命值'], ['atk','攻击力'], ['def','防御力'],
    ['crit_rate','暴击率','%'], ['crit_dmg','暴击伤害','%'], ['energy_recharge','元素充能效率','%'],
    ['em','元素精通'], ['stamina','体力上限'], ['healing_bonus','治疗加成','%'],
    ['incoming_healing','受治疗加成','%'], ['cd_reduction','冷却缩减','%'],
    ['shield_strength','护盾强效','%']
  ];

  // Use the editable import schema only. In particular, do not export a
  // containing account, a roster, or computed completeness flags.
  function editable(name, c) {
    const fields = (obj, keys) => Object.fromEntries(keys.map(k => [k, obj?.[k] ?? null]));
    const pair = item => fields(item, ['name','value']);
    const stats = c.stats || {};
    return {
      name,
      ...fields(c, ['element','level','ascension','constellation','investment']),
      talents: fields(c.talents, ['normal','skill','burst']),
      weapon: fields(c.weapon, ['name','level','ascension','refinement']),
      artifact_set: c.artifact_set ?? null,
      artifacts: Object.fromEntries(pieces.map(([key]) => {
        const piece = c.artifacts?.[key];
        return [key, {
          ...fields(piece, ['name','set','rarity','level']),
          main: pair(piece?.main),
          substats: Array.isArray(piece?.substats) ? piece.substats.map(pair) : []
        }];
      })),
      stats: {
        ...fields(stats, [...simpleStats.map(([k]) => k), 'base_hp','base_atk','base_def']),
        damage_bonus: fields(stats.damage_bonus, elements),
        resistance: fields(stats.resistance, elements),
        special: stats.special ?? {}
      },
      ...fields(c, ['source','confirmed_at'])
    };
  }

  function fieldsTable(rows) {
    return '<dl class="char-fields">' + rows.map(([title, value, unit]) =>
      '<div><dt>' + escape(title) + '</dt><dd>' + text(value, unit) + '</dd></div>'
    ).join('') + '</dl>';
  }

  function disclosure(title, body, caption = '') {
    return '<details class="char-fold"><summary>' + escape(title) +
      (caption ? '<small>' + escape(caption) + '</small>' : '') +
      '</summary><div class="char-content">' + body + '</div></details>';
  }

  function statsPanel(stats) {
    const primary = simpleStats.map(([key, label, unit]) => [label, stats[key], unit]);
    const base = [['基础生命值',stats.base_hp],['基础攻击力',stats.base_atk],['基础防御力',stats.base_def]];
    const special = Object.entries(stats.special || {}).map(([key,value]) =>
      [key,value,key==='战报伤害加成'?'%':'']);
    const elementsTable = '<div class="char-elements"><b>类型</b><b>伤害加成</b><b>抗性</b>' +
      elements.map(k => '<span class="element-name">' + (k==='物理'||typeof sigil!=='function'?'':sigil({element:k})) + k + '</span><span>' + text(stats.damage_bonus?.[k],'%') +
        '</span><span>' + text(stats.resistance?.[k],'%') + '</span>').join('') + '</div>';
    return fieldsTable(primary.slice(0, 6)) + disclosure('更多属性',
      fieldsTable([...primary.slice(6), ...base, ...special]) + elementsTable);
  }

  function artifactPanel(c) {
    const stat = item => {
      const key = item?.name;
      const percent = /[％%]$/.test(key || '');
      return text(percent ? key.slice(0, -1) : key) + ' ' + text(item?.value, percent ? '%' : '');
    };
    const body = pieces.map(([key, title]) => {
      const piece = c.artifacts?.[key];
      const subs = Array.isArray(piece?.substats) ? piece.substats : [];
      const known = piece && (['name','set','level','rarity'].some(k => !empty(piece[k])) ||
        !empty(piece.main?.name) || !empty(piece.main?.value) || subs.length);
      const label = '<b>' + title + '</b>';
      if (!known) return '<div class="char-piece">' + label + '<small>未录入</small></div>';
      const desc = [piece.name, piece.set, empty(piece.rarity) ? '' : piece.rarity + ' 星',
        empty(piece.level) ? '' : '+' + piece.level].filter(Boolean);
      return '<div class="char-piece">' + label + '<div><strong>' + escape(desc.join(' · ')) +
        '</strong><div>主词条　' + stat(piece.main) + '</div><small>副词条　' +
        (subs.length ? subs.map(stat).join('　') : '未记录') + '</small></div></div>';
    }).join('');
    return disclosure('圣遗物明细', body, c.artifact_set || '套装未记录');
  }

  function profile(c) {
    const w = c.weapon || {}, t = c.talents || {};
    const missing = !publicView() && Array.isArray(c.missing) ? c.missing : [];
    const labels = [c.element && c.element + '元素', c.investment && '配置 ' + c.investment];
    if (!publicView()) {
      labels.push(c.source && '来源 ' + c.source, c.updated_at && '更新 ' + c.updated_at,
        c.confirmed_at ? '确认 ' + c.confirmed_at : '未记录确认时间');
    }
    const stamp = labels.filter(Boolean).join(' · ');
    return (stamp ? '<small class="char-stamp">' + escape(stamp) + '</small>' : '') +
      fieldsTable([['角色等级',c.level],['突破阶数',c.ascension],['命座',c.constellation,' 命'],
        ['普通攻击',t.normal],['元素战技',t.skill],['元素爆发',t.burst]]) +
      '<div class="char-weapon"><small>武器</small><b>' + text(w.name) + '</b></div>' +
      fieldsTable([['武器等级',w.level],['武器突破',w.ascension],['精炼',w.refinement,' 阶']]) +
      artifactPanel(c) + '<h4>角色面板</h4>' + statsPanel(c.stats || {}) +
      (missing.length ? disclosure('缺失项目', '<small>' + escape(missing.join('、')) + '</small>',
        missing.length + ' 项') : '');
  }

  function status(c) {
    if (publicView()) return '<small class="char-legend">— 表示未录入</small>';
    return c?.complete === true ? '<span class="badge">资料完整</span>' :
      '<span class="badge pending">资料不全</span>';
  }

  function exportButton(characterName, c) {
    if (publicView()) return '';
    const exportData = escape(JSON.stringify(editable(characterName, c || {})));
    return '<div class="char-export"><button type="button" data-export-character="' + exportData + '">' +
      (c ? '导出角色 JSON' : '下载角色 JSON 模板') + '</button>' +
      '<small>导入会覆盖所选角色的整份档案。未记录项保留 null，65.2% 填 65.2。</small></div>';
  }

  function person(name, record) {
    if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
    return record.name && record.name !== name ? null : record;
  }

  function details(characterName, details) {
    const c = person(characterName, details);
    return '<section class="char-panel"><div class="char-top"><h3>当前角色档案</h3>' +
      (c ? status(c) : '') + '</div>' +
      (c ? profile(c) : '<p class="char-empty">该角色的详细配装尚未录入。</p>') +
      exportButton(characterName, c) + '</section>';
  }

  function battleEntries(ref, versions) {
    if (!ref) return [];
    // Only old snapshots without a version map carry their own embedded data.
    // A missing version must never resolve to a newer build with the same name.
    if (!Object.prototype.hasOwnProperty.call(ref, 'versions')) {
      return Object.entries(ref.characters || {}).map(([name, c]) => [name, person(name, c)]);
    }
    return Object.entries(ref.versions || {}).map(([name, key]) => {
      const present = typeof key === 'string' && key && versions &&
        Object.prototype.hasOwnProperty.call(versions, key);
      return [name, present ? person(name, versions[key]) : null];
    });
  }

  function snapshot(ref, versions) {
    const entries = battleEntries(ref, versions);
    const title = '<h3>战报当时的角色档案</h3>';
    if (!entries.length) {
      return '<section class="char-panel">' + title +
        '<p class="char-empty">未保存本局角色档案，无法确认当时的配装。</p></section>';
    }
    const stamp = publicView() ? '' : [ref.historical && '已从本局战报回填',
      ref.captured_at && '保存于 ' + ref.captured_at,
      ref.confirmed_at && '最早确认于 ' + ref.confirmed_at].filter(Boolean).join(' · ');
    const complete = entries.length === 4 && entries.every(([, c]) => c?.complete === true);
    return '<section class="char-panel"><div class="char-top">' + title + status({complete}) + '</div>' +
      (stamp ? '<small class="char-stamp">' + escape(stamp) + '</small>' : '') +
      entries.map(([name, c], i) => {
        const caption = c ? [c.element, c.investment, c.level != null ? 'Lv. ' + c.level : '',
          c.weapon?.name].filter(Boolean).join(' · ') : '未录入';
        const body = c ? profile(c) :
          '<small>该角色没有本局记录。</small>';
        return disclosure((i+1) + ' 号位 · ' + name, body, caption);
      }).join('') + '</section>';
  }

  document.addEventListener('click', event => {
    if (publicView()) return;
    const button = event.target.closest('button[data-export-character]');
    if (!button) return;
    const record = JSON.parse(button.dataset.exportCharacter);
    const content = new Blob([JSON.stringify(record, null, 2) + '\n'], {type:'application/json;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = String(record.name).replace(/[\\/:*?"<>|]/g,'_') + '-角色档案.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  window.CharacterUI = {details, snapshot};
})();
