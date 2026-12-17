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

  function statsPanel(stats, element) {
    const primary = simpleStats.map(([key, label, unit]) => [label, stats[key], unit]);
    const base = [['基础生命值',stats.base_hp],['基础攻击力',stats.base_atk],['基础防御力',stats.base_def]];
    const special = Object.entries(stats.special || {}).map(([key,value]) =>
      [key,value,key==='战报伤害加成'?'%':'']);
    const elementsTable = '<div class="char-elements"><b>类型</b><b>伤害加成</b><b>抗性</b>' +
      elements.map(k => '<span class="element-name">' + (k==='物理'||typeof sigil!=='function'?'':sigil({element:k})) + k + '</span><span>' + text(stats.damage_bonus?.[k],'%') +
        '</span><span>' + text(stats.resistance?.[k],'%') + '</span>').join('') + '</div>';
    const bonus = [(element || '')+'元素伤害加成',stats.damage_bonus?.[element],'%'];
    return fieldsTable([...primary.slice(0,7),bonus,primary[8]]) + disclosure('更多属性',
      fieldsTable([primary[7], ...primary.slice(9), ...base, ...special]) + elementsTable);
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

  function weaponPanel(w) {
    const rows = [['武器等级',w.level],['武器突破',w.ascension],['精炼',w.refinement,' 阶']];
    if (w.rarity != null || w.base_atk != null || w.stat) {
      const name = w.stat?.name || '';
      const label = name.replace(/[％%]$/, '').trim();
      const percent = /[％%]$/.test(name) ||
        ['暴击率','暴击伤害','元素充能效率','攻击力','防御力','生命值','物理伤害加成'].includes(label);
      rows.push(['武器星级',w.rarity,' 星'],['基础攻击力',w.base_atk],
        [label ? '副词条 · ' + label : '副词条',w.stat?.value,percent ? '%' : '']);
    }
    return '<div class="char-weapon"><small>武器</small><b>' + text(w.name) + '</b></div>' +
      fieldsTable(rows);
  }

  function profile(c) {
    const t = c.talents || {};
    const labels = [c.element && c.element + '元素', c.investment && '配置 ' + c.investment];
    const stamp = labels.filter(Boolean).join(' · ');
    return (stamp ? '<small class="char-stamp">' + escape(stamp) + '</small>' : '') +
      fieldsTable([['角色等级',c.level],['突破阶数',c.ascension],['命座',c.constellation,' 命'],
        ['普通攻击',t.normal],['元素战技',t.skill],['元素爆发',t.burst]]) +
      weaponPanel(c.weapon || {}) +
      artifactPanel(c) + '<h4>角色面板</h4>' + statsPanel(c.stats || {},c.element);
  }

  function status(c) {
    if (publicView()) return '<small class="char-legend">— 表示未录入</small>';
    return c?.complete === true ? '<span class="badge">资料完整</span>' :
      '<span class="badge pending">资料不全</span>';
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
      '</section>';
  }

  window.CharacterUI = {details};
})();
