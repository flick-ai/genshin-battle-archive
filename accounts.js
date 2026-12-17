/* Read-only account navigation. The host owns the active team and page. */
(() => {
  'use strict';

  const comboNames = new Map([
    ['double', '双码头'], ['melt6', '单码头'], ['hybrid', '混合码头'],
    ['finish', '混合收尾'], ['brake', '落地切人']
  ]);
  const equipment = [['investment', '配置'], ['weapon', '武器'], ['artifacts', '圣遗物']];
  let picker = null;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function displayName(account) {
    if (account.id === 'main' && !window.CATALOG?.public) {
      const label = document.querySelector('meta[name="main-account-label"]')?.content;
      if (label) return label;
    }
    return String(account.name || '').trim();
  }

  function alias(data, account) {
    // Do not fall back to internal IDs or use them as DOM values.
    const name = displayName(account);
    return name || ('账号 ' + (data.accounts.indexOf(account) + 1));
  }

  function sync(account) {
    if (!picker) return;
    const {data, select, counts} = picker;
    const index = data.accounts.findIndex(a => a === account || a.id === (account?.id ?? account));
    if (index < 0) return;
    select.selectedIndex = index;
    const current = data.accounts[index];
    const checked = current.runs?.filter(r => r.score).length ?? 0;
    counts.textContent = (current.teams?.length ?? 0) + ' 支队伍 · ' + checked + ' 份已核对战报';
  }

  function mount(data, selectAccount) {
    picker?.strip.remove();
    picker = null;
    if (!data?.accounts?.length) return;
    const strip = el('div', 'account-strip');
    const inner = el('div', 'wrap account-inner');
    const label = el('label', 'account-label');
    const name = el('span', 'account-caption', '训练账号');
    const field = el('span', 'account-field');
    const select = el('select', 'account-select');
    select.setAttribute('aria-label', '切换训练账号');
    data.accounts.forEach((a, i) => {
      const option = el('option', '', alias(data, a));
      option.value = String(i);
      select.append(option);
    });
    const counts = el('small', 'account-counts');
    counts.setAttribute('aria-live', 'polite');
    if (data.accounts.length === 1) {
      select.disabled = true;
      field.classList.add('account-single');
    }
    select.addEventListener('change', () => {
      const next = data.accounts[select.selectedIndex];
      if (next) {
        sync(next);
        selectAccount(next);
      }
    });
    field.append(select);
    label.append(name, field);
    inner.append(label, counts);
    strip.append(inner);
    const header = document.querySelector('header');
    if (header) header.after(strip);
    else document.querySelector('main')?.before(strip);
    picker = {strip, data, select, counts};
    sync(data.accounts[0]);
    if (data.activeAccount != null) sync(data.activeAccount);
  }

  // A slot reorder changes the inputs, but it is still the same lineup.
  function lineup(t) {
    return JSON.stringify(t.slots.map(m => m.name).sort());
  }

  function comparison(label, from, to, unit = '') {
    const line = el('div', 'account-diff');
    const display = value => value == null || value === '' ? '未记录' : value + unit;
    line.append(el('span', '', label));
    const values = el('span');
    if (from !== to) {
      values.className = 'account-changed';
      values.append(el('span', '', display(from)), el('span', 'account-arrow', ' → '));
    }
    values.append(el('b', '', display(to)));
    line.append(values);
    return line;
  }

  function gear(current, other) {
    const details = el('details', 'account-gear');
    const title = el('summary');
    details.append(title);
    let changes = 0;
    other.slots.forEach((member, index) => {
      const original = current.slots.find(m => m.name === member.name);
      const group = el('div', 'account-gear-group');
      group.append(el('b', '', member.name));
      const fields = equipment.map(([key, label]) => [label, original[key] || null, member[key] || null]);
      const oldSlot = current.slots.indexOf(original);
      if (oldSlot !== index) fields.unshift(['位置', oldSlot + 1, index + 1]);
      for (const [label, from, to] of fields) {
        if (from !== to) changes++;
        group.append(comparison(label, from, to));
      }
      details.append(group);
    });
    title.textContent = changes ? '配装与位置 · ' + changes + ' 项差异' : '查看配装 · 记录相同';
    return details;
  }

  function timings(current, other) {
    const block = el('div', 'account-times');
    const a = current.tuning || {}, b = other.tuning || {};
    const combo = key => comboNames.get(key) || key || null;
    const active = t => t.operations?.['玛薇卡']?.values?.combo || t.tuning?.combo || (t.id==='wolf'?'double':null);
    if (active(current) || active(other)) block.append(comparison('手法', combo(active(current)), combo(active(other))));
    for (const [key, label] of [['wait_q', '开大等待'], ['wait_z', '首重等待']]) {
      if (a[key] != null || b[key] != null) {
        block.append(comparison(label, a[key], b[key], ' ms'));
      }
    }
    if (current.id === other.id) {
      for (let i = 0; i < Math.max(current.phases.length, other.phases.length); i++) {
        const from = current.phases[i]?.name, to = other.phases[i]?.name;
        if (from !== to) {
          block.append(comparison('阶段调整', from || '沿用常规循环', to || '沿用常规循环'));
        }
      }
    }
    for (const member of current.slots){
      const name=member.name;
      const from=current.operations?.[name]?.values||{}, to=other.operations?.[name]?.values||{};
      for(const key of new Set([...Object.keys(from),...Object.keys(to)])){
        if(key==='combo'||from[key]===to[key])continue;
        const format=v=>v==null?'原排轴':v+' ms';
        block.append(comparison(name+' · '+window.CATALOG.fields[name][key].label,format(from[key]),format(to[key])));
      }
    }
    if (!block.childElementCount) {
      const duration = t => t.phases?.[0]?.ms == null ? null : (t.phases[0].ms / 1000).toFixed(2);
      block.append(comparison('首阶段', duration(current), duration(other), ' s'));
    }
    return block;
  }

  function references(data, currentAccount, team, selectAccount) {
    sync(currentAccount);
    const side = document.querySelector('.side');
    if (!side) return;
    side.querySelector('.account-references')?.remove();
    if (!team?.slots?.length || data.accounts.length < 2) return;
    const key = lineup(team);
    const list = el('section', 'account-references box');
    const heading = el('div', 'account-heading');
    list.append(heading, el('small', 'account-guide', '当前账号 → 参考账号'));
    let count = 0;
    for (const account of data.accounts) {
      if (account === currentAccount || account.id === currentAccount.id) continue;
      const candidates = account.teams.filter(t => t.slots?.length && lineup(t) === key);
      const other = candidates.find(t => t.id === team.id) || candidates[0];
      if (!other) continue;
      count++;
      const card = el('article', 'account-reference');
      const accountName = alias(data, account);
      card.append(el('h4', '', accountName));
      if (other.id !== team.id) card.append(el('small', '', other.name));
      card.append(timings(team, other), gear(team, other));
      if (other.phases?.length) {
        const view = el('button', 'account-view', '查看排轴');
        view.type = 'button';
        view.setAttribute('aria-label', '查看排轴 · ' + accountName + ' · ' + other.name);
        view.addEventListener('click', () => {
          sync(account);
          selectAccount(account, other.id);
        });
        card.append(view);
      } else {
        card.append(el('small', 'account-missing', '暂未收录排轴'));
      }
      list.append(card);
    }
    if (!count) return;
    heading.append(el('h3', '', '同阵容参考'), el('small', '', count + ' 个账号'));
    side.append(list);
  }

  window.AccountUI = {mount, references, sync, displayName};
})();
