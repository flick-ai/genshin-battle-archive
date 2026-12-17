'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const fmt=n=>n==null?'—':n.toLocaleString('zh-CN');
const icons={
 team:'M3 5h7v6H3zM14 5h7v6h-7zM3 15h7v5H3zM14 15h7v5h-7z',
 char:'M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M4 21v-2a7 6 0 0 1 7-5h2a7 6 0 0 1 7 5v2',
 log:'M4 3h16v18H4zM8 8h8M8 12h8M8 16h5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
 arrow:'m9 5 7 7-7 7',export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 chart:'M4 20V5m0 15h17M8 8h8m-4 4h8M7 16h6',
};
function icon(id,w=18){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`}
const element={'风':'wind','冰':'ice','岩':'geo','火':'fire','雷':'electro','水':'hydro','草':'dendro'};
const sigil=m=>element[m.element]
 ? `<span role="img" aria-label="${esc(m.element)}元素" title="${esc(m.element)}元素" class="sigil ${element[m.element]}"></span>`
 : '<span class="sigil" aria-label="元素未记录">?</span>';
const facts=items=>`<div class="facts">${items.map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v??'未记录')}</b></div>`).join('')}</div>`;
const badge=(label,tone='')=>`<span class="badge ${tone}">${esc(label)}</span>`;
const tags=(list,active,act)=>`<div class="tabset">${list.map((k,i)=>`<button data-${act}="${i}" class="${i===active?'on':''}" aria-pressed="${i===active}">${esc(k)}</button>`).join('')}</div>`;
const search=(id,ph)=>`<label class="search">${icon('search',16)}<input type="search" aria-label="${ph}" id="${id}" placeholder="${ph}"></label>`;
const db=window.CATALOG;
if(db?.accounts?.length) start();
else if(db?.public) $('main').textContent='暂时没有公开的队伍。';
function start(){
 let current,teams,characters,team;
 const pages=['队伍库','角色库'];
 const main=$('main'),modal=$('modal');
 let baseView=0, rotation=0;
 const lastPhase=new WeakMap();
 let page=0, phase=0, segment=0;
 const pickTeam=t=>{team=t;phase=segment=page=baseView=rotation=0;render()};
 function selectAccount(account,id){
   current=account;
   teams=account.teams;
   const index=new Map(teams.flatMap(t=>t.slots.map(m=>[m.name,m])));
   for(const m of Object.values(account.characters||{}))if(!index.has(m.name)){
     index.set(m.name,{...m,role:'未编队',weapon:m.weapon?.name,artifacts:m.artifact_set});
   }
   for(const [name,slot] of index){
     const m=account.characters?.[name];
     if(m)index.set(name,{...slot,investment:m.investment,weapon:m.weapon?.name,artifacts:m.artifact_set});
   }
   characters=[...index.values()];
   team=teams.find(t=>t.id===id)||teams[0];
   phase=segment=baseView=rotation=0;
   if(id)page=0;
   modal.close();modal.replaceChildren();window.AccountUI?.sync(current);render();
   window.scrollTo(0,0);
 }
 const label=t=>t.phases.length?badge('已可视化'):badge('待制作','pending');
 const source=t=>/^https:\/\/www\.bilibili\.com\//.test(t.source_url)?`<a target="_blank" rel="noreferrer" href="${esc(t.source_url)}">教学视频 ↗</a>`:'';

 $('export').onclick=async()=>{
  try {await navigator.clipboard.writeText(location.href);$('export').textContent='链接已复制'}
  catch {window.prompt('复制此链接',location.href)}
  setTimeout(()=>$('export').textContent='分享链接',1800);
 };
 function render(){
   $('nav').innerHTML=pages.map((p,i)=>`<button class="${page===i?'on':''}" data-page="${i}" aria-pressed="${page===i}">${icon(['team','char','log'][i])}${p}</button>`).join('');
   document.title=pages[page]+' · 战斗档案';
   if(page===0) teamView();
   if(page===1) charactersView();
 }
 function teamView(){
  const t=team;
  main.innerHTML=`<div class="layout"><aside class="stack side">
   <div class="side-head"><div class="title"><h1 class="side-title">队伍库</h1><small>${teams.filter(x=>x.phases.length).length} / ${teams.length} 已可视化</small></div>${search('find','搜索队伍或角色')}</div>
   <div id="choices"></div><section class="box overview"><div class="title"><h3>${icon('log')}数据概览</h3></div>
   ${[['角色',characters.length],['队伍',teams.length],['共用方案',teams.reduce((n,t)=>n+(db.templates[t.id].rotations.length||1),0)]].map(a=>`<div class="line">${a[0]}<b>${a[1]}</b></div>`).join('')}
</section>
  </aside><section class="stack">
    <div class="hero"><div class="crumb">千星奇域　/　${esc(t.scene)}</div>
    <h1>${esc(db.templates?.[t.id]?.title||t.name)}</h1>
    <p>${esc(t.name)}　·　${t.id==='melt'?'110 级木桩　·　满能量起手':t.id==='wolf'?'扩散破盾　·　待实机验证':'排轴预览'}</p>
    <div class="links"><button data-info>队伍详情　→</button>${source(t)}</div></div>
    <div class="members">${t.slots.map((m,i)=>{
      const equip=window.RoleUI.selected(current,m.name,t.id);
      const energy=equip?.person?.stats?.energy_recharge;
      const caption=energy==null?'':`<small class="member-energy">充能 ${esc(energy.toFixed(1))}%</small>`;
      return `<button class="member box" data-member="${i}">${sigil(m)}<span class="slot">0${i+1}</span><span><b>${esc(m.name)}</b><small>${esc(m.role)}</small>${caption}<small class="role-choice">${esc(equip?.label)}</small></span></button>`
    }).join('')}</div>
    <section id="timing" class="box"></section>
  </section></div>`;
  const choices=()=>{
   const matches=teams.filter(t=>[t.name,t.scene,...t.slots.map(m=>m.name)].some(x=>x.includes($('find').value.trim())));
   $('choices').innerHTML=matches.map(x=>{
     const count=db.templates?.[x.id]?.rotations?.length;
     const caption=count?count+' 套共用方案':x.phases.length?x.phases.length+' 个排轴阶段':'待制作';
     return `<button data-team="${teams.indexOf(x)}" class="choice ${x===t?'picked':''}" aria-pressed="${x===t}"><span class="row"><b>${esc(x.name)}</b>${label(x)}</span><small>${esc(x.scene)}　·　${caption}</small><span class="names">${x.slots.map(sigil).join('')}${icon('arrow',16)}</span></button>`
   }).join('')||'<div class="empty">没有匹配的队伍</div>';
  };
  $('find').oninput=choices;choices();timeline();
  window.AccountUI?.references(db,current,t,selectAccount);
 }
 function moves(s){
   const count=s.inputs.filter(([,k])=>k==='R').length;
   const names={L:'普攻',R:count>1?'冲刺 × '+count:'冲刺',forward:'前进',jump:'跳跃'};
   return [...new Set(s.inputs.map(([,k,d])=>k==='L'&&d>=300?'重击':names[k]||k))].join(' · ')||'切入';
 }
 const activeCombo=()=>team.operations?.['玛薇卡']?.values?.combo||team.tuning?.combo;
 function sourcePlan(plan){
   if(baseView||team.id!=='melt'||!plan?.default)return plan;
   const active=activeCombo();
   const source=active==='brake'?'melt6':active;
   return db.templates.melt.rotations.find(p=>p.id===source)||plan;
 }
 function dashTiming(p){
   const burst=p.segments.find(s=>team.slots[s.slot-1]?.name==='玛薇卡'&&s.inputs.some(([,key])=>key==='Q'));
   if(!burst)return '';
   const times=burst.inputs.filter(([,key])=>key==='R').map(([ms])=>ms);
   if(!times.length)return '';
   const offsets=times.map(ms=>((ms-times[0])/1000).toFixed(2)).join(' / ');
   return `<div class="team-rule"><b>火神爆发段 · ${times.length} 次冲刺</b><span>从首次冲刺算起　${offsets} 秒</span></div>`;
 }
 function plans(){
   const list=db.templates?.[team.id]?.rotations||[];
   if(baseView)return list;
   const fixed=db.account_rotations?.[team.id]||[];
   return list.concat(fixed).filter(p=>p.default||team.rotation_phases?.[p.id]);
 }
 function selectedPhases(){
   const base=db.templates?.[team.id];
   const plan=plans()[rotation];
   if(!baseView||!base)return team.rotation_phases?.[plan?.id]||team.phases;
   return plan?.phases||base.phases;
 }
 function switchPlan(view,index){
   lastPhase.set(selectedPhases(),phase);
   const previous=sourcePlan(plans()[rotation])?.id;
   baseView=view;
   rotation=index??Math.max(0,plans().findIndex(p=>p.id===previous));
   phase=lastPhase.get(selectedPhases())??0;
   segment=0;
   timeline();
 }
 function planChoices(list){
   if(list.length<2)return '';
   const active=activeCombo();
   const choices=list.map((plan,i)=>{
     const name=!baseView&&plan.default?db.fields['玛薇卡']?.combo.choices[active]||plan.name:plan.name;
     return `<button data-rotation="${i}" aria-pressed="${i===rotation}"><b>${esc(name)}</b><small>${esc(plan.seconds)} 秒${baseView&&plan.default?' · 默认':''}</small></button>`;
   }).join('');
   return `<div class="rotation-choice"><span>方案</span><div role="group" aria-label="排轴方案">${choices}</div></div>`;
 }
 function teamLogic(base,plan,p){
   if(!base)return '';
   const stage=(plan?.stages||base.stages)[phase]||p;
   const fixed=!!plan?.stages;
   const landing=!baseView&&team.id==='melt'&&plan?.seconds===60&&activeCombo()==='brake';
   const combo=v=>db.fields['玛薇卡']?.combo.choices[v]||v;
   const changes=[];
   const defaults=landing?sourcePlan(plan)?.tuning||base.defaults:base.defaults;
   if(!baseView&&!fixed){
     for(const [k,label] of [['combo','基础连招'],['wait_q','开大等待'],['wait_z','首重等待']]){
       if(landing&&k==='combo'){
         changes.push('单码头由四劈改为三劈，落地切班尼特');
         continue;
       }
       const value=team.tuning?.[k], format=x=>k==='combo'?combo(x):x+' ms';
       if(value!=null && value!==defaults[k])changes.push(label+' '+format(defaults[k])+' → '+format(value));
     }
     for(const [i,row] of team.phases.entries()){
       if(row.name!==base.stages[i]?.name)changes.push(row.name);
     }
   }
   if(!baseView){
     for(const [name,rule] of Object.entries(team.operations||{})){
       for(const [k,v] of Object.entries(rule.values)){
         if((fixed||landing)&&k==='combo')continue;
         const field=db.fields[name][k];
         changes.push(name+' · '+field.label+' '+(field.choices?.[v]||v+' ms'));
       }
     }
   }
   const tuning=fixed?null:baseView?plan?.tuning:team.tuning;
   const basic=tuning?.combo?'开大额外等待 '+tuning.wait_q+' ms，首重额外等待 '+tuning.wait_z+' ms。':
     team.id==='wolf'?'实战根据盾条选择阶段，火神默认使用双码头。':'';
   const summary=baseView?'共用逻辑':'本号排轴'+(changes.length?' · '+changes.length+' 项调整':' · 沿用默认操作');
   return `<div class="team-logic">
    ${landing?'<div class="team-rule"><b>源自 60 秒单码头</b><span>火神首重后打三组单码头，第三劈落地就切班尼特，省去第四劈。</span></div>':''}
    <div class="team-rule"><b>${esc(p.when||stage.when)}</b><span>${esc(p.action||stage.action)}</span></div>
    ${plan&&(baseView||fixed)?`<div>${esc(plan.description)}</div>`:''}
    ${dashTiming(p)}
    <details><summary>${esc(summary)} · 模板 v${esc(base.version)}</summary>
      <p>${esc(base.objective)}${esc(basic)}</p>
      <ol>${base.checks.map(text=>`<li>${esc(text)}</li>`).join('')}</ol>
      <p>${esc(base.review)}</p>
      ${changes.length?`<div class="team-changes"><b>本号设置</b> ${changes.map(esc).join('　·　')}</div>`:''}
    </details></div>`;
 }
 function timeline(){
  const phases=selectedPhases(), base=db.templates?.[team.id];
  const p=phases[phase], el=$('timing');
  if(!p){el.innerHTML='<div class="empty">还未注册排轴</div>';return}
  const s=p.segments[segment], m=team.slots[s.slot-1];
  const expanded=el.querySelector('.team-logic details')?.open;
  const list=plans();
  const stages=tags(phases.map(x=>x.name),phase,'phase');
  el.innerHTML=`<div class="title"><h2>${icon('chart',20)}队伍排轴</h2>${base?tags(['本号排轴','共用模板'],baseView,'baseview'):''}</div>
   ${planChoices(list)}
   ${list.length>1?`<div class="stage-choice"><span>阶段</span>${stages}</div>`:stages}
   ${teamLogic(base,list[rotation],p)}
   <div class="chart"><div class="axis"><span>计划时间 / 秒</span><div class="ticks">${Array.from({length:6},(_,i)=>`<span>${(i*p.ms/5000).toFixed(i?1:0)}</span>`).join('')}</div></div>
   ${team.slots.map((a,i)=>`<div class="lane"><div class="line">${sigil(a)}${esc(a.name)}</div><div class="track">${p.segments.map((v,n)=>{
    if(v.slot!==i+1)return '';
    const width=100*(v.end-v.start)/p.ms, text=moves(v),caption=width>19?text:width>9?text.split(' · ').slice(0,2).join(' '):text.split(' · ')[0];
    const title=a.name+' '+(v.start/1000).toFixed(2)+'s '+text;
    return `<button title="${esc(title)}" aria-label="${esc(title)}" class="block ${element[a.element]} ${n===segment?'on':''}" style="left:${100*v.start/p.ms}%;width:${width}%" data-segment="${n}">${esc(caption)}</button>`;
   }).join('')}</div></div>`).join('')}</div>
   <div class="details"><b>${esc(m.name)}</b><span>${(s.start/1000).toFixed(2)} – ${(s.end/1000).toFixed(2)} s</span><span class="hint">${esc(moves(s))}</span><button data-keys>按键明细　↗</button></div>`;
  if(expanded && base)el.querySelector('.team-logic details').open=true;
 }
 function charactersView(){
  const summary=name=>{
   const s=current.characters?.[name]?.stats||{};
   const fields=[['暴击率',s.crit_rate],['暴击伤害',s.crit_dmg],['充能效率',s.energy_recharge]];
   if(fields.every(([,value])=>value==null))return '<span class="tile-stats empty-stats">面板待录入</span>';
   return '<span class="tile-stats">'+fields.map(([key,value])=>`<span>${key}<b>${value==null?'—':esc(value)+'%'}</b></span>`).join('')+'</span>';
  };
  main.innerHTML=`<h1 class="page-title">角色库</h1><p class="muted">卡片展示本账号最近记录的面板。打开角色可查看通用技巧、切换配装并核对各队操作。</p><div class="topline">${search('character','搜索角色名或元素')}</div><div class="tiles" id="tiles"></div>`;
  const draw=()=>$('tiles').innerHTML=characters.map((m,i)=>(m.name+(m.element||'')).includes($('character').value.trim())?`<button class="box tile" data-character="${i}">${sigil(m)}<h2>${esc(m.name)}</h2><div>${esc(m.role)}　·　${esc(m.investment||'命座未记录')}</div><small>${esc(m.weapon||'武器未记录')}　/　${esc(m.artifacts||'圣遗物未记录')}</small>${summary(m.name)}<p class="expand">${Object.keys(current.loadouts?.[m.name]?.items||{}).length} 套配装　·　通用技巧与操作 →</p></button>`:'').join('')||'<p>没有匹配的角色</p>';
  $('character').oninput=draw;draw();
 }
 function show(name,html){
   modal.innerHTML=`<div class="title"><h2>${esc(name)}</h2><button class="close" aria-label="关闭" data-close>×</button></div>${html}`;
   modal.showModal();
 }
 function profile(m,context,tab='gear',message=''){
  const owner=current;
  window.RoleUI.open({account:owner,name:m.name,teamId:context,tab,message,show,
   details:c=>window.CharacterUI?.details(m.name,c)||'',
   saved:(patch,teamId,active,feedback)=>{
     Object.assign(owner,patch);
     if(owner!==current||!modal.open||!modal.querySelector('.role-dialog'))return;
     const oldTeam=team.id, oldPage=page, scroll=window.scrollY;
     selectAccount(owner,oldTeam);
     if(oldPage!==0){page=oldPage;render()}
     window.scrollTo(0,scroll);
     profile(m,teamId,active,feedback);
   }});
 }
 document.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   const d=btn.dataset;
   if('close'in d)modal.close();
   if('page'in d){page=Number(d.page);render();window.scrollTo(0,0)}
   if('team'in d){modal.close();pickTeam(teams[d.team])}
   if('baseview'in d)switchPlan(Number(d.baseview))
   if('rotation'in d)switchPlan(baseView,Number(d.rotation))
   if('phase'in d){phase=Number(d.phase);segment=0;timeline()}
   if('segment'in d){segment=Number(d.segment);timeline()}
   if('member'in d)profile(team.slots[d.member],team.id);
   if('character'in d)profile(characters[d.character]);
   if('info'in d)show(team.name,`<p class="copy">建队说明　${esc(team.description)}</p><h3>当前选用配装</h3>${team.slots.map(m=>`<div class="line"><b>${esc(m.name)}</b><small>${esc(m.weapon||'未记录')} · ${esc(m.artifacts||'未记录')}</small></div>`).join('')}<p class="copy">排轴由当前脚本生成，时间包含按键重试，未计入实战中的额外等待。${team.id==='wolf'?'每阶段独立计时，破盾进度决定下一步。':'两名辅助的 Q 冷却确认后才进入下一段。'}</p><div class="links">${source(team)}</div>`);
   if('keys'in d){
     const p=selectedPhases()[phase],s=p.segments[segment];
     show(team.slots[s.slot-1].name+' · '+p.name,`<p class="copy">相对本阶段起点。重复按键为预定补按次数，技能是否成功需查录像。</p><div class="detail-list"><table><thead><tr><th>起点</th><th>按键</th><th>按住</th></tr></thead><tbody>${s.inputs.map(([t,k,ms])=>`<tr><td>${(t/1000).toFixed(3)} 秒</td><td>${esc(({L:'左键',R:'右键',forward:'前进'})[k]||k)}</td><td>${ms} ms</td></tr>`).join('')}</tbody></table></div>`);
   }
 });
 modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()});
 window.AccountUI?.mount(db,selectAccount);
 selectAccount(db.accounts[0]);
}
