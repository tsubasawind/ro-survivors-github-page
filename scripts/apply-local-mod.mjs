import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GAME_DIRECTORY } from "./game-content.mjs";
import { renderWorker } from "./stage-pages.mjs";

// 於 GitHub Pages 部署的 Stage the game 之後執行：
// 只修改暫存發布資料夾，不改動倉庫內原始遊戲檔，避免 Sync fork 衝突。

function applyReplace(code, label, regex, replacer) {
  let hits = 0;
  const next = code.replace(regex, (...args) => {
    hits++;
    return typeof replacer === "function" ? replacer(...args) : replacer;
  });
  if (hits === 0) {
    console.warn(`[local-mod] 警告：未命中補丁「${label}」（已略過，不影響遊戲本體）`);
    return { code, ok: false };
  }
  console.log(`[local-mod] 已套用「${label}」（命中 ${hits} 處）`);
  return { code: next, ok: true };
}

function patchMainBundle(code) {
  let out = code;
  const results = [];

  // 1. Base EXP 與 Job EXP 獨立倍率（不影響副本場內等級經驗；相容 2.16.0 大型遠征 raidBaseMult）
  results.push(
    applyReplace(
      out,
      "Base/Job 經驗獨立倍率",
      /kill\(([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\)\{\s*(?:\/\/[^\n]*\n\s*)?const ([a-zA-Z_$][\w$]*)=\2\*this\.baseMult\*([a-zA-Z_$][\w$]*)\(this\.level,\1\)(?:,base=\3\*this\.raidBaseMult)?;\s*this\.base\+=(?:base|\3)[,;]\s*\[this\.level,this\.exp\]=([a-zA-Z_$][\w$]*)\(this\.level,this\.exp,(?:base|\3),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\)[,;]\s*(?:if\(this\.jobCounted!==this\.job\)this\.addJob\(this\.job-this\.jobCounted\);|this\.jobCounted!==this\.job&&this\.addJob\(this\.job-this\.jobCounted\);)\s*const ([a-zA-Z_$][\w$]*)=this\.jobLevel-this\.jobCap,([a-zA-Z_$][\w$]*)=\3\*([a-zA-Z_$][\w$]*)\*this\.jobMult\*\(\8<0\?1:this\.jobDecay\*\*\(\8\+1\)\);this\.job\+=\9,this\.addJob\(\9\)\}/,
      (_, e, t, s, eb, Qu, Zr, kh, n, o, NL) =>
        `kill(${e},${t}){const __m=globalThis.__RO_MOD?.get?.(),${s}=${t}*this.baseMult*${eb}(this.level,${e}),base=${s}*(this.raidBaseMult??1)*(__m?.baseExpMult??1);this.base+=base;[this.level,this.exp]=${Qu}(this.level,this.exp,base,${Zr},${kh});if(this.jobCounted!==this.job)this.addJob(this.job-this.jobCounted);const ${n}=this.jobLevel-this.jobCap,${o}=${s}*${NL}*this.jobMult*(${n}<0?1:this.jobDecay**(${n}+1))*(__m?.jobExpMult??1);this.job+=${o},this.addJob(${o})}`
    )
  );
  out = results.at(-1).code;

  // 2. 裝備掉寶倍率與卡片／寵物蛋掉率倍率（同時相容 2.6.0 與 2.8.0 深淵湖大型遠征）
  results.push(
    applyReplace(
      out,
      "裝備掉寶倍率",
      /const ([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\[e\.def\.id\],([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\(this\.difficulty\)(\*\(this\.raid\?\.loot\?\?1\))?,/,
      (_, o, dg, i, Dr, raidLoot) =>
        `const ${o}=${dg}[e.def.id],__rmBase=${Dr}(this.difficulty)${raidLoot || ""},${i}=__rmBase*(globalThis.__RO_MOD?.get?.().gearDropMult??1),`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "卡片／寵物蛋掉率倍率",
      /const ([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\*((?:\(this\.coop&&!e\.elite&&!e\.def\.boss\?1\/this\.coop\.partyScale\(\)\.count:1\))|(?:\(!e\.elite&&!e\.def\.boss\?1\/\(\(this\.raid\?\.scale\?\?this\.coop\?\.partyScale\(\)\)\?\.count\?\?1\):1\))),/,
      (_, c, _i, scaleExpr) =>
        `const ${c}=__rmBase*(globalThis.__RO_MOD?.get?.().cardDropMult??1)*${scaleExpr},`
    )
  );
  out = results.at(-1).code;

  // 3. 無限翻牌（升級選卡＋寶箱翻牌，整手重抽＋單張重抽）
  results.push(
    applyReplace(
      out,
      "無限翻牌：寶箱整手重抽",
      /rerollChest\(e=\[\]\)\{return this\.perksLeft\.reroll<=0\?null:\(this\.perksLeft\.reroll--,([a-zA-Z_$][\w$]*)\(\(\)=>this\.rollChest\(\),e,([a-zA-Z_$][\w$]*),t=>t\.item\)\)\}/,
      (_, aM, eM) =>
        `rerollChest(e=[]){const __inf=!!globalThis.__RO_MOD?.get?.().infReroll;return !__inf&&this.perksLeft.reroll<=0?null:(__inf||this.perksLeft.reroll--,${aM}(()=>this.rollChest(),e,${eM},t=>t.item))}`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：寶箱單張重抽",
      /rerollChestCard\(e\)\{if\(this\.perksLeft\.reroll_card<=0\|\|!this\.canRerollChestCard\(e\)\)return null;const t=this\.deityLearned\(\),s=this\.chestOpts\(\),n=([a-zA-Z_$][\w$]*)\(\(\)=>this\.runItems\.rollSlot\(e\.slot,t,s\),e,([a-zA-Z_$][\w$]*)\);return n&&this\.perksLeft\.reroll_card--,n\}/,
      (_, tM, eM) =>
        `rerollChestCard(e){const __inf=!!globalThis.__RO_MOD?.get?.().infReroll;if((!__inf&&this.perksLeft.reroll_card<=0)||!this.canRerollChestCard(e))return null;const t=this.deityLearned(),s=this.chestOpts(),n=${tM}(()=>this.runItems.rollSlot(e.slot,t,s),e,${eM});return n&&!__inf&&this.perksLeft.reroll_card--,n}`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：升級整手重抽",
      /rerollDeck\(e=\[\]\)\{return this\.perksLeft\.reroll<=0\?null:\(this\.perksLeft\.reroll--,([a-zA-Z_$][\w$]*)\(\(\)=>this\.rollChoices\(\),e,([a-zA-Z_$][\w$]*),t=>t\.id\)\)\}/,
      (_, aM, ZS) =>
        `rerollDeck(e=[]){const __inf=!!globalThis.__RO_MOD?.get?.().infReroll;return !__inf&&this.perksLeft.reroll<=0?null:(__inf||this.perksLeft.reroll--,${aM}(()=>this.rollChoices(),e,${ZS},t=>t.id))}`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：升級單張重抽",
      /rerollCard\(e\)\{if\(this\.perksLeft\.reroll_card<=0\|\|!this\.canRerollCard\(e\)\)return null;/,
      `rerollCard(e){const __inf=!!globalThis.__RO_MOD?.get?.().infReroll;if((!__inf&&this.perksLeft.reroll_card<=0)||!this.canRerollCard(e))return null;`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：升級單張不扣次數",
      /return n&&this\.perksLeft\.reroll_card--,n\}banishCard\(/,
      `return n&&!__inf&&this.perksLeft.reroll_card--,n}banishCard(`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：選卡按鈕顯示與解鎖",
      /([a-zA-Z_$][\w$]*)=a\.perksLeft,([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)=>\(a\.perksMax\[\3\]\?\?0\)>0,([a-zA-Z_$][\w$]*)=\2\("reroll"\)\?\[\{label:d\("Reroll deck"\),title:d\("Cambia todas las cartas por otras nuevas\."\),(left:\1\.reroll,disabled:\1\.reroll<=0)/g,
      (_, o, i, c, r) =>
        `__inf=!!globalThis.__RO_MOD?.get?.().infReroll,${o}=a.perksLeft,${i}=${c}=>(__inf&&(${c}==="reroll"||${c}==="reroll_card"))||(a.perksMax[${c}]??0)>0,${r}=${i}("reroll")?[{label:d("Reroll deck"),title:d("Cambia todas las cartas por otras nuevas."),left:__inf?"∞":${o}.reroll,disabled:!__inf&&${o}.reroll<=0`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "無限翻牌：單張按鈕顯示與解鎖",
      /left:([a-zA-Z_$][\w$]*)\.reroll_card,disabled:\1\.reroll_card<=0/g,
      (_, o) => `left:__inf?"∞":${o}.reroll_card,disabled:!__inf&&${o}.reroll_card<=0`
    )
  );
  out = results.at(-1).code;

  // 4. 關卡解鎖（無視戰力／Job 等級／前置門檻）
  results.push(
    applyReplace(
      out,
      "無視關卡門檻開關",
      /return\{needMvp:([a-zA-Z_$][\w$]*),mvpOk:([a-zA-Z_$][\w$]*),gsOk:([a-zA-Z_$][\w$]*),jobOk:([a-zA-Z_$][\w$]*),unlocked:\2&&\3&&\4,cleared:([a-zA-Z_$][\w$]*\([^)]+\)),storyOk:([a-zA-Z_$][\w$]*),closed:([a-zA-Z_$][\w$]*)\}/,
      (_, needMvp, mvpOk, gsOk, jobOk, cleared, storyOk, closed) =>
        `return globalThis.__RO_MOD?.get?.().unlockAllStages?{needMvp:${needMvp},mvpOk:!0,gsOk:!0,jobOk:!0,unlocked:!0,cleared:${cleared},storyOk:!0,closed:${closed}}:{needMvp:${needMvp},mvpOk:${mvpOk},gsOk:${gsOk},jobOk:${jobOk},unlocked:${mvpOk}&&${gsOk}&&${jobOk},cleared:${cleared},storyOk:${storyOk},closed:${closed}}`
    )
  );
  out = results.at(-1).code;

  // 5. 多角色上下文掛鉤（BI 正規化與 st 查詢目前角色；同時相容 2.9+ 等級上限 overCap 改動）
  results.push(
    applyReplace(
      out,
      "角色驗證上下文掛鉤",
      /function BI\(a\)\{(const (?:overCap=a\.level>[a-zA-Z_$][\w$]*,)?e=\{)/,
      (_, decl) => `function BI(a){globalThis.__RO_MOD?.setActiveChar?.(a);${decl}`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "目前操作角色上下文掛鉤",
      /function st\(a\)\{return js\(\)\.find\(e=>e\.id===a\)\}/,
      `function st(a){const __c=js().find(e=>e.id===a);return __c&&globalThis.__RO_MOD?.setActiveChar?.(__c),__c}`
    )
  );
  out = results.at(-1).code;

  // 6. 橋接遊戲內建卡片／關卡／裝備／技能／寶石／天賦／寶箱中文資料表給 F9 面板使用
  results.push(
    applyReplace(
      out,
      "遊戲資料表橋接",
      /LV\(\)\.catch\(/,
      `globalThis.__RO_MOD_BRIDGE={saveKey:typeof saveKey==="function"?saveKey:k=>k,cards:Zt,cardName:jt,stages:We,stageName:Th,materials:Ut,monsters:Xe,items:Ae,itemName:to,skills:we,jewelFw:fw,jewelSlots:h_,jewelSkills:Gr,jewelParse:na,jewelName:Yn,jewelText:yi,loadout:yg,classSkills:VE,basicForWtype:bj,isBasic:bn,chestItems:Rs,chestSlots:Hi,skillTypes:Gu,talents:It,jobChain:ao,tiers:dk,scripts:pt,arenaId:Ou,floorRaids:typeof FLOOR_RAIDS!=="undefined"?FLOOR_RAIDS:["abyss_03","abbey_03"],raidLevels:typeof ABYSS_LEVELS!=="undefined"?ABYSS_LEVELS:null,worldBossStage:typeof ANT_NEST_STAGE!=="undefined"?ANT_NEST_STAGE:"ant_nest",bosses:typeof BOSSES!=="undefined"?BOSSES:null,bossStage:m=>{try{return typeof bossOf==="function"?bossOf(m)?.stage:(typeof BOSSES!=="undefined"&&typeof BOSS_MODES!=="undefined"?BOSSES[BOSS_MODES[m]?.boss]?.stage:void 0)}catch{return void 0}},bossModes:typeof BOSS_MODES!=="undefined"?BOSS_MODES:{world:{boss:"maya",path:"shared-boss",startMinute:30},dungeon:{boss:"phreeoni",path:"world-boss",startMinute:0}},bossTitle:m=>{try{return typeof bossTitle==="function"?bossTitle(m,S):(m==="world"?"世界王":"副本王")}catch{return m==="world"?"世界王":"副本王"}},bossModeName:m=>{try{return typeof bossModeName==="function"?bossModeName(m,S):(m==="world"?"世界王":"副本王")}catch{return m==="world"?"世界王":"副本王"}},queryBossMode:async(mode="dungeon",cid="")=>{try{const c=cid?st(cid):null,ep=await worldBossServer(void 0,mode);if(!ep)return{ok:!1,mode,reason:"no_server"};const pid=worldBossPlayerId(typeof ds!=="undefined"?ds:void 0),bossId=(typeof BOSS_MODES!=="undefined"&&BOSS_MODES[mode]?.boss)||(mode==="world"?"maya":"phreeoni"),who={kind:"anon",id:pid,name:c?.name||"Player",job:c?(c.promotion??c.job):"novice",boss:bossId},view=await askWorldBoss(ep,who),avail=typeof worldBossAvailability==="function"?worldBossAvailability(view,S):null;return{ok:!view?.error,mode,endpoint:ep,view,avail}}catch(err){return{ok:!1,mode,reason:"wb_error",message:String(err)}}},pets:typeof Fo!=="undefined"?Fo:[],petName:typeof Aa==="function"?Aa:id=>id,cosmetics:typeof _a!=="undefined"?_a:{},cosmeticName:typeof kt==="function"?kt:id=>"#"+id,specialDyes:typeof towerDyeRewards==="function"?[...towerDyeRewards().map(r=>({name:r.name,hint:"無盡塔第 "+r.towerFloor+" 層"})),{name:"Shadow",hint:"龍之城燈籠祭擊敗邪惡蛇王"}]:[],gearSellPrice:g=>{try{const d=Ae[g&&g.itemId];return typeof $_==="function"&&typeof M_==="function"?$_(M_(d),g,d&&d.slot==="weapon"?"weapon":"armor"):0}catch{return 0}},cardSellPrice:cid=>{try{return typeof GU==="function"?GU(cid):150}catch{return 150}},getGame:()=>W,getPace:()=>qc,setPace:p=>{try{oW(p)}catch{}},getDifficulty:()=>{try{return Nr()}catch{return null}},closeRun:()=>{try{W&&cl()}catch{}},touchIdle:()=>{try{typeof T5==="function"&&T5()}catch{}},abandonCurrentRun:()=>{try{if(W&&W.state!=="over"){Pc(!1,!0);return!0}return!1}catch{return!1}},returnToLobby:cid=>{try{ve("gameover"),ve("npc-dialog"),ve("skill-tip"),W&&cl(),cid&&os(cid)}catch{}},launchStage:async(cid,stageId,pace=1,opts=null)=>{const c=st(cid);if(!c)return{ok:!1,reason:"no_char"};try{ve("gameover"),ve("npc-dialog"),ve("skill-tip")}catch{}if(W)try{cl()}catch{}const wbStage=typeof ANT_NEST_STAGE!=="undefined"?ANT_NEST_STAGE:"ant_nest",optMode=opts&&typeof opts.bossMode==="string"?opts.bossMode:"",bossStageHit=typeof BOSSES!=="undefined"&&Object.values(BOSSES).some(b=>b&&b.stage===stageId),isWb=!!optMode||stageId===wbStage||bossStageHit||stageId==="wb_world"||stageId==="wb_dungeon";let diff,realStage=stageId;if(isWb){try{const mode=optMode||(stageId==="wb_world"?"world":"dungeon"),ep=(opts&&opts.endpoint)||await worldBossServer(void 0,mode);if(!ep)return{ok:!1,reason:"wb_error",message:"no_server"};if(mode==="world"&&typeof loadWorldBossArena==="function")await loadWorldBossArena();const pid=worldBossPlayerId(typeof ds!=="undefined"?ds:void 0),bossId=(typeof BOSS_MODES!=="undefined"&&BOSS_MODES[mode]?.boss)||(mode==="world"?"maya":"phreeoni"),who={kind:"anon",id:pid,name:c.name,job:c.promotion??c.job,boss:bossId},preView=opts&&opts.view,view=preView&&preView.active&&preView.event&&!preView.event.result&&preView.event.endsAt>preView.now?preView:await askWorldBoss(ep,who);if(!view||view.error)return{ok:!1,reason:"wb_error",view};if(!view.active||!view.event||view.event.result||view.event.endsAt<=view.now)return{ok:!1,reason:"wb_closed",view};let __wbAccess=null;if(typeof enterBattle==="function"){try{__wbAccess=await enterBattle(ep,mode,view.battleEntry,view.event.id)}catch(bErr){return{ok:!1,reason:"wb_error",code:bErr?.message||"battle_failed",message:typeof battleMessage==="function"?battleMessage(bErr?.message):String(bErr)}}}try{const hunt=createWorldBossRun({endpoint:ep,access:__wbAccess,mode,pid,name:c.name,job:who.job,view});if(mode==="world")hunt.arenaSeat={endpoint:ep,look:typeof Yf==="function"?Yf(c):null};armWorldBossRun(hunt)}catch(armErr){if(typeof leaveBattle==="function"&&__wbAccess?.entry)try{leaveBattle(ep,__wbAccess.entry)}catch{}throw armErr}diff={...An,bank:0,pace:typeof WORLD_BOSS_PACE!=="undefined"?WORLD_BOSS_PACE:2};const modeStage=(typeof bossOf==="function"?bossOf(mode)?.stage:void 0)||(typeof BOSSES!=="undefined"&&typeof BOSS_MODES!=="undefined"?BOSSES[BOSS_MODES[mode]?.boss]?.stage:void 0);realStage=(opts&&opts.stageId)||modeStage||wbStage}catch(err){return{ok:!1,reason:"wb_error",message:String(err)}}}else{if(typeof disarmWorldBossRun==="function")try{disarmWorldBossRun()}catch{}const sc=pt[stageId],isFloorRaid=(typeof FLOOR_RAIDS!=="undefined"&&FLOOR_RAIDS.includes(stageId))||!!sc?.raidFloors;if(isFloorRaid){const rLv=opts&&Number.isInteger(opts.raidLevel)&&opts.raidLevel>=0&&opts.raidLevel<=3?opts.raidLevel:1;diff=typeof raidTrip==="function"?{...raidTrip(stageId,{pace,raid:rLv,bank:0}).diff}:{count:1,damage:1,hp:1,speed:1,events:1,pace,raid:rLv,bank:0}}else{diff=sc?.arena?{...An,bank:0}:sc?.season?{...BT(Sn(Nr(),!0)),bank:0,pace}:{...Sn(Nr(),!0),bank:0,pace}}}try{Ws()}catch{}await Zi(c,void 0,diff,realStage);if(W&&!W.script?.worldRun&&!W.isStory)try{oW(pace)}catch{}return{ok:!0}}};LV().catch(`
    )
  );
  out = results.at(-1).code;

  // 7. 必定 +1 模式（含自動選卡動態切換）：身上尚缺 +1（count / targets）的技能給予高權重優先抽出
  results.push(
    applyReplace(
      out,
      "必定 +1：缺 +1 技能高權重優先",
      /takeChoice\(([a-zA-Z_$][\w$]*)\)\{const ([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)=>this\.focused\.has\(\3\.id\)\?([a-zA-Z_$][\w$]*):1;/,
      (_, e, t, o, W8) =>
        `takeChoice(${e}){const __p1=(globalThis.__RO_MOD?.getEffectiveRarityMode?.()??globalThis.__RO_MOD?.get?.().cardRarityMode)==="plus1",${t}=${o}=>{const __b=this.focused.has(${o}.id)?${W8}:1;if(!__p1||!${o}||!${o}.upgrade)return __b;const __a=${o}.upgrade.aspect;return __a==="count"||__a==="targets"?__b*20:__b};`
    )
  );
  out = results.at(-1).code;

  // 8. 自動選卡：同步對局實例給動態品質切換（+1 抽滿自動切金卡）
  results.push(
    applyReplace(
      out,
      "自動選卡：rollChoices 同步對局上下文",
      /rollChoices\(\)\{\s*const ([a-zA-Z_$][\w$]*)=this\.upgradeChoices\(\),/,
      (_, e) => `rollChoices(){globalThis.__RO_MOD?.syncGame?.(this);const ${e}=this.upgradeChoices(),`
    )
  );
  out = results.at(-1).code;

  // 9a. 自動選卡：進局記錄角色（相容 2.0/2.1 舊格式與 2.2 expeditionProgressionEvents）
  let runCharVar = "void 0";
  results.push(
    applyReplace(
      out,
      "自動選卡：進局記錄角色",
      /([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)=!1;const ([a-zA-Z_$][\w$]*)=\{(?=\.\.\.expeditionProgressionEvents\(\),|onLevelUp:)/,
      (_, Ht, a, Js, E) => {
        runCharVar = Ht;
        return `${Ht}=${a},globalThis.__RO_MOD?.setRunChar?.(${a}),${Js}=!1;const ${E}={`;
      }
    )
  );
  out = results.at(-1).code;

  // 9b. 自動選卡：onLevelUp 掛鉤（自動選技能與詞條，相容 2.2.0 expeditionProgressionEvents）
  results.push(
    applyReplace(
      out,
      "自動選卡：onLevelUp 掛鉤",
      /onLevelUp:\s*\(?([a-zA-Z_$][\w$]*)\)?\s*=>\s*\{\s*const\s+([a-zA-Z_$][\w$]*)\s*=\s*([a-zA-Z_$][\w$]*);\s*if\s*\(\2\.autoPick\)\s*\{\s*queueMicrotask\(\(\)\s*=>\s*\{\s*\3\s*!==\s*\2\s*\|\|\s*\2\.state\s*!==\s*"levelup"\s*\|\|\s*\2\.pendingLevelUps\s*<=\s*0\s*\|\|\s*\(\2\.choose\(([a-zA-Z_$][\w$]*)\(\2,\s*\1\)\),\s*\2\.state\s*!==\s*"levelup"\s*&&\s*([a-zA-Z_$][\w$]*)\(\)\);?\s*\}\);\s*return;?\s*\}/,
      (_, T, q, W, dE, Ts) =>
        `onLevelUp:${T}=>{const ${q}=${W};if(globalThis.__RO_MOD?.wantsAutoLevelUp?.(${q},${runCharVar})){queueMicrotask(()=>{${W}!==${q}||${q}.state!=="levelup"||${q}.pendingLevelUps<=0||globalThis.__RO_MOD.handleLevelUp(${q},${T},${runCharVar},()=>${Ts}())});return}if(${q}.autoPick){queueMicrotask(()=>{${W}!==${q}||${q}.state!=="levelup"||${q}.pendingLevelUps<=0||(${q}.choose(${dE}(${q},${T})),${q}.state!=="levelup"&&${Ts}())});return}`
    )
  );
  out = results.at(-1).code;

  // 10. 自動選卡：onSkillDeity 掛鉤（自動給最優先已學技能領神祇，相容 2.2.0～2.17.0 battleShortcuts）
  results.push(
    applyReplace(
      out,
      "自動選卡：onSkillDeity 掛鉤",
      /onSkillDeity:\s*\(?([a-zA-Z_$][\w$]*)\)?\s*=>\s*\{\s*const\s+([a-zA-Z_$][\w$]*)\s*=\s*([a-zA-Z_$][\w$]*);\s*if\s*\(((?:[a-zA-Z_$][\w$]*\.)?)wantsAutoDeity\(\2\)\)\s*\{\s*queueMicrotask\(\(\)\s*=>\s*\{\s*if\s*\(\3\s*!==\s*\2\s*\|\|\s*\2\.state\s*!==\s*"levelup"\s*\|\|\s*!\2\.needsSkillDeity\(\)\)\s*return;\s*const\s+([a-zA-Z_$][\w$]*)\s*=\s*((?:[a-zA-Z_$][\w$]*\.)?)pickSkillDeity\(\2,\s*\2\.skillDeitySkills\(\)\);\s*\5\s*&&\s*\(\2\.chooseSkillDeity\(\5\),\s*\2\.state\s*!==\s*"levelup"\s*&&\s*([a-zA-Z_$][\w$]*)\(\)\);?\s*\}\);\s*return;?\s*\}/,
      (_, T, q, W, wPrefix, N, pPrefix, Ts) =>
        `onSkillDeity:${T}=>{const ${q}=${W};if(globalThis.__RO_MOD?.wantsAutoDeity?.(${q})){queueMicrotask(()=>{${W}!==${q}||${q}.state!=="levelup"||!${q}.needsSkillDeity()||globalThis.__RO_MOD.handleSkillDeity(${q},${T},()=>${Ts}())});return}if(${wPrefix}wantsAutoDeity(${q})){queueMicrotask(()=>{if(${W}!==${q}||${q}.state!=="levelup"||!${q}.needsSkillDeity())return;const ${N}=${pPrefix}pickSkillDeity(${q},${q}.skillDeitySkills());${N}&&(${q}.chooseSkillDeity(${N}),${q}.state!=="levelup"&&${Ts}())});return}`
    )
  );
  out = results.at(-1).code;

  // 11. 自動選卡：onChest 掛鉤（寶箱 5 類自動選取與滿上限放逐，相容 2.2.0）
  results.push(
    applyReplace(
      out,
      "自動選卡：onChest 掛鉤",
      /onChest:\s*\(([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*)\)\s*=>\s*\{\s*const\s+([a-zA-Z_$][\w$]*)\s*=\s*([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*)\s*=\s*\(?([a-zA-Z_$][\w$]*)\)?\s*=>\s*\6\.filter\(\(?([a-zA-Z_$][\w$]*)\)?\s*=>\s*\{\s*const\s+([a-zA-Z_$][\w$]*)\s*=\s*\3\.runItems\.slots\.get\(\7\.slot\);\s*return\s*!\8\s*\|\|\s*\8\.item\s*===\s*\7\.item;?\s*\}\);\s*if\s*\(\3\.autoChest\)\s*\{\s*const\s+\6\s*=\s*\5\(\1\);\s*if\s*\(\6\.length\)\s*\{\s*queueMicrotask\(\(\)\s*=>\s*\{\s*\4\s*!==\s*\3\s*\|\|\s*\3\.state\s*!==\s*"levelup"\s*\|\|\s*\(\3\.chooseChest\(([a-zA-Z_$][\w$]*)\(\3,\s*\6\)\),\s*\3\.state\s*!==\s*"levelup"\s*&&\s*([a-zA-Z_$][\w$]*)\(\)\);?\s*\}\);\s*return;?\s*\}\s*\}/,
      (_, T, q, j, W, N, B, U, z, uE, Ts) =>
        `onChest:(${T},${q})=>{const ${j}=${W},${N}=${B}=>${B}.filter(${U}=>{const ${z}=${j}.runItems.slots.get(${U}.slot);return!${z}||${z}.item===${U}.item});if(globalThis.__RO_MOD?.wantsAutoChest?.(${j})){queueMicrotask(()=>{${W}!==${j}||${j}.state!=="levelup"||globalThis.__RO_MOD.handleChest(${j},${T},()=>${Ts}())});return}if(${j}.autoChest){const ${B}=${N}(${T});if(${B}.length){queueMicrotask(()=>{${W}!==${j}||${j}.state!=="levelup"||(${j}.chooseChest(${uE}(${j},${B})),${j}.state!=="levelup"&&${Ts}())});return}}`
    )
  );
  out = results.at(-1).code;

  // 12. 戰鬥即時倍率：傷害倍率（damageMultiplier；相容 2.9+ weaponBreak 等任意 buffValue 係數）
  results.push(
    applyReplace(
      out,
      "即時金手指：傷害倍率",
      /damageMultiplier\(\)\{let ([a-zA-Z_$][\w$]*)=this\.stats\.damageMult((?:\*\(1[+-]this\.buffValue\("[^"]+"\)\))+)/,
      (_, e, buffs) =>
        `damageMultiplier(){let ${e}=this.stats.damageMult*(globalThis.__RO_MOD?.get?.().dmgMult??1)${buffs}`
    )
  );
  out = results.at(-1).code;

  // 13. 戰鬥即時倍率：防禦倍率（hurtPlayer 承受傷害除以防禦倍率，最低扣 1；相容 2.4～2.8+ 愛麗絲／深淵湖／人面獅身像等所有減傷係數）
  results.push(
    applyReplace(
      out,
      "即時金手指：防禦倍率",
      /if \(s\) return Math\.round\(e \* taken\);([\s\S]{0,650}?)const mitigated = \(e - this\.stats\.armor - this\.buffValue\("armor"\)\) \* \(1 - ([a-zA-Z_$][\w$]*)\) \* \(1 - ([a-zA-Z_$][\w$]*)\(this\.stats\.def\)\);((?:\s*const [a-zA-Z_$][\w$]* = [^\n;]+;){0,3})\s*return Math\.max\(1, Math\.round\(mitigated \* taken((?:\s*\*\s*[a-zA-Z_$][\w$]*)*)\)\);/,
      (_, mid, redVar, Jr, extraDecls, extraFactors) =>
        `const __dm=Math.max(.1,globalThis.__RO_MOD?.get?.().defMult??1);if (s) return e<=0?0:Math.max(1,Math.round(e * taken / __dm));${mid}const mitigated = (e - this.stats.armor - this.buffValue("armor")) * (1 - ${redVar}) * (1 - ${Jr}(this.stats.def));${extraDecls || ""}return Math.max(1, Math.round(mitigated * taken${extraFactors || ""} / __dm));`
    )
  );
  out = results.at(-1).code;

  // 14. 戰鬥即時倍率：血量倍率（recomputeStats 與 startStats 同步套用，並註冊對局實例即時重算）
  results.push(
    applyReplace(
      out,
      "即時金手指：血量倍率（recomputeStats）",
      /recomputeStats\(\)\{([\s\S]*?)([a-zA-Z_$][\w$]*)\.maxHp=Math\.max\(30,Math\.round\(\2\.maxHp\)\),/,
      (_, body, t) =>
        `recomputeStats(){globalThis.__RO_MOD?.bindGame?.(this);${body}${t}.maxHp=Math.max(30,Math.round(${t}.maxHp*(globalThis.__RO_MOD?.get?.().hpMult??1))),`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "即時金手指：血量倍率（startStats）",
      /startStats\(\)\{([\s\S]*?)([a-zA-Z_$][\w$]*)\.maxHp=Math\.max\(30,Math\.round\(\2\.maxHp\)\),\2\}/,
      (_, body, e) =>
        `startStats(){${body}${e}.maxHp=Math.max(30,Math.round(${e}.maxHp*(globalThis.__RO_MOD?.get?.().hpMult??1))),${e}}`
    )
  );
  out = results.at(-1).code;

  // 15. 當前登入角色追蹤（南門城鎮登入、單機廣場登入與登出回選角）
  results.push(
    applyReplace(
      out,
      "當前登入角色追蹤：南門城鎮",
      /([a-zA-Z_$][\w$]*)\s*=\s*([a-zA-Z_$][\w$]*);\s*document\.body\.classList\.add\("in-lobby"\);/,
      (_, pcVar, cid) =>
        `${pcVar} = ${cid};\n    globalThis.__RO_MOD?.setLoggedInCharId?.(${cid});\n    document.body.classList.add("in-lobby");`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "當前登入角色追蹤：單機廣場",
      /([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*),document\.body\.classList\.add\("in-lobby"\)/,
      (_, pcVar, cid) =>
        `${pcVar}=${cid},globalThis.__RO_MOD?.setLoggedInCharId?.(${cid}),document.body.classList.add("in-lobby")`
    )
  );
  out = results.at(-1).code;

  results.push(
    applyReplace(
      out,
      "當前登入角色追蹤：登出清除",
      /document\.body\.classList\.remove\("in-lobby"\)/,
      `(globalThis.__RO_MOD?.setLoggedInCharId?.(""),document.body.classList.remove("in-lobby"))`
    )
  );
  out = results.at(-1).code;

  // 16. 自動掛機：advance 心跳標記（供背景 Web Worker 判斷前景是否已暫停）
  results.push(
    applyReplace(
      out,
      "自動掛機：advance 心跳標記",
      /advance\(([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*)\s*=\s*1\)\s*\{/,
      (_, sec, pace) =>
        `advance(${sec},${pace}=1){globalThis.__RO_MOD?.markAdvance?.(this);`
    )
  );
  out = results.at(-1).code;

  // 17. 自動掛機：場內走位 AI 掛鉤（僅在未定身且無手動按鍵/觸控時接手 movePath）
  results.push(
    applyReplace(
      out,
      "自動掛機：場內走位 AI 掛鉤",
      /else if\(([a-zA-Z_$][\w$]*)>0\|\|([a-zA-Z_$][\w$]*)>0\)this\.movePath=null;else if\(this\.movePath\)\{/,
      (_, hVar, fVar) =>
        `else if(${hVar}>0||${fVar}>0)this.movePath=null;else if((globalThis.__RO_MOD?.tickAutoFarm?.(this,e),this.movePath)){`
    )
  );
  out = results.at(-1).code;

  // 18. 自動掛機：略過掉寶展示彈窗（裝備／卡片已入袋，避免停在 reveal 狀態）
  results.push(
    applyReplace(
      out,
      "自動掛機：略過掉寶展示彈窗",
      /onDrop:([a-zA-Z_$][\w$]*)=>([a-zA-Z_$][\w$]*)==null\?void 0:\2\.reveal\(\1,\(\)=>\{\(([a-zA-Z_$][\w$]*)==null\?void 0:\3\.state\)==="reveal"&&\(\3\.state="playing"\)\}\)/,
      (_, T, yt, W) =>
        `onDrop:${T}=>{if(globalThis.__RO_MOD?.shouldSkipDropReveal?.()){(${W}==null?void 0:${W}.state)==="reveal"&&(${W}.state="playing");return}return ${yt}==null?void 0:${yt}.reveal(${T},()=>{(${W}==null?void 0:${W}.state)==="reveal"&&(${W}.state="playing")})}`
    )
  );
  out = results.at(-1).code;

  // 19. 自動掛機：結算完成回呼（存檔寫入後觸發自動重開，並略過待續彈窗）
  results.push(
    applyReplace(
      out,
      "自動掛機：結算完成回呼",
      /([a-zA-Z_$][\w$]*)\(\),worldBossResultScreen\(([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\),([a-zA-Z_$][\w$]*)&&([a-zA-Z_$][\w$]*)\(/,
      (_, hFn, rGame, aWin, fEnd, qeFn) =>
        `${hFn}(),worldBossResultScreen(${rGame},${aWin}),globalThis.__RO_MOD?.onAutoFarmRunOver?.(${rGame},${aWin},e),${fEnd}&&!globalThis.__RO_MOD?.isAutoFarmActive?.()&&${qeFn}(`
    )
  );
  out = results.at(-1).code;

  // 20. 自動掛機：免疫視窗切換／遮擋時的自動暫停（Be.autoPause）
  results.push(
    applyReplace(
      out,
      "自動掛機：免疫切窗自動暫停",
      /document\.addEventListener\("visibilitychange",\(\)=>\{document\.hidden&&([a-zA-Z_$][\w$]*)\.autoPause&&\(([a-zA-Z_$][\w$]*)==null\?void 0:\2\.state\)==="playing"&&!([a-zA-Z_$][\w$]*)&&!([a-zA-Z_$][\w$]*)&&([a-zA-Z_$][\w$]*)\(\)\}\)/,
      (_, optsVar, W, Ot, Ko, pauseFn) =>
        `document.addEventListener("visibilitychange",()=>{document.hidden&&${optsVar}.autoPause&&!globalThis.__RO_MOD?.isAutoFarmActive?.()&&(${W}==null?void 0:${W}.state)==="playing"&&!${Ot}&&!${Ko}&&${pauseFn}()})`
    )
  );
  out = results.at(-1).code;

  // 21. 搖桿支援：修改面板開啟或剛關閉緩衝期內，攔截遊戲底層搖桿輸入
  results.push(
    applyReplace(
      out,
      "搖桿支援：面板開啟時攔截底層搖桿",
      /([a-zA-Z_$][\w$]*)=performance\.now\(\);const ([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\.gamepad\?([a-zA-Z_$][\w$]*)\(\):null;if\(!\2\)\{([a-zA-Z_$][\w$]*)\.move\.x=\5\.move\.y=\5\.look\.x=\5\.look\.y=0,/,
      (_, iv, a, Be, dN, _t) =>
        `${iv}=performance.now();const ${a}=${Be}.gamepad&&!globalThis.__RO_MOD?.isGamepadBlocked?.()?${dN}():null;if(!${a}){${_t}.move.x=${_t}.move.y=${_t}.look.x=${_t}.look.y=0,`
    )
  );
  out = results.at(-1).code;

  // 22. 即時傷害監控：logDamage 串流掛鉤（紀錄近 5 秒滑動視窗 DPS；相容 2.15.0 神行太保自由保護 preserved 參數）
  results.push(
    applyReplace(
      out,
      "即時傷害監控：logDamage 串流掛鉤",
      /logDamage\(([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*),\s*([a-zA-Z_$][\w$]*)\s*=\s*\3(?:,\s*[a-zA-Z_$][\w$]*\s*=\s*false)?\)\s*\{([\s\S]{0,650}?)this\.dmgMax\.set\(([a-zA-Z_$][\w$]*),\s*\5\);?\s*\}/,
      (full, srcVar, partVar, amtVar, hpVar, peakVar, body, keyVar) => {
        const tailIdx = full.lastIndexOf("}");
        return `${full.slice(0, tailIdx)}\n  globalThis.__RO_MOD?.onDamageLog?.(this,${srcVar},${partVar},${amtVar},${peakVar});\n}`;
      }
    )
  );
  out = results.at(-1).code;

  // 23. 即時傷害監控：對 Boss／世界王專屬傷害掛鉤（置於 if(!h){...} 內以安全讀取區域變數 C；相容 2.15.0 preserved 參數）
  results.push(
    applyReplace(
      out,
      "即時傷害監控：對王專屬傷害掛鉤",
      /this\.logDamage\(([a-zA-Z_$][\w$]*)\.src,\1\.part\?\?"Golpe",([a-zA-Z_$][\w$]*)-([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\.hp,\2(,[a-zA-Z_$][\w$.]*)?\),\3&&this\.logDamage\("provoke","Golpe",\3,\4\.hp\)\}\4\.def\.boss==="mvp"&&!\4\.trap&&\(this\.mvpDealt\+=\2\)/,
      (_, s, y, C, e, extraArg) =>
        `this.logDamage(${s}.src,${s}.part??"Golpe",${y}-${C},${e}.hp,${y}${extraArg || ""}),${C}&&this.logDamage("provoke","Golpe",${C},${e}.hp),${e}.def.boss&&!${e}.trap&&globalThis.__RO_MOD?.onBossDamage?.(this,${s}.src,${s}.part??"Golpe",${y}-${C},${C},${e}.def.boss)}${e}.def.boss==="mvp"&&!${e}.trap&&(this.mvpDealt+=${y})`
    )
  );
  out = results.at(-1).code;

  // 24. 資產防護閥：倉庫寫入前攔截（卡普拉／粉塵軟封頂、卡片上限、裝備自動販賣／刪除與 6 維保留規則組；相容 2.17.0 Yo(stash, characters)）
  results.push(
    applyReplace(
      out,
      "資產防護閥：倉庫寫入攔截 (Yo)",
      /function Yo\(([a-zA-Z_$][\w$]*)([^)]*)\)\s*\{\s*([a-zA-Z_$][\w$]*)\(\1\.inventory\);/,
      (_, stashVar, restParams, kiFn) =>
        `function Yo(${stashVar}${restParams}) {\n  globalThis.__RO_MOD?.guardStashWrite?.(${stashVar}, typeof GI==="function"?GI:null, typeof Zm==="function"?Zm:null, typeof KP==="function"?KP:null);\n  ${kiFn}(${stashVar}.inventory);`
    )
  );
  out = results.at(-1).code;

  // 25. 自動掛機／大廳待機：免疫普隆德拉大廳 5 分鐘閒置強制登出
  results.push(
    applyReplace(
      out,
      "大廳防 5 分鐘閒置登出",
      /if\(([a-zA-Z_$][\w$]*)!==([a-zA-Z_$][\w$]*)\|\|([a-zA-Z_$][\w$]*)\(\)<([a-zA-Z_$][\w$]*)\)return;([a-zA-Z_$][\w$]*)\(\),([a-zA-Z_$][\w$]*)\(\),([a-zA-Z_$][\w$]*)\(\),/,
      (_, ceVar, iVar, xbFn, cvVar, wsFn, wbFn, ycFn) =>
        `if(${ceVar}!==${iVar}||${xbFn}()<${cvVar}||globalThis.__RO_MOD?.shouldSkipIdleKick?.())return;${wsFn}(),${wbFn}(),${ycFn}(),`
    )
  );
  out = results.at(-1).code;

  // 26. 選角頁搖桿效能修復：原版搖桿提示列每幀呼叫 i()（會重讀全存檔 js() 導致 195ms/幀卡死），改讀 DOM .empty 狀態
  results.push(
    applyReplace(
      out,
      "選角頁搖桿防每幀重讀存檔",
      /(\bro\("charselect",[\s\S]{0,420}?,\s*([a-zA-Z_$][\w$]*)\s*=>\s*[a-zA-Z_$][\w$]*\s*\?\s*\[\["A","Mover aquí"\],\["B","Cancelar"\]\]\s*:\s*\[\["A",\s*\2!=null&&\2\.closest\("#slots"\)\?)([a-zA-Z_$][\w$]*)\(\)\?"Jugar":"Crear":"Elegir"/,
      (_, head, pVar) =>
        `${head}!((${pVar}.closest(".slot")??document.querySelector("#slots .slot.selected"))?.classList.contains("empty")??!0)?"Jugar":"Crear":"Elegir"`
    )
  );
  out = results.at(-1).code;

  // 27. 選角頁切格增量效能修復：切換選中格子時不再重跑 js() 全存檔解析、不清空重畫全部 20 個格子與 14 隻立繪，改為增量切換＋120ms 動畫防抖
  results.push(
    applyReplace(
      out,
      "選角頁切格增量渲染（消除每格 300ms+ 卡頓）",
      /const ([a-zA-Z_$][\w$]*)=\(([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\)=>\{([a-zA-Z_$][\w$]*)=null,([a-zA-Z_$][\w$]*)\(\2,\3\),([a-zA-Z_$][\w$]*)=\3,([a-zA-Z_$][\w$]*)\(\)\},\7=\(\)=>\{var ([a-zA-Z_$][\w$]*);const \2=([a-zA-Z_$][\w$]*)\(\),\3=new Map\(\2\.map\(([a-zA-Z_$][\w$]*)=>\[\10\.slot,\10\]\)\),([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\("slots"\);\11\.innerHTML="";([\s\S]{100,1500}?)renderCharacterSlot\(([a-zA-Z_$][\w$]*),\10===\6,([a-zA-Z_$][\w$]*)\.entryMedia\?\.selection,([a-zA-Z_$][\w$]*)\(([a-zA-Z_$][\w$]*)\),characterSpriteLook\(\17\),([a-zA-Z_$][\w$]*)\(\17\),\s*(\{compose:[^}]+\})\)([\s\S]{10,450}?)\6!==\10&&\(\6=\10,\7\(\)\)\},\11\.appendChild\(([a-zA-Z_$][\w$]*)\)\}(const [a-zA-Z_$][\w$]*=\3\.get\(\6\),[\s\S]{100,1600}?\.textContent=\4\?[a-zA-Z_$][\w$]*\("Cancelar"\):[a-zA-Z_$][\w$]*\("Mover"\))\}([\s\S]{100,2600}?)\4\?\(\6=Number\(([a-zA-Z_$][\w$]*)\.dataset\.i\),\7\(\)\):\24\.click\(\)/,
      (_, nFn, pVar, bVar, sVar, jiFn, eVar, oFn, eTmp, jsFn, dolVar, vVar, veFn, beforeRender, cvVar, reVar, cnFn, cVar, qsFn, rendererObj, afterRender, lVar, infoBody, betweenMove, moveTarget) =>
        `let __csCache=null,__csAnimT=0;const __csInfo=(${pVar},${bVar})=>{var ${eTmp};${infoBody}},__csDrawSlot=(__el,__ch,__sel)=>{if(!__el||!__ch)return;const __old=__el.querySelector("canvas");if(!__old)return;if(!__sel&&(__old.dataset.pose==="idle"||!__old.dataset.pose))return;const __cv=document.createElement("canvas");__cv.width=90,__cv.height=105,__old.replaceWith(__cv),void renderCharacterSlot(__cv,__sel,${reVar}.entryMedia?.selection,${cnFn}(__ch),characterSpriteLook(__ch),${qsFn}(__ch),${rendererObj})},__csFast=__next=>{const __sl=${veFn}("slots");if(!__csCache||__csCache.s!==${sVar}||!__sl||__sl.children.length!==__csCache.len){${eVar}=__next,${oFn}();return}const __prev=${eVar};if(__prev===__next)return;${eVar}=__next;const __pEl=__sl.children[__prev],__nEl=__sl.children[__next];__pEl&&(__pEl.classList.remove("selected"),__csDrawSlot(__pEl,__csCache.b.get(__prev),!1)),__nEl&&__nEl.classList.add("selected"),clearTimeout(__csAnimT);const __nCh=__csCache.b.get(__next);__nEl&&__nCh&&(__csAnimT=setTimeout(()=>{${eVar}===__next&&__nEl.isConnected&&__csDrawSlot(__nEl,__nCh,!0)},120)),__csInfo(__csCache.p,__csCache.b)},${nFn}=(${pVar},${bVar})=>{${sVar}=null,${jiFn}(${pVar},${bVar}),${eVar}=${bVar},${oFn}()},${oFn}=()=>{clearTimeout(__csAnimT);const ${pVar}=${jsFn}(),${bVar}=new Map(${pVar}.map(${dolVar}=>[${dolVar}.slot,${dolVar}])),${vVar}=${veFn}("slots");${vVar}.innerHTML="";${beforeRender}renderCharacterSlot(${cvVar},${dolVar}===${eVar},${reVar}.entryMedia?.selection,${cnFn}(${cVar}),characterSpriteLook(${cVar}),${qsFn}(${cVar}),${rendererObj})${afterRender}${eVar}!==${dolVar}&&__csFast(${dolVar})},${vVar}.appendChild(${lVar})}__csCache={p:${pVar},b:${bVar},s:${sVar},len:${vVar}.children.length},__csInfo(${pVar},${bVar})}${betweenMove}${sVar}?__csFast(Number(${moveTarget}.dataset.i)):${moveTarget}.click()`
    )
  );
  out = results.at(-1).code;

  // 28. 選角頁頂欄 MutationObserver 防誤觸發：原版監聽 #charselect 的 class 屬性卻未比對 hidden 狀態，導致搖桿 Ks() 每次切換 .pad-hover 就重複呼叫 n()（連跑兩次 js() 凍結 385ms）
  results.push(
    applyReplace(
      out,
      "選角頁頂欄防搖桿 .pad-hover 誤觸發重算",
      /new MutationObserver\(\(\)=>\{document\.getElementById\("charselect"\)\.classList\.contains\("hidden"\)\|\|\(([a-zA-Z_$][\w$]*)\(\),([a-zA-Z_$][\w$]*)\(\)\)\}\)\.observe\(document\.getElementById\("charselect"\),\{attributes:!0,attributeFilter:\["class"\]\}\)/,
      (_, nFn, rVFn) =>
        `(()=>{const __csEl=document.getElementById("charselect");let __csHid=__csEl.classList.contains("hidden");new MutationObserver(()=>{const __now=__csEl.classList.contains("hidden");if(__now!==__csHid){__csHid=__now;__now||(${nFn}(),${rVFn}())}}).observe(__csEl,{attributes:!0,attributeFilter:["class"]})})()`
    )
  );
  out = results.at(-1).code;

  // 29. 自動掛機打王防控：追蹤皮里恩長預警圓形石化紅圈（4s 預警、r=200，中招石化 6 秒停輸出），供自動掛機精準走出安全區
  results.push(
    applyReplace(
      out,
      "皮里恩石化預警圈追蹤",
      /function ([a-zA-Z_$][\w$]*)\(([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\)\{\s*(?:\/\/[^\n]*\n\s*)?const start = \4\.fixedWarning \? \2\.time : null;\s*if \(start === null\) \5 \/= bossAttackRate\(\3\);/,
      (full, fn, gVar, bossVar, shapeVar, msVar) =>
        `${full}\n  if(${bossVar}?.def?.id==="phreeoni"&&${shapeVar}?.kind==="circle"&&${msVar}>=2500){(${gVar}.__phreeoniWarns??=[]).push({x:${shapeVar}.x,y:${shapeVar}.y,r:${shapeVar}.r,until:${gVar}.time+${msVar}/1e3+.15,boss:${bossVar}});}`
    )
  );
  out = results.at(-1).code;

  return { code: out, okCount: results.filter((r) => r.ok).length, total: results.length };
}

function patchSoulLinkerBundle(code) {
  let out = code;
  const results = [];

  // 1. 額外素質點數（加進總素質點預算函式 dU）
  results.push(
    applyReplace(
      out,
      "額外素質點數支援",
      /function ([a-zA-Z_$][\w$]*)\(t\)\{let e=([a-zA-Z_$][\w$]*);for\(let a=1;a<t;a\+\+\)e\+=Math\.floor\(a\/5\)\+3;return e\}/,
      (_, fn, base) =>
        `function ${fn}(t){let e=${base}+(globalThis.__RO_MOD?.getBonusStat?.()??0);for(let a=1;a<t;a++)e+=Math.floor(a/5)+3;return e}`
    )
  );
  out = results.at(-1).code;

  // 2. 額外 Job 天賦點數（加進天賦總點數函式 t5）
  results.push(
    applyReplace(
      out,
      "額外 Job 天賦點數支援",
      /function ([a-zA-Z_$][\w$]*)\(t,e,a=t\)\{return a===t\?e:([a-zA-Z_$][\w$]*)\(t\)\.includes\(a\)\?([a-zA-Z_$][\w$]*)\[([a-zA-Z_$][\w$]*)\(a\)\.rank\?\?1\]:0\}/,
      (_, fn, Wd, XK, jobFn) =>
        `function ${fn}(t,e,a=t){const __bt=globalThis.__RO_MOD?.getBonusTalent?.()??0;return a===t?e+__bt:${Wd}(t).includes(a)?${XK}[${jobFn}(a).rank??1]+__bt:0}`
    )
  );
  out = results.at(-1).code;

  // 3. 升級選卡品質控制（原版 / 保底紫卡 / 必出金卡 / 必定 +1，並支援自動選卡滿 +1 後自動切金卡）
  results.push(
    applyReplace(
      out,
      "升級選卡品質切換",
      /function ([a-zA-Z_$][\w$]*)\(\)\{return ([a-zA-Z_$][\w$]*)\(\)\}(?=function [a-zA-Z_$][\w$]*\(t,e,a=\1\(\))/,
      (_, fn, rollFn) =>
        `function ${fn}(){const __q=globalThis.__RO_MOD?.getEffectiveRarityMode?.()??globalThis.__RO_MOD?.get?.().cardRarityMode;return __q==="gold"?4:__q==="epic"?${rollFn}(3):__q==="plus1"?Math.min(3,${rollFn}()):${rollFn}()}`
    )
  );
  out = results.at(-1).code;

  // 4. 必定 +1 模式：rollPart 優先鎖定尚未滿上限的 count / targets（兩者同時存在時依剩餘次數加權）
  results.push(
    applyReplace(
      out,
      "必定 +1：優先鎖定 count/targets 詞綴",
      /rollPart\(([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)=!1,([a-zA-Z_$][\w$]*)=1\/0,([a-zA-Z_$][\w$]*)=!1,([a-zA-Z_$][\w$]*),([a-zA-Z_$][\w$]*)\)\{([\s\S]*?),([a-zA-Z_$][\w$]*)=this\.countLeft\(\),([a-zA-Z_$][\w$]*)=\9<=0\|\|\3&&\9<1\/0,([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\.includes\(this\.id\),([a-zA-Z_$][\w$]*)=this\.upgradeAspects\(\)\.filter\(([^\n;]+?)\),([a-zA-Z_$][\w$]*)=\13\.length\+([a-zA-Z_$][\w$]*)\.length;if\(!\15\)return null;(if\(([a-zA-Z_$][\w$]*)\(\)\*\15<\16\.length\)\{[\s\S]*?\}\})const ([a-zA-Z_$][\w$]*)=\2&&\2\.aspect!=="effect"\?\{\.\.\.this\.up,\[\2\.aspect\]:this\.up\[\2\.aspect\]\+\2\.amount\}:this\.up,([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\(\13,\19,\1,\4,this\.targetCardCap\(\)\);return \20\?\20\.aspect==="count"&&\9<1\/0\?\{\.\.\.\20,rarity:([a-zA-Z_$][\w$]*),amount:this\.countStep\}:\20\.aspect==="targets"&&\11\?\{\.\.\.\20,rarity:\22,amount:1\}:\20\.aspect==="count"&&this\.countStep!==1\?\{\.\.\.\20,amount:\20\.amount\*this\.countStep\}:\20:null\}/,
      (_, e, a, o, s, n, r, i, pre, d, c, u, Tw, m, mFilter, h, l, effBlock, Ha, p, f, DU, Cw) =>
        `rollPart(${e},${a},${o}=!1,${s}=1/0,${n}=!1,${r},${i}){${pre},${d}=this.countLeft(),${c}=${d}<=0||${o}&&${d}<1/0,${u}=${Tw}.includes(this.id),${m}=this.upgradeAspects().filter(${mFilter}),${h}=${m}.length+${l}.length;if(!${h})return null;if(!${o}&&(globalThis.__RO_MOD?.getEffectiveRarityMode?.()??globalThis.__RO_MOD?.get?.().cardRarityMode)==="plus1"){const __p=${a}&&${a}.aspect!=="effect"?{...this.up,[${a}.aspect]:this.up[${a}.aspect]+${a}.amount}:this.up,__tc=this.targetCardCap(),__fc=${m}.includes("count")?${DU}(["count"],__p,${e},${s},__tc):null,__ft=${m}.includes("targets")?${DU}(["targets"],__p,${e},${s},__tc):null,__rc=__fc?(${d}<1/0?Math.max(1,${d}):Math.max(1,10-(__p.count||0)/(this.countStep||1))):0,__rt=__ft?Math.max(1,(__tc!==null?Math.min(__tc,4):4)-(__p.targets||0)):0;if(__rc>0||__rt>0){const __f=__rc>0&&__rt>0?(${Ha}()*( __rc+__rt)<__rc?__fc:__ft):__rc>0?__fc:__ft;return __f.aspect==="count"&&${d}<1/0?{...__f,rarity:${Cw},amount:this.countStep}:__f.aspect==="targets"&&${u}?{...__f,rarity:${Cw},amount:1}:__f.aspect==="count"&&this.countStep!==1?{...__f,amount:__f.amount*this.countStep}:__f}}${effBlock}const ${p}=${a}&&${a}.aspect!=="effect"?{...this.up,[${a}.aspect]:this.up[${a}.aspect]+${a}.amount}:this.up,${f}=${DU}(${m},${p},${e},${s},this.targetCardCap());return ${f}?${f}.aspect==="count"&&${d}<1/0?{...${f},rarity:${Cw},amount:this.countStep}:${f}.aspect==="targets"&&${u}?{...${f},rarity:${Cw},amount:1}:${f}.aspect==="count"&&this.countStep!==1?{...${f},amount:${f}.amount*this.countStep}:${f}:null}`
    )
  );
  out = results.at(-1).code;

  // 5. 寶箱必出金卡開關（rollSlot）
  results.push(
    applyReplace(
      out,
      "寶箱必出金卡",
      /const ([a-zA-Z_$][\w$]*)=r\(l\),([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\[\1\],([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\(\);return\{slot:e,item:\1,quality:\4,/,
      (_, d, c, xs, u, Jb) =>
        `const ${d}=r(l),${c}=${xs}[${d}],${u}=globalThis.__RO_MOD?.get?.().chestGold?4:${Jb}();return{slot:e,item:${d},quality:${u},`
    )
  );
  out = results.at(-1).code;

  // 6. 2.5.0 IndexedDB 存檔介面橋接（暴露 progressStorage 供 F9 面板同步讀寫與重整前 flush）
  results.push(
    applyReplace(
      out,
      "2.5.0 IndexedDB 存檔橋接",
      /const ([a-zA-Z_$][\w$]*)=\{getItem\(t\)\{const e=([a-zA-Z_$][\w$]*)\(t\);return e===null\?\(isProgressKey\(t\)\?progressStorage:localStorage\)\.getItem\(saveKey\(t\)\):/,
      (_, h1Var, M0Var) =>
        `globalThis.__RO_MOD_PROGRESS_STORAGE=progressStorage;const ${h1Var}={getItem(t){const e=${M0Var}(t);return e===null?(isProgressKey(t)?progressStorage:localStorage).getItem(saveKey(t)):`
    )
  );
  out = results.at(-1).code;

  return { code: out, okCount: results.filter((r) => r.ok).length, total: results.length };
}

function patchOfficialLoginBundle(code) {
  let out = code;
  const results = [];

  // 1. 修復 Fork 官方登入模式（delegated）下 remoteFriends 每 1.5 秒無條件重讀全存檔造成 195ms 凍結的效能問題
  //    對齊官方主站 standalone-friend-network.js，加入 (token, place, ref) 快取判斷，未切換場景／角色時直接 return
  results.push(
    applyReplace(
      out,
      "Fork 官方登入好友同步場景快取（防每 1.5 秒凍結）",
      /function remoteFriends\(social,\s*\{game,\s*lease,\s*onParty,\s*show,\s*error\}\)\s*\{\s*let stopped = false,\s*last,\s*pending;\s*const jobs = \[\.\.\.game\.jobs\(\)\];\s*async function sync\(\)\s*\{\s*if \(stopped \|\| !lease\(\)\) return;\s*if \(pending\) return pending;\s*const \{place,read\} = game\.scene\(\);\s*const hero = read\(\);\s*const scene = \{place,name:hero\?\.name,look:game\.appearance\(hero\),profile:hero \? game\.profile\(hero\) : null\};\s*const key = JSON\.stringify\(\[lease\(\),scene\]\);\s*if \(key === last\) return;\s*pending = social\("scene",\{scene,jobs\}\)\.then\(ok => \{ if \(ok\) last = key; \}\)\s*\.finally\(\(\) => \{ pending = null; \}\);\s*return pending;\s*\}/,
      () => `function remoteFriends(social, {game, lease, onParty, show, error}) {
  let stopped = false, last, lastScene, pending;
  const jobs = [...game.jobs()];
  async function sync() {
    const token = lease();
    if (stopped || !token) return;
    if (pending) return pending;
    const {place,ref,read} = game.scene();
    if (lastScene && lastScene.token === token && lastScene.place === place && lastScene.ref === ref) return;
    const hero = read();
    const scene = {place,name:hero?.name,look:game.appearance(hero),profile:hero ? game.profile(hero) : null};
    const key = JSON.stringify([token,scene]);
    if (key === last) { lastScene = {token,place,ref}; return; }
    pending = social("scene",{scene,jobs}).then(ok => { if (ok) { last = key; lastScene = {token,place,ref}; } })
      .finally(() => { pending = null; });
    return pending;
  }`
    )
  );
  out = results.at(-1).code;

  return { code: out, okCount: results.filter((r) => r.ok).length, total: results.length };
}

function patchWorldBossBundle(code) {
  let out = code;
  const results = [];

  // 1. 修復原版 2.14.1 帳號 pid 寫入與讀取 key 不一致（寫裸 localStorage、讀 saveKey(PLAYER_KEY)）導致打完回去看特殊副本頁討伐點顯示 0
  results.push(
    applyReplace(
      out,
      "世界王／副本王：同步 access.pid 至雲端帳號 saveKey",
      /try \{ localStorage\.setItem\(PLAYER_KEY, JSON\.stringify\(\{pid\}\)\); \} catch \{\}/,
      `try { const __wbRaw = JSON.stringify({pid}); localStorage.setItem(PLAYER_KEY, __wbRaw); const __wbSk = globalThis.__RO_MOD_BRIDGE?.saveKey?.(PLAYER_KEY); if (__wbSk && __wbSk !== PLAYER_KEY) localStorage.setItem(__wbSk, __wbRaw); } catch {}`
    )
  );
  out = results.at(-1).code;

  // 2. 讀取 worldBossPlayerId(ds) 時，若裸 localStorage 已有伺服器簽發的 32 碼 access.pid，優先同步回帳號存檔 key，立即修正歷史查詢顯示
  results.push(
    applyReplace(
      out,
      "世界王／副本王：查詢優先對齊伺服器 access.pid",
      /export function worldBossPlayerId\(storage = globalThis\.localStorage, random = globalThis\.crypto\) \{\s*try \{\s*const saved = JSON\.parse\(storage\.getItem\(PLAYER_KEY\) \?\? "null"\);\s*if \(typeof saved\?\.pid === "string" && \/\^\[A-Za-z0-9_-\]\{16,40\}\$\/\.test\(saved\.pid\)\) return saved\.pid;\s*\} catch \{\}/,
      `export function worldBossPlayerId(storage = globalThis.localStorage, random = globalThis.crypto) {
  try {
    const rawSaved = JSON.parse(globalThis.localStorage?.getItem(PLAYER_KEY) ?? "null");
    const saved = JSON.parse(storage.getItem(PLAYER_KEY) ?? "null");
    if (typeof rawSaved?.pid === "string" && /^[A-Za-z0-9_-]{32}$/.test(rawSaved.pid) && rawSaved.pid !== saved?.pid) {
      try { storage.setItem(PLAYER_KEY, JSON.stringify({ pid: rawSaved.pid })); } catch {}
      return rawSaved.pid;
    }
    if (typeof saved?.pid === "string" && /^[A-Za-z0-9_-]{16,40}$/.test(saved.pid)) return saved.pid;
  } catch {}`
    )
  );
  out = results.at(-1).code;

  // 3. 特殊副本頁排行榜由前 5 名擴充顯示至前 10 名（伺服器原本就回傳前 10 名），方便直接看清前 10 落差
  results.push(
    applyReplace(
      out,
      "世界王／副本王：排行榜顯示擴為前 10 名",
      /event\.top\.slice\(0, 5\)/,
      `event.top.slice(0, 10)`
    )
  );
  out = results.at(-1).code;

  return { code: out, okCount: results.filter((r) => r.ok).length, total: results.length };
}

export function applyLocalMod(destination, { root = process.cwd(), rerenderSw = true } = {}) {
  const buildDir = join(destination, "build");
  if (!existsSync(buildDir)) throw new Error(`Missing build directory in ${destination}`);

  // 複製獨立面板檔 local-mod.js 到暫存發布目錄
  const panelSource = fileURLToPath(new URL("./local-mod-panel.js", import.meta.url));
  writeFileSync(join(destination, "local-mod.js"), readFileSync(panelSource, "utf8"), "utf8");

  // 注入 index.html（在 main module 之前載入）
  const htmlPath = join(destination, "index.html");
  let html = readFileSync(htmlPath, "utf8");
  if (!html.includes('src="./local-mod.js"')) {
    const injected = html.replace(
      /(<script\s+type="module"[^>]*src="\.\/build\/main-[^"]+\.js"[^>]*><\/script>)/,
      `<script src="./local-mod.js"></script>\n    $1`
    );
    if (injected === html) {
      console.warn("[local-mod] 警告：index.html 未找到 main module 標籤，改插在 </head> 前");
      html = html.replace("</head>", `    <script src="./local-mod.js"></script>\n  </head>`);
    } else {
      html = injected;
    }
    writeFileSync(htmlPath, html, "utf8");
  }

  // 對 build/main-*.js 與 build/soul_linker-*.js 套用特徵補丁
  const buildFiles = readdirSync(buildDir);
  const mainFile = buildFiles.find((f) => /^main-.*\.js$/.test(f));
  const soulFile = buildFiles.find((f) => /^soul_linker-.*\.js$/.test(f));

  if (mainFile) {
    const p = join(buildDir, mainFile);
    const res = patchMainBundle(readFileSync(p, "utf8"));
    writeFileSync(p, res.code, "utf8");
    console.log(`[local-mod] ${mainFile} 完成 ${res.okCount}/${res.total} 項補丁`);
  } else {
    console.warn("[local-mod] 警告：找不到 build/main-*.js");
  }

  if (soulFile) {
    const p = join(buildDir, soulFile);
    const res = patchSoulLinkerBundle(readFileSync(p, "utf8"));
    writeFileSync(p, res.code, "utf8");
    console.log(`[local-mod] ${soulFile} 完成 ${res.okCount}/${res.total} 項補丁`);
  } else {
    console.warn("[local-mod] 警告：找不到 build/soul_linker-*.js");
  }

  // 對 official-login.js 套用 Fork 專用效能修復（避免每 1.5 秒重讀全存檔導致畫面頓挫）
  const officialLoginPath = join(destination, "official-login.js");
  if (existsSync(officialLoginPath)) {
    const res = patchOfficialLoginBundle(readFileSync(officialLoginPath, "utf8"));
    writeFileSync(officialLoginPath, res.code, "utf8");
    console.log(`[local-mod] official-login.js 完成 ${res.okCount}/${res.total} 項補丁`);
  }

  // 對 standalone-world-boss.js 套用討伐點 access.pid 同步修復與前 10 名排行顯示
  const worldBossPath = join(destination, "standalone-world-boss.js");
  if (existsSync(worldBossPath)) {
    const res = patchWorldBossBundle(readFileSync(worldBossPath, "utf8"));
    writeFileSync(worldBossPath, res.code, "utf8");
    console.log(`[local-mod] standalone-world-boss.js 完成 ${res.okCount}/${res.total} 項補丁`);
  }

  // 重新渲染 sw.js 快取清單（先還原原始含 placeholder 的 sw.js）
  if (rerenderSw) {
    const srcSw = join(root, GAME_DIRECTORY, "sw.js");
    if (existsSync(srcSw)) {
      copyFileSync(srcSw, join(destination, "sw.js"));
      writeFileSync(join(destination, "sw.js"), renderWorker(destination));
      console.log("[local-mod] 已重新更新 sw.js 離線快取版本");
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const destination = process.argv[2] ?? join(process.env.RUNNER_TEMP ?? ".", "pages");
    applyLocalMod(destination);
  } catch (error) {
    console.error("[local-mod] 執行失敗：", error.message);
    process.exitCode = 1;
  }
}
