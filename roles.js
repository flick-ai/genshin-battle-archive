window.CATALOG.knowledge={"玛薇卡":{"element":"火","mechanics":["战意上限 200，至少 100 才能开大，施放时全部消耗。队员在战斗中消耗夜魂值或普攻命中都能积攒战意。","战技起手命中产 5 颗火元素微粒，可给队友充能。玛薇卡自身开大看战意。","点按战技后，焚曜之环每 2 秒攻击一次。准备融化时，要把这次火附着也算进来。","二命的减防对应焚曜之环形态，骑行形态则强化普攻、重击和爆发首刀。六命另有骑行时的光环效果。"],"skills":[{"name":"E · 焚曜之环与驰轮车","description":"冷却 15 秒。点按召环，长按骑行。战技 10 级时，骑行重击循环段与终结段的基础倍率分别为攻击力的 195.5% 和 272.0%。"},{"name":"Q · 首刀与骑行强化","description":"冷却 18 秒，强化持续 7 秒。爆发 10 级时首刀基础倍率为攻击力的 800.6%，每点战意另加约 2.9% 攻击力，未计命座。"}],"actions":[{"id":"mavuika_melt","name":"检查首刀融化","when":"目标可以挂冰，准备以爆发首刀触发融化。","steps":"确认战意和目标距离，等冰附着出现再开大。起手前避免再用火伤消耗冰。","check":"【项目复盘】首刀偏低时，核对命中前的元素图标、触发角色、暴击和增益。若是冰角色触发融化，本次不计入火神。"},{"id":"mavuika_dash","name":"用冲刺调整转圈节奏","when":"首刀后需要让下一次火附着对上后台挂冰。","steps":"按住重击起转，短冲刺取消转圈再接重击。先练单次衔接，再试连续两次。需要保留终结段时等它命中再切人。","check":"【项目复盘】若冲刺先消耗了冰或冲出增益圈，逐段看伤害顺序和落点，减少一次冲刺后比较整轮伤害。"},{"id":"mavuika_variants","name":"选择连招和收尾","when":"已能稳定打出首刀，准备比较后续命中与下轮起手。","steps":"单码头每组接一次冲刺重击，双码头每组连续接两次。混合码头先单后双，混合收尾缩短末段重击。融化队的「单码头 · 落地切人」沿用 60 秒单码头的前三劈节奏，第三劈落地就切班尼特，省去第四劈。","check":"【项目复盘】保持同一面板和测试时长，对照强化期内本人融化、末击是否命中、离开目标的距离和下一轮耗时。"}],"sources":[{"label":"KQM 技能与倍率","url":"https://library.keqingmains.com/characters/pyro/mavuika"},{"label":"KQM 实战指南","url":"https://keqingmains.com/q/mavuika-quickguide/"},{"label":"HoYoLAB 战技产球","url":"https://www.hoyolab.com/article/39901845"}]},"希诺宁":{"element":"岩","mechanics":["每名火、水、雷或冰队友会把一枚岩源音采样转为对应元素。同类采样的减抗不叠加。","战技命中产 4 颗岩元素微粒。战技起手获得 45 点夜魂值，上限 90。","解锁首次突破天赋且至少两枚采样已转化时，普攻或下落攻击命中可恢复 35 点夜魂值。攒满会消耗夜魂值并激活采样 15 秒。","岩伤能与目标已有的火、水、雷、冰附着触发结晶。采样种类取决于队员元素，结晶种类取决于目标附着。"],"skills":[{"name":"E · 突进与采样","description":"冷却 7 秒。战技 10 级时突进倍率为防御力的 322.6%，激活采样后附近敌人的对应抗性降低 36%。"},{"name":"Q · 治疗与追加伤害","description":"消耗 60 能量，冷却 15 秒。至少两枚采样转化时持续治疗 12 秒，爆发 10 级每次基础治疗量为防御力的 187.2% 加 1102。否则追加两次岩伤。"}],"actions":[{"id":"xilonen_samples","name":"两次普攻激活采样","when":"已解锁回夜魂的天赋，队内至少有两名火、水、雷或冰角色。","steps":"朝目标施放战技，轮刃状态接两次普攻。确认采样激活后切人，省去多余普攻。","check":"若切人前夜魂值仍未满且采样没亮，检查突进是否越过敌人、第二次普攻是否命中。空挥时先调整朝向。"},{"id":"xilonen_crystallize","name":"指定结晶元素","when":"需要用结晶触发对应元素的装备效果。","steps":"先给敌人挂上所需元素，确认图标后再让岩伤命中。需要产球给队友时，留意微粒到达前能否完成切换。","check":"只有采样亮起却没看到对应结晶时，检查命中前附着有没有被其他反应消耗。用拾取微粒时的站场角色核对充能。"}],"sources":[{"label":"KQM 技能与倍率","url":"https://library.keqingmains.com/characters/geo/xilonen"},{"label":"KQM 实战指南","url":"https://keqingmains.com/q/xilonen-quickguide/"},{"label":"Mobalytics 战技产球","url":"https://mobalytics.gg/genshin-impact/characters/xilonen-build-guide"}]},"茜特菈莉":{"element":"冰","mechanics":["战技召唤时命中产 5 颗冰元素微粒。战技和爆发各恢复 24 点夜魂值，召唤物在夜魂值达到 50 点时开启冰风暴。","冰风暴每秒消耗 8 点夜魂值。通常每秒攻击一次、每两次攻击挂一次冰，护盾仍在时冰风暴也可能已经停止。","首次突破天赋生效且召唤物在场时，队员触发冻结或融化使受影响敌人的火抗和水抗降低 20%，持续 12 秒，并可每 8 秒恢复一次 16 点夜魂值。"],"skills":[{"name":"E · 护盾与后台挂冰","description":"冷却 16 秒，护盾持续 20 秒。战技 10 级时基础吸收量为元素精通的 1036.8% 加 3051。"},{"name":"Q · 范围冰伤与夜魂回复","description":"消耗 60 能量，冷却 15 秒。爆发 10 级时首段倍率为攻击力的 967.7%，解锁第四次突破天赋后另加元素精通的 1200%。"}],"actions":[{"id":"citlali_funnel","name":"战技接爆发并接球","when":"爆发能量已满或只差这次战技产球。","steps":"让召唤伤害命中。能量已满时接爆发，利用演出接球。尚未充满时让本人留场接球，图标亮起再施放。","check":"【项目复盘】按得太早可能只出战技。若没有爆发演出和冷却，检查冰球是否产生、抵达时谁在场，以及是否仍差能量。"},{"id":"citlali_aura","name":"判断能否持续挂冰","when":"下一个角色要用火攻击触发融化。","steps":"先确认召唤物已开始攻击。若敌人仍附火，补一次冰普攻后再看元素图标，确认挂冰再切人。","check":"若出现融化却仍无冰附着，可能是冰攻击消耗了残火。核对触发角色和下一次挂冰，避免只看护盾。"}],"sources":[{"label":"KQM 技能与倍率","url":"https://library.keqingmains.com/characters/cryo/citlali"},{"label":"KQM 实战指南","url":"https://keqingmains.com/q/citlali-quickguide/"},{"label":"HoYoLAB 战技产球","url":"https://www.hoyolab.com/article/40298924"}]},"班尼特":{"element":"火","mechanics":["点按战技命中产 2 至 3 颗火元素微粒，平均 2.25 颗。点按战技与爆发命中都施加 2 单位火附着，可能先消耗目标的冰。","领域加攻取决于角色和武器的基础攻击力。零命在生命值高于 70% 时加攻，一命解除生命值限制并额外提供基础攻击力的 20%。","领域按周期刷新增益和治疗。刚切入的角色可能要等下一次刷新才能获得加攻。"],"skills":[{"name":"E · 热情过载","description":"点按基础冷却 5 秒，首次突破后缩至 4 秒，解锁第四次突破天赋且在本人领域内时缩至 2 秒。战技 9 级点按倍率为攻击力的 233.92%。"},{"name":"Q · 美妙旅程","description":"消耗 60 能量，冷却 15 秒，领域持续 12 秒。爆发 9 级时领域基础加攻为班尼特基础攻击力的 95.2%，未计一命额外加成。"}],"actions":[{"id":"bennett_tap","name":"点按战技命中并接球","when":"要快速补能，敌人可在近战范围内命中。","steps":"面向敌人靠近，轻按即松开战技。爆发已亮时可接爆发收掉后摇并留场接球，缺能量时先接球再开大。","check":"【项目复盘】出现蓄力动作就检查按住时长。战技进入冷却却没有火球时，先查距离、朝向与命中，再调整充能。"},{"id":"bennett_field","name":"核查领域覆盖","when":"输出技能会位移，或需要在施放时锁定攻击力。","steps":"把领域放在预计输出的位置。确认领域展开后再切人，在圈内等增益生效再施放关键技能。","check":"若伤害偏低，先核对爆发冷却和领域是否出现，再看命中时的位置、领域剩余时间以及零命的生命值条件。"}],"sources":[{"label":"KQM 技能与倍率","url":"https://library.keqingmains.com/characters/pyro/bennett"},{"label":"KQM 实战指南","url":"https://keqingmains.com/q/bennett-quickguide/"}]},"砂糖":{"element":"风","mechanics":["战技命中产 4 颗风元素微粒，施加 1 单位风附着。要扩散指定元素，目标需先有对应的火、水、雷或冰附着。","首次突破后触发扩散可让对应元素的其他队员获得 50 点元素精通，持续 8 秒。","第四次突破后战技或爆发命中可给其他队员提供砂糖自身元素精通的 20%，持续 8 秒。"],"skills":[{"name":"E · 风灵聚怪","description":"冷却 15 秒，一命增加一次可用次数。战技 9 级直接风伤倍率为攻击力的 359.04%，扩散伤害另算。"},{"name":"Q · 大型风灵","description":"消耗 80 能量，冷却 20 秒，零命持续 6 秒。爆发 9 级每段风伤倍率为攻击力的 251.6%，染色后附加元素伤害倍率为 74.8%。"}],"actions":[{"id":"sucrose_swirl","name":"把扩散留给目标元素","when":"需要触发扩散或给指定元素队友提供精通。","steps":"确认敌人头顶有目标元素，再用战技覆盖它。用普攻补扩散前，再看一次附着是否仍在。","check":"只有绿色风伤时检查附着是否已被清掉。多目标时分开看扩散字样和各自的元素图标，避免把爆发染色当作扩散证明。"},{"id":"sucrose_cancel","name":"冲刺取消与接球","when":"战技后需要快速调整位置，同时保留产球。","steps":"确认战技命中后短冲刺取消后摇，看到风球再切给接球角色。若砂糖本人需要能量，可战技接爆发留场接球。","check":"冲刺后立即切人可能不产球。若回放有风伤却没有微粒，对照一次不冲刺的施放，检查切人是否过早。"}],"sources":[{"label":"KQM 技能与倍率","url":"https://library.keqingmains.com/characters/anemo/sucrose"},{"label":"KQM 实战指南","url":"https://keqingmains.com/q/sucrose-quickguide/"}]}};
'use strict';
window.RoleUI = (() => {
  function selected(account,name,teamId){
    const role=account.loadouts?.[name];
    return role?.items[role.teams[teamId] || role.current];
  }
  const options=(pairs,active)=>pairs.map(([k,v])=>
    `<option value="${esc(k)}" ${k===active?'selected':''}>${esc(v)}</option>`).join('');
  const select=(label,cls,pairs,active)=>`<label>${label}<select class="${cls}">${options(pairs,active)}</select></label>`;

  function book(card){
    if(!card)return '<p>该角色的通用操作尚未收录。</p>';
    return `<div class="role-book">
      <div class="role-head"><h3>核心机制</h3><small>所有账号与队伍共享</small></div>
      <ul>${card.mechanics.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
      <h3>操作与复核</h3>
      ${card.actions.map(a=>`<article><h4>${esc(a.name)}</h4>
        ${[['适用',a.when],['操作',a.steps],['核查',a.check]].map(([k,v])=>
           `<div class="role-step"><b>${k}</b><span>${esc(v)}</span></div>`).join('')}</article>`).join('')}
      <h3>技能与倍率</h3>
      ${card.skills.map(s=>`<h4>${esc(s.name)}</h4><p>${esc(s.description)}</p>`).join('')}
      <div class="links">${card.sources.filter(s=>s.url.startsWith('https://')).map(s=>
        `<a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.label)} ↗</a>`).join('')}</div>
      </div>`;
  }

  function operation(team,name,picked){
    if(!team)return '<p>尚未编入队伍。</p>';
    const spec=team.operations?.[name]||{}, values=spec.values||{}, fields=db.fields[name]||{};
    const fire=name==='玛薇卡';
    const inherited=team.tuning?.combo || 'double';
    const members=team.slots.map(m=>m.name);
    let output=`<div class="role-head"><h3>生效操作</h3><small>${esc(picked.label)} · ${members.indexOf(name)+1} 号位</small></div>`;
    output+=Object.entries(fields).map(([k,field])=>{
      const value=values[k]??(k==='combo'?inherited:null);
      const label=field.choices?.[value]??(value==null?'沿用原排轴':value+' ms');
      const source=db.scopes?.[spec.origins?.[k]] || (values[k]==null?'队伍默认':'已调整');
      return `<div class="role-value"><span>${esc(field.label)}</span><b>${esc(label)}</b><small>${esc(source)}</small></div>`;
    }).join('');
    if(fire){
      const hint=team.id==='melt'?
        '连招选择用于 60 秒排轴的全部三轮。末轮补能由本号队伍设置单独控制。指定连招和长轴保留原手法。':
        '连招选择用于冰狼队的火神输出阶段。';
      output+=`<p class="role-help">${hint} 首重时间偏移在原时间上增减。</p>`;
    }
    const lines=Object.entries(spec.scopes||{}).map(([key,s])=>{
      const info=Object.entries(s.params).map(([k,v])=>
        fields[k].label+' '+(fields[k].choices?.[v]||v+' ms')).join(' · ');
      return `<div class="role-note"><b>${esc(db.scopes[key])}</b> ${esc(info)}<div>${esc(s.note)}</div></div>`;
    }).join('');
    return output+lines;
  }

  function open({account,name,teamId,tab,message,show,details,saved}){
    const role=account.loadouts[name];
    const teams=account.teams.filter(t=>Object.hasOwn(role.teams,t.id));
    let team=teams.find(t=>t.id===teamId)||teams.find(t=>role.teams[t.id]===role.current)||teams[0];
    let preview=teamId?role.teams[teamId]:role.current;
    const tabs=[['gear','配装面板'],['book','通用知识'],['operation','队伍操作']];
    show(name,`<div class="role-dialog">
      <div class="role-context"><span>${sigil(account.characters[name])}${esc(window.AccountUI.displayName(account))}</span>
        ${team?select('队伍','role-team',teams.map(t=>[t.id,t.name]),team.id):'未编队'}</div>
      <div class="role-tabs">${tabs.map(([id,label])=>`<button data-role-tab="${id}">${label}</button>`).join('')}</div>
      <div role="status" class="role-status" hidden></div>
      <div class="role-view"></div></div>`);
    const dialog=document.querySelector('.role-dialog'), view=dialog.querySelector('.role-view');
    const status=dialog.querySelector('.role-status');
    function feedback(text,bad=false){
      status.textContent=text;
      status.hidden=!text;
      status.classList.toggle('failed',bad);
    }
    function render(){
      dialog.querySelectorAll('[data-role-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.roleTab===tab));
      const key=team?role.teams[team.id]:role.current;
      const picked=role.items[key];
      const editor=window.RoleEditor;
      const context={account,name,team,key,role,preview,view,feedback,
        onSave:(patch,notice)=>{
          if(dialog.isConnected && $('modal').open) saved(patch,team.id,tab,notice);
        }};
      if(tab==='book'){
        view.innerHTML=book(db.knowledge?.[name]);
        if(team && db.knowledge?.[name])editor?.lesson(context);
      }else if(tab==='operation'){
        view.innerHTML=operation(team,name,picked);
        if(team)editor?.operation(context);
      }else{
        const item=role.items[preview];
        const c=item.person;
        const choices=Object.entries(role.items).map(([id,it])=>[id,it.label+(team&&id===key?' · 本队选用':'')]);
        const users=teams.filter(t=>role.teams[t.id]===preview);
        view.innerHTML=`<div class="role-choose">${select('查看配装','role-preview',choices,preview)}
          <small>${preview===key?'':'预览中 · '}${preview===role.current?'最近记录':'已存方案'}</small></div>
          <div class="role-links">${users.length?users.map(t=>`<button data-team="${account.teams.indexOf(t)}">${esc(t.name)} ↗</button>`).join(''):'暂无队伍使用'}</div>
          ${facts([['配置',c.investment],['武器',c.weapon.name],['圣遗物',c.artifact_set]])}
          <div class="role-tools"></div>${details(c)}`;
        view.querySelector('.role-preview').onchange=e=>{preview=e.target.value;feedback('');render()};
        if(team)editor?.gear(context);
      }
      $('modal').scrollTop=0;
    }
    dialog.querySelector('.role-team')?.addEventListener('change',e=>{
      team=teams.find(t=>t.id===e.target.value);
      preview=role.teams[team.id];
      feedback('');render();
    });
    dialog.querySelectorAll('[data-role-tab]').forEach(b=>b.onclick=()=>{
      tab=b.dataset.roleTab;feedback('');render();
    });
    feedback(message);render();
  }
  return {selected,open};
})();
