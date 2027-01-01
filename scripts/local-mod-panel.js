(() => {
  const MOD_KEY = "ro-survivors.local-mod.cfg.v1";
  const AUTO_KEY = "ro-survivors.local-mod.auto.v1";
  const FARM_KEY = "ro-survivors.local-mod.farm.v1";
  const GUARD_KEY = "ro-survivors.local-mod.guard.v1";
  const FAB_POS_KEY = "ro-survivors.local-mod.fab.v1";
  const DPS_POS_KEY = "ro-survivors.local-mod.dps.pos.v1";
  const GW_HUD_POS_KEY = "ro-survivors.local-mod.gw-hud.pos.v1";
  const REPORTS_KEY = "ro-survivors.local-mod.dps-reports.v1";
  const BACKUP_KEY = "ro-survivors.local-mod.last-backup.v1";
  const CHARS_KEY = "ro-survivors.characters.v1";
  const ACCOUNT_KEY = "ro-survivors.account.v1";
  const PETS_KEY = "ro-survivors.pets.v1";
  const ACH_KEY = "ro-survivors.achievements.v1";
  const COS_KEY = "ro-survivors.cosmetics.v1";
  const STAT_KEYS = ["str", "agi", "vit", "int", "dex", "luk"];
  const MATERIALS_META = [
    { id: 1010, name: "鈽岩石 (Phracon)" },
    { id: 1011, name: "強化武器金屬-級數一 (Emveretarcon)" },
    { id: 984, name: "神之金屬 (Oridecon)" },
    { id: 985, name: "鋁 (Elunium)" },
    { id: 7620, name: "濃縮神之金屬 (Enriched Oridecon)" },
    { id: 7619, name: "濃縮鋁 (Enriched Elunium)" },
    { id: 7555, name: "節慶線香 (Incense)" },
    { id: 7219, name: "許願襪 (Wish Stocking · 聖誕必出卡崙)" },
    { id: 6499, name: "御守平安符 (Shrine Amulet · 跨年必出元靈武士)" },
  ];
  const SEASON_BALLS_META = [
    { id: 25761, name: "節慶扭蛋 (Festival Ball)" },
    { id: 25764, name: "白素貞扭蛋 (White Lady Ball)" },
    { id: 25759, name: "蛇王扭蛋 (Evil Snake Lord Ball)" },
    { id: 12355, name: "聖誕節禮物 (Christmas Gift · 小王卡/造型)" },
    { id: 22685, name: "冰暴騎士的禮物 (Stormy Knight's Gift)" },
    { id: 7036, name: "卡崙之牙 (Garm's Fang · 卡崙卡/造型)" },
    { id: 14712, name: "願望轉蛋 (Wish Capsule · 跨年小王卡/造型)" },
    { id: 14408, name: "元旦轉蛋 (New Year Capsule · 火鳥卡/造型)" },
    { id: 22891, name: "封印轉蛋 (Sealed Capsule · 元靈武士卡/造型)" },
  ];
  const EQUIP_SLOTS = [
    { id: "weapon", label: "武器", gear: "weapon" },
    { id: "shield", label: "盾牌", gear: "shield" },
    { id: "armor", label: "盔甲", gear: "armor" },
    { id: "head_top", label: "頭上", gear: "head_top" },
    { id: "head_mid", label: "頭中", gear: "head_mid" },
    { id: "head_low", label: "頭下", gear: "head_low" },
    { id: "garment", label: "披肩", gear: "garment" },
    { id: "shoes", label: "鞋子", gear: "shoes" },
    { id: "acc1", label: "飾品 1", gear: "acc" },
    { id: "acc2", label: "飾品 2", gear: "acc" },
  ];
  const SPAWN_SLOTS = [
    { id: "weapon", label: "武器" },
    { id: "shield", label: "盾牌" },
    { id: "armor", label: "盔甲" },
    { id: "head_top", label: "頭上" },
    { id: "head_mid", label: "頭中" },
    { id: "head_low", label: "頭下" },
    { id: "garment", label: "披肩" },
    { id: "shoes", label: "鞋子" },
    { id: "acc", label: "飾品" },
  ];
  const SPAWN_SLOT_LABEL = Object.fromEntries(SPAWN_SLOTS.map((s) => [s.id, s.label]));
  const WTYPE_LABELS = {
    "활": "弓", "권총": "手槍", "라이플": "來福槍", "샷건": "霰彈槍", "수리검": "風魔手裡劍",
    "롯드": "法杖", "검": "單手劍", "양손검": "雙手劍", "창": "單手矛", "양손창": "雙手矛",
    "양손도끼": "雙手斧", "단검": "短劍", "클럽": "鈍器", "도끼": "單手斧", "카타르": "拳刃",
    "너클": "拳套", "책": "書本", "악기": "樂器", "채찍": "鞭子",
  };
  const QUALITIES = [
    { id: 0, name: "普通", color: "#cbd5e1" },
    { id: 1, name: "優良", color: "#4ade80" },
    { id: 2, name: "稀有", color: "#60a5fa" },
    { id: 3, name: "史詩", color: "#c084fc" },
    { id: 4, name: "傳說", color: "#fbbf24" },
    { id: 5, name: "聖物 (Relic)", color: "#f472b6" },
  ];
  const AFFIX_META = [
    { stat: "str", label: "STR 力量", pct: false, step: 1, def: 5 },
    { stat: "agi", label: "AGI 敏捷", pct: false, step: 1, def: 5 },
    { stat: "vit", label: "VIT 體質", pct: false, step: 1, def: 5 },
    { stat: "int", label: "INT 智力", pct: false, step: 1, def: 5 },
    { stat: "dex", label: "DEX 靈巧", pct: false, step: 1, def: 5 },
    { stat: "luk", label: "LUK 幸運", pct: false, step: 1, def: 5 },
    { stat: "crit", label: "暴擊率 (%)", pct: true, step: 1, def: 10 },
    { stat: "pierce", label: "穿透機率 (%)", pct: true, step: 1, def: 10 },
    { stat: "cd", label: "急速／冷卻縮減 (%)", pct: true, step: 1, def: 10 },
    { stat: "area", label: "技能範圍 (%)", pct: true, step: 1, def: 10 },
    { stat: "hp", label: "最大 HP", pct: false, step: 10, def: 100 },
    { stat: "armor", label: "護甲 (Armor)", pct: false, step: 1, def: 5 },
    { stat: "spd", label: "移動速度 (%)", pct: true, step: 1, def: 10 },
    { stat: "flee", label: "閃避率 (%)", pct: true, step: 1, def: 10 },
    { stat: "discovery", label: "尋寶率 (%)", pct: true, step: 1, def: 20 },
    { stat: "dmg", label: "全傷害加成 (%)", pct: true, step: 1, def: 15 },
    { stat: "cast", label: "詠唱速度 (%)", pct: true, step: 1, def: 15 },
    { stat: "regen", label: "HP 回血／秒", pct: false, step: 0.5, def: 5 },
    { stat: "pickup", label: "拾取範圍 (%)", pct: true, step: 5, def: 30 },
    { stat: "exp", label: "經驗值加成 (%)", pct: true, step: 5, def: 20 },
    { stat: "zeny", label: "金幣加成 (%)", pct: true, step: 5, def: 20 },
    { stat: "basic", label: "普通攻擊傷害 (%)", pct: true, step: 1, def: 20 },
    { stat: "skill", label: "指定技能傷害 (%)", pct: true, step: 1, def: 20 },
  ];
  const AFFIX_BY_STAT = Object.fromEntries(AFFIX_META.map((a) => [a.stat, a]));
  const JEWEL_COLOR_LABELS = { g: "綠 (全部位六維)", r: "紅 (武器/盾 技能傷)", y: "黃 (飾品 技能強化)", o: "橘 (頭飾 輸出)", b: "藍 (防具/披肩/鞋 防禦)" };
  const CARD_SLOT_META = [
    { id: "weapon",    label: "武器" },
    { id: "shield",    label: "盾牌" },
    { id: "armor",     label: "盔甲" },
    { id: "headgear",  label: "頭飾" },
    { id: "garment",   label: "披肩" },
    { id: "shoes",     label: "鞋子" },
    { id: "accessory", label: "飾品" },
  ];
  const CARD_SLOT_LABEL = Object.fromEntries(CARD_SLOT_META.map((s) => [s.id, s.label]));
  const ASPECT_DEFAULT_ORDER = ["targets", "count", "area", "duration", "pierce", "effect", "speed", "reach", "cd", "dmg"];
  const ASPECT_META = {
    targets:  { label: "+1 目標",       capped: true },
    count:    { label: "+1 投射物/數量", capped: true },
    area:     { label: "範圍",          capped: true },
    duration: { label: "持續時間",      capped: true },
    pierce:   { label: "穿透",          capped: true },
    effect:   { label: "特殊效果",      capped: true },
    speed:    { label: "攻速/投射速度", capped: true },
    reach:    { label: "射程",          capped: true },
    cd:       { label: "冷卻縮減",      capped: false },
    dmg:      { label: "傷害",          capped: false },
  };
  const CHEST_SLOT_META = [
    { id: "potion",   label: "藥水 (Potion)" },
    { id: "deity",    label: "神器 (Artefacto)" },
    { id: "elixir",   label: "秘藥 (Elixir)" },
    { id: "blessing", label: "祝福 (Blessing)" },
    { id: "dish",     label: "料理 (Dish)" },
  ];
  const CHEST_SLOT_BY_ID = Object.fromEntries(CHEST_SLOT_META.map((m) => [m.id, m]));
  const DEFAULT_CHEST_ORDER = CHEST_SLOT_META.map((m) => m.id);
  const ARTIFACT_LABELS = {
    g_war:         "戰爭神器 · 傷害 / 暴擊率",
    g_executioner: "處決者神器 · 暴擊率 / 暴擊傷害",
    g_binding:     "束縛神器 · 範圍 / 傷害",
    g_might:       "力量神器 · STR / 雙重詠唱",
    g_thought:     "思想神器 · INT / 詠唱急速",
    g_memory:      "記憶神器 · DEX / 穿透機率",
    g_torment:     "折磨神器 · 持續傷害 / 傷害",
    g_bulwark:     "壁壘神器 · 護甲 / 最大 HP",
    g_life:        "生命神器 · 回血 / 最大 HP",
    g_wind:        "疾風神器 · 跑速 / 迴避",
    g_trickery:    "詭計神器 · 迴避 / 閃避增傷",
    g_avarice:     "貪婪神器 · 金幣 / 發現率",
    g_wisdom:      "智慧神器 · 經驗值 / 發現率",
  };

  const DEFAULT_CFG = {
    infReroll: false,
    cardRarityMode: "normal",
    chestGold: false,
    dmgMult: 1,
    defMult: 1,
    hpMult: 1,
    baseExpMult: 1,
    jobExpMult: 1,
    gearDropMult: 1,
    cardDropMult: 1,
    unlockAllStages: false,
    globalBonusStat: 0,
    globalBonusTalent: 0,
    fabMode: "hide",
    padHotkey: "l3r3",
    showDpsHud: false,
  };

  function clampNum(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function loadCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(MOD_KEY) || "null");
      if (!raw || typeof raw !== "object") return { ...DEFAULT_CFG };
      const mode = raw.cardRarityMode === "epic" || raw.cardRarityMode === "gold" || raw.cardRarityMode === "plus1" ? raw.cardRarityMode : "normal";
      return {
        infReroll: !!raw.infReroll,
        cardRarityMode: mode,
        chestGold: !!raw.chestGold,
        dmgMult: clampNum(raw.dmgMult, 0.1, 1000, 1),
        defMult: clampNum(raw.defMult, 0.1, 1000, 1),
        hpMult: clampNum(raw.hpMult, 0.1, 1000, 1),
        baseExpMult: clampNum(raw.baseExpMult, 0.1, 1000, 1),
        jobExpMult: clampNum(raw.jobExpMult, 0.1, 1000, 1),
        gearDropMult: clampNum(raw.gearDropMult, 0.1, 1000, 1),
        cardDropMult: clampNum(raw.cardDropMult, 0.1, 1000, 1),
        unlockAllStages: !!raw.unlockAllStages,
        globalBonusStat: Math.floor(clampNum(raw.globalBonusStat, 0, 99999, 0)),
        globalBonusTalent: Math.floor(clampNum(raw.globalBonusTalent, 0, 9999, 0)),
        fabMode: raw.fabMode === "show" || raw.fabMode === "auto" ? raw.fabMode : "hide",
        padHotkey: raw.padHotkey === "lbview" || raw.padHotkey === "off" ? raw.padHotkey : "l3r3",
        showDpsHud: !!raw.showDpsHud,
      };
    } catch {
      return { ...DEFAULT_CFG };
    }
  }

  function saveCfg(next) {
    cfg = { ...DEFAULT_CFG, ...next };
    try {
      localStorage.setItem(MOD_KEY, JSON.stringify(cfg));
    } catch {}
    return cfg;
  }

  const PROGRESS_KEYS = new Set([CHARS_KEY, ACCOUNT_KEY, PETS_KEY, ACH_KEY, COS_KEY]);
  const CHAR_KEY_RE = /^ro-survivors\.(?:run|stages-seen)\.v1\.[\w-]{1,40}$/;

  function isGameProgressKey(key) {
    return PROGRESS_KEYS.has(key) || CHAR_KEY_RE.test(key);
  }

  function getProgressStore() {
    const ps = globalThis.__RO_MOD_PROGRESS_STORAGE;
    if (ps && typeof ps.getItem === "function" && typeof ps.setItem === "function") return ps;
    return localStorage;
  }

  function listProgressStoreKeys() {
    const store = getProgressStore();
    if (typeof store.keys === "function") {
      try { return [...store.keys()]; } catch {}
    }
    const out = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) out.push(k);
    }
    return out;
  }

  async function flushProgressStore() {
    const ps = globalThis.__RO_MOD_PROGRESS_STORAGE;
    if (ps && typeof ps.flush === "function") {
      try { await ps.flush(); } catch {}
    }
  }

  function getSavePrefix() {
    const fn = globalThis.__RO_MOD_BRIDGE?.saveKey;
    if (typeof fn !== "function") return "";
    try {
      const mapped = fn(CHARS_KEY);
      if (typeof mapped === "string" && mapped.endsWith(CHARS_KEY)) {
        return mapped.slice(0, mapped.length - CHARS_KEY.length);
      }
    } catch {}
    return "";
  }

  function isCloudSlotActive() {
    const pref = getSavePrefix();
    return !!pref && !pref.endsWith(":guest:");
  }

  function resolveStorageKey(key) {
    if (isGameProgressKey(key)) {
      const fn = globalThis.__RO_MOD_BRIDGE?.saveKey;
      if (typeof fn === "function") {
        try {
          const mapped = fn(key);
          if (typeof mapped === "string" && mapped) return mapped;
        } catch {}
      }
    }
    return key;
  }

  function getBackupStorageKey() {
    const pref = getSavePrefix();
    return pref ? BACKUP_KEY + ":" + pref : BACKUP_KEY;
  }

  function readJson(key, fallback) {
    try {
      const s = isGameProgressKey(key)
        ? getProgressStore().getItem(resolveStorageKey(key))
        : localStorage.getItem(key);
      return s ? JSON.parse(s) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeSaveJson(key, value) {
    if (isGameProgressKey(key)) {
      getProgressStore().setItem(resolveStorageKey(key), JSON.stringify(value));
    } else {
      localStorage.setItem(resolveStorageKey(key), JSON.stringify(value));
    }
  }

  function statCostTo(val) {
    let total = 0;
    const target = Math.max(1, Math.min(99, Math.floor(Number(val) || 1)));
    for (let a = 1; a < target; a++) total += Math.floor((a - 1) / 10) + 2;
    return total;
  }

  function levelBaseStatBudget(lv) {
    let total = 48;
    const target = Math.max(1, Math.floor(Number(lv) || 1));
    for (let a = 1; a < target; a++) total += Math.floor(a / 5) + 3;
    return total;
  }

  function readMaxCharBonus() {
    const chars = readJson(CHARS_KEY, []);
    let maxStat = 0;
    let maxTalent = 0;
    if (Array.isArray(chars)) {
      for (const ch of chars) {
        if (!ch || typeof ch !== "object") continue;
        const bs = Math.floor(Number(ch._modBonusStat) || 0);
        const bt = Math.floor(Number(ch._modBonusTalent) || 0);
        if (bs > maxStat) maxStat = bs;
        if (bt > maxTalent) maxTalent = bt;
      }
    }
    return { maxStat, maxTalent };
  }

  let cfg = loadCfg();
  let activeChar = null;
  let runChar = null;
  let loggedInCharId = "";
  let activeGame = null;
  const LAST_CHAR_SESSION_KEY = "ro-survivors.local-mod.last-char.v1";

  function getPreferredCharId(chars) {
    if (!Array.isArray(chars) || !chars.length) return "";
    if (loggedInCharId && chars.some((c) => c.id === loggedInCharId)) return loggedInCharId;
    if (runChar && runChar.id && chars.some((c) => c.id === runChar.id)) return runChar.id;
    try {
      const last = sessionStorage.getItem(LAST_CHAR_SESSION_KEY) || "";
      if (last && chars.some((c) => c.id === last)) return last;
    } catch {}
    return chars[0].id;
  }

  function syncSelectedCharToLoggedIn() {
    const chars = readJson(CHARS_KEY, []);
    if (!Array.isArray(chars) || !chars.length) return;
    const liveId = (loggedInCharId && chars.some((c) => c.id === loggedInCharId))
      ? loggedInCharId
      : (runChar && runChar.id && chars.some((c) => c.id === runChar.id) ? runChar.id : "");
    const targetId = liveId || (!selectedCharId || !chars.some((c) => c.id === selectedCharId) ? getPreferredCharId(chars) : selectedCharId);
    if (targetId && targetId !== selectedCharId) {
      selectedCharId = targetId;
      gearDraftUid = "";
      gearDraft = null;
      expandedAutoSkill = "";
    }
  }
  let expandedAutoSkill = "";
  let autoEditMode = "pve";
  let cachedPlanKey = "";
  let cachedPlanObj = null;
  let cachedEffectiveMode = null;
  const skillAspectsCache = new Map();

  function invalidateAutoCache() {
    cachedPlanKey = "";
    cachedPlanObj = null;
    cachedEffectiveMode = null;
  }

  function autoStoreKeyFor(charId, mode) {
    if (!charId) return "";
    return mode === "gw" ? "gw:" + charId : charId;
  }

  // ---------- 自動選卡方案存取與角色技能／寶箱讀取 ----------
  function loadAutoStore() {
    const raw = readJson(AUTO_KEY, {});
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  }

  function saveAutoPlan(charId, plan, mode = "pve") {
    const key = autoStoreKeyFor(charId, mode);
    if (!key) return;
    const store = loadAutoStore();
    store[key] = plan;
    try {
      localStorage.setItem(AUTO_KEY, JSON.stringify(store));
    } catch {}
    invalidateAutoCache();
  }

  function defaultChestPlan() {
    return {
      potion:   { item: "", max: 0 },
      elixir:   { item: "", max: 0 },
      blessing: { item: "", max: 0 },
      dish:     { item: "", max: 0 },
      deity:    { item: "", max: 0 },
    };
  }

  function getSkillLegalAspects(skillId) {
    if (skillAspectsCache.has(skillId)) return [...skillAspectsCache.get(skillId)];
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const def = bridge && bridge.skills ? bridge.skills[skillId] : null;
    if (!def || def.kind === "passive") {
      skillAspectsCache.set(skillId, []);
      return [];
    }
    let list = [];
    if (typeof def.create === "function") {
      try {
        const inst = def.create();
        const raw = typeof inst.upgradeAspects === "function" ? inst.upgradeAspects() : [];
        const canCount = typeof inst.countLeft === "function" ? inst.countLeft() > 0 : true;
        list = raw.filter((a) => !(a === "count" && !canCount));
        if (Array.isArray(inst.effects) && inst.effects.length > 0 && !list.includes("effect")) {
          list.push("effect");
        }
      } catch {}
    }
    if (!list.length) {
      const gu = bridge && bridge.skillTypes ? bridge.skillTypes : null;
      if (gu && def.type && gu[def.type] && Array.isArray(gu[def.type].aspects)) {
        list = [...gu[def.type].aspects];
      }
    }
    const ordered = ASPECT_DEFAULT_ORDER.filter((a) => list.includes(a));
    for (const a of list) if (!ordered.includes(a)) ordered.push(a);
    skillAspectsCache.set(skillId, ordered);
    return [...ordered];
  }

  function getEffectiveCharJob(ch) {
    if (!ch) return "";
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (ch.promotion && ch.promotion !== ch.job && bridge && typeof bridge.jobChain === "function") {
      try {
        const chain = bridge.jobChain(ch.promotion);
        if (Array.isArray(chain) && chain.includes(ch.job) && chain.length >= 2) return ch.promotion;
      } catch {}
    }
    return ch.job || "";
  }

  function buildCharSkillCatalog(ch, isGw = false) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!ch || !bridge || !bridge.skills) return { items: [], maxActive: 4, wtype: "" };
    const effJob = getEffectiveCharJob(ch);
    const acc = readJson(ACCOUNT_KEY, { inventory: [] });
    const charWithInv = { ...ch, job: effJob, inventory: Array.isArray(ch.inventory) ? ch.inventory : (Array.isArray(acc.inventory) ? acc.inventory : []) };
    let ld = null;
    try {
      if (typeof bridge.loadout === "function") ld = bridge.loadout(charWithInv);
    } catch {}
    const wtype = ld && ld.weapon ? (ld.weapon.wtype || "") : "";
    const hasShield = !!(ld && ld.shield);
    const jobs = typeof bridge.jobChain === "function" ? bridge.jobChain(effJob) : [effJob];
    let learned = ld && Array.isArray(ld.learned) ? [...ld.learned] : [];
    if (isGw && bridge.talents) {
      // 公會戰可自由重配天賦與雙專精，因此列出該職業全分支可學技能供勾選排優先序
      for (const tdef of Object.values(bridge.talents)) {
        if (tdef && jobs.includes(tdef.job) && tdef.learn && !learned.includes(tdef.learn)) {
          learned.push(tdef.learn);
        }
      }
    } else if (!learned.length && ch.talents && bridge.talents) {
      learned = [];
      for (const [tid, lv] of Object.entries(ch.talents)) {
        const tdef = bridge.talents[tid];
        if (tdef && lv > 0 && jobs.includes(tdef.job) && tdef.learn) learned.push(tdef.learn);
      }
    }
    let isInfused = false;
    if (ld && typeof ld.applyStats === "function") {
      try {
        const probe = { infuse: 0, ext: {}, str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1, atk: 0, matk: 0, def: 0, hit: {} };
        ld.applyStats(probe);
        if (probe.infuse) isInfused = true;
      } catch {}
    }
    if (!isInfused && ch.talents && bridge.talents) {
      const jobs = typeof bridge.jobChain === "function" ? bridge.jobChain(effJob) : [effJob];
      for (const [tid, lv] of Object.entries(ch.talents)) {
        const tdef = bridge.talents[tid];
        if (!tdef || !(lv > 0) || !jobs.includes(tdef.job) || typeof tdef.stat !== "function") continue;
        try {
          const probe = { infuse: 0, ext: {} };
          tdef.stat(probe, lv);
          if (probe.infuse) { isInfused = true; break; }
        } catch {}
      }
    }
    const rawBasicId = typeof bridge.basicForWtype === "function" ? bridge.basicForWtype(wtype || void 0) : "";
    const rawBasicDef = rawBasicId && bridge.skills ? bridge.skills[rawBasicId] : null;
    const isMeleeBasic = !!(rawBasicDef && Array.isArray(rawBasicDef.tags) && rawBasicDef.tags.includes("melee"));
    const basicId = isInfused ? (isMeleeBasic ? "atk_infused_melee" : "atk_infused") : rawBasicId;
    const seen = new Set();
    const items = [];
    const pushSkill = (id, isBasic) => {
      if (!id || seen.has(id)) return;
      const def = bridge.skills[id];
      if (!def) return;
      if (!isBasic) {
        if (def.needsShield && !hasShield) return;
        if (Array.isArray(def.weapons) && def.weapons.length && !def.weapons.includes(wtype)) return;
      }
      seen.add(id);
      const isPassive = def.kind === "passive";
      items.push({
        id,
        name: def.name || id,
        isBasic: !!isBasic,
        isPassive,
        aspects: isPassive ? [] : getSkillLegalAspects(id),
      });
    };
    if (basicId) pushSkill(basicId, true);
    if (ld && Array.isArray(ld.starts)) {
      for (const st of ld.starts) if (st && st.skill) pushSkill(st.skill, false);
    }
    if (ld && Array.isArray(ld.advancedSkills)) {
      for (const sid of ld.advancedSkills) pushSkill(sid, false);
    }
    if (typeof bridge.classSkills === "function") {
      try {
        for (const entry of bridge.classSkills(effJob, learned)) {
          if (entry && entry.id) pushSkill(entry.id, false);
        }
      } catch {}
    }
    if (isGw && bridge.skills) {
      // 補齊公會戰可用的進階技能（如神官／騎士領主／十字刺客／神射手雙專精進階技）
      for (const sid of learned) {
        if (bridge.skills[sid]) pushSkill(sid, false);
      }
    }
    const jobRank = typeof bridge.jobChain === "function" ? bridge.jobChain(effJob).length : 1;
    return { items, maxActive: jobRank >= 2 ? 5 : 4, wtype };
  }

  function mergeAspects(saved, legal) {
    if (!legal.length) return [];
    const legalSet = new Set(legal);
    const out = [];
    if (Array.isArray(saved)) {
      for (const a of saved) if (legalSet.has(a) && !out.includes(a)) out.push(a);
    }
    for (const a of legal) if (!out.includes(a)) out.push(a);
    return out;
  }

  function getCharAutoPlan(ch, mode = "pve") {
    const isGw = mode === "gw";
    const store = loadAutoStore();
    const storeKey = ch && ch.id ? autoStoreKeyFor(ch.id, mode) : "";
    const raw = storeKey && store[storeKey] && typeof store[storeKey] === "object" ? store[storeKey] : {};
    const catalog = ch ? buildCharSkillCatalog(ch, isGw) : { items: [], maxActive: 4, wtype: "" };
    const catById = new Map(catalog.items.map((it) => [it.id, it]));
    const savedSkills = Array.isArray(raw.skills) ? raw.skills : [];
    const seen = new Set();
    const skills = [];
    for (const s of savedSkills) {
      if (!s || !s.id || seen.has(s.id)) continue;
      seen.add(s.id);
      const meta = catById.get(s.id);
      skills.push({
        id: s.id,
        enabled: !!s.enabled,
        aspects: meta ? mergeAspects(s.aspects, meta.aspects) : (Array.isArray(s.aspects) ? [...s.aspects] : []),
      });
    }
    // 新出現的普攻武器插到最前面並預設勾選，其餘新解鎖技能附在後面預設不勾
    for (const it of catalog.items) {
      if (seen.has(it.id)) continue;
      seen.add(it.id);
      const entry = { id: it.id, enabled: it.isBasic, aspects: [...it.aspects] };
      if (it.isBasic) skills.unshift(entry);
      else skills.push(entry);
    }
    const chests = defaultChestPlan();
    if (raw.chests && typeof raw.chests === "object") {
      for (const m of CHEST_SLOT_META) {
        const src = raw.chests[m.id];
        if (src && typeof src === "object") {
          chests[m.id] = {
            item: typeof src.item === "string" ? src.item : chests[m.id].item,
            max: Math.max(0, Math.min(99, Math.floor(Number(src.max) || 0))),
          };
        }
      }
    }
    const chestOrder = [];
    if (Array.isArray(raw.chestOrder)) {
      for (const sid of raw.chestOrder) {
        if (CHEST_SLOT_BY_ID[sid] && !chestOrder.includes(sid)) chestOrder.push(sid);
      }
    }
    for (const sid of DEFAULT_CHEST_ORDER) {
      if (!chestOrder.includes(sid)) chestOrder.push(sid);
    }
    return {
      enabled: !!raw.enabled,
      chestEnabled: !!raw.chestEnabled,
      autoDeity: raw.autoDeity !== false,
      autoReroll: raw.autoReroll !== false,
      autoSwitchGold: raw.autoSwitchGold !== false,
      skills,
      chests,
      chestOrder,
      _catalog: catalog,
    };
  }

  function stripPlanForSave(plan) {
    return {
      enabled: !!plan.enabled,
      chestEnabled: !!plan.chestEnabled,
      autoDeity: !!plan.autoDeity,
      autoReroll: !!plan.autoReroll,
      autoSwitchGold: !!plan.autoSwitchGold,
      skills: (plan.skills || []).map((s) => ({ id: s.id, enabled: !!s.enabled, aspects: Array.isArray(s.aspects) ? [...s.aspects] : [] })),
      chests: plan.chests || defaultChestPlan(),
      chestOrder: Array.isArray(plan.chestOrder) && plan.chestOrder.length ? [...plan.chestOrder] : [...DEFAULT_CHEST_ORDER],
    };
  }

  function isRealCharObj(ch) {
    return !!(ch && typeof ch === "object" && typeof ch.id === "string" && ch.id && ch.id !== "dev");
  }

  function resolveRealRunChar(chOverride) {
    if (isRealCharObj(chOverride)) return chOverride;
    const hintName = chOverride && typeof chOverride.name === "string" ? chOverride.name : "";
    // 一般副本無需反覆反序列化存檔：若非公會戰假角色（無 hintName），直接沿用已綁定的真實角色
    if (!hintName && isRealCharObj(runChar)) return runChar;
    const rawChars = readJson(CHARS_KEY, []);
    const chars = Array.isArray(rawChars) ? rawChars : [];
    if (!chars.length) return isRealCharObj(runChar) ? runChar : (isRealCharObj(activeChar) ? activeChar : null);
    if (loggedInCharId) {
      const hit = chars.find((c) => c && c.id === loggedInCharId);
      if (hit) return hit;
    }
    let lastCid = "";
    try { lastCid = sessionStorage.getItem(LAST_CHAR_SESSION_KEY) || ""; } catch {}
    if (hintName) {
      if (lastCid) {
        const lastHit = chars.find((c) => c && c.id === lastCid && c.name === hintName);
        if (lastHit) return lastHit;
      }
      const byName = chars.filter((c) => c && c.name === hintName);
      if (byName.length === 1) return byName[0];
      if (byName.length > 1) {
        const selHit = byName.find((c) => c.id === selectedCharId);
        if (selHit) return selHit;
        const jobHint = chOverride && (chOverride.promotion || chOverride.job);
        if (jobHint) {
          const jobHit = byName.find((c) => (c.promotion || c.job) === jobHint || c.job === jobHint);
          if (jobHit) return jobHit;
        }
        return byName[0];
      }
    }
    if (lastCid) {
      const hit = chars.find((c) => c && c.id === lastCid);
      if (hit) return hit;
    }
    if (isRealCharObj(runChar)) return runChar;
    if (isRealCharObj(activeChar)) return activeChar;
    if (selectedCharId) {
      const hit = chars.find((c) => c && c.id === selectedCharId);
      if (hit) return hit;
    }
    return chars[0] || null;
  }

  function getActiveRunPlan(chOverride, gameOverride) {
    const ch = resolveRealRunChar(chOverride);
    if (!ch || !ch.id) return null;
    const g = gameOverride || activeGame;
    const isGw = !!(g && g.guildWar);
    const cacheKey = (isGw ? "gw:" : "pve:") + ch.id;
    if (cachedPlanObj && cachedPlanKey === cacheKey) return cachedPlanObj;
    cachedPlanKey = cacheKey;
    if (isGw) {
      const gwPlan = getCharAutoPlan(ch, "gw");
      if (gwPlan.enabled || gwPlan.chestEnabled) {
        cachedPlanObj = gwPlan;
        return cachedPlanObj;
      }
    }
    cachedPlanObj = getCharAutoPlan(ch, "pve");
    return cachedPlanObj;
  }

  function getFreshSkillIdSet(q) {
    const set = new Set();
    if (q && typeof q.freshChoices === "function") {
      try {
        for (const c of q.freshChoices()) {
          if (c && c.id) set.add(c.id);
        }
      } catch {}
    }
    return set;
  }

  function isWeaponMissingPlus1(w, skillCfg, q) {
    if (!w || !skillCfg) return false;
    if (q && typeof q.coldClone === "function" && q.coldClone(w.id)) return false;
    const legal = typeof w.upgradeAspects === "function" ? w.upgradeAspects() : [];
    const banned = q && q.upBanned && typeof q.upBanned.get === "function" ? q.upBanned.get(w.id) : null;
    const up = w.up || {};
    if (legal.includes("count") && (!banned || !banned.has("count"))) {
      const left = typeof w.countLeft === "function" ? w.countLeft() : 0;
      if (left > 1e-9 && 10 - (up.count || 0) > 1e-9) return true;
    }
    if (legal.includes("targets") && (!banned || !banned.has("targets"))) {
      const tc = typeof w.targetCardCap === "function" ? w.targetCardCap() : null;
      const tmax = tc !== null && tc !== void 0 ? Math.min(tc, 4) : 4;
      if (tmax - (up.targets || 0) > 1e-9) return true;
    }
    return false;
  }

  function areCheckedPlus1Done(q, plan, freshIds) {
    if (!q || !plan) return false;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const catIds = new Set((plan._catalog && plan._catalog.items ? plan._catalog.items : []).map((i) => i.id));
    const enabled = plan.skills.filter((s) => s.enabled && (!catIds.size || catIds.has(s.id)));
    if (!enabled.length) return false;
    const learnedWeapons = new Map((q.weapons || []).map((w) => [w.id, w]));
    const availFresh = freshIds || getFreshSkillIdSet(q);
    for (const s of enabled) {
      if (q.banished && q.banished.has(s.id)) continue;
      const def = bridge && bridge.skills ? bridge.skills[s.id] : null;
      if (def && def.kind === "passive") continue;
      const w = learnedWeapons.get(s.id);
      if (!w) {
        // 只針對「真的還存在於遊戲可抽新技能池中」的已勾選主動技保留 plus1，避免因屬性附加替換或滿格造成誤判
        if (availFresh.has(s.id)) return false;
        continue;
      }
      if (isWeaponMissingPlus1(w, s, q)) return false;
    }
    return true;
  }

  function computeEffectiveRarityMode() {
    const plan = getActiveRunPlan();
    if (plan && plan.enabled && plan.autoSwitchGold && activeGame && !activeGame.endless) {
      return areCheckedPlus1Done(activeGame, plan) ? "gold" : "plus1";
    }
    return cfg.cardRarityMode || "normal";
  }

  function getEffectiveRarityMode() {
    if (cachedEffectiveMode !== null) return cachedEffectiveMode;
    cachedEffectiveMode = computeEffectiveRarityMode();
    return cachedEffectiveMode;
  }

  function scoreLevelCard(card, q, plan) {
    if (!card) return -999999;
    if (card.id === "potion") return 1;
    const enabledList = plan.skills.filter((s) => s.enabled);
    let sIdx = enabledList.findIndex((s) => s.id === card.id);
    if (sIdx < 0 && q && q.guildWar) {
      const isBasicFn = globalThis.__RO_MOD_BRIDGE?.isBasic;
      if (typeof isBasicFn === "function" && isBasicFn(card.id)) {
        sIdx = enabledList.findIndex((s) => isBasicFn(s.id));
      }
    }
    if (sIdx < 0) return -10000 + (card.rarity || 0) * 10;

    const skillCfg = enabledList[sIdx];
    const total = enabledList.length;
    const skillRankBonus = (total - sIdx) * 100;

    // 第 1 層：優先把勾選的新技能學齊
    if (card.isNew) return 1000000 + skillRankBonus;

    // 被動技能升級：放進終局階層，照技能優先順序與品質加權
    if (!card.upgrade) return 100000 + (total - sIdx) * 500 + (card.rarity || 0) * 20;

    const parts = Array.isArray(card.upgrade.parts) && card.upgrade.parts.length ? card.upgrade.parts : [card.upgrade];
    const aspectsOrder = Array.isArray(skillCfg.aspects) && skillCfg.aspects.length ? skillCfg.aspects : ASPECT_DEFAULT_ORDER;
    const maxA = aspectsOrder.length + 1;

    let hasPlus1 = false;
    let hasCapped = false;
    let bestPlus1Order = 0;
    let cappedSum = 0;
    let uncappedSum = 0;

    for (const p of parts) {
      const a = p && p.aspect ? p.aspect : "";
      const idx = aspectsOrder.indexOf(a);
      const weight = idx >= 0 ? (maxA - idx) : 1;
      if (a === "count" || a === "targets") {
        hasPlus1 = true;
        if (weight > bestPlus1Order) bestPlus1Order = weight;
      } else if (ASPECT_META[a] && ASPECT_META[a].capped) {
        hasCapped = true;
        cappedSum += weight * 60;
      } else {
        uncappedSum += weight * 30;
      }
    }

    // 第 2 層：+1 目標 / +1 投射物（最優先）
    if (hasPlus1) {
      return 500000 + skillRankBonus + bestPlus1Order * 200 + (card.rarity || 0) * 5;
    }
    // 第 3 層：該技能的有限上限詞條（範圍、持續時間、穿透、特效、攻速、射程）
    if (hasCapped) {
      return 250000 + skillRankBonus + cappedSum + uncappedSum + (card.rarity || 0) * 25;
    }
    // 第 4 層：所有有限詞條滿後的無上限終局詞條（傷害、冷卻）→ 依技能優先順序＋詞條順序無限疊加
    return 100000 + (total - sIdx) * 500 + uncappedSum + (card.rarity || 0) * 40 + (parts.length > 1 ? 80 : 0);
  }

  function pickBestCard(hand, q, plan) {
    let best = hand[0];
    let bestScore = -Infinity;
    for (const c of hand) {
      const sc = scoreLevelCard(c, q, plan);
      if (sc > bestScore) {
        bestScore = sc;
        best = c;
      }
    }
    return { best, bestScore };
  }

  function handleLevelUp(q, initialHand, ch, onDone) {
    activeGame = q;
    const isGw = !!(q && q.guildWar);
    const plan = getActiveRunPlan(ch, q);
    let hand = Array.isArray(initialHand) ? [...initialHand] : [];
    if (!hand.length) {
      if (q.state !== "levelup" && typeof onDone === "function") onDone();
      return;
    }
    if (!plan || !plan.enabled) {
      q.choose(hand[0]);
      if (q.state !== "levelup" && typeof onDone === "function") onDone();
      return;
    }

    // 公會戰為伺服器固定種子手牌，禁止呼叫 rerollDeck / rerollCard 以免手牌與伺服器不同步
    const canReroll = !isGw && !!(plan.autoReroll && cfg.infReroll);
    const freshIds = isGw ? new Set() : getFreshSkillIdSet(q);
    const plus1Pending = !isGw && plan.autoSwitchGold ? !areCheckedPlus1Done(q, plan, freshIds) : false;
    const enabledList = plan.skills.filter((s) => s.enabled);
    const hasUnlearnedChecked = !isGw && enabledList.some((s) => freshIds.has(s.id));

    // 重新同步當下品質模式（只算 1 次並快取，供本次重抽共用）
    cachedEffectiveMode = isGw ? "normal" : (plan.autoSwitchGold && !q.endless ? (plus1Pending ? "plus1" : "gold") : (cfg.cardRarityMode || "normal"));
    const wantGold = !isGw && cachedEffectiveMode === "gold";
    let { best, bestScore } = pickBestCard(hand, q, plan);

    if (canReroll && typeof q.rerollDeck === "function") {
      const MAX_TRIES = 6;
      let stagnant = 0;
      for (let tries = 0; tries < MAX_TRIES; tries++) {
        const needNew = hasUnlearnedChecked && bestScore < 1000000 && tries < 5;
        const needPlus1 = plus1Pending && !hasUnlearnedChecked && bestScore < 500000;
        const needChecked = bestScore < 0;
        const needGoldRefresh = wantGold && !best.isNew && best.id !== "potion" && (best.rarity || 0) < 4 && tries < 2;
        if (!needNew && !needPlus1 && !needChecked && !needGoldRefresh) break;
        const prevScore = bestScore;
        const next = q.rerollDeck(hand);
        if (!Array.isArray(next) || !next.length) break;
        hand = next;
        ({ best, bestScore } = pickBestCard(hand, q, plan));
        if (bestScore <= prevScore) {
          stagnant++;
          if (stagnant >= 2 && bestScore >= 0) break;
        } else {
          stagnant = 0;
        }
      }
      // 若選中的卡片正好是同時支援 targets & count 的武器（如弓），且玩家偏好其中一項，單張 reroll 試著切到最優先那項
      if (best && !best.isNew && best.upgrade && !best.upgrade.parts && typeof q.rerollCard === "function") {
        const skillCfg = enabledList.find((s) => s.id === best.id);
        const w = (q.weapons || []).find((x) => x.id === best.id);
        if (skillCfg && w && (best.upgrade.aspect === "count" || best.upgrade.aspect === "targets")) {
          const wantFirst = skillCfg.aspects.find((a) => a === "targets" || a === "count");
          if (wantFirst && best.upgrade.aspect !== wantFirst) {
            const alt = q.rerollCard(best);
            if (alt && scoreLevelCard(alt, q, plan) > bestScore) {
              best = alt;
            }
          }
        }
      }
    }

    q.choose(best || hand[0]);
    cachedEffectiveMode = null;
    if (q.state !== "levelup" && typeof onDone === "function") onDone();
  }

  function handleSkillDeity(q, candidates, onDone) {
    activeGame = q;
    const plan = getActiveRunPlan(null, q);
    const list = Array.isArray(candidates) && candidates.length ? candidates : (typeof q.skillDeitySkills === "function" ? q.skillDeitySkills() : []);
    if (!list.length) {
      if (q.state !== "levelup" && typeof onDone === "function") onDone();
      return;
    }
    let chosen = list[0];
    if (plan && Array.isArray(plan.skills)) {
      const enabledIds = plan.skills.filter((s) => s.enabled).map((s) => s.id);
      let found = enabledIds.find((id) => list.includes(id));
      if (!found && q && q.guildWar) {
        const isBasicFn = globalThis.__RO_MOD_BRIDGE?.isBasic;
        if (typeof isBasicFn === "function" && enabledIds.some((id) => isBasicFn(id))) {
          found = list.find((id) => isBasicFn(id));
        }
      }
      if (found) chosen = found;
    }
    q.chooseSkillDeity(chosen);
    if (q.state !== "levelup" && typeof onDone === "function") onDone();
  }

  function resolveAutoDeityTarget(q, plan) {
    if (!q || !plan) return "";
    const learned = new Set((q.slots || []).concat((q.weapons || []).map((w) => w.id)));
    const first = plan.skills.find((s) => s.enabled && learned.has(s.id));
    return first ? first.id : "";
  }

  function applyChestMaxBans(q, plan) {
    if (!q || !q.runItems || !q.runItems.slots || !plan || !plan.chests) return;
    for (const m of CHEST_SLOT_META) {
      const rule = plan.chests[m.id];
      if (!rule) continue;
      const cur = q.runItems.slots.get(m.id);
      if (cur && rule.max > 0 && Array.isArray(cur.vals) && cur.vals.length >= rule.max) {
        q.banishedItems && q.banishedItems.add(cur.item);
        q.focusedItems && q.focusedItems.delete(cur.item);
      }
    }
  }

  function scoreChestCard(card, q, plan) {
    if (!card || !plan || !plan.chests) return -1000;
    const rule = plan.chests[card.slot];
    const cur = q.runItems && q.runItems.slots ? q.runItems.slots.get(card.slot) : null;
    if (!rule) return 0;
    if (rule.item === "__ban__") return -5000;
    if (cur && rule.max > 0 && Array.isArray(cur.vals) && cur.vals.length >= rule.max) return -4000;

    const order = Array.isArray(plan.chestOrder) && plan.chestOrder.length ? plan.chestOrder : DEFAULT_CHEST_ORDER;
    const oIdx = order.indexOf(card.slot);
    const slotBonus = (oIdx >= 0 ? (order.length - oIdx) : 0) * 1000;

    let wantItem = rule.item;
    if (card.slot === "deity" && wantItem === "__auto__") {
      wantItem = resolveAutoDeityTarget(q, plan);
    }

    const isReplace = !!(cur && cur.item !== card.item);
    if (wantItem) {
      if (card.item === wantItem) {
        // 先收齊各目標類別的第 1 張（30000 層），全收齊後再依順序疊滿上限（10000 層）
        const notOwnedYet = !cur || cur.item !== wantItem;
        const tier = notOwnedYet ? 30000 : 10000;
        return tier + slotBonus + (card.quality || 0) * 50 - (cur && cur.vals ? cur.vals.length : 0);
      }
      // 不是目標物品：絕不覆蓋已經裝備的目標物品
      if (cur && cur.item === wantItem) return -6000;
      return isReplace ? -3000 : -1000 + (card.quality || 0) * 10;
    }

    // 設為「任意」：未拿過該部位先收集（20000 層），已有則依優先順序疊加（1000 層），絕不亂覆蓋
    if (isReplace) return -2000;
    return (!cur ? 20000 : 1000) + slotBonus + (card.quality || 0) * 50;
  }

  function getChestGoalState(q, plan) {
    if (!q || !plan || !plan.chests) return { hasUncollected: false, hasUnfilled: false };
    let hasUncollected = false;
    let hasUnfilled = false;
    const order = Array.isArray(plan.chestOrder) && plan.chestOrder.length ? plan.chestOrder : DEFAULT_CHEST_ORDER;
    for (const sid of order) {
      const rule = plan.chests[sid];
      if (!rule || rule.item === "__ban__") continue;
      if (sid === "deity" && rule.item === "__auto__" && !q.endless) continue;
      const cur = q.runItems && q.runItems.slots ? q.runItems.slots.get(sid) : null;
      let wantItem = rule.item;
      if (sid === "deity" && wantItem === "__auto__") wantItem = resolveAutoDeityTarget(q, plan);
      if (!cur || (wantItem && cur.item !== wantItem)) {
        hasUncollected = true;
        hasUnfilled = true;
      } else if (rule.max === 0 || (Array.isArray(cur.vals) && cur.vals.length < rule.max)) {
        hasUnfilled = true;
      }
    }
    return { hasUncollected, hasUnfilled };
  }

  function handleChest(q, initialHand, onDone) {
    activeGame = q;
    const isGw = !!(q && q.guildWar);
    const plan = getActiveRunPlan(null, q);
    let hand = Array.isArray(initialHand) ? [...initialHand] : [];
    if (!hand.length) {
      if (q.state !== "levelup" && typeof onDone === "function") onDone();
      return;
    }
    if (plan && plan.chestEnabled) {
      if (!isGw) applyChestMaxBans(q, plan);
      const pickBestChest = (cards) => {
        let best = null;
        let bestScore = -Infinity;
        for (const c of cards) {
          const sc = scoreChestCard(c, q, plan);
          if (sc > bestScore) {
            bestScore = sc;
            best = c;
          }
        }
        return { best, bestScore };
      };
      let { best, bestScore } = pickBestChest(hand);
      const goalState = isGw ? { hasUncollected: false, hasUnfilled: false } : getChestGoalState(q, plan);
      // 公會戰寶箱為伺服器固定種子且以物件參考核對 offer.cards.indexOf(card)，嚴禁重抽
      const canReroll = !isGw && !!(plan.autoReroll && cfg.infReroll && typeof q.rerollChest === "function");
      if (canReroll && goalState.hasUnfilled) {
        for (let tries = 0; tries < 10; tries++) {
          const wantCollect = goalState.hasUncollected && bestScore < 20000 && tries < 6;
          const wantAnyGoal = bestScore < 1000;
          if (!wantCollect && !wantAnyGoal) break;
          const next = q.rerollChest(hand);
          if (!Array.isArray(next) || !next.length) break;
          hand = next;
          ({ best, bestScore } = pickBestChest(hand));
        }
      }
      // 若命中理想目標（>=1000）直接選；否則 5 類全達上限或無命中，依原版自動邏輯隨機挑一張不覆蓋裝備的卡
      if (best && bestScore >= 1000) {
        q.chooseChest(best);
      } else {
        const safe = hand.filter((u) => {
          const cur = q.runItems && q.runItems.slots ? q.runItems.slots.get(u.slot) : null;
          return !cur || cur.item === u.item;
        });
        const pool = safe.length ? safe : hand;
        const focused = pool.find((u) => q.focusedItems && q.focusedItems.has(u.item));
        const fallback = focused || pool[Math.floor(Math.random() * pool.length)];
        q.chooseChest(fallback);
      }
      // 選完後再檢查一次是否剛好達上限，立刻補放逐
      if (!isGw) applyChestMaxBans(q, plan);
    } else {
      q.chooseChest(hand[0]);
    }
    if (q.state !== "levelup" && typeof onDone === "function") onDone();
  }

  const DEFAULT_FARM = {
    stageId: "",
    pace: 3,
    raidLevel: 1,
    moveMode: "chase",
    kiteRange: 170,
    pickupPriority: true,
    pickupGems: true,
    prioritizeT3Objects: true,
    skipDropReveal: true,
    bgWorker: true,
    audioKeepAlive: true,
    preventIdleKick: true,
    autoRestart: true,
    restartOnDeath: true,
    maxRuns: 0,
    restartDelaySec: 2.5,
    bossSchedEnabled: false,
    bossSchedMode: "interrupt",
    bossTargetModes: "both",
    bossTargetMvp: "all",
    bossMvpPriority: true,
    bossDodgeControl: true,
    bossPostMoveMode: "chase",
    bossPotionTarget: 4,
    bossWarmupRange: 320,
    bossWarmupSec: 120,
    bossWarmupLevel: 30,
    bossPickupRadius: 360,
    bossReenterOnDeath: true,
    bossMaxReentries: 3,
    bossExitDelaySec: 5,
    gwAutoLock: true,
    gwHotkeys: true,
    gwAssistHud: true,
    gwShowKeys: true,
    gwShowMates: true,
    gwAutoMove: false,
    gwMoveStyle: "range",
    gwLootInWar: true,
  };

  function loadFarmCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(FARM_KEY) || "null");
      if (!raw || typeof raw !== "object") return { ...DEFAULT_FARM };
      const pace = raw.pace === 1 || raw.pace === 2 || raw.pace === 3 ? raw.pace : 3;
      const raidLevel = Number.isInteger(raw.raidLevel) && raw.raidLevel >= 0 && raw.raidLevel <= 3 ? raw.raidLevel : 1;
      const moveMode = raw.moveMode === "kite" || raw.moveMode === "stand" ? raw.moveMode : "chase";
      const gwMoveStyle = raw.gwMoveStyle === "melee" ? "melee" : "range";
      const bossSchedMode = raw.bossSchedMode === "wait_only" ? "wait_only" : "interrupt";
      const bossTargetModes = raw.bossTargetModes === "world" || raw.bossTargetModes === "dungeon" ? raw.bossTargetModes : "both";
      const bossPostMoveMode = raw.bossPostMoveMode === "stand" || raw.bossPostMoveMode === "kite" || raw.bossPostMoveMode === "inherit" ? raw.bossPostMoveMode : "chase";
      return {
        stageId: typeof raw.stageId === "string" ? raw.stageId : "",
        pace,
        raidLevel,
        moveMode,
        kiteRange: Math.round(clampNum(raw.kiteRange, 80, 360, 170)),
        pickupPriority: raw.pickupPriority !== false,
        pickupGems: raw.pickupGems !== false,
        prioritizeT3Objects: raw.prioritizeT3Objects !== false,
        skipDropReveal: raw.skipDropReveal !== false,
        bgWorker: raw.bgWorker !== false,
        audioKeepAlive: raw.audioKeepAlive !== false,
        preventIdleKick: raw.preventIdleKick !== false,
        autoRestart: raw.autoRestart !== false,
        restartOnDeath: raw.restartOnDeath !== false,
        maxRuns: Math.floor(clampNum(raw.maxRuns, 0, 9999, 0)),
        restartDelaySec: Number(clampNum(raw.restartDelaySec, 1, 30, 2.5).toFixed(1)),
        bossSchedEnabled: !!raw.bossSchedEnabled,
        bossSchedMode,
        bossTargetModes,
        bossTargetMvp: typeof raw.bossTargetMvp === "string" && raw.bossTargetMvp ? raw.bossTargetMvp : "all",
        bossMvpPriority: raw.bossMvpPriority !== false,
        bossDodgeControl: raw.bossDodgeControl !== false,
        bossPostMoveMode,
        bossPotionTarget: Math.floor(clampNum(raw.bossPotionTarget, 0, 10, 4)),
        bossWarmupRange: Math.round(clampNum(raw.bossWarmupRange, 160, 600, 320)),
        bossWarmupSec: Math.floor(clampNum(raw.bossWarmupSec, 0, 600, 120)),
        bossWarmupLevel: Math.floor(clampNum(raw.bossWarmupLevel, 0, 150, 30)),
        bossPickupRadius: Math.round(clampNum(raw.bossPickupRadius, 150, 900, 360)),
        bossReenterOnDeath: raw.bossReenterOnDeath !== false,
        bossMaxReentries: Math.floor(clampNum(raw.bossMaxReentries, 1, 10, 3)),
        bossExitDelaySec: Number(clampNum(raw.bossExitDelaySec, 3, 15, 5).toFixed(1)),
        gwAutoLock: raw.gwAutoLock !== false,
        gwHotkeys: raw.gwHotkeys !== false,
        gwAssistHud: raw.gwAssistHud !== false,
        gwShowKeys: raw.gwShowKeys !== false,
        gwShowMates: raw.gwShowMates !== false,
        gwAutoMove: !!raw.gwAutoMove,
        gwMoveStyle,
        gwLootInWar: raw.gwLootInWar !== false,
      };
    } catch {
      return { ...DEFAULT_FARM };
    }
  }

  let farmCfg = loadFarmCfg();

  function saveFarmCfg(patch) {
    farmCfg = { ...DEFAULT_FARM, ...farmCfg, ...(patch || {}) };
    try {
      localStorage.setItem(FARM_KEY, JSON.stringify(farmCfg));
    } catch {}
    return farmCfg;
  }

  const farmRuntime = {
    running: false,
    phase: "idle",
    phaseNote: "待機中",
    charId: "",
    stageId: "",
    runsDone: 0,
    totalKills: 0,
    currentRunKills: 0,
    startedAt: 0,
    lastRafAdvanceAt: 0,
    lastWorkerPumpAt: 0,
    lastIdleTouchAt: 0,
    inWorkerPump: false,
    lastAiTickAt: 0,
    detourSign: 1,
    stuck: { x: 0, y: 0, at: 0, detourUntil: 0, tx: 0, ty: 0 },
    skipPickups: new WeakMap(),
    pickupTrack: { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 },
    phreeoniSwallowTrack: { ref: null, startedAt: 0 },
    navCache: { tx: 0, ty: 0, at: 0 },
    restartTimer: 0,
    worker: null,
    workerUrl: "",
    fallbackTimer: 0,
    uiTimer: 0,
    audioCtx: null,
    audioOsc: null,
    audioGain: null,
    boss: {
      inBossRun: false,
      activeMode: "",
      activeEventId: "",
      activeTitle: "",
      reentries: 0,
      bossRunsDone: 0,
      completedEvents: new Set(),
      interruptingForBoss: false,
      pendingBossLaunch: null,
      fallbackInterruptTimer: 0,
      pollTimer: 0,
      nextPollDueAt: 0,
      checking: false,
      lastViews: {},
      nextMode: "",
      nextTitle: "",
      nextAt: 0,
      statusText: "尚未查詢（啟動掛機或點「立即查詢」取得伺服器時間）",
    },
  };

  function getBossCatalog() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const rawModes = (bridge && bridge.bossModes && typeof bridge.bossModes === "object")
      ? bridge.bossModes
      : {
          world: { boss: "maya", path: "shared-boss", startMinute: 30, attack: 3 },
          dungeon: { boss: "phreeoni", path: "world-boss", startMinute: 0, attack: 1 },
        };
    const defaultStage = (bridge && bridge.worldBossStage) ? bridge.worldBossStage : "ant_nest";
    const modes = [];
    const mvpMap = new Map();
    for (const key of Object.keys(rawModes)) {
      const def = rawModes[key];
      if (!def || typeof def !== "object") continue;
      const bossId = String(def.boss || key);
      let title = key === "world" ? "世界王" : (key === "dungeon" ? "副本王" : key);
      let modeName = title;
      try {
        if (bridge && typeof bridge.bossTitle === "function") title = bridge.bossTitle(key) || title;
        if (bridge && typeof bridge.bossModeName === "function") modeName = bridge.bossModeName(key) || modeName;
      } catch {}
      let bossName = bossId;
      if (bossId === "maya") {
        bossName = "蟻后 (Maya)";
      } else if (bossId === "phreeoni") {
        bossName = "皮里恩 (Phreeoni)";
      } else if (bridge && bridge.monsters && bridge.monsters[bossId] && bridge.monsters[bossId].name) {
        bossName = bridge.monsters[bossId].name;
      } else if (title.includes("：")) {
        bossName = title.split("：").slice(1).join("：").trim() || bossId;
      } else if (title.includes(":")) {
        bossName = title.split(":").slice(1).join(":").trim() || bossId;
      }
      const startMin = Number.isFinite(def.startMinute) ? def.startMinute : (key === "world" ? 30 : 0);
      const resolvedStage =
        def.stage
        || (bridge && typeof bridge.bossStage === "function" ? bridge.bossStage(key) : "")
        || (bridge && bridge.bosses && bridge.bosses[bossId] && bridge.bosses[bossId].stage)
        || (bossId === "phreeoni" ? "sograt_desert" : defaultStage);
      modes.push({
        mode: key,
        boss: bossId,
        bossName,
        modeName,
        title,
        startMinute: startMin,
        stageId: resolvedStage,
      });
      if (!mvpMap.has(bossId)) {
        mvpMap.set(bossId, { id: bossId, name: bossName });
      }
    }
    return { modes, mvps: [...mvpMap.values()] };
  }

  function getSelectedBossModes() {
    const { modes } = getBossCatalog();
    return modes.filter((m) => {
      if (farmCfg.bossTargetModes === "world" && m.mode !== "world") return false;
      if (farmCfg.bossTargetModes === "dungeon" && m.mode !== "dungeon") return false;
      if (farmCfg.bossTargetMvp && farmCfg.bossTargetMvp !== "all" && m.boss !== farmCfg.bossTargetMvp) return false;
      return true;
    });
  }

  function formatBossRemain(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return "即將開戰";
    const sec = Math.ceil(ms / 1000);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (h > 0 ? String(h).padStart(2, "0") + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function getFarmStageEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const list = [];
    const seen = new Set();
    const floorRaidSet = new Set(Array.isArray(bridge && bridge.floorRaids) ? bridge.floorRaids : ["abyss_03", "abbey_03"]);
    if (bridge && Array.isArray(bridge.stages)) {
      for (const s of bridge.stages) {
        if (!s || !s.id || s.storyOnly || !s.map || seen.has(s.id)) continue;
        seen.add(s.id);
        let name = s.name || s.id;
        try {
          if (typeof bridge.stageName === "function") name = bridge.stageName(s.id) || name;
        } catch {}
        let mvpText = "";
        if (s.mvp && bridge.monsters && bridge.monsters[s.mvp]) {
          mvpText = bridge.monsters[s.mvp].name || s.mvp;
        }
        const sc = bridge.scripts ? bridge.scripts[s.id] : null;
        const isFloorRaid = floorRaidSet.has(s.id) || !!(sc && sc.raidFloors);
        const tag = isFloorRaid
          ? ("大型遠征" + (s.levels ? " Lv." + s.levels : ""))
          : (s.season ? "活動" : ("T" + (s.tier || 1) + (s.levels ? " Lv." + s.levels : "")));
        list.push({
          id: s.id,
          group: isFloorRaid ? "raid" : (s.season ? "season" : "normal"),
          isFloorRaid,
          name,
          label: `[${tag}] ${name}${mvpText ? " · " + mvpText : ""}`,
          mvp: mvpText,
          levels: s.levels || "",
        });
      }
    }
    const arenaId = bridge && bridge.arenaId ? bridge.arenaId : "";
    if (arenaId && !seen.has(arenaId)) {
      seen.add(arenaId);
      const sc = bridge && bridge.scripts ? bridge.scripts[arenaId] : null;
      const bossCount = sc && Array.isArray(sc.bosses) ? sc.bosses.length : 0;
      list.push({
        id: arenaId,
        group: "special",
        name: "全 MVP 挑戰副本 (Ms008)",
        label: `[特殊·全MVP] 全 MVP 挑戰副本${bossCount ? " (" + bossCount + " 隻頭目)" : ""}`,
        mvp: "全部 MVP / Mini",
        levels: "成就刷怪推薦",
      });
    }
    const { modes: bossModes } = getBossCatalog();
    for (const bm of bossModes) {
      const optId = bm.mode === "world" ? "wb_world" : (bm.mode === "dungeon" ? "wb_dungeon" : ("wb_" + bm.mode));
      if (seen.has(optId)) continue;
      seen.add(optId);
      const minStr = ":" + String(bm.startMinute).padStart(2, "0");
      list.push({
        id: optId,
        group: "worldboss",
        bossMode: bm.mode,
        name: bm.title,
        label: `[${bm.modeName}·每小時${minStr}] ${bm.title}（${bm.mode === "world" ? "百人同圖 / 攻擊3x" : "單人地圖 / 攻擊1x"}）`,
        mvp: bm.bossName,
        levels: "固定標準難度 / 2x",
      });
    }
    return list;
  }

  function resolveFarmStageId(entries) {
    const list = entries || getFarmStageEntries();
    if (farmCfg.stageId && list.some((e) => e.id === farmCfg.stageId)) return farmCfg.stageId;
    if (farmCfg.stageId === "ant_nest" && list.some((e) => e.id === "wb_dungeon")) return "wb_dungeon";
    const firstNormal = list.find((e) => e.group !== "worldboss") || list[0];
    return firstNormal ? firstNormal.id : "";
  }

  function resolveNonBossStageId(entries) {
    const list = entries || getFarmStageEntries();
    const cur = list.find((e) => e.id === farmCfg.stageId && e.group !== "worldboss");
    if (cur) return cur.id;
    const firstNormal = list.find((e) => e.group !== "worldboss");
    return firstNormal ? firstNormal.id : "";
  }

  function startAudioKeepAlive() {
    if (!farmCfg.audioKeepAlive || farmRuntime.audioCtx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 18;
      gain.gain.value = 0.00001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      farmRuntime.audioCtx = ctx;
      farmRuntime.audioOsc = osc;
      farmRuntime.audioGain = gain;
    } catch {}
  }

  function stopAudioKeepAlive() {
    try { farmRuntime.audioOsc && farmRuntime.audioOsc.stop(); } catch {}
    try { farmRuntime.audioOsc && farmRuntime.audioOsc.disconnect(); } catch {}
    try { farmRuntime.audioGain && farmRuntime.audioGain.disconnect(); } catch {}
    try { farmRuntime.audioCtx && farmRuntime.audioCtx.close(); } catch {}
    farmRuntime.audioCtx = null;
    farmRuntime.audioOsc = null;
    farmRuntime.audioGain = null;
  }

  function clearBossSchedTimers() {
    if (farmRuntime.boss.pollTimer) {
      clearTimeout(farmRuntime.boss.pollTimer);
      farmRuntime.boss.pollTimer = 0;
    }
    if (farmRuntime.boss.fallbackInterruptTimer) {
      clearTimeout(farmRuntime.boss.fallbackInterruptTimer);
      farmRuntime.boss.fallbackInterruptTimer = 0;
    }
    farmRuntime.boss.nextPollDueAt = 0;
  }

  function scheduleBossPoll(delayMs) {
    if (farmRuntime.boss.pollTimer) {
      clearTimeout(farmRuntime.boss.pollTimer);
      farmRuntime.boss.pollTimer = 0;
    }
    if (!farmRuntime.running || !farmCfg.bossSchedEnabled) {
      farmRuntime.boss.nextPollDueAt = 0;
      return;
    }
    const safeDelay = Math.max(800, Math.min(30000, Math.round(delayMs || 10000)));
    farmRuntime.boss.nextPollDueAt = Date.now() + safeDelay;
    farmRuntime.boss.pollTimer = window.setTimeout(() => {
      farmRuntime.boss.pollTimer = 0;
      void pollBossScheduleNow(false);
    }, safeDelay);
  }

  function pumpBackgroundGameStep() {
    if (!farmRuntime.running) return;
    const nowWall = Date.now();
    const bridge = globalThis.__RO_MOD_BRIDGE;
    // 掛機／等王待機期間每 60 秒主動刷新原版活躍時間戳，雙重防止大廳 5 分鐘閒置踢除
    if ((farmCfg.preventIdleKick || farmRuntime.running) && nowWall - farmRuntime.lastIdleTouchAt >= 60000) {
      farmRuntime.lastIdleTouchAt = nowWall;
      try { bridge && typeof bridge.touchIdle === "function" && bridge.touchIdle(); } catch {}
    }
    // Web Worker 心跳同步驅動定時搶王檢查，防止 Chrome 背景將 setTimeout 降頻錯過開王第一秒，並附排程自癒保險絲
    if (farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun && !farmRuntime.boss.interruptingForBoss && !farmRuntime.boss.checking) {
      const due = farmRuntime.boss.nextPollDueAt > 0 && nowWall >= farmRuntime.boss.nextPollDueAt;
      const stalled = !farmRuntime.boss.pollTimer && farmRuntime.boss.nextPollDueAt === 0;
      if (due || stalled) {
        if (farmRuntime.boss.pollTimer) {
          clearTimeout(farmRuntime.boss.pollTimer);
          farmRuntime.boss.pollTimer = 0;
        }
        farmRuntime.boss.nextPollDueAt = nowWall + 5000;
        void pollBossScheduleNow(false);
      }
    }
    const g = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
    if (!g) return;
    // 打王陣亡若跳出卡普拉原地復活視窗，自動拒絕花點並走正常結算，讓免費自動重進接手
    if (farmRuntime.boss.inBossRun && g.state === "over" && g.wbRun && !g.wbRun.finalized) {
      const revBtn = document.getElementById("btn-revive");
      const endBtn = document.getElementById("btn-restart");
      if (revBtn && endBtn && !endBtn.disabled) {
        try { endBtn.click(); } catch {}
        return;
      }
    }
    if (!farmCfg.bgWorker) return;
    if (g.state === "reveal" && farmCfg.skipDropReveal) {
      g.state = "playing";
    }
    const isArenaLive = !!(g.wbRun && g.wbRun.arena && typeof g.wbRun.arena.update === "function");
    if (g.state !== "playing" && !(isArenaLive && g.state === "levelup")) return;
    const now = performance.now();
    // 前景 requestAnimationFrame 正常運行時不插手，避免筆電偶發掉幀觸發重複步進；切到背景(document.hidden)時 120ms 立即接手
    const rafGraceMs = (typeof document !== "undefined" && document.hidden) ? 120 : 600;
    if (now - farmRuntime.lastRafAdvanceAt < rafGraceMs) {
      farmRuntime.lastWorkerPumpAt = now;
      return;
    }
    const baseAt = farmRuntime.lastWorkerPumpAt || farmRuntime.lastRafAdvanceAt || now;
    const dt = Math.min(0.1, Math.max(0.016, (now - baseAt) / 1000));
    farmRuntime.lastWorkerPumpAt = now;
    const pace = g.script && g.script.worldRun ? 2 : (g.isStory ? 1 : (farmCfg.pace || 1));
    farmRuntime.inWorkerPump = true;
    try {
      if (g.state === "playing") g.advance(dt, pace);
      // 2.6.0 百人世界王多人同步（WebSocket 位置／傷害／存活心跳），背景掛機必須同步推進
      if (isArenaLive) g.wbRun.arena.update(dt);
    } catch {} finally {
      farmRuntime.inWorkerPump = false;
    }
  }

  function startFarmWorker() {
    stopFarmWorker();
    if (!farmCfg.bgWorker && !farmCfg.bossSchedEnabled) return;
    try {
      const src = "let id=setInterval(()=>postMessage(1),50);onmessage=e=>{if(e.data==='stop'){clearInterval(id);close();}};";
      const blob = new Blob([src], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const w = new Worker(url);
      w.onmessage = () => pumpBackgroundGameStep();
      w.onerror = () => {
        stopFarmWorker();
        farmRuntime.fallbackTimer = window.setInterval(pumpBackgroundGameStep, 80);
      };
      farmRuntime.worker = w;
      farmRuntime.workerUrl = url;
    } catch {
      farmRuntime.fallbackTimer = window.setInterval(pumpBackgroundGameStep, 80);
    }
  }

  function stopFarmWorker() {
    if (farmRuntime.worker) {
      try { farmRuntime.worker.postMessage("stop"); } catch {}
      try { farmRuntime.worker.terminate(); } catch {}
      farmRuntime.worker = null;
    }
    if (farmRuntime.workerUrl) {
      try { URL.revokeObjectURL(farmRuntime.workerUrl); } catch {}
      farmRuntime.workerUrl = "";
    }
    if (farmRuntime.fallbackTimer) {
      clearInterval(farmRuntime.fallbackTimer);
      farmRuntime.fallbackTimer = 0;
    }
  }

  function getBossNextSummaryText() {
    const b = farmRuntime.boss;
    if (b.inBossRun) {
      return `正在攻略：${b.activeTitle || (b.activeMode === "world" ? "世界王" : "副本王")}${b.reentries > 0 ? `（重進 ${b.reentries}/${farmCfg.bossMaxReentries}）` : ""}`;
    }
    if (b.nextAt > 0) {
      const rem = b.nextAt - Date.now();
      return `下次：${b.nextTitle || (b.nextMode === "world" ? "世界王" : "副本王")} · 倒數 ${formatBossRemain(rem)}`;
    }
    return b.statusText || "尚未查詢伺服器時間";
  }

  function updateFarmLiveDom() {
    updateFabVisual();
    if (!panelEl || panelEl.hidden) return;
    const badge = panelEl.querySelector("#rm-farm-head-badge");
    if (badge) badge.style.display = farmRuntime.running ? "inline-flex" : "none";
    if (activeTab !== "farm") return;
    const elState = panelEl.querySelector("#rm-farm-stat-phase");
    const elRuns = panelEl.querySelector("#rm-farm-stat-runs");
    const elKills = panelEl.querySelector("#rm-farm-stat-kills");
    const elElapsed = panelEl.querySelector("#rm-farm-stat-elapsed");
    const elBossNext = panelEl.querySelector("#rm-farm-boss-next");
    const elBossRuns = panelEl.querySelector("#rm-farm-boss-runs");
    if (elState) elState.textContent = farmRuntime.phaseNote;
    if (elRuns) elRuns.textContent = farmCfg.maxRuns > 0 ? `${farmRuntime.runsDone} / ${farmCfg.maxRuns}` : `${farmRuntime.runsDone} 場`;
    if (elKills) elKills.textContent = `${farmRuntime.totalKills + farmRuntime.currentRunKills}`;
    if (elBossNext) elBossNext.textContent = getBossNextSummaryText();
    if (elBossRuns) elBossRuns.textContent = `${farmRuntime.boss.bossRunsDone} 場`;
    if (elElapsed) {
      if (farmRuntime.running && farmRuntime.startedAt > 0) {
        const sec = Math.max(0, Math.floor((Date.now() - farmRuntime.startedAt) / 1000));
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        elElapsed.textContent = (h > 0 ? String(h).padStart(2, "0") + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      } else {
        elElapsed.textContent = "--:--";
      }
    }
  }

  function startFarmUiTimer() {
    if (farmRuntime.uiTimer) clearInterval(farmRuntime.uiTimer);
    farmRuntime.uiTimer = window.setInterval(updateFarmLiveDom, 1000);
  }

  function stopFarmUiTimer() {
    if (farmRuntime.uiTimer) {
      clearInterval(farmRuntime.uiTimer);
      farmRuntime.uiTimer = 0;
    }
  }

  function stopAutoFarm(reason) {
    if (farmRuntime.restartTimer) {
      clearTimeout(farmRuntime.restartTimer);
      farmRuntime.restartTimer = 0;
    }
    clearBossSchedTimers();
    farmRuntime.running = false;
    farmRuntime.phase = "idle";
    farmRuntime.phaseNote = reason || "已停止掛機";
    farmRuntime.currentRunKills = 0;
    farmRuntime.boss.inBossRun = false;
    farmRuntime.boss.activeMode = "";
    farmRuntime.boss.activeEventId = "";
    farmRuntime.boss.activeTitle = "";
    farmRuntime.boss.reentries = 0;
    farmRuntime.boss.interruptingForBoss = false;
    farmRuntime.boss.pendingBossLaunch = null;
    stopFarmWorker();
    stopAudioKeepAlive();
    stopFarmUiTimer();
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const g = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
    if (g && g.movePath) g.movePath = null;
    updateFabVisual();
    if (panelEl && !panelEl.hidden) renderPanel();
  }

  async function launchBossRun(modeInfo, preView, preEndpoint, isReentry) {
    if (!farmRuntime.running) return;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || typeof bridge.launchStage !== "function") {
      stopAutoFarm("找不到遊戲啟動橋接，請確認遊戲已完全載入。");
      return;
    }
    const mode = modeInfo.mode;
    const title = modeInfo.title || (mode === "world" ? "世界王" : "副本王");
    farmRuntime.boss.inBossRun = true;
    farmRuntime.boss.activeMode = mode;
    farmRuntime.boss.activeTitle = title;
    farmRuntime.boss.activeEventId = (preView && preView.event && preView.event.id) || farmRuntime.boss.activeEventId || "";
    farmRuntime.phase = "launching";
    farmRuntime.phaseNote = isReentry
      ? `重進 ${title}（第 ${farmRuntime.boss.reentries}/${farmCfg.bossMaxReentries} 次）…`
      : `偵測到 ${title} 開放！正在搶房進場…`;
    farmRuntime.currentRunKills = 0;
    farmRuntime.stuck = { x: 0, y: 0, at: 0, detourUntil: 0, tx: 0, ty: 0 };
    updateFarmLiveDom();
    try {
      const res = await bridge.launchStage(farmRuntime.charId, modeInfo.stageId || (bridge.worldBossStage || "ant_nest"), 2, {
        bossMode: mode,
        stageId: modeInfo.stageId || (bridge.worldBossStage || "ant_nest"),
        view: preView || null,
        endpoint: preEndpoint || null,
      });
      if (!farmRuntime.running) return;
      if (!res || !res.ok) {
        farmRuntime.boss.inBossRun = false;
        if (res && res.reason === "wb_closed") {
          const evId = (res.view && res.view.event && res.view.event.id) || farmRuntime.boss.activeEventId;
          if (evId) farmRuntime.boss.completedEvents.add(mode + ":" + evId);
          farmRuntime.boss.reentries = 0;
          await resumePostBossFlow(`${title} 已結束或已被擊敗，返回待機排程。`);
          return;
        }
        farmRuntime.boss.statusText = `${title} 進場連線異常，稍後自動重試`;
        await resumePostBossFlow(`${title} 進場失敗，先返回原本掛機流程並繼續監控。`);
        return;
      }
      const g = typeof bridge.getGame === "function" ? bridge.getGame() : activeGame;
      if (g && g.wbRun && g.wbRun.eventId) {
        farmRuntime.boss.activeEventId = g.wbRun.eventId;
      }
      farmRuntime.phase = "playing";
      farmRuntime.phaseNote = isReentry
        ? `攻略 ${title} 中（重進 ${farmRuntime.boss.reentries}/${farmCfg.bossMaxReentries}）`
        : `攻略 ${title} 中（MVP 最優先）`;
      const now = performance.now();
      farmRuntime.lastRafAdvanceAt = now;
      farmRuntime.lastWorkerPumpAt = now;
      updateFarmLiveDom();
    } catch (err) {
      farmRuntime.boss.inBossRun = false;
      farmRuntime.boss.statusText = `進場例外：${err && err.message ? err.message : String(err)}`;
      await resumePostBossFlow(`${title} 進場發生例外，已切回待機排程。`);
    }
  }

  async function resumePostBossFlow(note) {
    if (!farmRuntime.running) return;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    farmRuntime.boss.inBossRun = false;
    farmRuntime.boss.activeMode = "";
    farmRuntime.boss.activeEventId = "";
    farmRuntime.boss.activeTitle = "";
    farmRuntime.boss.reentries = 0;
    if (farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "wait_only") {
      try { bridge && typeof bridge.returnToLobby === "function" && bridge.returnToLobby(farmRuntime.charId); } catch {}
      farmRuntime.phase = "boss_wait";
      farmRuntime.phaseNote = note || "純等王待機中（依伺服器時間自動搶房）";
      updateFarmLiveDom();
      scheduleBossPoll(3000);
      return;
    }
    if (farmCfg.maxRuns > 0 && farmRuntime.runsDone >= farmCfg.maxRuns) {
      stopAutoFarm(`已完成預定 ${farmRuntime.runsDone} 場一般掛機（含打王 ${farmRuntime.boss.bossRunsDone} 場）。`);
      return;
    }
    farmRuntime.phase = "waiting";
    farmRuntime.phaseNote = note || "打王完成，切回一般副本繼續掛機…";
    updateFarmLiveDom();
    scheduleBossPoll(5000);
    await launchNextFarmRun();
  }

  async function triggerBossEntry(modeInfo, view, endpoint) {
    if (!farmRuntime.running || farmRuntime.boss.inBossRun || farmRuntime.boss.interruptingForBoss) return;
    clearBossSchedTimers();
    if (farmRuntime.restartTimer) {
      clearTimeout(farmRuntime.restartTimer);
      farmRuntime.restartTimer = 0;
    }
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const curGame = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
    const inNormalRun = !!(curGame && curGame.state !== "over" && !curGame.wbRun && !curGame.guildWar);
    if (inNormalRun && bridge && typeof bridge.abandonCurrentRun === "function") {
      farmRuntime.boss.interruptingForBoss = true;
      farmRuntime.boss.pendingBossLaunch = { modeInfo, view, endpoint };
      farmRuntime.phase = "boss_switch";
      farmRuntime.phaseNote = `${modeInfo.title} 已開放！正在結算保存一般副本戰利品並搶房…`;
      updateFarmLiveDom();
      const ok = bridge.abandonCurrentRun();
      if (ok) {
        farmRuntime.boss.fallbackInterruptTimer = window.setTimeout(() => {
          farmRuntime.boss.fallbackInterruptTimer = 0;
          if (!farmRuntime.running || !farmRuntime.boss.interruptingForBoss) return;
          const pending = farmRuntime.boss.pendingBossLaunch;
          farmRuntime.boss.interruptingForBoss = false;
          farmRuntime.boss.pendingBossLaunch = null;
          if (pending) void launchBossRun(pending.modeInfo, pending.view, pending.endpoint, false);
        }, 2000);
        return;
      }
      farmRuntime.boss.interruptingForBoss = false;
      farmRuntime.boss.pendingBossLaunch = null;
    }
    await launchBossRun(modeInfo, view, endpoint, false);
  }

  async function pollBossScheduleNow(manualCheck) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || typeof bridge.queryBossMode !== "function") {
      farmRuntime.boss.statusText = "遊戲尚未載入完成，無法查詢伺服器狀態。";
      updateFarmLiveDom();
      return;
    }
    if (farmRuntime.boss.checking) return;
    const targets = getSelectedBossModes();
    if (!targets.length) {
      farmRuntime.boss.nextAt = 0;
      farmRuntime.boss.statusText = "目前篩選條件未對應任何王場模式。";
      updateFarmLiveDom();
      return;
    }
    farmRuntime.boss.checking = true;
    try {
      const charId = farmRuntime.charId || selectedCharId || loggedInCharId || "";
      let bestLive = null;
      let soonestNext = null;
      let retryWaitMs = 0;
      const summaryParts = [];
      for (const m of targets) {
        const res = await bridge.queryBossMode(m.mode, charId);
        const nowLocal = Date.now();
        farmRuntime.boss.lastViews[m.mode] = { ...res, fetchedAt: nowLocal };
        const view = res && res.view;
        if (!res || !res.ok || !view) {
          if (view && view.error === "rate") {
            retryWaitMs = Math.max(retryWaitMs, (Number(view.retryAfter) || 4) * 1000);
            summaryParts.push(`${m.modeName}:限流重試`);
          } else {
            summaryParts.push(`${m.modeName}:無法連線`);
          }
          continue;
        }
        const availState = res.avail && res.avail.state;
        const evId = view.event && view.event.id ? String(view.event.id) : "";
        const evKey = evId ? (m.mode + ":" + evId) : "";
        const isLive = availState === "live" || (!!view.active && !!view.event && !view.event.result && view.event.endsAt > view.now);
        if (isLive) {
          const alreadyDone = evKey && farmRuntime.boss.completedEvents.has(evKey);
          summaryParts.push(`${m.title}:${alreadyDone ? "本場已打完" : "開放中!"}`);
          if (!alreadyDone && !bestLive) {
            bestLive = { modeInfo: m, view, endpoint: res.endpoint };
          }
        } else if (view.disabled) {
          summaryParts.push(`${m.modeName}:未開放`);
        } else if (Number.isFinite(view.next) && Number.isFinite(view.now)) {
          const remMs = Math.max(0, view.next - view.now);
          const localAt = nowLocal + remMs;
          summaryParts.push(`${m.modeName}:${formatBossRemain(remMs)}`);
          if (!soonestNext || localAt < soonestNext.localAt) {
            soonestNext = { modeInfo: m, localAt, remMs };
          }
        } else {
          summaryParts.push(`${m.modeName}:等待排程`);
        }
      }

      if (bestLive) {
        farmRuntime.boss.nextAt = 0;
        farmRuntime.boss.nextMode = bestLive.modeInfo.mode;
        farmRuntime.boss.nextTitle = bestLive.modeInfo.title;
        farmRuntime.boss.statusText = `${bestLive.modeInfo.title} 開放中！`;
        updateFarmLiveDom();
        if (!manualCheck && farmRuntime.running && farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun && !farmRuntime.boss.interruptingForBoss) {
          await triggerBossEntry(bestLive.modeInfo, bestLive.view, bestLive.endpoint);
          return;
        }
      } else if (soonestNext) {
        farmRuntime.boss.nextAt = soonestNext.localAt;
        farmRuntime.boss.nextMode = soonestNext.modeInfo.mode;
        farmRuntime.boss.nextTitle = soonestNext.modeInfo.title;
        farmRuntime.boss.statusText = summaryParts.join(" · ");
        if (farmRuntime.running && farmRuntime.phase === "boss_wait") {
          farmRuntime.phaseNote = `等王中 · ${soonestNext.modeInfo.title} 倒數 ${formatBossRemain(soonestNext.remMs)}`;
        }
      } else {
        farmRuntime.boss.nextAt = 0;
        farmRuntime.boss.statusText = summaryParts.join(" · ") || "查無進行中或預定中的活動";
      }
      updateFarmLiveDom();

      if (!manualCheck && farmRuntime.running && farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun) {
        let nextDelay = 15000;
        if (retryWaitMs > 0) {
          nextDelay = retryWaitMs + 500;
        } else if (soonestNext) {
          const rem = soonestNext.localAt - Date.now();
          if (rem <= 3500) nextDelay = 850;
          else if (rem <= 18000) nextDelay = 1300;
          else if (rem <= 90000) nextDelay = 5000;
          else nextDelay = 15000;
        }
        scheduleBossPoll(nextDelay);
      }
    } catch (err) {
      farmRuntime.boss.statusText = `查詢開王例外：${err && err.message ? err.message : String(err)}`;
      updateFarmLiveDom();
      if (!manualCheck && farmRuntime.running && farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun) {
        scheduleBossPoll(10000);
      }
    } finally {
      farmRuntime.boss.checking = false;
    }
  }

  async function launchNextFarmRun() {
    if (!farmRuntime.running) return;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || typeof bridge.launchStage !== "function") {
      stopAutoFarm("找不到遊戲啟動橋接，請確認遊戲已完全載入。");
      return;
    }
    farmRuntime.phase = "launching";
    farmRuntime.phaseNote = "正在載入副本…";
    farmRuntime.currentRunKills = 0;
    farmRuntime.stuck = { x: 0, y: 0, at: 0, detourUntil: 0, tx: 0, ty: 0 };
    updateFarmLiveDom();
    try {
      const stageToRun = farmRuntime.stageId;
      const { modes: bossCatalogModes } = getBossCatalog();
      const matchedBossByStage = bossCatalogModes.find((m) => m.stageId === stageToRun);
      const isManualBoss = stageToRun === "wb_world" || stageToRun === "wb_dungeon" || stageToRun === (bridge.worldBossStage || "ant_nest") || !!matchedBossByStage;
      const manualBossMode = stageToRun === "wb_world" ? "world" : (stageToRun === "wb_dungeon" ? "dungeon" : (matchedBossByStage ? matchedBossByStage.mode : "dungeon"));
      const manualBossInfo = bossCatalogModes.find((m) => m.mode === manualBossMode) || null;
      const isFloorRaidRun = (Array.isArray(bridge && bridge.floorRaids) && bridge.floorRaids.includes(stageToRun))
        || !!(bridge && bridge.scripts && bridge.scripts[stageToRun] && bridge.scripts[stageToRun].raidFloors);
      const launchOpts = isManualBoss
        ? { bossMode: manualBossMode, stageId: (manualBossInfo && manualBossInfo.stageId) || (bridge && typeof bridge.bossStage === "function" && bridge.bossStage(manualBossMode)) || (bridge.worldBossStage || "ant_nest") }
        : (isFloorRaidRun ? { raidLevel: farmCfg.raidLevel } : null);
      if (isManualBoss) {
        farmRuntime.boss.inBossRun = true;
        farmRuntime.boss.activeMode = launchOpts.bossMode;
        farmRuntime.boss.activeTitle = (manualBossInfo && manualBossInfo.title) || (launchOpts.bossMode === "world" ? "世界王" : "副本王");
      }
      const res = await bridge.launchStage(farmRuntime.charId, stageToRun, farmCfg.pace, launchOpts);
      if (!farmRuntime.running) return;
      if (!res || !res.ok) {
        if (isManualBoss) farmRuntime.boss.inBossRun = false;
        if (res && res.reason === "wb_closed") {
          stopAutoFarm("世界王／副本王活動目前未開放或已被擊敗，已自動停止掛機（若要自動等開王請開啟上方「定時自動搶房」）。");
        } else if (res && res.reason === "wb_error") {
          stopAutoFarm("世界王伺服器連線失敗，已停止掛機。");
        } else if (res && res.reason === "no_char") {
          stopAutoFarm("找不到指定角色，已停止掛機。");
        } else {
          stopAutoFarm("啟動副本失敗，已停止掛機。");
        }
        return;
      }
      const raidLvNames = ["簡單", "標準", "困難", "噩夢"];
      farmRuntime.phase = "playing";
      farmRuntime.phaseNote = isManualBoss
        ? `攻略 ${farmRuntime.boss.activeTitle} 中（MVP 最優先）`
        : `掛機中 · 第 ${farmRuntime.runsDone + 1} 場${isFloorRaidRun ? `（大型遠征：${raidLvNames[farmCfg.raidLevel] || "標準"}）` : ""}${farmCfg.bossSchedEnabled ? "（背景監控開王）" : ""}`;
      const now = performance.now();
      farmRuntime.lastRafAdvanceAt = now;
      farmRuntime.lastWorkerPumpAt = now;
      if (farmCfg.bossSchedEnabled && !isManualBoss && !farmRuntime.boss.inBossRun && !farmRuntime.boss.pollTimer && !farmRuntime.boss.checking) {
        scheduleBossPoll(3000);
      }
      updateFarmLiveDom();
    } catch (err) {
      stopAutoFarm("啟動副本發生例外：" + (err && err.message ? err.message : String(err)));
    }
  }

  async function startAutoFarm() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || typeof bridge.launchStage !== "function") {
      setStatus("遊戲尚未載入完成，請等進入畫面後再開始自動掛機。");
      return;
    }
    const chars = readJson(CHARS_KEY, []);
    const targetCharId = selectedCharId || loggedInCharId || (chars[0] && chars[0].id) || "";
    const ch = chars.find((c) => c.id === targetCharId);
    if (!ch) {
      setStatus("找不到可用角色，請先建立並登入角色。");
      return;
    }
    const entries = getFarmStageEntries();
    const isWaitOnlyBoss = farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "wait_only";
    const isInterruptBoss = farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "interrupt";
    const targetStageId = isInterruptBoss ? (resolveNonBossStageId(entries) || resolveFarmStageId(entries)) : resolveFarmStageId(entries);
    if (!isWaitOnlyBoss && !targetStageId) {
      setStatus("尚未讀到副本清單，請先進入遊戲主選單或大廳。");
      return;
    }
    if (targetStageId) saveFarmCfg({ stageId: targetStageId });
    if (farmRuntime.restartTimer) {
      clearTimeout(farmRuntime.restartTimer);
      farmRuntime.restartTimer = 0;
    }
    clearBossSchedTimers();
    farmRuntime.running = true;
    farmRuntime.charId = ch.id;
    farmRuntime.stageId = targetStageId;
    farmRuntime.runsDone = 0;
    farmRuntime.totalKills = 0;
    farmRuntime.currentRunKills = 0;
    farmRuntime.startedAt = Date.now();
    farmRuntime.boss.inBossRun = false;
    farmRuntime.boss.activeMode = "";
    farmRuntime.boss.activeEventId = "";
    farmRuntime.boss.activeTitle = "";
    farmRuntime.boss.reentries = 0;
    farmRuntime.boss.interruptingForBoss = false;
    farmRuntime.boss.pendingBossLaunch = null;
    const nowStart = performance.now();
    farmRuntime.lastRafAdvanceAt = nowStart;
    farmRuntime.lastWorkerPumpAt = nowStart;
    farmRuntime.lastAiTickAt = 0;
    farmRuntime.stuck = { x: 0, y: 0, at: 0, detourUntil: 0, tx: 0, ty: 0 };

    startAudioKeepAlive();
    startFarmWorker();
    startFarmUiTimer();

    // 模式 A：純等王模式（大廳待機，立即查一次伺服器，若現在就開王馬上衝進去打）
    if (isWaitOnlyBoss) {
      const curGame = typeof bridge.getGame === "function" ? bridge.getGame() : activeGame;
      if (curGame && curGame.state === "playing" && curGame.wbRun && (!runChar || runChar.id === ch.id)) {
        farmRuntime.boss.inBossRun = true;
        farmRuntime.boss.activeMode = curGame.wbRun.mode || "dungeon";
        farmRuntime.boss.activeEventId = curGame.wbRun.eventId || "";
        farmRuntime.boss.activeTitle = typeof bridge.bossTitle === "function" ? bridge.bossTitle(farmRuntime.boss.activeMode) : "世界王";
        farmRuntime.phase = "playing";
        farmRuntime.phaseNote = `攻略 ${farmRuntime.boss.activeTitle} 中（原地接管）`;
        renderPanel();
        return;
      }
      farmRuntime.phase = "boss_wait";
      farmRuntime.phaseNote = "純等王待機中 · 正在同步伺服器時間…";
      renderPanel();
      await pollBossScheduleNow(false);
      if (panelEl && !panelEl.hidden) renderPanel();
      return;
    }

    // 模式 B（插播打王）或一般掛機：若開啟排程，啟動後先背景查一次（若剛好現在開王會立刻搶房）
    const curGame = typeof bridge.getGame === "function" ? bridge.getGame() : activeGame;
    if (curGame && curGame.state === "playing" && curGame.wbRun && farmCfg.bossSchedEnabled && (!runChar || runChar.id === ch.id)) {
      farmRuntime.boss.inBossRun = true;
      farmRuntime.boss.activeMode = curGame.wbRun.mode || "dungeon";
      farmRuntime.boss.activeEventId = curGame.wbRun.eventId || "";
      farmRuntime.boss.activeTitle = typeof bridge.bossTitle === "function" ? bridge.bossTitle(farmRuntime.boss.activeMode) : "世界王";
      farmRuntime.phase = "playing";
      farmRuntime.phaseNote = `攻略 ${farmRuntime.boss.activeTitle} 中（原地接管）`;
      renderPanel();
      return;
    }
    if (curGame && curGame.state === "playing" && curGame.stageId === targetStageId && (!runChar || runChar.id === ch.id)) {
      if (!curGame.script?.worldRun && !curGame.isStory) {
        try { bridge.setPace(farmCfg.pace); } catch {}
      }
      farmRuntime.phase = "playing";
      farmRuntime.phaseNote = `掛機中 · 第 1 場（原地接管${farmCfg.bossSchedEnabled ? " · 背景監控開王" : ""}）`;
      renderPanel();
      if (farmCfg.bossSchedEnabled) scheduleBossPoll(1200);
      return;
    }
    farmRuntime.phase = "launching";
    farmRuntime.phaseNote = "正在啟動副本…";
    renderPanel();
    if (farmCfg.bossSchedEnabled) {
      // 先看現在是不是剛好已經開王，若開王就不必先進一般副本再秒退
      await pollBossScheduleNow(false);
      if (!farmRuntime.running || farmRuntime.boss.inBossRun || farmRuntime.boss.interruptingForBoss) {
        if (panelEl && !panelEl.hidden) renderPanel();
        return;
      }
    }
    await launchNextFarmRun();
    if (farmCfg.bossSchedEnabled && farmRuntime.running && !farmRuntime.boss.inBossRun) {
      scheduleBossPoll(5000);
    }
    if (panelEl && !panelEl.hidden) renderPanel();
  }

  function onAutoFarmRunOver(game, win, abandoned) {
    try { recordCombatReport(game, win, abandoned); } catch {}
    if (!farmRuntime.running) return;

    // 1. 排程器為了搶王主動中斷一般副本（裝備卡片已由原版 Pc 寫入存檔）
    if (farmRuntime.boss.interruptingForBoss) {
      if (farmRuntime.boss.fallbackInterruptTimer) {
        clearTimeout(farmRuntime.boss.fallbackInterruptTimer);
        farmRuntime.boss.fallbackInterruptTimer = 0;
      }
      const pending = farmRuntime.boss.pendingBossLaunch;
      farmRuntime.boss.interruptingForBoss = false;
      farmRuntime.boss.pendingBossLaunch = null;
      farmRuntime.totalKills += Number(game && game.kills) || 0;
      farmRuntime.currentRunKills = 0;
      if (pending) {
        farmRuntime.phase = "launching";
        farmRuntime.phaseNote = `一般副本戰利品已保存，馬上搶進 ${pending.modeInfo.title}…`;
        updateFarmLiveDom();
        if (farmRuntime.restartTimer) clearTimeout(farmRuntime.restartTimer);
        farmRuntime.restartTimer = window.setTimeout(() => {
          farmRuntime.restartTimer = 0;
          void launchBossRun(pending.modeInfo, pending.view, pending.endpoint, false);
        }, 450);
        return;
      }
    }

    if (abandoned) {
      stopAutoFarm("偵測到手動放棄，已自動停止掛機。");
      return;
    }

    farmRuntime.totalKills += Number(game && game.kills) || 0;
    farmRuntime.currentRunKills = 0;

    // 2. 世界王／副本王結算處理（支援陣亡自動重進 ＋ 安全領獎緩衝退出）
    const wbRun = game && game.wbRun;
    if (wbRun) {
      const mode = wbRun.mode || farmRuntime.boss.activeMode || "dungeon";
      const title = farmRuntime.boss.activeTitle || (mode === "world" ? "世界王" : "副本王");
      const evId = wbRun.eventId || farmRuntime.boss.activeEventId || "";
      const evKey = evId ? (mode + ":" + evId) : "";
      const ended = wbRun.ended || wbRun.over() || (win ? "defeated" : "dead");
      const isEventDone = ended === "defeated" || ended === "escaped" || !!wbRun.over() || !!(wbRun.state && wbRun.state.event && wbRun.state.event.cancelled);

      // 未開啟排程且手動單打王：維持原有規則（若王未倒且勾選陣亡重進也可重進，打完即停）
      if (!isEventDone && farmCfg.bossReenterOnDeath && farmRuntime.boss.reentries < farmCfg.bossMaxReentries) {
        farmRuntime.boss.reentries += 1;
        const retryNum = farmRuntime.boss.reentries;
        const waitMs = 3000;
        farmRuntime.phase = "waiting";
        farmRuntime.phaseNote = `${title} 尚未倒下（${ended === "time" ? "本場時間到" : "意外陣亡"}），3 秒後自動重進續打（${retryNum}/${farmCfg.bossMaxReentries}）…`;
        updateFarmLiveDom();
        if (farmRuntime.restartTimer) clearTimeout(farmRuntime.restartTimer);
        farmRuntime.restartTimer = window.setTimeout(async () => {
          farmRuntime.restartTimer = 0;
          if (!farmRuntime.running) return;
          try { if (wbRun.saving) await wbRun.saving; } catch {}
          if (!farmRuntime.running) return;
          const bridge = globalThis.__RO_MOD_BRIDGE;
          const { modes } = getBossCatalog();
          const modeInfo = modes.find((m) => m.mode === mode) || { mode, title, stageId: (bridge && typeof bridge.bossStage === "function" && bridge.bossStage(mode)) || (bridge && bridge.worldBossStage) || "ant_nest" };
          // 重新問一次伺服器確認王還沒死再重進
          if (bridge && typeof bridge.queryBossMode === "function") {
            const q = await bridge.queryBossMode(mode, farmRuntime.charId);
            if (!farmRuntime.running) return;
            const liveNow = q && q.ok && q.view && q.view.active && q.view.event && !q.view.event.result && q.view.event.endsAt > q.view.now;
            if (liveNow && (!evId || q.view.event.id === evId)) {
              await launchBossRun(modeInfo, q.view, q.endpoint, true);
              return;
            }
          }
          if (evKey) farmRuntime.boss.completedEvents.add(evKey);
          farmRuntime.boss.bossRunsDone += 1;
          if (farmCfg.bossSchedEnabled) {
            await resumePostBossFlow(`${title} 已被全服擊敗或結束，返回排程。`);
          } else {
            stopAutoFarm(`${title} 已結束，已自動停止掛機。`);
          }
        }, waitMs);
        return;
      }

      // 活動已結束或達重進上限：等 saveMayaRewards 完全寫檔＋安全緩衝秒數再退出
      if (evKey) farmRuntime.boss.completedEvents.add(evKey);
      farmRuntime.boss.bossRunsDone += 1;
      const exitMs = Math.round(clampNum(farmCfg.bossExitDelaySec, 3, 15, 5) * 1000);
      const reasonStr = ended === "defeated" ? "全服擊敗！已安全領獎" : (ended === "escaped" ? "活動時間結束" : "達本場重進上限");
      if (!farmCfg.bossSchedEnabled) {
        stopAutoFarm(`${title} ${reasonStr}，已自動停止掛機。`);
        return;
      }
      farmRuntime.phase = "boss_settle";
      farmRuntime.phaseNote = `${title} ${reasonStr}，等待 ${(exitMs / 1000).toFixed(0)} 秒確認獎勵入庫後離開…`;
      updateFarmLiveDom();
      if (farmRuntime.restartTimer) clearTimeout(farmRuntime.restartTimer);
      farmRuntime.restartTimer = window.setTimeout(async () => {
        farmRuntime.restartTimer = 0;
        if (!farmRuntime.running) return;
        try { if (wbRun.saving) await wbRun.saving; } catch {}
        if (!farmRuntime.running) return;
        await resumePostBossFlow(`${title} 結算完成，回到${farmCfg.bossSchedMode === "wait_only" ? "大廳繼續等下一輪王" : "一般副本繼續掛機"}。`);
      }, exitMs);
      return;
    }

    // 3. 一般副本結算處理（保留既有全部規則）
    farmRuntime.runsDone += 1;
    if (!win && !farmCfg.restartOnDeath) {
      stopAutoFarm(`第 ${farmRuntime.runsDone} 場陣亡，依設定停止掛機。`);
      return;
    }
    if (farmCfg.maxRuns > 0 && farmRuntime.runsDone >= farmCfg.maxRuns) {
      stopAutoFarm(`已完成預定 ${farmRuntime.runsDone} 場掛機（累計擊殺 ${farmRuntime.totalKills}）。`);
      return;
    }
    if (!farmCfg.autoRestart) {
      stopAutoFarm(`已完成第 ${farmRuntime.runsDone} 場（未勾選自動循環重開）。`);
      return;
    }

    const delayMs = Math.round(clampNum(farmCfg.restartDelaySec, 1, 30, 2.5) * 1000);
    farmRuntime.phase = "waiting";
    farmRuntime.phaseNote = `第 ${farmRuntime.runsDone} 場結束（${win ? "通關" : "陣亡"}），${(delayMs / 1000).toFixed(1)} 秒後重開…`;
    updateFarmLiveDom();
    if (farmRuntime.restartTimer) clearTimeout(farmRuntime.restartTimer);
    farmRuntime.restartTimer = window.setTimeout(() => {
      farmRuntime.restartTimer = 0;
      void launchNextFarmRun();
    }, delayMs);
  }

  const gwRuntime = {
    autoLockedPhase: false,
    lastTickAt: 0,
    manualUntil: 0,
    stuck: { x: 0, y: 0, at: 0, detourUntil: 0, tx: 0, ty: 0 },
    detourSign: 1,
    toastEl: null,
    toastTimer: 0,
    lockedTargetId: null,
    lockedTargetName: "",
    suppressCKeyUntil: 0,
    hudEl: null,
    hudTimer: 0,
    hudMinimized: false,
    hudDrag: null,
    hudLastSig: "",
    inWar: false,
  };

  function getActiveGwGame() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const g = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
    return g && g.guildWar ? g : null;
  }

  function isGwOverlayBlocking() {
    const ids = ["picker", "pause", "options", "npc-dialog", "drop-reveal", "gameover"];
    for (let i = 0; i < ids.length; i++) {
      const el = document.getElementById(ids[i]);
      if (!el || el.hidden || el.classList.contains("hidden")) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden") return true;
    }
    return false;
  }

  function getGuildWarSnapshot(game) {
    const g = game || getActiveGwGame();
    const hudRoot = document.getElementById("guild-war-hud");
    const focusBtn = hudRoot ? hudRoot.querySelector(".war-focus") : null;
    const focusText = focusBtn ? (focusBtn.textContent || "").trim() : "";
    const waitEl = hudRoot ? hudRoot.querySelector(".war-metal-wait") : null;
    const waitText = waitEl && !waitEl.hidden ? (waitEl.textContent || "").trim() : "";
    const px = g && g.player ? g.player.x : 0;
    const py = g && g.player ? g.player.y : 0;
    const enemies = g && Array.isArray(g.enemies) ? g.enemies : [];

    // 1. 華麗金屬即時狀態與血量
    let metalHp = 0;
    let metalMaxHp = 0;
    const metalObj = enemies.find((e) => e && e.warId === 0 && !e.dead && !e.removed);
    if (metalObj) {
      metalHp = Math.max(0, Math.ceil(metalObj.hp || 0));
      metalMaxHp = Math.max(1, Math.ceil(metalObj.maxHp || (metalObj.def && metalObj.def.hp) || 1));
    } else {
      const bossTitle = document.querySelector("#boss-bar .boss-name span:last-child");
      const rawTitle = bossTitle ? (bossTitle.textContent || "") : "";
      const m = rawTitle.match(/([\d,]+)\s*\/\s*([\d,]+)/);
      if (m) {
        metalHp = Number(m[1].replace(/,/g, "")) || 0;
        metalMaxHp = Number(m[2].replace(/,/g, "")) || 0;
      } else if (hudRoot && hudRoot.dataset.hp) {
        metalHp = Number(hudRoot.dataset.hp) || 0;
      }
    }
    const metalLocked = focusText === "解除鎖定";
    const metalAttackable = !!(focusBtn && !focusBtn.disabled && (focusText === "鎖定金屬" || focusText === "解除鎖定"));
    let metalStatus = "可攻擊";
    if (focusText === "金屬已破") metalStatus = "已擊破";
    else if (focusText === "防守金屬") metalStatus = "我方防守";
    else if (focusText === "金屬無敵") metalStatus = waitText ? waitText.replace(/後.*$/, "無敵") : "無敵中";
    else if (metalLocked) metalStatus = "鎖定中";

    // 2. 敵方玩家與守城敵方 MVP（依類型與 warId 固定排序，避免清單跳動誤點）
    const foes = [];
    for (let i = 0; i < enemies.length; i++) {
      const en = enemies[i];
      if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
      if (en.warId === 0 || en.warId === undefined) continue;
      const isPlayer = en.warId > 0;
      const isGuardian = en.warId < 0 && !!en.guardianGuild;
      if (!isPlayer && !isGuardian) continue;
      const hp = Math.max(0, Math.ceil(en.hp || 0));
      const maxHp = Math.max(1, Math.ceil(en.maxHp || (en.def && en.def.hp) || 1));
      const dist = Math.round(Math.hypot((en.x || 0) - px, (en.y || 0) - py));
      foes.push({
        id: en.warId,
        kind: isPlayer ? "player" : "guardian",
        name: (en.def && en.def.name) || (isPlayer ? "敵方 #" + en.warId : "守城 MVP"),
        hp,
        maxHp,
        pct: Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100))),
        dist,
        x: en.x,
        y: en.y,
        ref: en,
      });
    }
    foes.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "player" ? -1 : 1;
      return a.id - b.id;
    });

    // 3. 我方（自己 ＋ 同公會在線隊友）
    const mates = [];
    if (g && g.guildWar) {
      const meCh = resolveRealRunChar(null);
      const myMaxHp = Math.max(1, Math.ceil((g.stats && g.stats.maxHp) || 1));
      const myHp = Math.max(0, Math.min(myMaxHp, Math.ceil(g.hp ?? myMaxHp)));
      mates.push({
        id: g.guildWar.me,
        name: (meCh && meCh.name) || "我方",
        hp: myHp,
        maxHp: myMaxHp,
        pct: Math.max(0, Math.min(100, Math.round((myHp / myMaxHp) * 100))),
        isMe: true,
        dead: !!(g.player && g.player.dead) || myHp <= 0,
      });
      if (g.guildWar.mates && typeof g.guildWar.mates.forEach === "function") {
        const mateList = [];
        g.guildWar.mates.forEach((m, id) => {
          if (!m) return;
          const mMax = Math.max(1, Math.ceil(m.mhp || 1));
          const mHp = Math.max(0, Math.min(mMax, Math.ceil(m.hp || 0)));
          mateList.push({
            id: m.id ?? id,
            name: m.name || ("隊友 #" + id),
            hp: mHp,
            maxHp: mMax,
            pct: Math.max(0, Math.min(100, Math.round((mHp / mMax) * 100))),
            isMe: false,
            dead: mHp <= 0,
          });
        });
        mateList.sort((a, b) => (a.id || 0) - (b.id || 0));
        for (const mt of mateList) mates.push(mt);
      }
    }

    // 同步確認目前鎖定狀態
    if (metalLocked) {
      gwRuntime.lockedTargetId = 0;
      gwRuntime.lockedTargetName = "華麗金屬";
    } else if (gwRuntime.lockedTargetId === 0) {
      gwRuntime.lockedTargetId = null;
      gwRuntime.lockedTargetName = "";
    } else if (gwRuntime.lockedTargetId !== null) {
      const stillAlive = foes.find((f) => f.id === gwRuntime.lockedTargetId);
      if (!stillAlive) {
        const oldName = gwRuntime.lockedTargetName;
        gwRuntime.lockedTargetId = null;
        gwRuntime.lockedTargetName = "";
        if (oldName) showGwToast("鎖定目標已陣亡或離場：" + oldName);
      } else {
        gwRuntime.lockedTargetName = stillAlive.name;
      }
    }

    return {
      metal: {
        hp: metalHp,
        maxHp: metalMaxHp,
        pct: metalMaxHp > 0 ? Math.max(0, Math.min(100, Math.round((metalHp / metalMaxHp) * 100))) : 0,
        locked: metalLocked,
        attackable: metalAttackable,
        status: metalStatus,
        dist: metalObj ? Math.round(Math.hypot(metalObj.x - px, metalObj.y - py)) : null,
      },
      foes,
      mates,
      lockedId: gwRuntime.lockedTargetId,
      lockedName: gwRuntime.lockedTargetName,
    };
  }

  function lockGuildWarMetal(desired) {
    const btn = document.querySelector("#guild-war-hud .war-focus");
    if (!btn || btn.disabled) {
      const txt = btn ? (btn.textContent || "").trim() : "";
      showGwToast(txt === "金屬無敵" ? "華麗金屬無敵中，暫時無法鎖定" : txt === "防守金屬" ? "我方防守中，不能攻擊華麗金屬" : "目前無法鎖定華麗金屬");
      return false;
    }
    const curLocked = (btn.textContent || "").trim() === "解除鎖定";
    if (typeof desired === "boolean" && desired === curLocked) return true;
    btn.click();
    const afterLocked = (btn.textContent || "").trim() === "解除鎖定";
    if (afterLocked) {
      gwRuntime.lockedTargetId = 0;
      gwRuntime.lockedTargetName = "華麗金屬";
      showGwToast("已鎖定：華麗金屬");
    } else {
      if (gwRuntime.lockedTargetId === 0) {
        gwRuntime.lockedTargetId = null;
        gwRuntime.lockedTargetName = "";
      }
      showGwToast("已解除華麗金屬鎖定");
    }
    updateGwAssistHud();
    return true;
  }

  function lockGuildWarEnemy(warId, silent = false) {
    const g = getActiveGwGame();
    if (!g || !g.player || g.player.dead) {
      if (!silent) showGwToast("陣亡或未進場，無法鎖定目標");
      return false;
    }
    const enemies = Array.isArray(g.enemies) ? g.enemies : [];
    const target = enemies.find((e) => e && e.warId === warId && !e.dead && !e.removed && (e.hp === undefined || e.hp > 0));
    if (!target) {
      if (gwRuntime.lockedTargetId === warId) {
        gwRuntime.lockedTargetId = null;
        gwRuntime.lockedTargetName = "";
      }
      if (!silent) showGwToast("該目標已陣亡或不在場上");
      updateGwAssistHud();
      return false;
    }
    // 透過原版 moveTo 觸發內部 selected = target.warId，隨即還原移動路徑，絕不強迫角色走向敵人
    const prevPath = g.movePath;
    try { g.moveTo(target.x, target.y); } catch {}
    g.movePath = prevPath;
    const name = (target.def && target.def.name) || ("目標 #" + warId);
    gwRuntime.lockedTargetId = warId;
    gwRuntime.lockedTargetName = name;
    if (!silent) showGwToast("已鎖定敵人：" + name + (warId > 0 ? " (#" + warId + ")" : ""));
    updateGwAssistHud();
    return true;
  }

  function cycleGuildWarEnemy() {
    const g = getActiveGwGame();
    if (!g || !g.player || g.player.dead) {
      showGwToast("目前無法鎖定敵方目標");
      return false;
    }
    const snap = getGuildWarSnapshot(g);
    const players = snap.foes.filter((f) => f.kind === "player");
    const pool = (players.length ? players : snap.foes).slice().sort((a, b) => a.dist - b.dist || a.id - b.id);
    if (!pool.length) {
      showGwToast("目前場上沒有可鎖定的敵方玩家");
      return false;
    }
    const curIdx = pool.findIndex((f) => f.id === gwRuntime.lockedTargetId);
    const next = curIdx >= 0 ? pool[(curIdx + 1) % pool.length] : pool[0];
    return lockGuildWarEnemy(next.id, false);
  }

  function unlockGuildWarTarget(silent = false) {
    const focusBtn = document.querySelector("#guild-war-hud .war-focus");
    const isMetalLocked = !!(focusBtn && (focusBtn.textContent || "").trim() === "解除鎖定");
    if (isMetalLocked && !focusBtn.disabled) {
      focusBtn.click();
      gwRuntime.lockedTargetId = null;
      gwRuntime.lockedTargetName = "";
      if (!silent) showGwToast("已解除目標鎖定");
      updateGwAssistHud();
      return true;
    }
    const g = getActiveGwGame();
    if (g && g.player && !g.player.dead && Array.isArray(g.enemies)) {
      // 找最近一隻活著的小怪切目標，避免原版 selected 繼續黏在敵方玩家身上
      let nearestMob = null;
      let bestD = Infinity;
      for (const en of g.enemies) {
        if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
        if (!(en.warId < 0) || en.guardianGuild) continue;
        const d = Math.hypot((en.x || 0) - g.player.x, (en.y || 0) - g.player.y);
        if (d < bestD) { bestD = d; nearestMob = en; }
      }
      if (nearestMob) {
        const prevPath = g.movePath;
        try { g.moveTo(nearestMob.x, nearestMob.y); } catch {}
        g.movePath = prevPath;
      } else if (focusBtn && !focusBtn.disabled) {
        // 無小怪時雙擊焦點鈕清回 null
        focusBtn.click();
        if ((focusBtn.textContent || "").trim() === "解除鎖定") focusBtn.click();
      }
    }
    gwRuntime.lockedTargetId = null;
    gwRuntime.lockedTargetName = "";
    if (!silent) showGwToast("已解除鎖定（改自由／清怪）");
    updateGwAssistHud();
    return true;
  }

  function applyGwHudPos(left, top) {
    if (!gwRuntime.hudEl) return;
    const rect = gwRuntime.hudEl.getBoundingClientRect();
    const w = rect.width || 308;
    const cl = Math.max(4, Math.min(window.innerWidth - Math.min(w, 120), left));
    const ct = Math.max(4, Math.min(window.innerHeight - 40, top));
    gwRuntime.hudEl.style.left = cl + "px";
    gwRuntime.hudEl.style.top = ct + "px";
    gwRuntime.hudEl.style.right = "auto";
  }

  function ensureGwHudToggleBtn() {
    const hudRoot = document.getElementById("guild-war-hud");
    if (!hudRoot) return;
    let btn = hudRoot.querySelector("#rm-gw-hud-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "rm-gw-hud-btn";
      btn.className = "ro-btn small";
      btn.title = "開關公會戰輔助小視窗（鍵盤 V ／ 搖桿 View）";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleGwAssistHud();
      });
      const leaveBtn = hudRoot.querySelector(".war-leave");
      if (leaveBtn && leaveBtn.parentNode === hudRoot) hudRoot.insertBefore(btn, leaveBtn);
      else hudRoot.appendChild(btn);
    }
    const opened = !!(gwRuntime.hudEl && !gwRuntime.hudEl.hidden);
    btn.textContent = opened ? "輔助 · 開" : "輔助";
  }

  function ensureGwAssistHud() {
    if (gwRuntime.hudEl || !document.body) return gwRuntime.hudEl;
    ensureStyles();
    const el = document.createElement("div");
    el.id = "rm-gw-hud";
    el.hidden = true;
    ["mousedown", "pointerdown", "touchstart", "wheel"].forEach((ev) => {
      el.addEventListener(ev, (e) => e.stopPropagation(), ev === "touchstart" ? { passive: true } : undefined);
    });
    el.innerHTML = `
      <div class="gw-head" data-gw-drag="1">
        <div class="gw-title">
          <span>公會戰輔助</span>
          <span class="gw-lock-pill" data-gw-lock-pill>自由目標</span>
        </div>
        <div class="gw-head-acts">
          <button type="button" class="gw-btn" data-gw-act="keys" title="展開／折疊搖桿與鍵盤按鍵提示">鍵位</button>
          <button type="button" class="gw-btn" data-gw-act="min" title="收合／展開內容">─</button>
          <button type="button" class="gw-btn" data-gw-act="close" title="關閉小視窗（V / View 重開）">×</button>
        </div>
      </div>
      <div class="gw-body" data-gw-body>
        <div class="gw-keys" data-gw-keys>
          <div class="gw-key-item"><kbd>A</kbd><kbd>T</kbd><span>鎖定金屬</span></div>
          <div class="gw-key-item"><kbd>X</kbd><kbd>R</kbd><span>切敵方玩家</span></div>
          <div class="gw-key-item"><kbd>B</kbd><kbd>U</kbd><span>解除鎖定</span></div>
          <div class="gw-key-item"><kbd>Y</kbd><kbd>Tab</kbd><span>開關戰況</span></div>
          <div class="gw-key-item"><kbd>View</kbd><kbd>V</kbd><span>開關此視窗</span></div>
          <div class="gw-key-item"><kbd>G</kbd><span>半自動走位</span></div>
        </div>
        <div class="gw-sec">
          <div class="gw-sec-head"><span>華麗金屬</span><span class="gw-sec-sub" data-gw-metal-status>—</span></div>
          <label class="gw-row gw-metal-row" data-gw-metal-row>
            <input type="checkbox" data-gw-lock-metal>
            <div class="gw-row-main">
              <div class="gw-row-top">
                <b class="gw-name">華麗金屬</b>
                <span class="gw-hp-txt" data-gw-metal-hp>—</span>
              </div>
              <div class="gw-bar-bg"><div class="gw-bar-fill metal" data-gw-metal-bar style="width:0%"></div></div>
            </div>
          </label>
        </div>
        <div class="gw-sec">
          <div class="gw-sec-head">
            <span>敵方目標（打勾鎖定擊殺）</span>
            <span class="gw-sec-sub" data-gw-foe-cnt>0 人</span>
          </div>
          <div class="gw-list" data-gw-foe-list></div>
        </div>
        <div class="gw-sec">
          <div class="gw-sec-head gw-sec-toggle" data-gw-act="mates">
            <span data-gw-mates-title>我方同公會玩家（免傷）</span>
            <span class="gw-sec-sub" data-gw-mate-cnt>0 人</span>
          </div>
          <div class="gw-list" data-gw-mate-list></div>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    gwRuntime.hudEl = el;

    const saved = readJson(GW_HUD_POS_KEY, null);
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      applyGwHudPos(saved.left, saved.top);
    }

    const head = el.querySelector("[data-gw-drag]");
    if (head) {
      head.addEventListener("mousedown", (e) => {
        if (e.target && e.target.closest("button,input,label")) return;
        const r = el.getBoundingClientRect();
        gwRuntime.hudDrag = { sx: e.clientX, sy: e.clientY, sl: r.left, st: r.top };
      });
      head.addEventListener("touchstart", (e) => {
        if (e.target && e.target.closest("button,input,label")) return;
        const t = e.touches && e.touches[0];
        if (!t) return;
        const r = el.getBoundingClientRect();
        gwRuntime.hudDrag = { sx: t.clientX, sy: t.clientY, sl: r.left, st: r.top };
      }, { passive: true });
    }
    window.addEventListener("mousemove", (e) => {
      if (!gwRuntime.hudDrag || !gwRuntime.hudEl) return;
      applyGwHudPos(gwRuntime.hudDrag.sl + (e.clientX - gwRuntime.hudDrag.sx), gwRuntime.hudDrag.st + (e.clientY - gwRuntime.hudDrag.sy));
    });
    window.addEventListener("mouseup", () => {
      if (!gwRuntime.hudDrag || !gwRuntime.hudEl) return;
      const r = gwRuntime.hudEl.getBoundingClientRect();
      try { localStorage.setItem(GW_HUD_POS_KEY, JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch {}
      gwRuntime.hudDrag = null;
    });
    window.addEventListener("touchmove", (e) => {
      if (!gwRuntime.hudDrag || !gwRuntime.hudEl || !e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      applyGwHudPos(gwRuntime.hudDrag.sl + (t.clientX - gwRuntime.hudDrag.sx), gwRuntime.hudDrag.st + (t.clientY - gwRuntime.hudDrag.sy));
    }, { passive: true });
    window.addEventListener("touchend", () => {
      if (!gwRuntime.hudDrag || !gwRuntime.hudEl) return;
      const r = gwRuntime.hudEl.getBoundingClientRect();
      try { localStorage.setItem(GW_HUD_POS_KEY, JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch {}
      gwRuntime.hudDrag = null;
    });

    el.addEventListener("click", (e) => {
      const actEl = e.target && e.target.closest ? e.target.closest("[data-gw-act]") : null;
      if (!actEl) return;
      const act = actEl.dataset.gwAct;
      if (act === "close") {
        toggleGwAssistHud(false);
      } else if (act === "min") {
        gwRuntime.hudMinimized = !gwRuntime.hudMinimized;
        updateGwAssistHud();
      } else if (act === "keys") {
        saveFarmCfg({ gwShowKeys: !farmCfg.gwShowKeys });
        updateGwAssistHud();
      } else if (act === "mates") {
        saveFarmCfg({ gwShowMates: !farmCfg.gwShowMates });
        updateGwAssistHud();
      }
    });

    el.addEventListener("change", (e) => {
      const inp = e.target;
      if (!inp || inp.tagName !== "INPUT" || inp.type !== "checkbox") return;
      if (inp.hasAttribute("data-gw-lock-metal")) {
        lockGuildWarMetal(inp.checked);
      } else if (inp.dataset.gwLockEnemy !== undefined) {
        const wid = Number(inp.dataset.gwLockEnemy);
        if (inp.checked) lockGuildWarEnemy(wid, false);
        else unlockGuildWarTarget(false);
      }
    });

    return el;
  }

  function updateGwAssistHud() {
    const hudRoot = document.getElementById("guild-war-hud");
    if (!hudRoot) {
      if (gwRuntime.hudEl && !gwRuntime.hudEl.hidden) gwRuntime.hudEl.hidden = true;
      gwRuntime.inWar = false;
      gwRuntime.lockedTargetId = null;
      gwRuntime.lockedTargetName = "";
      gwRuntime.hudLastSig = "";
      return;
    }
    gwRuntime.inWar = true;
    ensureGwHudToggleBtn();
    const el = gwRuntime.hudEl;
    if (!el || el.hidden || gwRuntime.hudDrag) return;

    const snap = getGuildWarSnapshot(getActiveGwGame());
    const pill = el.querySelector("[data-gw-lock-pill]");
    if (pill) {
      pill.textContent = snap.lockedId !== null ? ("鎖定：" + (snap.lockedName || "目標")) : "自由目標";
      pill.classList.toggle("on", snap.lockedId !== null);
    }

    const bodyEl = el.querySelector("[data-gw-body]");
    if (bodyEl) bodyEl.hidden = !!gwRuntime.hudMinimized;
    const minBtn = el.querySelector('[data-gw-act="min"]');
    if (minBtn) minBtn.textContent = gwRuntime.hudMinimized ? "□" : "─";
    const keysBtn = el.querySelector('[data-gw-act="keys"]');
    if (keysBtn) keysBtn.classList.toggle("on", !!farmCfg.gwShowKeys);
    const keysBox = el.querySelector("[data-gw-keys]");
    if (keysBox) keysBox.hidden = !farmCfg.gwShowKeys;
    if (gwRuntime.hudMinimized) return;

    // 更新華麗金屬列
    const metalChk = el.querySelector("[data-gw-lock-metal]");
    const metalRow = el.querySelector("[data-gw-metal-row]");
    const metalStatusEl = el.querySelector("[data-gw-metal-status]");
    const metalHpEl = el.querySelector("[data-gw-metal-hp]");
    const metalBarEl = el.querySelector("[data-gw-metal-bar]");
    if (metalChk) {
      metalChk.disabled = !snap.metal.attackable;
      metalChk.checked = !!snap.metal.locked;
    }
    if (metalRow) {
      metalRow.classList.toggle("locked", !!snap.metal.locked);
      metalRow.classList.toggle("disabled", !snap.metal.attackable);
    }
    if (metalStatusEl) metalStatusEl.textContent = snap.metal.status + (snap.metal.dist !== null ? " · 距 " + snap.metal.dist : "");
    if (metalHpEl) {
      metalHpEl.textContent = snap.metal.maxHp > 0
        ? `${snap.metal.hp.toLocaleString("zh-TW")} / ${snap.metal.maxHp.toLocaleString("zh-TW")} (${snap.metal.pct}%)`
        : `${snap.metal.hp.toLocaleString("zh-TW")}`;
    }
    if (metalBarEl) metalBarEl.style.width = snap.metal.pct + "%";

    // 更新敵方目標清單（僅名單 ID 增減時重建 DOM，平時原地更新數值避免中斷滑鼠勾選）
    const foeCntEl = el.querySelector("[data-gw-foe-cnt]");
    const foeListEl = el.querySelector("[data-gw-foe-list]");
    if (foeCntEl) {
      const pCnt = snap.foes.filter((f) => f.kind === "player").length;
      const gCnt = snap.foes.length - pCnt;
      foeCntEl.textContent = gCnt > 0 ? `${pCnt} 玩家 · ${gCnt} MVP` : `${pCnt} 人`;
    }
    const foeSig = snap.foes.map((f) => f.kind + ":" + f.id).join("|");
    if (foeListEl) {
      if (foeListEl.dataset.sig !== foeSig) {
        foeListEl.dataset.sig = foeSig;
        if (!snap.foes.length) {
          foeListEl.innerHTML = `<div class="gw-empty">場上目前無活著的敵方玩家</div>`;
        } else {
          foeListEl.innerHTML = snap.foes.map((f) => `
            <label class="gw-row" data-gw-foe-row="${f.id}">
              <input type="checkbox" data-gw-lock-enemy="${f.id}">
              <div class="gw-row-main">
                <div class="gw-row-top">
                  <span class="gw-name-wrap">
                    <span class="gw-id-tag ${f.kind === "guardian" ? "mvp" : ""}">${f.kind === "guardian" ? "MVP" : "#" + f.id}</span>
                    <b class="gw-name" data-gw-fname>${esc(f.name)}</b>
                  </span>
                  <span class="gw-dist" data-gw-fdist>距 ${f.dist}</span>
                </div>
                <div class="gw-row-mid">
                  <div class="gw-bar-bg"><div class="gw-bar-fill ${f.kind === "guardian" ? "mvp" : "foe"}" data-gw-fbar style="width:${f.pct}%"></div></div>
                  <span class="gw-hp-txt" data-gw-fhp>${f.hp.toLocaleString("zh-TW")}/${f.maxHp.toLocaleString("zh-TW")}</span>
                </div>
              </div>
            </label>
          `).join("");
        }
      }
      for (const f of snap.foes) {
        const row = foeListEl.querySelector(`[data-gw-foe-row="${f.id}"]`);
        if (!row) continue;
        const locked = snap.lockedId === f.id;
        row.classList.toggle("locked", locked);
        const chk = row.querySelector("input[type=checkbox]");
        if (chk && chk.checked !== locked) chk.checked = locked;
        const nameEl = row.querySelector("[data-gw-fname]");
        if (nameEl && nameEl.textContent !== f.name) nameEl.textContent = f.name;
        const distEl = row.querySelector("[data-gw-fdist]");
        if (distEl) distEl.textContent = (locked ? "鎖定 · " : "") + "距 " + f.dist;
        const barEl = row.querySelector("[data-gw-fbar]");
        if (barEl) barEl.style.width = f.pct + "%";
        const hpEl = row.querySelector("[data-gw-fhp]");
        if (hpEl) hpEl.textContent = `${f.hp.toLocaleString("zh-TW")}/${f.maxHp.toLocaleString("zh-TW")}`;
      }
    }

    // 更新同公會玩家清單
    const mateCntEl = el.querySelector("[data-gw-mate-cnt]");
    const mateTitleEl = el.querySelector("[data-gw-mates-title]");
    const mateListEl = el.querySelector("[data-gw-mate-list]");
    if (mateCntEl) mateCntEl.textContent = `${snap.mates.length} 人`;
    if (mateTitleEl) mateTitleEl.textContent = (farmCfg.gwShowMates ? "▾ " : "▸ ") + "我方同公會玩家（免傷）";
    if (mateListEl) {
      mateListEl.hidden = !farmCfg.gwShowMates;
      if (farmCfg.gwShowMates) {
        const mateSig = snap.mates.map((m) => (m.isMe ? "me:" : "m:") + m.id).join("|");
        if (mateListEl.dataset.sig !== mateSig) {
          mateListEl.dataset.sig = mateSig;
          mateListEl.innerHTML = snap.mates.map((m) => `
            <div class="gw-row mate" data-gw-mate-row="${m.id}">
              <div class="gw-row-main">
                <div class="gw-row-top">
                  <span class="gw-name-wrap">
                    <span class="gw-id-tag ally">${m.isMe ? "自己" : "#" + m.id}</span>
                    <b class="gw-name" data-gw-mname>${esc(m.name)}</b>
                  </span>
                  <span class="gw-hp-txt" data-gw-mhp>${m.dead ? "陣亡" : `${m.hp.toLocaleString("zh-TW")}/${m.maxHp.toLocaleString("zh-TW")}`}</span>
                </div>
                <div class="gw-bar-bg"><div class="gw-bar-fill ally" data-gw-mbar style="width:${m.pct}%"></div></div>
              </div>
            </div>
          `).join("");
        }
        for (const m of snap.mates) {
          const row = mateListEl.querySelector(`[data-gw-mate-row="${m.id}"]`);
          if (!row) continue;
          row.classList.toggle("dead", !!m.dead);
          const hpEl = row.querySelector("[data-gw-mhp]");
          if (hpEl) hpEl.textContent = m.dead ? "陣亡" : `${m.hp.toLocaleString("zh-TW")}/${m.maxHp.toLocaleString("zh-TW")}`;
          const barEl = row.querySelector("[data-gw-mbar]");
          if (barEl) barEl.style.width = m.pct + "%";
        }
      }
    }
  }

  function toggleGwAssistHud(force, silent = false) {
    if (!document.body) return;
    const hudRoot = document.getElementById("guild-war-hud");
    const el = ensureGwAssistHud();
    if (!el) return;
    const next = typeof force === "boolean" ? force : el.hidden;
    saveFarmCfg({ gwAssistHud: next });
    if (next && hudRoot) {
      el.hidden = false;
      updateGwAssistHud();
      if (!silent) showGwToast("公會戰輔助小視窗：已開啟");
    } else {
      el.hidden = true;
      if (!silent && hudRoot) showGwToast("公會戰輔助小視窗：已關閉（按 V 或 View 重開）");
    }
    ensureGwHudToggleBtn();
    if (panelEl && !panelEl.hidden && activeTab === "farm") renderPanel();
  }

  function startGwHudWatcher() {
    if (gwRuntime.hudTimer) return;
    const tickGwWatcher = () => {
      gwRuntime.hudTimer = 0;
      const hudRoot = document.getElementById("guild-war-hud");
      const prevInWar = gwRuntime.inWar;
      if (hudRoot) {
        if (!gwRuntime.inWar) {
          gwRuntime.inWar = true;
          ensureGwAssistHud();
          ensureGwHudToggleBtn();
          if (farmCfg.gwAssistHud && gwRuntime.hudEl) gwRuntime.hudEl.hidden = false;
        }
        updateGwAssistHud();
      } else if (gwRuntime.inWar || (gwRuntime.hudEl && !gwRuntime.hudEl.hidden)) {
        gwRuntime.inWar = false;
        gwRuntime.lockedTargetId = null;
        gwRuntime.lockedTargetName = "";
        if (gwRuntime.hudEl) gwRuntime.hudEl.hidden = true;
      }
      if (prevInWar !== gwRuntime.inWar && typeof scheduleGamepadPoll === "function") {
        scheduleGamepadPoll(false);
      }
      const nextDelay = gwRuntime.inWar ? 280 : 1000;
      gwRuntime.hudTimer = window.setTimeout(tickGwWatcher, nextDelay);
    };
    gwRuntime.hudTimer = window.setTimeout(tickGwWatcher, 1000);
  }
  if (typeof window !== "undefined") startGwHudWatcher();

  function showGwToast(text) {
    if (!document.body) return;
    if (!gwRuntime.toastEl) {
      const el = document.createElement("div");
      el.id = "rm-gw-toast";
      el.style.cssText = "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:2147483001;padding:6px 12px;border-radius:8px;background:rgba(15,23,42,.92);border:1px solid rgba(96,165,250,.55);color:#e2e8f0;font:600 12px/1.35 'Microsoft JhengHei','Noto Sans TC',system-ui,sans-serif;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.45);transition:opacity .2s";
      document.body.appendChild(el);
      gwRuntime.toastEl = el;
    }
    gwRuntime.toastEl.textContent = text;
    gwRuntime.toastEl.style.opacity = "1";
    gwRuntime.toastEl.hidden = false;
    if (gwRuntime.toastTimer) clearTimeout(gwRuntime.toastTimer);
    gwRuntime.toastTimer = window.setTimeout(() => {
      if (gwRuntime.toastEl) {
        gwRuntime.toastEl.style.opacity = "0";
        gwRuntime.toastEl.hidden = true;
      }
      gwRuntime.toastTimer = 0;
    }, 1700);
  }

  function applyGuildWarPath(game, tx, ty) {
    const px = game.player.x;
    const py = game.player.y;
    const d = Math.hypot(tx - px, ty - py);
    if (d < 10) {
      game.movePath = null;
      return;
    }
    if (d > 95 && game.walk && typeof game.walk.route === "function") {
      try {
        const legs = game.walk.route(px, py, tx, ty);
        if (legs && legs.length && Array.isArray(legs[0]) && legs[0].length) {
          game.movePath = legs[0];
          return;
        }
      } catch {}
    }
    game.movePath = [{ x: tx, y: ty }];
  }

  function tickGuildWarAssist(game) {
    if (!game || !game.guildWar || !game.player) return;
    activeGame = game;
    const now = performance.now();
    if (now - gwRuntime.lastTickAt < 140) return;
    gwRuntime.lastTickAt = now;

    const dead = !!(game.player.dead || game.guildWar.waiting);
    const focusBtn = document.querySelector("#guild-war-hud .war-focus");
    const focusText = focusBtn ? (focusBtn.textContent || "").trim() : "";
    const metalAttackable = !!(focusBtn && !focusBtn.disabled && (focusText === "鎖定金屬" || focusText === "解除鎖定"));

    // 1. 無敵結束／復活後自動鎖定華麗金屬（本輪只點一次，不搶手動解除鎖定）
    if (dead || !focusBtn || focusBtn.disabled || focusText === "金屬無敵" || focusText === "防守金屬" || focusText === "金屬已破") {
      gwRuntime.autoLockedPhase = false;
    } else if (farmCfg.gwAutoLock && !gwRuntime.autoLockedPhase && focusText === "鎖定金屬") {
      gwRuntime.autoLockedPhase = true;
      try { focusBtn.click(); } catch {}
      gwRuntime.lockedTargetId = 0;
      gwRuntime.lockedTargetName = "華麗金屬";
      showGwToast("無敵結束：已自動鎖定華麗金屬");
    }

    // 2. 公會戰半自動走位輔助（手動介入 1.5 秒內完全讓權）
    if (!farmCfg.gwAutoMove || dead || game.state !== "playing") return;
    if (now < gwRuntime.manualUntil) return;

    const px = game.player.x;
    const py = game.player.y;
    const st = gwRuntime.stuck;
    if (st.detourUntil > now) {
      game.movePath = [{ x: st.tx, y: st.ty }];
      return;
    }

    const pickups = Array.isArray(game.pickups) ? game.pickups : [];
    const enemies = Array.isArray(game.enemies) ? game.enemies : [];
    const maxHp = (game.stats && game.stats.maxHp) || 100;
    const curHp = game.hp ?? game.player.hp ?? maxHp;
    const lowHp = curHp < maxHp * 0.68;
    const chestCost = typeof game.chestCost === "function" ? game.chestCost() : 999999;
    const canAffordChest = (game.zeny || 0) >= chestCost;
    const isMelee = farmCfg.gwMoveStyle === "melee";
    const desiredRange = isMelee ? 68 : 225;

    let want = null;

    // 2a. 順手撿近處重要掉落物（低血補肉、免費／開得起的寶箱、經驗寶石）
    if (farmCfg.gwLootInWar && pickups.length) {
      let bestScore = -1e12;
      const gemRange = metalAttackable ? 150 : 320;
      for (let i = 0; i < pickups.length; i++) {
        const pk = pickups[i];
        if (!pk || pk.dead) continue;
        const d = Math.hypot(pk.x - px, pk.y - py);
        if (d < 14) continue;
        let prio = 0;
        if (pk.kind === "meat" && lowHp && d < 280) prio = 4800;
        else if (pk.kind === "chest" && pk.warBox && canAffordChest && d < (metalAttackable ? 220 : 420)) prio = 4500;
        else if (pk.kind === "magnet" && d < 260) prio = 4200;
        else if ((pk.kind === "gem_blue" || pk.kind === "gem_yellow" || pk.kind === "gem_red" || pk.kind === "gem") && d < gemRange) prio = 3400;
        else continue;
        const sc = prio - d;
        if (sc > bestScore) {
          bestScore = sc;
          want = { x: pk.x, y: pk.y };
        }
      }
    }

    // 2a-bis. 若玩家手動打勾鎖定了特定敵方玩家／守城 MVP → 優先保持在該目標輸出距離內追殺
    if (!want && gwRuntime.lockedTargetId !== null && gwRuntime.lockedTargetId !== 0) {
      const lockedFoe = enemies.find((e) => e && e.warId === gwRuntime.lockedTargetId && !e.dead && !e.removed && (e.hp === undefined || e.hp > 0));
      if (lockedFoe) {
        const d = Math.hypot(lockedFoe.x - px, lockedFoe.y - py);
        if (d > desiredRange + 24) {
          want = { x: lockedFoe.x, y: lockedFoe.y };
        } else if (!isMelee && d < 105) {
          const ang = Math.atan2(py - lockedFoe.y, px - lockedFoe.x);
          want = { x: px + Math.cos(ang) * 115, y: py + Math.sin(ang) * 115 };
        } else {
          game.movePath = null;
          st.at = 0;
          return;
        }
      }
    }

    // 2b. 攻方且無敵已結束 → 往華麗金屬走位並保持適當輸出距離
    if (!want && metalAttackable) {
      const metal = enemies.find((e) => e && e.warId === 0 && !e.dead);
      const mx = metal ? metal.x : 2240;
      const my = metal ? metal.y : 1600;
      const d = Math.hypot(mx - px, my - py);
      if (d > desiredRange + 28) {
        const ang = Math.atan2(py - my, px - mx);
        const stopR = isMelee ? 54 : Math.max(170, desiredRange - 15);
        want = { x: mx + Math.cos(ang) * stopR, y: my + Math.sin(ang) * stopR };
      } else {
        // 已進入安全拆水晶距離，停止移動穩定輸出
        game.movePath = null;
        st.at = 0;
        return;
      }
    }

    // 2c. 30 秒無敵期或守方 → 主動刷小怪搶最後一擊衝個人 +5 等
    if (!want) {
      let bestMob = null;
      let bestMobScore = -1e12;
      for (let i = 0; i < enemies.length; i++) {
        const en = enemies[i];
        if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
        if (en.warId === 0) continue;
        const isMob = en.warId < 0;
        if (!isMob && focusText !== "防守金屬") continue;
        const d = Math.hypot(en.x - px, en.y - py);
        if (d > 1400) continue;
        const hpRatio = en.maxHp > 0 ? (en.hp / en.maxHp) : 1;
        // 優先搶殘血怪與菁英怪的最後一擊
        const bonus = (isMob ? 400 : 0) + (en.elite ? 220 : 0) + (hpRatio < 0.45 ? 260 : 0);
        const sc = bonus - d;
        if (sc > bestMobScore) {
          bestMobScore = sc;
          bestMob = { x: en.x, y: en.y, d };
        }
      }
      if (bestMob) {
        if (bestMob.d > desiredRange + 20) {
          want = { x: bestMob.x, y: bestMob.y };
        } else if (!isMelee && bestMob.d < 110) {
          const ang = Math.atan2(py - bestMob.y, px - bestMob.x);
          want = { x: px + Math.cos(ang) * 110, y: py + Math.sin(ang) * 110 };
        } else {
          game.movePath = null;
          st.at = 0;
          return;
        }
      }
    }

    if (!want) {
      game.movePath = null;
      st.at = 0;
      return;
    }

    // 防卡牆檢測
    if (!st.at) {
      st.x = px; st.y = py; st.at = now;
    } else if (now - st.at > 900) {
      const moved = Math.hypot(px - st.x, py - st.y);
      st.x = px; st.y = py; st.at = now;
      if (moved < 8) {
        const baseAng = Math.atan2(want.y - py, want.x - px);
        const sideAng = baseAng + (Math.PI / 2) * gwRuntime.detourSign;
        gwRuntime.detourSign *= -1;
        st.tx = px + Math.cos(sideAng) * 120;
        st.ty = py + Math.sin(sideAng) * 120;
        st.detourUntil = now + 650;
        game.movePath = [{ x: st.tx, y: st.ty }];
        return;
      }
    }
    applyGuildWarPath(game, want.x, want.y);
  }

  function isFarmPickupSkipped(pk, now) {
    if (!pk) return true;
    const until = farmRuntime.skipPickups.get(pk);
    return !!(until && until > now);
  }

  function skipFarmPickup(pk, now, ms) {
    if (!pk) return;
    farmRuntime.skipPickups.set(pk, now + ms);
    if (farmRuntime.pickupTrack.ref === pk) {
      farmRuntime.pickupTrack = { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 };
    }
    farmRuntime.navCache.at = 0;
  }

  function computeFarmNavPath(game, px, py, tx, ty, strictReach) {
    const walk = game && game.walk;
    if (!walk) return [{ x: tx, y: ty }];
    let nx = tx;
    let ny = ty;
    try {
      if (typeof walk.nearestWalkable === "function") {
        [nx, ny] = walk.nearestWalkable(tx, ty);
        // 掉落物若校正落點與原位置落差過大（掉進厚牆／隔間死角），判定不可達
        if (strictReach && Math.hypot(nx - tx, ny - ty) > 95) return null;
      }
      if (typeof walk.lineClear === "function" && walk.lineClear(px, py, nx, ny)) {
        return [{ x: nx, y: ny }];
      }
      if (typeof walk.route === "function") {
        const legs = walk.route(px, py, nx, ny);
        if (legs && legs.length && Array.isArray(legs[0]) && legs[0].length) {
          return legs[0];
        }
      }
      if (typeof walk.pathTo === "function") {
        const p = walk.pathTo(px, py, nx, ny);
        if (Array.isArray(p) && p.length) return p;
      }
      return null;
    } catch {
      return [{ x: tx, y: ty }];
    }
  }

  function pickEscapeWaypoint(game, px, py, wantX, wantY) {
    const walk = game && game.walk;
    const baseAng = Math.atan2(wantY - py, wantX - px);
    const sign = farmRuntime.detourSign;
    farmRuntime.detourSign *= -1;
    const offsets = [0.45, -0.45, 0.7, -0.7, 0.9, -0.9, 1.0].map((k) => k * Math.PI * sign);
    const dists = [135, 95, 65];
    if (walk && typeof walk.walkable === "function") {
      for (const angOff of offsets) {
        const ang = baseAng + angOff;
        for (const r of dists) {
          const cx = px + Math.cos(ang) * r;
          const cy = py + Math.sin(ang) * r;
          if (!walk.walkable(cx, cy)) continue;
          if (typeof walk.lineClear === "function" && !walk.lineClear(px, py, cx, cy)) continue;
          return { x: cx, y: cy };
        }
      }
      if (typeof walk.nearestWalkable === "function") {
        const ang = baseAng + Math.PI * 0.65 * sign;
        const [nx, ny] = walk.nearestWalkable(px + Math.cos(ang) * 120, py + Math.sin(ang) * 120);
        return { x: nx, y: ny };
      }
    }
    const turnAng = baseAng + Math.PI * 0.55 * sign;
    return { x: px + Math.cos(turnAng) * 130, y: py + Math.sin(turnAng) * 130 };
  }

  function tickAutoFarm(game) {
    if (game && game.guildWar) {
      tickGuildWarAssist(game);
      return;
    }
    if (!farmRuntime.running || !game || game.state !== "playing" || !game.player) return;
    activeGame = game;
    farmRuntime.currentRunKills = game.kills || 0;
    const now = performance.now();
    if (now - farmRuntime.lastAiTickAt < 110) return;
    farmRuntime.lastAiTickAt = now;

    const px = game.player.x;
    const py = game.player.y;
    const st = farmRuntime.stuck;
    const walk = game.walk || null;
    const hasLineClear = !!(walk && typeof walk.lineClear === "function");

    if (st.detourUntil > now) {
      if (!Array.isArray(game.movePath) || !game.movePath.length) {
        game.movePath = [{ x: st.tx, y: st.ty }];
      }
      return;
    }

    const pickups = Array.isArray(game.pickups) ? game.pickups : [];
    const enemies = Array.isArray(game.enemies) ? game.enemies : [];
    const maxHp = (game.stats && game.stats.maxHp) || 100;
    const curHp = game.player.hp ?? maxHp;
    const lowHp = curHp < maxHp * 0.7;
    const chestCost = typeof game.chestCost === "function" ? game.chestCost() : 999999;
    const canAffordChest = (game.zeny || 0) >= chestCost;
    const isGemLike = (k) => k === "gem" || k === "gem_blue" || k === "gem_yellow" || k === "gem_red" || k === "zeny";

    let wantTarget = null;
    let wantPickup = null;
    let goingRaidGate = false;

    // 00. 大型遠征多層傳送點自動導航（如：無名島修道院 1F／B1 擊敗頭目後 90 秒內需抵達紅點傳送門）
    //     頭目倒下時遊戲會自動 vacuum() 吸寶且換層會把殘餘掉落物帶到下一層，因此直接最高優先沿避牆路徑前往傳送點
    const raidState = game.raid && game.raid.state;
    const raidGate = raidState && raidState.gateAt > 0 && !raidState.moveAt ? game.raid.gate : null;
    if (raidGate && Number.isFinite(raidGate.x) && Number.isFinite(raidGate.y)) {
      const gateDist = Math.hypot(raidGate.x - px, raidGate.y - py);
      const gateLeft = Math.max(0, Math.ceil((raidState.gateAt || 0) - (raidState.time || 0)));
      goingRaidGate = true;
      wantTarget = { x: raidGate.x, y: raidGate.y };
      farmRuntime.pickupTrack = { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 };
      if (gateDist <= Math.max(18, (raidGate.r || 42) * 0.55) && (!hasLineClear || walk.lineClear(px, py, raidGate.x, raidGate.y))) {
        farmRuntime.phaseNote = "已抵達傳送點 · 等待前往下一層";
      } else {
        farmRuntime.phaseNote = `前往下一層傳送點（剩 ${gateLeft}s · 距 ${Math.round(gateDist)}）`;
      }
    } else if (raidState && raidState.moveAt > 0) {
      farmRuntime.navCache.at = 0;
      if (farmRuntime.phase === "playing") {
        const moveLeft = Math.max(0, Math.ceil((raidState.moveAt || 0) - (raidState.time || 0)));
        farmRuntime.phaseNote = `傳送點已啟動 · ${moveLeft}s 後前往下一層`;
      }
    }

    const isBossFight = !!(game.wbRun || (farmRuntime.running && farmRuntime.boss && farmRuntime.boss.inBossRun));
    let potCount = 0;
    if (isBossFight) {
      try {
        const potSlot = game.runItems && game.runItems.slots && typeof game.runItems.slots.get === "function"
          ? game.runItems.slots.get("potion")
          : null;
        if (potSlot && potSlot.item === "p_pickup" && Array.isArray(potSlot.vals)) {
          potCount = potSlot.vals.length;
        }
      } catch {}
    }
    const potTarget = Math.floor(clampNum(farmCfg.bossPotionTarget, 0, 10, 4));
    const runSec = Number(game.time) || 0;
    const runLv = Number(game.level) || 1;
    const hitPotion = potTarget <= 0 || potCount >= potTarget;
    const hitWarmupTime = farmCfg.bossWarmupSec > 0 && runSec >= farmCfg.bossWarmupSec;
    const hitWarmupLv = farmCfg.bossWarmupLevel > 0 && runLv >= farmCfg.bossWarmupLevel;
    const inBossWarmup = isBossFight && farmCfg.bossMvpPriority && !hitPotion && !hitWarmupTime && !hitWarmupLv;
    const bossWarmupR = Math.round(clampNum(farmCfg.bossWarmupRange, 160, 600, 320));
    const bossPostMove = farmCfg.bossPostMoveMode === "inherit" ? farmCfg.moveMode : (farmCfg.bossPostMoveMode || "chase");

    if (isBossFight && farmCfg.bossMvpPriority && farmRuntime.phase === "playing") {
      const bTitle = farmRuntime.boss.activeTitle || (game.wbRun && game.wbRun.mode === "world" ? "世界王" : "副本王");
      if (inBossWarmup) {
        farmRuntime.phaseNote = `攻略 ${bTitle} · 邊打邊發育（採集藥水 ${potCount}/${potTarget} · Lv.${runLv}）`;
      } else {
        const doneTag = hitPotion
          ? (potTarget > 0 ? `採集藥水 ${potCount}/${potTarget}` : "直衝輸出")
          : (hitWarmupLv ? `Lv.${runLv} 保底` : `${Math.floor(runSec)}s 保底`);
        farmRuntime.phaseNote = `攻略 ${bTitle} · 全力輸出（${doneTag}）`;
      }
    }

    let mvpTarget = null;
    let mvpEnemy = null;
    if (isBossFight && farmCfg.bossMvpPriority && enemies.length) {
      let bestMvpD = Infinity;
      for (let i = 0; i < enemies.length; i++) {
        const en = enemies[i];
        if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
        if (!en.def || en.def.boss !== "mvp") continue;
        const d = Math.hypot(en.x - px, en.y - py);
        if (d < bestMvpD) {
          bestMvpD = d;
          mvpTarget = { x: en.x, y: en.y, dist: d, name: en.def.name || "MVP" };
          mvpEnemy = en;
        }
      }
    }

    // 0A. 皮里恩自動閃避強控／吸咬招式（全職業極限輸出優化版）：
    //     - 「大口吞食」（4 秒吸氣）：前 2.65 秒留正面扇形白賺 +50% 嘴巴獨立增傷（遠程站紅咬區外穩輸出），
    //       剩最後 1.35 秒時若仍在嘴前紅咬區才精準閃出，零被咬擊飛且全職業吃滿 +50% 嘴巴增傷！
    //     - 「石化紅圈」（4 秒預警、r=200）：自動走出安全圈外並鎖定不回頭踩圈，杜絕 6 秒停輸出！
    const phreeoniSwallow = (farmCfg.bossDodgeControl && mvpEnemy && mvpEnemy.def && mvpEnemy.def.id === "phreeoni"
      && mvpEnemy.swallow && !mvpEnemy.swallow.done && !(mvpEnemy.hiddenUntil > runSec))
      ? (() => {
          const stw = farmRuntime.phreeoniSwallowTrack;
          if (stw.ref !== mvpEnemy.swallow) {
            stw.ref = mvpEnemy.swallow;
            stw.startedAt = runSec;
          }
          const half = 40 * Math.PI / 180;
          const bRad = (mvpEnemy.def && mvpEnemy.def.radius) || 78;
          const back = Math.max(122, bRad / Math.sin(half));
          const ang = mvpEnemy.swallow.angle || 0;
          const elapsed = Math.max(0, runSec - stw.startedAt);
          return {
            bx: mvpEnemy.x,
            by: mvpEnemy.y,
            bRad,
            ang,
            half,
            back,
            fx: mvpEnemy.x - Math.cos(ang) * back,
            fy: mvpEnemy.y - Math.sin(ang) * back,
            biteReach: 170 + back,
            windReach: 480 + back,
            elapsed,
            biteImminent: elapsed >= 2.65,
          };
        })()
      : (() => {
          if (farmRuntime.phreeoniSwallowTrack.ref) {
            farmRuntime.phreeoniSwallowTrack = { ref: null, startedAt: 0 };
          }
          return null;
        })();

    const phreeoniStoneWarns = [];
    if (farmCfg.bossDodgeControl && Array.isArray(game.__phreeoniWarns) && game.__phreeoniWarns.length) {
      let writeIdx = 0;
      for (let i = 0; i < game.__phreeoniWarns.length; i++) {
        const w = game.__phreeoniWarns[i];
        if (!w || !(w.until > runSec)) continue;
        if (w.boss && (w.boss.dead || w.boss.removed)) continue;
        game.__phreeoniWarns[writeIdx++] = w;
        phreeoniStoneWarns.push(w);
      }
      game.__phreeoniWarns.length = writeIdx;
    }

    const inSwallowBite = (x, y, extraRad = 0.14, extraDist = 28) => {
      if (!phreeoniSwallow) return false;
      const dx = x - phreeoniSwallow.fx;
      const dy = y - phreeoniSwallow.fy;
      const d = Math.hypot(dx, dy);
      if (d > phreeoniSwallow.biteReach + extraDist) return false;
      if (Math.hypot(x - phreeoniSwallow.bx, y - phreeoniSwallow.by) <= phreeoniSwallow.bRad + 34) return true;
      const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - phreeoniSwallow.ang), Math.cos(Math.atan2(dy, dx) - phreeoniSwallow.ang)));
      return diff <= phreeoniSwallow.half + extraRad;
    };
    const inStoneWarn = (x, y, pad = 30) => {
      for (let i = 0; i < phreeoniStoneWarns.length; i++) {
        const w = phreeoniStoneWarns[i];
        if (Math.hypot(x - w.x, y - w.y) <= w.r + pad) return w;
      }
      return null;
    };
    const isPhreeoniHazard = (x, y) => (phreeoniSwallow && phreeoniSwallow.biteImminent && inSwallowBite(x, y, 0.14, 24)) || !!inStoneWarn(x, y, 28);

    let phreeoniDodging = false;
    if (phreeoniStoneWarns.length && inStoneWarn(px, py, 30)) {
      const hitW = inStoneWarn(px, py, 30);
      const safeR = hitW.r + 50;
      const bossAx = mvpTarget ? mvpTarget.x : hitW.x;
      const bossAy = mvpTarget ? mvpTarget.y : hitW.y;
      let bestSafe = null;
      let bestScore = Infinity;
      for (let k = 0; k < 16; k++) {
        const ta = (Math.PI * 2 * k) / 16;
        const tx = hitW.x + Math.cos(ta) * safeR;
        const ty = hitW.y + Math.sin(ta) * safeR;
        if ((phreeoniSwallow && phreeoniSwallow.biteImminent && inSwallowBite(tx, ty, 0.1, 18)) || inStoneWarn(tx, ty, 22)) continue;
        const wallPen = hasLineClear && !walk.lineClear(px, py, tx, ty) ? 360 : 0;
        const sc = Math.hypot(tx - px, ty - py) + Math.hypot(tx - bossAx, ty - bossAy) * 0.65 + wallPen;
        if (sc < bestScore) { bestScore = sc; bestSafe = { x: tx, y: ty }; }
      }
      if (!bestSafe) {
        const away = Math.atan2(py - hitW.y, px - hitW.x);
        bestSafe = { x: hitW.x + Math.cos(away) * safeR, y: hitW.y + Math.sin(away) * safeR };
      }
      wantTarget = bestSafe;
      phreeoniDodging = true;
      farmRuntime.phaseNote = "閃避皮里恩：石化紅圈（6 秒定身）";
    } else if (phreeoniSwallow && phreeoniSwallow.biteImminent && inSwallowBite(px, py)) {
      const ang = phreeoniSwallow.ang;
      const diff = Math.atan2(
        Math.sin(Math.atan2(py - phreeoniSwallow.fy, px - phreeoniSwallow.fx) - ang),
        Math.cos(Math.atan2(py - phreeoniSwallow.fy, px - phreeoniSwallow.fx) - ang)
      );
      const prefSide = diff >= 0 ? 1 : -1;
      const safeR = Math.max(128, phreeoniSwallow.bRad + 50);
      const frontSafeR = Math.max(225, phreeoniSwallow.bRad + 120);
      const distBoss = Math.hypot(px - phreeoniSwallow.bx, py - phreeoniSwallow.by);
      const candidates = [];
      // 遠距／已在正面中距（距王 > 135）：直接往正面退一步出紅咬區，同時保留 +50% 嘴巴增傷
      if (distBoss > 135 || bossPostMove === "kite" || bossPostMove === "stand") {
        candidates.push(
          { x: phreeoniSwallow.bx + Math.cos(ang + diff * 0.6) * frontSafeR, y: phreeoniSwallow.by + Math.sin(ang + diff * 0.6) * frontSafeR },
          { x: phreeoniSwallow.bx + Math.cos(ang) * (frontSafeR + 18), y: phreeoniSwallow.by + Math.sin(ang) * (frontSafeR + 18) }
        );
      }
      const offsets = [prefSide * 1.85, -prefSide * 1.85, prefSide * 2.25, -prefSide * 2.25, Math.PI];
      for (let i = 0; i < offsets.length; i++) {
        const ta = ang + offsets[i];
        candidates.push({ x: phreeoniSwallow.bx + Math.cos(ta) * safeR, y: phreeoniSwallow.by + Math.sin(ta) * safeR });
      }
      let bestSafe = null;
      let bestScore = Infinity;
      for (let i = 0; i < candidates.length; i++) {
        const cPt = candidates[i];
        if (inSwallowBite(cPt.x, cPt.y, 0.08, 12) || inStoneWarn(cPt.x, cPt.y, 24)) continue;
        const wallPen = hasLineClear && !walk.lineClear(px, py, cPt.x, cPt.y) ? 340 : 0;
        const sc = Math.hypot(cPt.x - px, cPt.y - py) + wallPen;
        if (sc < bestScore) { bestScore = sc; bestSafe = cPt; }
      }
      if (!bestSafe) {
        const ta = ang + prefSide * 1.95;
        bestSafe = { x: phreeoniSwallow.bx + Math.cos(ta) * (safeR + 50), y: phreeoniSwallow.by + Math.sin(ta) * (safeR + 50) };
      }
      wantTarget = bestSafe;
      phreeoniDodging = true;
      farmRuntime.phaseNote = "閃避皮里恩：嘴前紅咬區（保住 +50% 輸出）";
    } else if (phreeoniSwallow && !phreeoniSwallow.biteImminent && (bossPostMove === "kite" || bossPostMove === "stand") && inSwallowBite(px, py, 0.06, 10)) {
      // 遠程模式在吸氣前段被拉進 170 紅區邊緣時，往正面後退保持在 220px 扇形內繼續狂吃 +50% 嘴巴增傷
      const ang = phreeoniSwallow.ang;
      const frontSafeR = Math.max(230, phreeoniSwallow.bRad + 125);
      const tx = phreeoniSwallow.bx + Math.cos(ang) * frontSafeR;
      const ty = phreeoniSwallow.by + Math.sin(ang) * frontSafeR;
      if (!inStoneWarn(tx, ty, 24)) {
        wantTarget = { x: tx, y: ty };
        phreeoniDodging = true;
        farmRuntime.phaseNote = "皮里恩吸氣 · 正面紅區外吃 +50% 嘴巴增傷";
      }
    }

    const T3_PRIORITY_LABELS = {
      t3_caster: "薩滿施法者",
      t3_totem: "薩滿圖騰",
      kobold_banner: "部落旗幟",
    };

    // 0. 偵測全場高優先特殊目標（高難度修飾詞：薩滿施法者／薩滿圖騰／狗頭人旗幟；打王優先 MVP 或正前往傳送點時不干擾）
    let specialTarget = null;
    if (!goingRaidGate && !mvpTarget && !inBossWarmup && farmCfg.prioritizeT3Objects && enemies.length) {
      let bestSpecialScore = -1e12;
      for (let i = 0; i < enemies.length; i++) {
        const en = enemies[i];
        if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
        const eid = en.def && en.def.id;
        if (!eid || !T3_PRIORITY_LABELS[eid]) continue;
        const d = Math.hypot(en.x - px, en.y - py);
        const prioBonus = eid === "t3_caster" ? 220 : (eid === "t3_totem" ? 120 : 80);
        const sc = prioBonus - d;
        if (sc > bestSpecialScore) {
          bestSpecialScore = sc;
          specialTarget = { x: en.x, y: en.y, dist: d, id: eid, label: T3_PRIORITY_LABELS[eid] };
        }
      }
    }

    // 1. 優先撿取重要掉落物與開得起的寶箱（打王前期快衝寶箱與磁鐵，鑽地空檔全圖搶發育；後期收窄半徑衝 DPS；前往傳送點時跳過）
    if (!goingRaidGate && !phreeoniDodging && farmCfg.pickupPriority && pickups.length) {
      let hasLockedChest = false;
      if (!canAffordChest) {
        for (let i = 0; i < pickups.length; i++) {
          const pk = pickups[i];
          if (pk && !pk.dead && pk.kind === "chest" && !isFarmPickupSkipped(pk, now)) { hasLockedChest = true; break; }
        }
      }
      const bossPickR = clampNum(farmCfg.bossPickupRadius, 150, 900, 360);
      const bossVisibleForDps = !!(mvpTarget && !(mvpEnemy && mvpEnemy.hiddenUntil > runSec));
      const baseMaxDist = mvpTarget ? bossPickR : (inBossWarmup ? 850 : (specialTarget ? 340 : 1400));
      // 成型全力打王且王正在場上可輸出時，寶箱／磁鐵／補肉只順手撿 150px 內，遠的留到王鑽地無敵空檔再搶撿，避免離王斷輸出與斷站立增傷
      const tempPickupMaxR = (!inBossWarmup && bossVisibleForDps) ? Math.min(bossPickR, 150) : (inBossWarmup ? Math.max(bossPickR, mvpTarget ? 650 : 850) : baseMaxDist);
      let bestScore = -1e12;
      for (let i = 0; i < pickups.length; i++) {
        const pk = pickups[i];
        if (!pk || pk.dead || pk.kind === "mystery" || isFarmPickupSkipped(pk, now)) continue;
        let basePrio = 0;
        let allowDist = baseMaxDist;
        if (pk.kind === "card" || pk.kind === "egg" || pk.kind === "loot" || pk.kind === "ball" || pk.kind === "drop") {
          basePrio = 5000;
        } else if (pk.kind === "chest" && canAffordChest) {
          basePrio = inBossWarmup ? 5200 : 4600;
          allowDist = tempPickupMaxR;
        } else if (pk.kind === "magnet") {
          basePrio = inBossWarmup ? 5150 : 4200;
          allowDist = tempPickupMaxR;
        } else if (pk.kind === "meat" && lowHp) {
          basePrio = 4400;
          allowDist = tempPickupMaxR;
        } else if (pk.kind === "zeny" && hasLockedChest && !specialTarget) {
          if (mvpTarget) {
            if (!inBossWarmup) continue;
            if (Math.hypot(pk.x - mvpTarget.x, pk.y - mvpTarget.y) > bossWarmupR) continue;
            basePrio = 3000;
            allowDist = Math.max(bossWarmupR + 180, bossPickR);
          } else {
            basePrio = 2600;
          }
        } else {
          continue;
        }
        const dx = pk.x - px;
        const dy = pk.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist > allowDist) continue;
        let wallPenalty = 0;
        if (hasLineClear && !walk.lineClear(px, py, pk.x, pk.y)) {
          wallPenalty = 380;
        }
        const sc = basePrio - dist - wallPenalty;
        if (sc > bestScore) {
          bestScore = sc;
          wantTarget = { x: pk.x, y: pk.y };
          wantPickup = pk;
        }
      }
    }

    // 1.5. 優先奔赴並擊殺場上的薩滿施法者／薩滿圖騰／部落旗幟
    if (!wantTarget && specialTarget) {
      farmRuntime.phaseNote = `優先清除：${specialTarget.label}（距 ${Math.round(specialTarget.dist)}）`;
      if (farmCfg.moveMode === "kite") {
        const targetRange = Math.min(farmCfg.kiteRange || 170, 165);
        if (specialTarget.dist > targetRange + 22) {
          wantTarget = { x: specialTarget.x, y: specialTarget.y };
        } else if (specialTarget.dist < 68) {
          const ang = Math.atan2(py - specialTarget.y, px - specialTarget.x);
          wantTarget = { x: specialTarget.x + Math.cos(ang) * 95, y: specialTarget.y + Math.sin(ang) * 95 };
        } else {
          const ang = Math.atan2(py - specialTarget.y, px - specialTarget.x) + 0.45;
          wantTarget = { x: specialTarget.x + Math.cos(ang) * targetRange, y: specialTarget.y + Math.sin(ang) * targetRange };
        }
      } else {
        if (specialTarget.dist > 44) {
          wantTarget = { x: specialTarget.x, y: specialTarget.y };
        } else {
          const ang = Math.atan2(py - specialTarget.y, px - specialTarget.x) + 0.65;
          wantTarget = { x: specialTarget.x + Math.cos(ang) * 36, y: specialTarget.y + Math.sin(ang) * 36 };
        }
      }
    } else if (!specialTarget && farmRuntime.phase === "playing" && typeof farmRuntime.phaseNote === "string" && farmRuntime.phaseNote.startsWith("優先清除：")) {
      farmRuntime.phaseNote = `掛機中 · 第 ${farmRuntime.runsDone + 1} 場`;
    }

    // 2. 無重要掉落物時，依走位模式尋怪或吸經驗球（隔牆經驗球降權並套用黑名單）
    const pickBestGem = (maxD, anchorX, anchorY, maxFromAnchor, anchorWeight = 0) => {
      if (!farmCfg.pickupGems || !pickups.length) return null;
      let bestGem = null;
      let bestScore = Infinity;
      for (let i = 0; i < pickups.length; i++) {
        const pk = pickups[i];
        if (!pk || pk.dead || !isGemLike(pk.kind) || isFarmPickupSkipped(pk, now)) continue;
        const d = Math.hypot(pk.x - px, pk.y - py);
        if (d <= 14 || d >= maxD) continue;
        let dAnchor = 0;
        if (maxFromAnchor > 0) {
          dAnchor = Math.hypot(pk.x - anchorX, pk.y - anchorY);
          if (dAnchor > maxFromAnchor) continue;
        }
        const effD = d + dAnchor * anchorWeight + (hasLineClear && !walk.lineClear(px, py, pk.x, pk.y) ? 280 : 0);
        if (effD < bestScore) { bestScore = effD; bestGem = pk; }
      }
      return bestGem;
    };

    // 2A. 打王兩階段 AI（全職業輸出強化版）：
    //   - 貼王到位（<= 64px）即站停輸出，不無意義繞圈 → 讓弓手吃滿 +15% 站立增傷，法／祭／鍊／智／武僧地面技與近戰連擊 100% 壓死在王身上
    let bossHoldPosition = false;
    if (!wantTarget && mvpTarget) {
      const kiteR = farmCfg.kiteRange || 170;
      const bossHoldDist = Math.max(64, (mvpEnemy && mvpEnemy.def && mvpEnemy.def.radius ? mvpEnemy.def.radius * 0.65 : 56));
      if (inBossWarmup) {
        // 先掃「以王為中心、技能持續打得到王」輸出圈內的經驗球（順路且靠近王者優先）
        const g = pickBestGem(bossWarmupR * 2 + 120, mvpTarget.x, mvpTarget.y, bossWarmupR, 0.35);
        if (g) {
          wantTarget = { x: g.x, y: g.y };
          wantPickup = g;
        } else if (mvpTarget.dist > bossHoldDist) {
          wantTarget = { x: mvpTarget.x, y: mvpTarget.y };
        } else {
          bossHoldPosition = true;
        }
      } else if (bossPostMove === "stand") {
        // 成型原地站樁：只在伸手可及（130px）才微調吸球，其餘 100% 站樁輸出
        const g = pickBestGem(130, mvpTarget.x, mvpTarget.y, 240);
        if (g) { wantTarget = { x: g.x, y: g.y }; wantPickup = g; }
        else bossHoldPosition = true;
      } else if (bossPostMove === "kite") {
        if (mvpTarget.dist > kiteR * 1.18) {
          wantTarget = { x: mvpTarget.x, y: mvpTarget.y };
        } else if (mvpTarget.dist < Math.max(76, kiteR * 0.65)) {
          const ang = Math.atan2(py - mvpTarget.y, px - mvpTarget.x);
          wantTarget = { x: mvpTarget.x + Math.cos(ang) * kiteR, y: mvpTarget.y + Math.sin(ang) * kiteR };
        } else {
          // 處於理想風箏距離時直接停步輸出，兼吃站立增傷
          bossHoldPosition = true;
        }
      } else {
        // 預設貼王輸出（chase）：衝至王旁即原地停穩滿輸出，王移動超出範圍立刻跟上
        if (mvpTarget.dist > bossHoldDist) {
          wantTarget = { x: mvpTarget.x, y: mvpTarget.y };
        } else {
          bossHoldPosition = true;
        }
      }
    } else if (!wantTarget && inBossWarmup) {
      // 王剛好鑽地隱藏的空檔 → 立刻放開半徑 850px 全力掃經驗球搶等級！
      const g = pickBestGem(850);
      if (g) { wantTarget = { x: g.x, y: g.y }; wantPickup = g; }
    }

    if (!wantTarget && !bossHoldPosition) {
      let nearest = null;
      let nearestDist = Infinity;
      let threatX = 0;
      let threatY = 0;
      let threatCount = 0;
      const kiteR = farmCfg.kiteRange || 170;

      for (let i = 0; i < enemies.length; i++) {
        const en = enemies[i];
        if (!en || en.dead || en.removed || (en.hp !== undefined && en.hp <= 0)) continue;
        const dx = en.x - px;
        const dy = en.y - py;
        const d = Math.hypot(dx, dy);
        let effD = en.def && en.def.boss ? d * 0.8 : d;
        if (hasLineClear && d < 650 && !walk.lineClear(px, py, en.x, en.y)) effD += 220;
        if (effD < nearestDist) {
          nearestDist = effD;
          nearest = { x: en.x, y: en.y, dist: d };
        }
        if (d < kiteR * 1.15 && d > 1) {
          const w = (kiteR * 1.15 - d) / (kiteR * 1.15);
          threatX += (dx / d) * w;
          threatY += (dy / d) * w;
          threatCount++;
        }
      }

      if (farmCfg.moveMode === "stand") {
        const g = pickBestGem(180);
        if (g) { wantTarget = { x: g.x, y: g.y }; wantPickup = g; }
      } else if (farmCfg.moveMode === "kite") {
        if (nearest && nearest.dist < kiteR * 0.78 && threatCount > 0) {
          const mag = Math.hypot(threatX, threatY) || 1;
          wantTarget = { x: px - (threatX / mag) * 120, y: py - (threatY / mag) * 120 };
        } else if (nearest && nearest.dist > kiteR * 1.35) {
          wantTarget = { x: nearest.x, y: nearest.y };
        } else {
          const g = pickBestGem(420);
          if (g) { wantTarget = { x: g.x, y: g.y }; wantPickup = g; }
        }
      } else {
        if (nearest) {
          if (nearest.dist > 56) {
            wantTarget = { x: nearest.x, y: nearest.y };
          }
        } else {
          const g = pickBestGem(600);
          if (g) { wantTarget = { x: g.x, y: g.y }; wantPickup = g; }
        }
      }
    }

    if (!wantTarget) {
      game.movePath = null;
      st.at = 0;
      farmRuntime.pickupTrack = { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 };
      return;
    }

    // 2.5. 若玩家目前已在安全區外，但下一個貼王／撿球目標會把角色拉進皮里恩吞食扇形或石化紅圈，先原地安全輸出等招式結束
    if (!phreeoniDodging && (phreeoniSwallow || phreeoniStoneWarns.length) && isPhreeoniHazard(wantTarget.x, wantTarget.y)) {
      game.movePath = null;
      st.at = 0;
      farmRuntime.pickupTrack = { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 };
      farmRuntime.phaseNote = phreeoniSwallow ? "避開皮里恩大口吞食 · 側後方持續輸出" : "避開皮里恩石化圈 · 圈外持續輸出";
      return;
    }

    // 3. 追蹤目前撿寶目標：超過 3.6 秒無實質逼近直接暫時略過，防止死磕撿不到的掉落物
    const pt = farmRuntime.pickupTrack;
    if (wantPickup) {
      const curD = Math.hypot(wantPickup.x - px, wantPickup.y - py);
      if (pt.ref !== wantPickup) {
        farmRuntime.pickupTrack = { ref: wantPickup, startedAt: now, bestDist: curD, lastProgressAt: now, stuckHits: 0 };
      } else {
        if (curD < pt.bestDist - 22) {
          pt.bestDist = curD;
          pt.lastProgressAt = now;
        }
        if (now - pt.lastProgressAt > 3600 || now - pt.startedAt > 9000) {
          skipFarmPickup(wantPickup, now, isGemLike(wantPickup.kind) ? 15000 : 20000);
          game.movePath = null;
          return;
        }
      }
    } else if (pt.ref) {
      farmRuntime.pickupTrack = { ref: null, startedAt: 0, bestDist: Infinity, lastProgressAt: 0, stuckHits: 0 };
    }

    // 4. 防卡牆檢測：每 0.75 秒檢查位移，若卡死則挑真正可行走的空曠方向脫困，並累計撿寶卡牆次數
    if (!st.at) {
      st.x = px; st.y = py; st.at = now;
    } else if (now - st.at > 750) {
      const moved = Math.hypot(px - st.x, py - st.y);
      st.x = px; st.y = py; st.at = now;
      if (moved < 8) {
        if (wantPickup && farmRuntime.pickupTrack.ref === wantPickup) {
          farmRuntime.pickupTrack.stuckHits += 1;
          if (farmRuntime.pickupTrack.stuckHits >= 2) {
            skipFarmPickup(wantPickup, now, isGemLike(wantPickup.kind) ? 15000 : 20000);
          }
        }
        const escPt = pickEscapeWaypoint(game, px, py, wantTarget.x, wantTarget.y);
        st.tx = escPt.x;
        st.ty = escPt.y;
        st.detourUntil = now + 620;
        farmRuntime.navCache.at = 0;
        game.movePath = [escPt];
        return;
      }
    }

    // 5. 若正沿多段避牆路徑前往同一目標，保留現有路徑不打斷轉彎（大型遠征傳送點延長快取至 2.4s，避免大圖頻繁重跑全圖尋路）
    const nc = farmRuntime.navCache;
    const navKeepMs = goingRaidGate ? 2400 : 450;
    if (Array.isArray(game.movePath) && game.movePath.length > 0 && now - nc.at < navKeepMs && Math.hypot(wantTarget.x - nc.tx, wantTarget.y - nc.ty) < 28) {
      return;
    }

    // 6. 全面使用避牆尋路（無障礙走直線、有牆自動繞走廊／門口；不可達掉落物立即拉黑略過）
    const navPath = computeFarmNavPath(game, px, py, wantTarget.x, wantTarget.y, !!wantPickup);
    if (!navPath) {
      if (wantPickup) {
        skipFarmPickup(wantPickup, now, isGemLike(wantPickup.kind) ? 15000 : 25000);
        game.movePath = null;
        return;
      }
      game.movePath = [wantTarget];
      return;
    }
    nc.tx = wantTarget.x;
    nc.ty = wantTarget.y;
    nc.at = now;
    game.movePath = navPath;
  }

  const api = {
    get: () => cfg,
    set: (patch) => {
      cachedEffectiveMode = null;
      const next = saveCfg({ ...cfg, ...patch });
      if (patch && Object.prototype.hasOwnProperty.call(patch, "hpMult") && activeGame && typeof activeGame.recomputeStats === "function") {
        try { activeGame.recomputeStats(); } catch {}
      }
      return next;
    },
    setActiveChar: (ch) => {
      if (isRealCharObj(ch)) activeChar = ch;
    },
    setLoggedInCharId: (cid) => {
      const next = typeof cid === "string" && cid !== "dev" ? cid : "";
      loggedInCharId = next;
      if (next) {
        try { sessionStorage.setItem(LAST_CHAR_SESSION_KEY, next); } catch {}
        if (selectedCharId !== next) {
          selectedCharId = next;
          gearDraftUid = "";
          gearDraft = null;
          expandedAutoSkill = "";
        }
        if (panelEl && !panelEl.hidden) renderPanel();
      }
    },
    setRunChar: (ch) => {
      if (!isRealCharObj(ch)) {
        invalidateAutoCache();
        return;
      }
      runChar = ch;
      activeChar = runChar;
      loggedInCharId = runChar.id;
      try { sessionStorage.setItem(LAST_CHAR_SESSION_KEY, runChar.id); } catch {}
      if (selectedCharId !== runChar.id) {
        selectedCharId = runChar.id;
        gearDraftUid = "";
        gearDraft = null;
        expandedAutoSkill = "";
      }
      invalidateAutoCache();
    },
    bindGame: (g) => {
      if (g && typeof g === "object") activeGame = g;
    },
    syncGame: (g) => {
      if (g && typeof g === "object") {
        activeGame = g;
        cachedEffectiveMode = computeEffectiveRarityMode();
      }
    },
    getEffectiveRarityMode: () => getEffectiveRarityMode(),
    wantsAutoLevelUp: (q, ch) => {
      if (q) activeGame = q;
      if (isRealCharObj(ch)) runChar = ch;
      const p = getActiveRunPlan(ch, q);
      return !!(p && p.enabled);
    },
    handleLevelUp: (q, hand, ch, onDone) => handleLevelUp(q, hand, ch, onDone),
    wantsAutoDeity: (q) => {
      if (q) activeGame = q;
      const p = getActiveRunPlan(null, q);
      return !!(p && p.enabled && p.autoDeity);
    },
    handleSkillDeity: (q, cands, onDone) => handleSkillDeity(q, cands, onDone),
    wantsAutoChest: (q) => {
      if (q) activeGame = q;
      const p = getActiveRunPlan(null, q);
      return !!(p && p.chestEnabled);
    },
    handleChest: (q, hand, onDone) => handleChest(q, hand, onDone),
    markAdvance: (g) => {
      if (g && typeof g === "object") activeGame = g;
      if (!farmRuntime.inWorkerPump) {
        const now = performance.now();
        farmRuntime.lastRafAdvanceAt = now;
        farmRuntime.lastWorkerPumpAt = now;
      }
    },
    tickAutoFarm: (g, dt) => tickAutoFarm(g, dt),
    shouldSkipDropReveal: () => !!(farmRuntime.running && farmCfg.skipDropReveal),
    onAutoFarmRunOver: (g, win, abandoned) => onAutoFarmRunOver(g, win, abandoned),
    isAutoFarmActive: () => !!farmRuntime.running,
    shouldSkipIdleKick: () => !!(farmRuntime.running || farmCfg.preventIdleKick),
    isGamepadBlocked: () => isGamepadBlocked(),
    onDamageLog: (g, src, part, dmg, raw) => onDamageLog(g, src, part, dmg, raw),
    onBossDamage: (g, src, part, mainDmg, provDmg, bossType) => onBossDamage(g, src, part, mainDmg, provDmg, bossType),
    guardStashWrite: (stash, registerRemoved, getEquippedMap, collectCosmetics) =>
      guardStashWrite(stash, registerRemoved, getEquippedMap, collectCosmetics),
    getBonusStat: (charObj) => {
      const target = charObj || activeChar;
      const charVal = Math.floor(Number(target && target._modBonusStat) || 0);
      const fromChars = target ? charVal : readMaxCharBonus().maxStat;
      return Math.max(0, cfg.globalBonusStat, fromChars);
    },
    getBonusTalent: (charObj) => {
      const target = charObj || activeChar;
      const charVal = Math.floor(Number(target && target._modBonusTalent) || 0);
      const fromChars = target ? charVal : readMaxCharBonus().maxTalent;
      return Math.max(0, cfg.globalBonusTalent, fromChars);
    },
    toggle: () => togglePanel(),
  };

  globalThis.__RO_MOD = api;

  // ---------- 2.5.0 官方雲端資產上限健檢（對齊 server/game-security.sql） ----------
  const CLOUD_RARE_ITEMS = new Set([1124, 1131, 1133, 1138, 1222, 1261, 1262, 1265, 1304, 1370, 1413, 1466, 1528, 1530, 1557, 1558, 1613, 1722, 1734, 1812, 1813, 1913, 1964, 2107, 2108, 2115, 2254, 2255, 2256, 2282, 2311, 2353, 2357, 2367, 2410, 2418, 2419, 2507, 2515, 2614, 2629, 2630, 2678, 2679, 5013, 5038, 13001, 13156, 13160, 13303, 13435]);
  const CLOUD_RARE_CARDS = new Set([4064, 4099, 4104, 4109, 4112, 4113, 4121, 4122, 4126, 4127, 4133, 4138, 4142, 4145, 4146, 4148, 4160, 4166, 4169, 4175, 4185, 4187, 4194, 4196, 4204, 4206, 4208, 4215, 4216, 4220, 4222, 4229, 4230, 4231, 4235, 4243, 4244, 4246, 4251, 4253, 4263, 4268, 4275, 4277, 4282, 4286, 4293, 4297, 4299, 4303, 4305, 4311, 4313, 4315, 4318, 4319, 4323, 4324, 4329, 4331, 4378, 4379, 4380, 4381, 4382, 4383, 4384, 4385, 4386, 4415, 4416, 4417, 4418, 4419, 4431, 4435, 4436, 4437, 4438, 4439, 4440, 4441, 4625, 4626, 95101, 95102, 95103]);
  const CLOUD_LIMITS = {
    rare: 2000,
    kafra: 10000000,
    dust: 1000000,
    stockTotal: 200000,
    gearCount: 5000,
    stashEntries: 1500,
    singleMax: 100000,
    charCount: 20,
  };

  // ---------- 資產防護閥（自動封頂攔截 ＋ 多組 6 維保留規則組 ＋ 手動拆分賣刪） ----------
  const GUARD_TARGET_OPTIONS = [
    { id: "all", label: "全部裝備（含武器＋防具）" },
    { id: "all_armor", label: "全部防具與飾品（不含武器）" },
    { id: "slot:head_top", label: "部位：頭上" },
    { id: "slot:head_mid", label: "部位：頭中" },
    { id: "slot:head_low", label: "部位：頭下" },
    { id: "slot:armor", label: "部位：盔甲" },
    { id: "slot:garment", label: "部位：披肩" },
    { id: "slot:shoes", label: "部位：鞋子" },
    { id: "slot:acc", label: "部位：飾品" },
    { id: "slot:shield", label: "部位：盾牌" },
    { id: "slot:weapon", label: "武器：全部武器" },
    ...Object.entries(WTYPE_LABELS).map(([k, zh]) => ({ id: "wtype:" + k, label: "武器：" + zh })),
  ];

  const DEFAULT_GUARD = {
    kafraCapEnabled: false,
    kafraCap: 9000000,
    dustCapEnabled: false,
    dustCap: 900000,
    cardCapEnabled: false,
    normalCardCap: 10,
    rareCardCap: 8,
    cardOverflowAction: "drop", // "drop" | "sell"
    gearAutoEnabled: false,
    gearAction: "sell",         // "sell" | "delete"
    gearAutoCollectCos: true,
    gearMaxTier: 3,
    gearSellQualities: [0, 1, 2, 3],
    gearProtectRelic: true,
    gearProtectRareItem: false,
    keepRulesEnabled: true,
    keepRulesStrict: true,
    keepRules: [
      { id: "rule_1", enabled: true, target: "wtype:롯드", minTier: 4, minQuality: 3, stats: ["int", "dex"] },
      { id: "rule_2", enabled: true, target: "wtype:활", minTier: 4, minQuality: 3, stats: ["dex", "str"] },
    ],
  };

  function normalizeGuardRule(r, idx) {
    const validStats = Array.isArray(r && r.stats)
      ? [...new Set(r.stats.filter((s) => STAT_KEYS.includes(s)))]
      : [];
    return {
      id: (r && typeof r.id === "string" && r.id) ? r.id : ("rule_" + (idx + 1) + "_" + Date.now().toString(36)),
      enabled: !r || r.enabled !== false,
      target: (r && typeof r.target === "string" && GUARD_TARGET_OPTIONS.some((o) => o.id === r.target)) ? r.target : "all",
      minTier: Math.max(1, Math.min(4, Math.floor(Number(r && r.minTier) || 1))),
      minQuality: Math.max(0, Math.min(5, Math.floor(Number(r && r.minQuality) || 0))),
      stats: validStats,
    };
  }

  function loadGuardCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(GUARD_KEY) || "null");
      if (!raw || typeof raw !== "object") {
        return {
          ...DEFAULT_GUARD,
          gearSellQualities: [...DEFAULT_GUARD.gearSellQualities],
          keepRules: DEFAULT_GUARD.keepRules.map((r, i) => normalizeGuardRule(r, i)),
        };
      }
      const quals = Array.isArray(raw.gearSellQualities)
        ? [...new Set(raw.gearSellQualities.map(Number).filter((q) => Number.isInteger(q) && q >= 0 && q <= 5))]
        : [...DEFAULT_GUARD.gearSellQualities];
      const rules = Array.isArray(raw.keepRules)
        ? raw.keepRules.map((r, i) => normalizeGuardRule(r, i))
        : DEFAULT_GUARD.keepRules.map((r, i) => normalizeGuardRule(r, i));
      return {
        kafraCapEnabled: !!raw.kafraCapEnabled,
        kafraCap: Math.floor(clampNum(raw.kafraCap, 0, 10000000, DEFAULT_GUARD.kafraCap)),
        dustCapEnabled: !!raw.dustCapEnabled,
        dustCap: Math.floor(clampNum(raw.dustCap, 0, 1000000, DEFAULT_GUARD.dustCap)),
        cardCapEnabled: !!raw.cardCapEnabled,
        normalCardCap: Math.floor(clampNum(raw.normalCardCap, 0, 9999, DEFAULT_GUARD.normalCardCap)),
        rareCardCap: Math.floor(clampNum(raw.rareCardCap, 0, 9999, DEFAULT_GUARD.rareCardCap)),
        cardOverflowAction: raw.cardOverflowAction === "sell" ? "sell" : "drop",
        gearAutoEnabled: !!raw.gearAutoEnabled,
        gearAction: raw.gearAction === "delete" ? "delete" : "sell",
        gearAutoCollectCos: raw.gearAutoCollectCos !== false,
        gearMaxTier: Math.max(1, Math.min(4, Math.floor(Number(raw.gearMaxTier) || DEFAULT_GUARD.gearMaxTier))),
        gearSellQualities: quals,
        gearProtectRelic: raw.gearProtectRelic !== false,
        gearProtectRareItem: !!raw.gearProtectRareItem,
        keepRulesEnabled: raw.keepRulesEnabled !== false,
        keepRulesStrict: raw.keepRulesStrict !== false,
        keepRules: rules,
      };
    } catch {
      return {
        ...DEFAULT_GUARD,
        gearSellQualities: [...DEFAULT_GUARD.gearSellQualities],
        keepRules: DEFAULT_GUARD.keepRules.map((r, i) => normalizeGuardRule(r, i)),
      };
    }
  }

  let guardCfg = loadGuardCfg();
  let guardCardSplitScope = "all"; // "all" | "normal" | "rare"
  let guardCardSplitKeep = 4;
  const guardStats = {
    gearCleaned: 0,
    cardsCapped: 0,
    kafraCappedCount: 0,
    dustCappedCount: 0,
  };

  function saveGuardCfg(patch) {
    const merged = { ...guardCfg, ...(patch || {}) };
    try { localStorage.setItem(GUARD_KEY, JSON.stringify(merged)); } catch {}
    guardCfg = loadGuardCfg();
    return guardCfg;
  }

  function ruleAppliesToItem(rule, def) {
    if (!rule || !def) return false;
    const t = rule.target || "all";
    if (t === "all") return true;
    if (t === "all_armor") return def.slot !== "weapon";
    if (t.startsWith("slot:")) return def.slot === t.slice(5);
    if (t.startsWith("wtype:")) return def.slot === "weapon" && def.wtype === t.slice(6);
    return false;
  }

  function itemMatchesKeepRule(item, def, rule) {
    if (!item || !def || !rule || !rule.enabled) return false;
    if (!ruleAppliesToItem(rule, def)) return false;
    const tier = Math.max(1, Math.floor(Number(item.tier) || 1));
    const qual = Math.max(0, Math.floor(Number(item.quality) || 0));
    if (tier < (rule.minTier || 1)) return false;
    if (qual < (rule.minQuality || 0)) return false;
    const reqStats = Array.isArray(rule.stats) ? rule.stats : [];
    if (!reqStats.length) return true;
    const present = new Set();
    if (Array.isArray(item.affixes)) {
      for (const af of item.affixes) {
        if (af && typeof af.stat === "string" && Number(af.value) > 0) present.add(af.stat);
      }
    }
    for (const s of reqStats) {
      if (!present.has(s)) return false;
    }
    return true;
  }

  function evaluateGearAgainstGuard(item, eqMap, gcfg) {
    if (!item || !item.uid) return { remove: false, reason: "invalid" };
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const def = bridge && bridge.items ? bridge.items[item.itemId] : null;
    if (def && def.starter) return { remove: false, reason: "starter" };
    if (eqMap && typeof eqMap.has === "function" && eqMap.has(item.uid)) return { remove: false, reason: "worn" };
    const refine = Math.floor(Number(item.refine) || 0);
    if (refine > 0) return { remove: false, reason: "refined" };
    if (Array.isArray(item.cards) && item.cards.some((c) => c !== null && c !== undefined)) return { remove: false, reason: "carded" };
    if (Array.isArray(item.jewels) && item.jewels.some((j) => !!j)) return { remove: false, reason: "jeweled" };

    const qual = Math.max(0, Math.floor(Number(item.quality) || 0));
    const tier = Math.max(1, Math.floor(Number(item.tier) || 1));
    if (gcfg.gearProtectRelic && qual >= 5) return { remove: false, reason: "relic" };
    if (gcfg.gearProtectRareItem && CLOUD_RARE_ITEMS.has(Number(item.itemId))) return { remove: false, reason: "rare_item" };

    if (gcfg.keepRulesEnabled && def && Array.isArray(gcfg.keepRules) && gcfg.keepRules.length) {
      const applicable = gcfg.keepRules.filter((r) => r && r.enabled && ruleAppliesToItem(r, def));
      if (applicable.length) {
        for (const r of applicable) {
          if (itemMatchesKeepRule(item, def, r)) return { remove: false, reason: "matched_rule" };
        }
        if (gcfg.keepRulesStrict) return { remove: true, reason: "strict_no_match" };
      }
    }

    if (tier <= gcfg.gearMaxTier && Array.isArray(gcfg.gearSellQualities) && gcfg.gearSellQualities.includes(qual)) {
      return { remove: true, reason: "general_filter" };
    }
    return { remove: false, reason: "default_keep" };
  }

  function estimateGearSellPrice(item) {
    try {
      const fn = globalThis.__RO_MOD_BRIDGE?.gearSellPrice;
      if (typeof fn === "function") return Math.max(0, Math.round(Number(fn(item)) || 0));
    } catch {}
    return 0;
  }

  function estimateCardSellPrice(cid) {
    try {
      const fn = globalThis.__RO_MOD_BRIDGE?.cardSellPrice;
      if (typeof fn === "function") return Math.max(0, Math.round(Number(fn(cid)) || 0));
    } catch {}
    return 150;
  }

  function guardStashWrite(stash, registerRemoved, getEquippedMap, collectCosmetics) {
    if (!stash || typeof stash !== "object") return;
    const gcfg = guardCfg;
    if (!gcfg.kafraCapEnabled && !gcfg.dustCapEnabled && !gcfg.cardCapEnabled && !gcfg.gearAutoEnabled) return;

    const prev = readJson(ACCOUNT_KEY, null);
    const prevKafra = Math.max(0, Math.floor(Number(prev && prev.kafra) || 0));
    const prevDust = Math.max(0, Math.floor(Number(prev && prev.dust) || 0));
    const prevCards = (prev && prev.cards && typeof prev.cards === "object") ? prev.cards : {};
    const prevUids = new Set(Array.isArray(prev && prev.inventory) ? prev.inventory.map((x) => x && x.uid).filter(Boolean) : []);

    let addedKafra = 0;

    // 1. 裝備自動販賣／刪除（僅對本次新入庫的未保護裝備生效，避免突然清光舊倉庫；舊倉庫可由手動批次鈕一次清）
    if (gcfg.gearAutoEnabled && Array.isArray(stash.inventory) && stash.inventory.length) {
      let eqMap = null;
      try { eqMap = typeof getEquippedMap === "function" ? getEquippedMap() : getEquippedUidMap(readJson(CHARS_KEY, [])); } catch {}
      const kept = [];
      const cosCollect = [];
      const bridge = globalThis.__RO_MOD_BRIDGE;
      const cosTable = bridge && bridge.cosmetics ? bridge.cosmetics : null;
      for (const item of stash.inventory) {
        if (!item || !item.uid || prevUids.has(item.uid)) {
          kept.push(item);
          continue;
        }
        const verdict = evaluateGearAgainstGuard(item, eqMap, gcfg);
        if (verdict.remove) {
          if (gcfg.gearAutoCollectCos && cosTable && cosTable[item.itemId]?.collection) {
            cosCollect.push(item);
          }
          if (typeof registerRemoved === "function") {
            try { registerRemoved(item.uid); } catch {}
          }
          if (gcfg.gearAction === "sell") {
            addedKafra += estimateGearSellPrice(item);
          }
          guardStats.gearCleaned += 1;
        } else {
          kept.push(item);
        }
      }
      if (kept.length !== stash.inventory.length) {
        stash.inventory = kept;
      }
      if (cosCollect.length && typeof collectCosmetics === "function") {
        try { collectCosmetics(cosCollect); } catch {}
      }
    }

    // 2. 卡片自動上限攔截（不誤扣原本已超標的舊卡，只擋住新增超過上限的張數）
    if (gcfg.cardCapEnabled && stash.cards && typeof stash.cards === "object") {
      for (const [cidStr, rawVal] of Object.entries(stash.cards)) {
        const cid = Number(cidStr);
        const curVal = Math.max(0, Math.floor(Number(rawVal) || 0));
        const isRare = CLOUD_RARE_CARDS.has(cid);
        const cap = isRare ? gcfg.rareCardCap : gcfg.normalCardCap;
        if (!(cap > 0)) continue;
        const oldVal = Math.max(0, Math.floor(Number(prevCards[cidStr]) || 0));
        const effCap = Math.max(cap, oldVal);
        if (curVal > effCap) {
          const excess = curVal - effCap;
          stash.cards[cidStr] = effCap;
          guardStats.cardsCapped += excess;
          if (gcfg.cardOverflowAction === "sell") {
            addedKafra += excess * estimateCardSellPrice(cid);
          }
        }
      }
    }

    if (addedKafra > 0) {
      stash.kafra = Math.max(0, Math.round((Number(stash.kafra) || 0) + addedKafra));
    }

    // 3. 卡普拉點數軟上限封頂（花費往下扣照常，新增不准越過封頂線）
    if (gcfg.kafraCapEnabled) {
      const curKafra = Math.max(0, Math.floor(Number(stash.kafra) || 0));
      const effKafraCap = Math.max(gcfg.kafraCap, prevKafra);
      if (curKafra > effKafraCap) {
        stash.kafra = effKafraCap;
        guardStats.kafraCappedCount += 1;
      }
    }

    // 4. 粉塵軟上限封頂
    if (gcfg.dustCapEnabled && stash.dust !== undefined) {
      const curDust = Math.max(0, Math.floor(Number(stash.dust) || 0));
      const effDustCap = Math.max(gcfg.dustCap, prevDust);
      if (curDust > effDustCap) {
        stash.dust = effDustCap;
        guardStats.dustCappedCount += 1;
      }
    }
  }

  function fmtNum(n) {
    return (Number(n) || 0).toLocaleString("en-US");
  }

  function getAuditCardName(cid) {
    try {
      const fn = globalThis.__RO_MOD_BRIDGE?.cardName;
      if (typeof fn === "function") {
        const name = fn(cid);
        if (name) return String(name);
      }
    } catch {}
    return `卡片 #${cid}`;
  }

  function computeCloudAssetAudit() {
    const chars = readJson(CHARS_KEY, []);
    const acc = readJson(ACCOUNT_KEY, { kafra: 0, dust: 0, materials: {}, cards: {}, jewels: {}, inventory: [], unlocks: [] });
    const charList = Array.isArray(chars) ? chars : [];
    const stashes = [acc && typeof acc === "object" ? acc : {}];
    for (const ch of charList) {
      if (ch && typeof ch === "object" && ("inventory" in ch || "kafra" in ch || "dust" in ch || "cards" in ch || "materials" in ch || "jewels" in ch)) {
        stashes.push(ch);
      }
    }

    let kafra = 0;
    let dust = 0;
    let stashEntries = 0;
    let maxSingleAmount = 0;
    let maxSingleLabel = "";
    const stockMap = new Map();
    const rareCardMap = new Map();
    const allGear = [];

    for (const st of stashes) {
      kafra += Math.max(0, Math.floor(Number(st.kafra) || 0));
      dust += Math.max(0, Math.floor(Number(st.dust) || 0));
      if (Array.isArray(st.inventory)) {
        for (const g of st.inventory) allGear.push(g);
      }
      for (const kind of ["cards", "jewels", "materials"]) {
        const obj = st[kind];
        if (!obj || typeof obj !== "object") continue;
        for (const [k, rawVal] of Object.entries(obj)) {
          stashEntries += 1;
          const amt = Math.max(0, Math.floor(Number(rawVal) || 0));
          if (amt > maxSingleAmount) {
            maxSingleAmount = amt;
            if (kind === "cards") maxSingleLabel = getAuditCardName(Number(k)) + ` (#${k})`;
            else if (kind === "materials") {
              const m = MATERIALS_META.find((x) => String(x.id) === k) || SEASON_BALLS_META.find((x) => String(x.id) === k);
              maxSingleLabel = m ? m.name : `材料 #${k}`;
            } else maxSingleLabel = `寶石 ${k}`;
          }
          const sk = `${kind}.${k}`;
          stockMap.set(sk, (stockMap.get(sk) || 0) + amt);
          if (kind === "cards") {
            const cid = Number(k);
            if (CLOUD_RARE_CARDS.has(cid) && amt > 0) {
              rareCardMap.set(cid, (rareCardMap.get(cid) || 0) + amt);
            }
          }
        }
      }
    }

    let rareGearCount = 0;
    let legendGearCount = 0;
    const seenUids = new Set();
    const issues = [];

    for (const g of allGear) {
      if (!g || typeof g !== "object") {
        issues.push("存在無效裝備物件");
        continue;
      }
      const uid = typeof g.uid === "string" ? g.uid : "";
      if (!uid || uid.length > 96) issues.push(`裝備 ${getGearName(g)} 缺少有效 UID`);
      else if (seenUids.has(uid)) issues.push(`裝備 UID 重複（${getGearName(g)}）`);
      else seenUids.add(uid);

      const q = Math.floor(Number(g.quality) || 0);
      const ref = Math.floor(Number(g.refine) || 0);
      const itemId = Number(g.itemId);
      if (q >= 4) legendGearCount += 1;
      if (q >= 4 || CLOUD_RARE_ITEMS.has(itemId)) rareGearCount += 1;

      if (q > 5 || q < 0) issues.push(`${getGearName(g)} 品質異常 (${q})`);
      if (ref > 10 || ref < 0) issues.push(`${getGearName(g)} 精煉超過 +10 (+${ref})`);
      if (Array.isArray(g.cards)) {
        if (g.cards.length > 4) issues.push(`${getGearName(g)} 卡片洞數 > 4`);
        for (const c of g.cards) {
          if (c !== null && c !== undefined) {
            const cid = Number(c);
            const sk = `cards.${cid}`;
            stockMap.set(sk, (stockMap.get(sk) || 0) + 1);
            if (CLOUD_RARE_CARDS.has(cid)) {
              rareCardMap.set(cid, (rareCardMap.get(cid) || 0) + 1);
            }
          }
        }
      }
      if (Array.isArray(g.jewels) && g.jewels.length > 4) issues.push(`${getGearName(g)} 寶石洞數 > 4`);
      if (Array.isArray(g.affixes)) {
        if (g.affixes.length > 8) issues.push(`${getGearName(g)} 詞條數量 > 8`);
        for (const af of g.affixes) {
          const v = Number(af && af.value);
          if (!Number.isFinite(v) || Math.abs(v) > 1000) {
            issues.push(`${getGearName(g)} 詞條數值異常 (${af?.stat}=${af?.value})`);
            break;
          }
        }
      }
    }

    for (const ch of charList) {
      if (!ch || typeof ch !== "object") continue;
      const lv = Number(ch.level) || 1;
      const jlv = Number(ch.jobLevel) || 1;
      if (lv > 99 || lv < 1) issues.push(`角色「${ch.name || ch.id}」Base Lv 異常 (${lv})`);
      if (jlv > 100 || jlv < 1) issues.push(`角色「${ch.name || ch.id}」Job Lv 異常 (${jlv})`);
    }

    let rareCardCount = 0;
    for (const qty of rareCardMap.values()) rareCardCount += qty;
    const rareTotal = rareGearCount + rareCardCount;

    let stockTotal = 0;
    for (const qty of stockMap.values()) stockTotal += qty;

    const topRareCards = [...rareCardMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([cid, qty]) => ({ id: cid, name: getAuditCardName(cid), qty }));

    const classify = (cur, max) => (cur > max ? "over" : cur >= max * 0.8 ? "warn" : "ok");
    const rows = [
      {
        key: "rare",
        label: "稀有資產總數",
        cur: rareTotal,
        max: CLOUD_LIMITS.rare,
        status: classify(rareTotal, CLOUD_LIMITS.rare),
        detail: `傳說/稀有裝備 ${fmtNum(rareGearCount)} 件（其中傳說/聖物 ${fmtNum(legendGearCount)}）＋ ${CLOUD_RARE_CARDS.size} 種稀有/MVP/活動卡 ${fmtNum(rareCardCount)} 張（含已鑲嵌）`,
      },
      {
        key: "gearCount",
        label: "裝備總件數",
        cur: allGear.length,
        max: CLOUD_LIMITS.gearCount,
        status: classify(allGear.length, CLOUD_LIMITS.gearCount),
        detail: "含身上與倉庫全部裝備",
      },
      {
        key: "stockTotal",
        label: "物品庫存總數",
        cur: stockTotal,
        max: CLOUD_LIMITS.stockTotal,
        status: classify(stockTotal, CLOUD_LIMITS.stockTotal),
        detail: "全部卡片（含已鑲嵌）＋ 寶石 ＋ 材料／扭蛋總和",
      },
      {
        key: "kafra",
        label: "卡普拉點數",
        cur: kafra,
        max: CLOUD_LIMITS.kafra,
        status: classify(kafra, CLOUD_LIMITS.kafra),
        detail: "完整存檔上傳警戒上限 10,000,000",
      },
      {
        key: "dust",
        label: "寶石粉塵",
        cur: dust,
        max: CLOUD_LIMITS.dust,
        status: classify(dust, CLOUD_LIMITS.dust),
        detail: "完整存檔上傳警戒上限 1,000,000",
      },
      {
        key: "stashEntries",
        label: "倉庫項目筆數",
        cur: stashEntries,
        max: CLOUD_LIMITS.stashEntries,
        status: classify(stashEntries, CLOUD_LIMITS.stashEntries),
        detail: "卡片／寶石／材料不重複種類總數",
      },
      {
        key: "singleMax",
        label: "單項資產最高量",
        cur: maxSingleAmount,
        max: CLOUD_LIMITS.singleMax,
        status: classify(maxSingleAmount, CLOUD_LIMITS.singleMax),
        detail: maxSingleLabel ? `目前最高：${maxSingleLabel}` : "無庫存項目",
      },
      {
        key: "charCount",
        label: "角色數量",
        cur: charList.length,
        max: CLOUD_LIMITS.charCount,
        status: classify(charList.length, CLOUD_LIMITS.charCount),
        detail: "帳號上限 15 名角色（Base ≤ 99、Job ≤ 100）",
      },
    ];

    const overRows = rows.filter((r) => r.status === "over");
    const warnRows = rows.filter((r) => r.status === "warn");
    const overall = overRows.length || issues.length ? "over" : warnRows.length ? "warn" : "ok";

    return {
      rows,
      overRows,
      warnRows,
      issues,
      topRareCards,
      overall,
      rareTotal,
      rareGearCount,
      rareCardCount,
      gearCount: allGear.length,
      stockTotal,
      kafra,
      dust,
    };
  }

  let auditReturnTab = "";
  let rareCleanerOpen = false;
  let rareCleanerSub = "gear";
  let rareGearSlotFilter = "all";
  let rareGearSearch = "";
  let rareGearCleanableOnly = false;
  const rareGearExpanded = new Set();
  let rareCardSearch = "";
  let rareCardOwnedOnly = true;
  let rareCardCapVal = 15;

  const RARE_SLOT_FILTERS = [
    { id: "all", label: "全部" },
    { id: "head_top", label: "頭上" },
    { id: "head_mid", label: "頭中" },
    { id: "head_low", label: "頭下" },
    { id: "weapon", label: "武器" },
    { id: "shield", label: "盾牌" },
    { id: "armor", label: "盔甲" },
    { id: "garment", label: "披肩" },
    { id: "shoes", label: "鞋子" },
    { id: "acc", label: "飾品" },
  ];

  function getEquippedUidMap(chars) {
    const map = new Map();
    if (!Array.isArray(chars)) return map;
    const slotMap = Object.fromEntries(EQUIP_SLOTS.map((s) => [s.id, s.label]));
    for (const ch of chars) {
      if (!ch || typeof ch !== "object" || !ch.equipped || typeof ch.equipped !== "object") continue;
      for (const [slotId, uid] of Object.entries(ch.equipped)) {
        if (typeof uid === "string" && uid) {
          map.set(uid, { charName: ch.name || ch.id, slotLabel: slotMap[slotId] || slotId });
        }
      }
    }
    return map;
  }

  function getGearSlotKey(itemId) {
    try {
      const def = globalThis.__RO_MOD_BRIDGE?.items?.[itemId];
      if (def && typeof def.slot === "string" && SPAWN_SLOT_LABEL[def.slot]) return def.slot;
    } catch {}
    return "other";
  }

  function classifyRareGearProtection(item, eqMap) {
    const reasons = [];
    const worn = item && item.uid ? eqMap.get(item.uid) : null;
    if (worn) reasons.push(`穿著中:${worn.charName}`);
    const ref = Math.floor(Number(item && item.refine) || 0);
    if (ref > 0) reasons.push(`+${ref}`);
    const cardCnt = Array.isArray(item && item.cards) ? item.cards.filter((c) => c !== null && c !== undefined).length : 0;
    if (cardCnt > 0) reasons.push(`已插${cardCnt}卡`);
    const jewelCnt = Array.isArray(item && item.jewels) ? item.jewels.filter(Boolean).length : 0;
    if (jewelCnt > 0) reasons.push(`已插${jewelCnt}寶石`);
    return { worn: !!worn, cleanable: reasons.length === 0, reasons };
  }

  function buildRareCleanerData() {
    const chars = readJson(CHARS_KEY, []);
    const acc = readJson(ACCOUNT_KEY, { kafra: 0, dust: 0, materials: {}, cards: {}, jewels: {}, inventory: [], unlocks: [] });
    const eqMap = getEquippedUidMap(chars);
    const inv = Array.isArray(acc.inventory) ? acc.inventory : [];
    const bagCards = acc.cards && typeof acc.cards === "object" ? acc.cards : {};

    const socketedRare = new Map();
    const groupsMap = new Map();
    const slotCounts = { all: 0 };
    for (const s of RARE_SLOT_FILTERS) slotCounts[s.id] = 0;

    for (const g of inv) {
      if (!g || typeof g !== "object") continue;
      if (Array.isArray(g.cards)) {
        for (const c of g.cards) {
          if (c !== null && c !== undefined) {
            const cid = Number(c);
            if (CLOUD_RARE_CARDS.has(cid)) socketedRare.set(cid, (socketedRare.get(cid) || 0) + 1);
          }
        }
      }
      const q = Math.floor(Number(g.quality) || 0);
      const itemId = Number(g.itemId);
      const isById = CLOUD_RARE_ITEMS.has(itemId);
      const isByQuality = q >= 4;
      if (!isById && !isByQuality) continue;

      const slotKey = getGearSlotKey(itemId);
      slotCounts.all += 1;
      if (slotKey in slotCounts) slotCounts[slotKey] += 1;

      const prot = classifyRareGearProtection(g, eqMap);
      let grp = groupsMap.get(itemId);
      if (!grp) {
        grp = {
          itemId,
          name: getGearName(g),
          slotKey,
          slotLabel: SPAWN_SLOT_LABEL[slotKey] || "其他",
          isById,
          hasHighQuality: false,
          total: 0,
          wornCount: 0,
          protectedCount: 0,
          cleanableCount: 0,
          items: [],
        };
        groupsMap.set(itemId, grp);
      }
      if (isByQuality) grp.hasHighQuality = true;
      grp.total += 1;
      if (prot.worn) grp.wornCount += 1;
      else if (prot.cleanable) grp.cleanableCount += 1;
      else grp.protectedCount += 1;
      grp.items.push({
        uid: g.uid || "",
        quality: q,
        tier: Math.floor(Number(g.tier) || 1),
        refine: Math.floor(Number(g.refine) || 0),
        affixCount: Array.isArray(g.affixes) ? g.affixes.length : 0,
        worn: prot.worn,
        cleanable: prot.cleanable,
        reasons: prot.reasons,
      });
    }

    const gearGroups = [...groupsMap.values()].sort((a, b) => b.total - a.total || b.cleanableCount - a.cleanableCount || a.itemId - b.itemId);
    for (const grp of gearGroups) {
      grp.items.sort((a, b) => (b.worn ? 1 : 0) - (a.worn ? 1 : 0) || b.quality - a.quality || b.refine - a.refine);
    }

    const cardDefs = globalThis.__RO_MOD_BRIDGE?.cards || {};
    const rareCards = [...CLOUD_RARE_CARDS].map((cid) => {
      const bag = Math.max(0, Math.floor(Number(bagCards[cid]) || 0));
      const sock = socketedRare.get(cid) || 0;
      const compound = (cardDefs[cid] && cardDefs[cid].compound) || "";
      return {
        id: cid,
        name: getAuditCardName(cid),
        slotLabel: CARD_SLOT_LABEL[compound] || compound || "",
        bag,
        sock,
        total: bag + sock,
      };
    }).sort((a, b) => b.total - a.total || b.bag - a.bag || a.id - b.id);

    const totalCleanableGear = gearGroups.reduce((s, g) => s + g.cleanableCount, 0);
    const totalRareGear = slotCounts.all;
    const totalRareCardBag = rareCards.reduce((s, c) => s + c.bag, 0);
    const totalRareCardSock = rareCards.reduce((s, c) => s + c.sock, 0);

    return {
      gearGroups,
      slotCounts,
      rareCards,
      totalCleanableGear,
      totalRareGear,
      totalRareCardBag,
      totalRareCardSock,
      totalRareCards: totalRareCardBag + totalRareCardSock,
    };
  }

  function renderRareCleanerPanel() {
    const d = buildRareCleanerData();
    const totalRare = d.totalRareGear + d.totalRareCards;
    if (!rareCleanerOpen) {
      return `
        <div class="rm-row" style="padding-top:4px;border-top:1px dashed rgba(148,163,184,.2)">
          <span class="rm-muted">快速辨識與刪減稀有資產（含頭上／頭中／頭下部位篩選與安全保護清理）</span>
          <button type="button" class="rm-btn xs" id="rm-rare-toggle">展開稀有資產清理器（${fmtNum(totalRare)} / ${fmtNum(CLOUD_LIMITS.rare)}）</button>
        </div>
      `;
    }

    let subHtml = "";
    if (rareCleanerSub === "gear") {
      const q = rareGearSearch.trim().toLowerCase();
      const filteredGroups = d.gearGroups.filter((grp) => {
        if (rareGearSlotFilter !== "all" && grp.slotKey !== rareGearSlotFilter) return false;
        if (rareGearCleanableOnly && grp.cleanableCount <= 0) return false;
        if (!q) return true;
        return grp.name.toLowerCase().includes(q) || String(grp.itemId).includes(q) || grp.slotLabel.includes(q);
      });
      const filteredCleanableTotal = filteredGroups.reduce((s, g) => s + g.cleanableCount, 0);
      const filteredItemTotal = filteredGroups.reduce((s, g) => s + g.total, 0);

      subHtml = `
        <div class="rm-row" style="gap:4px;justify-content:flex-start">
          ${RARE_SLOT_FILTERS.map((s) => {
            const cnt = d.slotCounts[s.id] || 0;
            const on = rareGearSlotFilter === s.id;
            return `<button type="button" class="rm-btn xs ${on ? "" : "sub"}" data-rare-slot="${s.id}" style="${!on && cnt === 0 ? "opacity:.48" : ""}">${esc(s.label)} (${cnt})</button>`;
          }).join("")}
        </div>
        <div class="rm-row">
          <input type="text" id="rm-rare-gear-search" placeholder="搜尋稀有裝備名稱 / 部位 / ID..." value="${esc(rareGearSearch)}" style="flex:1;min-width:140px">
          <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-rare-cleanable-only" ${rareGearCleanableOnly ? "checked" : ""}>只看有可清裸裝</label>
        </div>
        <div class="rm-row" style="background:rgba(15,23,42,.5);padding:6px 8px;border-radius:6px">
          <span class="rm-muted">自動保護：穿著中 ＋ 精煉 ≥ +1 ＋ 已插卡／已插寶石。目前篩選 ${filteredItemTotal} 件（安全可清裸裝 <b>${filteredCleanableTotal}</b> 件）</span>
          <button type="button" class="rm-btn xs warn" id="rm-rare-clean-filtered" ${filteredCleanableTotal <= 0 ? "disabled" : ""}>安全清理此篩選裸裝 (${filteredCleanableTotal})</button>
        </div>
        <div class="rm-list" data-scroll-id="rare-gear-list" style="max-height:260px">
          ${filteredGroups.map((grp) => {
            const exp = rareGearExpanded.has(grp.itemId);
            const reasonTag = grp.isById && grp.hasHighQuality
              ? `<span class="rm-tag w">指定稀有+傳說</span>`
              : grp.isById
                ? `<span class="rm-tag p">指定稀有裝</span>`
                : `<span class="rm-tag w">傳說/聖物</span>`;
            const detailListHtml = exp ? `
              <div class="rm-auto-sub">
                ${grp.items.map((it) => {
                  const qMeta = QUALITIES[it.quality] || QUALITIES[0];
                  const tags = it.reasons.length
                    ? it.reasons.map((r) => `<span class="rm-tag ${it.worn ? "inf" : ""}">${esc(r)}</span>`).join(" ")
                    : `<span class="rm-tag">可清裸裝</span>`;
                  return `<div class="rm-row" style="font-size:11px;padding:2px 0;border-bottom:1px solid rgba(148,163,184,.08)">
                    <span><b style="color:${qMeta.color}">[${qMeta.name}]</b> T${it.tier}${it.refine ? ` +${it.refine}` : ""} · ${it.affixCount}詞綴 ${tags}</span>
                    ${it.worn
                      ? `<span class="rm-muted">穿著中鎖定</span>`
                      : `<button type="button" class="rm-btn xs danger" data-rare-del-uid="${esc(it.uid)}">刪除此件</button>`}
                  </div>`;
                }).join("")}
              </div>
            ` : "";
            return `
              <div class="rm-auto-card ${exp ? "on" : ""}">
                <div class="rm-row">
                  <span style="font-size:12px">
                    <span class="rm-tag">${esc(grp.slotLabel)}</span>
                    <b>${esc(grp.name)}</b> ${reasonTag}
                    <span class="rm-muted">共 ${grp.total} 件（穿 ${grp.wornCount} · 保護 ${grp.protectedCount} · 裸裝 <b>${grp.cleanableCount}</b>）</span>
                  </span>
                  <div class="rm-row" style="gap:4px">
                    <button type="button" class="rm-btn xs sub" data-rare-exp="${grp.itemId}">${exp ? "收合" : "展開單件"}</button>
                    ${grp.cleanableCount > 0 ? `<button type="button" class="rm-btn xs warn" data-rare-clean-item="${grp.itemId}">清裸裝 (${grp.cleanableCount})</button>` : ""}
                  </div>
                </div>
                ${detailListHtml}
              </div>
            `;
          }).join("") || `<div class="rm-muted">此篩選條件下沒有計入 2,000 上限的稀有裝備。</div>`}
        </div>
      `;
    } else {
      const q = rareCardSearch.trim().toLowerCase();
      const filteredCards = d.rareCards.filter((c) => {
        if (rareCardOwnedOnly && c.total <= 0) return false;
        if (!q) return true;
        return c.name.toLowerCase().includes(q) || String(c.id).includes(q) || c.slotLabel.includes(q);
      });
      const overCapCount = d.rareCards.reduce((s, c) => s + Math.max(0, c.bag - rareCardCapVal), 0);

      subHtml = `
        <div class="rm-row" style="background:rgba(15,23,42,.5);padding:6px 8px;border-radius:6px">
          <label class="rm-row" style="gap:6px;font-size:11.5px">
            全部背包稀有卡最多保留
            <input type="number" id="rm-rare-card-cap" min="0" max="999" value="${rareCardCapVal}" style="width:62px">
            張（不動已鑲嵌）
          </label>
          <button type="button" class="rm-btn xs warn" id="rm-rare-card-trim" ${overCapCount <= 0 ? "disabled" : ""}>一鍵壓縮（可省 ${fmtNum(overCapCount)} 張）</button>
        </div>
        <div class="rm-row">
          <input type="text" id="rm-rare-card-search" placeholder="搜尋 ${CLOUD_RARE_CARDS.size} 種稀有／MVP／活動卡..." value="${esc(rareCardSearch)}" style="flex:1;min-width:140px">
          <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-rare-card-owned" ${rareCardOwnedOnly ? "checked" : ""}>只看已擁有</label>
        </div>
        <div class="rm-muted">目前 ${CLOUD_RARE_CARDS.size} 種稀有／MVP／活動卡合計 <b>${fmtNum(d.totalRareCards)}</b> 張（背包 ${fmtNum(d.totalRareCardBag)} ＋ 已鑲嵌 ${fmtNum(d.totalRareCardSock)}）。取消勾選「只看已擁有」可查全部 ${CLOUD_RARE_CARDS.size} 種清單。</div>
        <div class="rm-list" data-scroll-id="rare-card-list" style="max-height:250px">
          ${filteredCards.map((c) => `
            <div class="rm-item">
              <span>
                <b>${esc(c.name)}</b> <span class="rm-tag w">稀有</span>
                <span class="rm-muted">#${c.id}${c.slotLabel ? " · " + esc(c.slotLabel) : ""} · 背包 ${fmtNum(c.bag)}${c.sock ? ` + 鑲嵌 ${fmtNum(c.sock)}` : ""} = 共 ${fmtNum(c.total)}</span>
              </span>
              <div class="rm-row" style="gap:4px">
                <input type="number" data-rare-card-inp="${c.id}" min="0" max="9999" value="${c.bag}" style="width:64px">
                <button type="button" class="rm-btn xs sub" data-rare-card-set="${c.id}">套用</button>
              </div>
            </div>
          `).join("") || `<div class="rm-muted">目前沒有符合條件的稀有卡。</div>`}
        </div>
      `;
    }

    return `
      <div style="padding-top:6px;border-top:1px dashed rgba(148,163,184,.25);display:flex;flex-direction:column;gap:8px">
        <div class="rm-row">
          <div class="rm-row" style="gap:6px">
            <button type="button" class="rm-btn xs ${rareCleanerSub === "gear" ? "" : "sub"}" data-rare-sub="gear">稀有裝備 (${fmtNum(d.totalRareGear)} 件 · 裸裝 ${d.totalCleanableGear})</button>
            <button type="button" class="rm-btn xs ${rareCleanerSub === "card" ? "" : "sub"}" data-rare-sub="card">${CLOUD_RARE_CARDS.size} 種稀有卡 (${fmtNum(d.totalRareCards)} 張)</button>
          </div>
          <button type="button" class="rm-btn xs sub" id="rm-rare-toggle">收合清理器</button>
        </div>
        ${subHtml}
      </div>
    `;
  }

  function renderAuditSummaryBar() {
    const a = computeCloudAssetAudit();
    const cls = a.overall === "over" ? "over" : a.overall === "warn" ? "warn" : "ok";
    const head = a.overall === "over"
      ? `<b>⚠ 超標警告</b>`
      : a.overall === "warn"
        ? `<b>接近上限</b>`
        : `<b>雲端上限健檢</b>`;
    const overText = a.overRows.length
      ? ` · ${a.overRows.map((r) => `${r.label} ${fmtNum(r.cur)}/${fmtNum(r.max)}`).join("、")}`
      : "";
    const issueText = a.issues.length ? ` · 結構異常 ${a.issues.length} 件` : "";
    const summaryText = a.overall === "over"
      ? `${overText}${issueText}`
      : `：稀有 <b>${fmtNum(a.rareTotal)}/${fmtNum(CLOUD_LIMITS.rare)}</b> · 裝備 ${fmtNum(a.gearCount)}/${fmtNum(CLOUD_LIMITS.gearCount)} · 庫存 ${fmtNum(a.stockTotal)}/${fmtNum(CLOUD_LIMITS.stockTotal)} · 卡普拉 ${fmtNum(a.kafra)}/${fmtNum(CLOUD_LIMITS.kafra)}`;
    return `
      <div class="rm-audit-bar ${cls}">
        <span class="rm-audit-text">${head}${summaryText}</span>
        <button type="button" class="rm-btn xs sub" id="rm-audit-open">明細 / 清理</button>
      </div>
    `;
  }

  function renderAuditDetailSection() {
    const a = computeCloudAssetAudit();
    const slotLabel = isCloudSlotActive() ? "目前槽位：官方雲端帳號" : "目前槽位：本機訪客";
    const overallBadge = a.overall === "over"
      ? `<span class="rm-audit-pill over">有超標／異常項目</span>`
      : a.overall === "warn"
        ? `<span class="rm-audit-pill warn">有項目接近上限 (≥80%)</span>`
        : `<span class="rm-audit-pill ok">全項安全</span>`;
    const tabLabels = { char: "角色與塔點", gear: "身上裝備", spawn: "新增裝備", acc: "資源／寶石／卡" };
    const backBtnHtml = auditReturnTab && tabLabels[auditReturnTab]
      ? `<button type="button" class="rm-btn xs sub" id="rm-audit-back">← 返回${tabLabels[auditReturnTab]}</button>`
      : "";

    const rowsHtml = a.rows.map((r) => {
      const pct = Math.min(100, Math.round((r.cur / Math.max(1, r.max)) * 100));
      return `
        <div class="rm-audit-row ${r.status}">
          <div class="rm-audit-top">
            <span class="rm-audit-lbl">${esc(r.label)}</span>
            <span class="rm-audit-val">${fmtNum(r.cur)} / ${fmtNum(r.max)}</span>
          </div>
          <div class="rm-audit-track"><div class="rm-audit-fill ${r.status}" style="width:${pct}%"></div></div>
          <div class="rm-muted">${esc(r.detail)}</div>
        </div>
      `;
    }).join("");

    const topRareHtml = a.topRareCards.length
      ? `<div class="rm-muted">佔最多額度的稀有卡（含已鑲嵌）：${a.topRareCards.map((c) => `${esc(c.name)} ×${fmtNum(c.qty)}`).join("、")}</div>`
      : "";

    const issuesHtml = a.issues.length
      ? `<div class="rm-warn-box">結構／範圍異常（${a.issues.length} 項）：${a.issues.slice(0, 5).map((s) => esc(s)).join("；")}${a.issues.length > 5 ? "…" : ""}</div>`
      : `<div class="rm-muted">結構檢查：裝備品質／精煉／洞數／詞條／UID 與角色等級全部 0 異常。</div>`;

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">雲端存檔資產上限健檢 ${overallBadge}</span>
          <div style="display:flex;gap:6px;align-items:center">
            ${backBtnHtml}
            <button type="button" class="rm-btn xs sub" id="rm-audit-refresh">重新整理</button>
          </div>
        </div>
        <div class="rm-muted">${slotLabel} · 對齊官方 2.5.0 校驗規則，即時讀取目前存檔計算（暫存修改後會同步更新）。</div>
        <div class="rm-audit-grid">${rowsHtml}</div>
        ${topRareHtml}
        ${issuesHtml}
        <div class="rm-muted">附註：一般同步另有單次暴增警戒（如單次同步稀有資產 +50、卡普拉 +150,000、總精煉 +40），建議小量分次調整或維持在上限內。</div>
        ${renderRareCleanerPanel()}
      </div>
    `;
  }

  // ---------- 存檔快照備份與匯出（100% 相容 save-transfer.js 與 2.4.0 官方帳號槽位，並附加面板設定） ----------
  function collectModSettings() {
    return {
      cfg: loadCfg(),
      auto: loadAutoStore(),
      farm: loadFarmCfg(),
      guard: loadGuardCfg(),
    };
  }

  function applyModSettings(modObj) {
    if (!modObj || typeof modObj !== "object") return false;
    let applied = false;
    if (modObj.cfg && typeof modObj.cfg === "object") {
      try { localStorage.setItem(MOD_KEY, JSON.stringify({ ...DEFAULT_CFG, ...modObj.cfg })); } catch {}
      cfg = loadCfg();
      if (activeGame && typeof activeGame.recomputeStats === "function") {
        try { activeGame.recomputeStats(); } catch {}
      }
      applied = true;
    }
    if (modObj.auto && typeof modObj.auto === "object" && !Array.isArray(modObj.auto)) {
      try { localStorage.setItem(AUTO_KEY, JSON.stringify(modObj.auto)); } catch {}
      invalidateAutoCache();
      applied = true;
    }
    if (modObj.farm && typeof modObj.farm === "object") {
      try { localStorage.setItem(FARM_KEY, JSON.stringify({ ...DEFAULT_FARM, ...modObj.farm })); } catch {}
      farmCfg = loadFarmCfg();
      applied = true;
    }
    if (modObj.guard && typeof modObj.guard === "object") {
      try { localStorage.setItem(GUARD_KEY, JSON.stringify(modObj.guard)); } catch {}
      guardCfg = loadGuardCfg();
      applied = true;
    }
    if (applied) {
      cachedEffectiveMode = null;
      syncFabVisibility();
    }
    return applied;
  }

  function collectSaveData() {
    const pref = getSavePrefix();
    const store = getProgressStore();
    const data = {};
    for (const k of listProgressStoreKeys()) {
      if (!k) continue;
      if (pref && !k.startsWith(pref)) continue;
      const rawKey = pref ? k.slice(pref.length) : k;
      if (isGameProgressKey(rawKey)) {
        try {
          const val = store.getItem(k);
          if (val !== null) data[rawKey] = JSON.parse(val);
        } catch {}
      }
    }
    if (!Array.isArray(data[CHARS_KEY])) data[CHARS_KEY] = [];
    return {
      format: "ro-survivors-save",
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
      modSettings: collectModSettings(),
    };
  }

  let batchSnapshotTaken = false;
  let pendingReloadCount = 0;
  let pendingReloadSummary = [];
  let lastRenderedSavePrefix = null;

  function snapshotBeforeEdit() {
    if (batchSnapshotTaken) return;
    try {
      localStorage.setItem(getBackupStorageKey(), JSON.stringify(collectSaveData()));
      batchSnapshotTaken = true;
    } catch {}
  }

  function markPendingReload(tag, msg) {
    pendingReloadCount += 1;
    if (tag && !pendingReloadSummary.includes(tag)) {
      pendingReloadSummary.push(tag);
      if (pendingReloadSummary.length > 4) pendingReloadSummary = pendingReloadSummary.slice(-4);
    }
    setStatus(msg || `已暫存修改（${tag}），可繼續編輯其他項目，最後按上方「立即重新整理套用」。`);
  }

  function restoreLastSnapshot() {
    const snap = readJson(getBackupStorageKey(), null);
    if (!snap || !snap.data) return false;
    const pref = getSavePrefix();
    const store = getProgressStore();
    const nextKeys = new Set(Object.keys(snap.data));
    const currentKeys = [];
    for (const k of listProgressStoreKeys()) {
      if (!k) continue;
      if (pref && !k.startsWith(pref)) continue;
      const rawKey = pref ? k.slice(pref.length) : k;
      if (isGameProgressKey(rawKey)) currentKeys.push({ full: k, raw: rawKey });
    }
    for (const item of currentKeys) {
      if (!nextKeys.has(item.raw)) store.removeItem(item.full);
    }
    for (const [k, v] of Object.entries(snap.data)) {
      if (isGameProgressKey(k)) writeSaveJson(k, v);
    }
    return true;
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    try {
      a.click();
    } finally {
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  }

  // ---------- UI 面板（預設完全隱藏，按 F9 開關） ----------
  let panelEl = null;
  let activeTab = "live";
  let selectedCharId = "";
  let selectedEquipSlot = "weapon";
  let gearDraftUid = "";
  let gearDraft = null;
  let newAffixStat = "dmg";
  let newAffixSkill = "";
  let newAffixVal = 15;
  let gearSkillAllJobs = false;
  let gearJewelSearch = "";
  let gearJewelAllColors = false;
  let cardSearch = "";
  let cardSlotFilter = "weapon";
  let onlyOwnedCards = false;
  let onlyRareCards = false;
  const pendingCardEdits = new Map();
  let jewelSearch = "";
  let jewelColorFilter = "all";
  let onlyOwnedJewels = false;
  const pendingJewelEdits = new Map();
  let spawnSlotFilter = "weapon";
  let spawnSearch = "";
  let spawnJobOnly = false;
  let spawnItemId = 0;
  let spawnQty = 1;
  let spawnDraft = { quality: 5, tier: 4, refine: 10, cardCount: 4, affixes: [], jewels: [] };
  let spawnNewAffixStat = "dmg";
  let spawnNewAffixSkill = "";
  let spawnNewAffixVal = 15;
  let spawnSkillAllJobs = false;
  let spawnJewelSearch = "";
  let spawnJewelAllColors = false;
  let petSearch = "";
  let onlyMissingPets = true;
  let cosSlotFilter = "all";
  let cosSourceFilter = "all";
  let cosSearch = "";
  let onlyMissingCos = true;
  let statusMsg = "";

  function ensureStyles() {
    if (document.getElementById("ro-local-mod-style")) return;
    const style = document.createElement("style");
    style.id = "ro-local-mod-style";
    style.textContent = [
      "#ro-local-mod{position:fixed;top:24px;right:24px;z-index:2147483000;width:min(590px,calc(100vw - 32px));max-height:calc(100vh - 48px);display:flex;flex-direction:column;background:rgba(19,23,33,.96);color:#e6eaf2;border:1px solid rgba(148,163,184,.28);border-radius:10px;box-shadow:0 14px 36px rgba(0,0,0,.55);font:13px/1.45 'Microsoft JhengHei','Noto Sans TC',system-ui,sans-serif;user-select:text}",
      "#ro-local-mod[hidden]{display:none}",
      "#ro-local-mod *{box-sizing:border-box}",
      "#ro-local-mod .rm-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(148,163,184,.2);background:rgba(15,19,28,.9);border-radius:10px 10px 0 0;cursor:move;user-select:none}",
      "#ro-local-mod .rm-title{font-weight:700;font-size:14px;color:#f8fafc;display:flex;align-items:center;gap:8px}",
      "#ro-local-mod .rm-kbd{font-size:11px;padding:1px 6px;border-radius:4px;background:rgba(148,163,184,.18);color:#cbd5e1}",
      "#ro-local-mod .rm-tabs{display:flex;gap:2px;padding:8px 10px 0;border-bottom:1px solid rgba(148,163,184,.2);flex-wrap:wrap}",
      "#ro-local-mod .rm-tab{background:transparent;color:#94a3b8;border:none;border-bottom:2px solid transparent;padding:6px 8px;cursor:pointer;font-size:12px;font-weight:600}",
      "#ro-local-mod .rm-tab.on{color:#f8fafc;border-bottom-color:#60a5fa}",
      "#ro-local-mod .rm-body{padding:12px 14px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px}",
      "#ro-local-mod .rm-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
      "#ro-local-mod .rm-group{padding:10px;border:1px solid rgba(148,163,184,.16);border-radius:8px;background:rgba(30,36,50,.55);display:flex;flex-direction:column;gap:8px}",
      "#ro-local-mod .rm-sec{font-size:12px;font-weight:700;color:#93c5fd}",
      "#ro-local-mod label.rm-chk{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600}",
      "#ro-local-mod input[type=number],#ro-local-mod input[type=text],#ro-local-mod select{background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.32);border-radius:6px;padding:4px 8px;font-size:12px;outline:none}",
      "#ro-local-mod input[type=number]{width:92px}",
      "#ro-local-mod input:focus,#ro-local-mod select:focus{border-color:#60a5fa}",
      "#ro-local-mod .rm-btn{background:#2563eb;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:12px;font-weight:600;cursor:pointer}",
      "#ro-local-mod .rm-btn:hover{background:#1d4ed8}",
      "#ro-local-mod .rm-btn.sub{background:rgba(148,163,184,.18);color:#e2e8f0}",
      "#ro-local-mod .rm-btn.sub:hover{background:rgba(148,163,184,.28)}",
      "#ro-local-mod .rm-btn.warn{background:#b45309}",
      "#ro-local-mod .rm-btn.warn:hover{background:#92400e}",
      "#ro-local-mod .rm-btn.danger{background:#991b1b}",
      "#ro-local-mod .rm-btn.danger:hover{background:#7f1d1d}",
      "#ro-local-mod .rm-btn.xs{padding:2px 7px;font-size:11px}",
      "#ro-local-mod .rm-grid6{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
      "#ro-local-mod .rm-slots{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}",
      "#ro-local-mod .rm-slot-btn{text-align:left;padding:6px 8px;border-radius:6px;border:1px solid rgba(148,163,184,.22);background:rgba(15,23,42,.55);color:#e2e8f0;cursor:pointer;font-size:12px;display:flex;flex-direction:column;gap:2px}",
      "#ro-local-mod .rm-slot-btn.on{border-color:#60a5fa;background:rgba(37,99,235,.22)}",
      "#ro-local-mod .rm-slot-btn:disabled{opacity:.42;cursor:not-allowed}",
      "#ro-local-mod .rm-stat{display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(15,23,42,.55);padding:5px 8px;border-radius:6px}",
      "#ro-local-mod .rm-stat input{width:62px}",
      "#ro-local-mod .rm-list{max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding-right:4px}",
      "#ro-local-mod .rm-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 8px;border-radius:6px;background:rgba(15,23,42,.5)}",
      "#ro-local-mod .rm-auto-card{display:flex;flex-direction:column;gap:6px;padding:6px 8px;border-radius:6px;background:rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.16)}",
      "#ro-local-mod .rm-auto-card.on{border-color:rgba(96,165,250,.55);background:rgba(30,58,138,.18)}",
      "#ro-local-mod .rm-auto-sub{padding:6px 8px;border-top:1px dashed rgba(148,163,184,.22);display:flex;flex-direction:column;gap:4px}",
      "#ro-local-mod .rm-tag{font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(148,163,184,.2);color:#cbd5e1}",
      "#ro-local-mod .rm-tag.w{background:rgba(251,191,36,.2);color:#fde68a}",
      "#ro-local-mod .rm-tag.p{background:rgba(167,139,250,.2);color:#ddd6fe}",
      "#ro-local-mod .rm-tag.inf{background:rgba(52,211,153,.18);color:#a7f3d0}",
      "#ro-local-mod .rm-muted{color:#94a3b8;font-size:11px}",
      "#ro-local-mod .rm-msg{padding:7px 10px;border-radius:6px;background:rgba(34,197,94,.16);border:1px solid rgba(34,197,94,.35);color:#bbf7d0;font-size:12px}",
      "#ro-local-mod .rm-warn-box{padding:7px 10px;border-radius:6px;background:rgba(245,158,11,.14);border:1px solid rgba(245,158,11,.38);color:#fde68a;font-size:11px}",
      "#ro-local-mod .rm-farm-badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:1px 7px;border-radius:99px;background:rgba(34,197,94,.22);border:1px solid rgba(34,197,94,.5);color:#86efac}",
      "#ro-local-mod .rm-farm-dot{width:6px;height:6px;border-radius:50%;background:#4ade80}",
      "#ro-local-mod .rm-slot-badge{display:inline-flex;align-items:center;font-size:10px;padding:1px 6px;border-radius:99px;background:rgba(148,163,184,.16);border:1px solid rgba(148,163,184,.32);color:#cbd5e1}",
      "#ro-local-mod .rm-slot-badge.cloud{background:rgba(59,130,246,.2);border-color:rgba(96,165,250,.55);color:#bfdbfe}",
      "#ro-local-mod .rm-audit-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:7px;font-size:11px;border:1px solid rgba(148,163,184,.24);background:rgba(30,41,59,.55);color:#cbd5e1}",
      "#ro-local-mod .rm-audit-bar.warn{border-color:rgba(245,158,11,.48);background:rgba(245,158,11,.12);color:#fde68a}",
      "#ro-local-mod .rm-audit-bar.over{border-color:rgba(248,113,113,.65);background:rgba(153,27,27,.26);color:#fecaca}",
      "#ro-local-mod .rm-audit-text{line-height:1.4;word-break:break-word}",
      "#ro-local-mod .rm-audit-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}",
      "@media (max-width:560px){#ro-local-mod .rm-audit-grid{grid-template-columns:1fr}}",
      "#ro-local-mod .rm-audit-row{padding:6px 8px;border-radius:6px;background:rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.16);display:flex;flex-direction:column;gap:4px}",
      "#ro-local-mod .rm-audit-row.warn{border-color:rgba(245,158,11,.45)}",
      "#ro-local-mod .rm-audit-row.over{border-color:rgba(248,113,113,.65);background:rgba(127,29,29,.2)}",
      "#ro-local-mod .rm-audit-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px}",
      "#ro-local-mod .rm-audit-lbl{color:#e2e8f0;font-weight:600}",
      "#ro-local-mod .rm-audit-val{font-family:ui-monospace,Consolas,monospace;font-weight:700;color:#e2e8f0}",
      "#ro-local-mod .rm-audit-row.warn .rm-audit-val{color:#fde68a}",
      "#ro-local-mod .rm-audit-row.over .rm-audit-val{color:#fca5a5}",
      "#ro-local-mod .rm-audit-track{height:3px;border-radius:99px;background:rgba(148,163,184,.2);overflow:hidden}",
      "#ro-local-mod .rm-audit-fill{height:100%;border-radius:99px;background:#38bdf8}",
      "#ro-local-mod .rm-audit-fill.warn{background:#f59e0b}",
      "#ro-local-mod .rm-audit-fill.over{background:#ef4444}",
      "#ro-local-mod .rm-audit-pill{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:99px;font-size:10px;font-weight:700}",
      "#ro-local-mod .rm-audit-pill.ok{background:rgba(34,197,94,.18);color:#86efac}",
      "#ro-local-mod .rm-audit-pill.warn{background:rgba(245,158,11,.2);color:#fde68a}",
      "#ro-local-mod .rm-audit-pill.over{background:rgba(239,68,68,.24);color:#fca5a5}",
      "#ro-local-mod .rm-reload-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px;background:rgba(245,158,11,.16);border-bottom:1px solid rgba(245,158,11,.38);color:#fde68a;font-size:12px;flex-wrap:wrap}",
      "#rm-fab{position:fixed;top:64px;right:10px;z-index:2147482999;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:44px;height:30px;padding:0 9px;border-radius:999px;background:rgba(19,23,33,.78);color:#e2e8f0;border:1px solid rgba(148,163,184,.42);box-shadow:0 4px 14px rgba(0,0,0,.4);font:700 11px/1 system-ui,sans-serif;opacity:.68;cursor:pointer;user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent}",
      "#rm-fab:hover,#rm-fab.open{opacity:1;border-color:#60a5fa;color:#fff}",
      "#rm-fab.farming{border-color:rgba(74,222,128,.8);color:#bbf7d0;opacity:.9}",
      "#rm-fab .rm-fab-dot{width:6px;height:6px;border-radius:50%;background:#4ade80;display:none}",
      "#rm-fab.farming .rm-fab-dot{display:inline-block}",
      "#rm-fab[hidden]{display:none}",
      "#ro-local-mod .rm-pad-focus{outline:2px solid #60a5fa!important;outline-offset:1px;box-shadow:0 0 0 3px rgba(96,165,250,.28)!important}",
      "#ro-local-mod .rm-pad-adjust{outline:2px solid #f59e0b!important;outline-offset:1px;box-shadow:0 0 0 3px rgba(245,158,11,.35)!important;background:rgba(245,158,11,.14)!important}",
      "#ro-local-mod .rm-pad-bar{display:none;align-items:center;gap:10px;flex-wrap:wrap;padding:6px 12px;border-top:1px solid rgba(148,163,184,.2);background:rgba(15,19,28,.92);border-radius:0 0 10px 10px;font-size:11px;color:#cbd5e1}",
      "#ro-local-mod .rm-pad-bar.show{display:flex}",
      "#ro-local-mod .rm-pad-k{display:inline-block;padding:1px 5px;border-radius:4px;background:rgba(96,165,250,.2);border:1px solid rgba(96,165,250,.45);color:#bfdbfe;font-weight:700;font-size:10px;margin-right:3px}",
      "#rm-dps-hud{position:fixed;top:64px;left:16px;z-index:2147482998;width:min(365px,calc(100vw - 24px));max-height:calc(100vh - 88px);display:flex;flex-direction:column;background:rgba(15,20,30,.93);color:#e6eaf2;border:1px solid rgba(148,163,184,.28);border-radius:9px;box-shadow:0 10px 28px rgba(0,0,0,.5);font:12px/1.4 'Microsoft JhengHei','Noto Sans TC',system-ui,sans-serif;user-select:text}",
      "#rm-dps-hud.wide{width:min(540px,calc(100vw - 24px))}",
      "#rm-dps-hud[hidden]{display:none}",
      "#rm-dps-hud *{box-sizing:border-box}",
      "#rm-dps-hud .rd-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:rgba(12,16,24,.92);border-bottom:1px solid rgba(148,163,184,.2);border-radius:9px 9px 0 0;cursor:move;user-select:none}",
      "#rm-dps-hud .rd-title{font-weight:700;font-size:12px;color:#f8fafc;display:flex;align-items:center;gap:6px}",
      "#rm-dps-hud .rd-btn{background:rgba(148,163,184,.18);color:#e2e8f0;border:none;border-radius:5px;padding:2px 7px;font-size:11px;font-weight:600;cursor:pointer}",
      "#rm-dps-hud .rd-btn:hover{background:rgba(148,163,184,.3)}",
      "#rm-dps-hud .rd-btn.on{background:#2563eb;color:#fff}",
      "#rm-dps-hud .rd-btn.warn{background:#b45309;color:#fff}",
      "#rm-dps-hud .rd-body{padding:8px 10px;overflow-y:auto;display:flex;flex-direction:column;gap:7px}",
      "#rm-dps-hud .rd-row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}",
      "#rm-dps-hud .rd-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}",
      "#rm-dps-hud .rd-kpi{background:rgba(30,41,59,.65);border:1px solid rgba(148,163,184,.15);border-radius:6px;padding:4px 7px;display:flex;flex-direction:column}",
      "#rm-dps-hud .rd-kpi span{font-size:10px;color:#94a3b8}",
      "#rm-dps-hud .rd-kpi b{font-size:13px;color:#f8fafc}",
      "#rm-dps-hud .rd-sk{background:rgba(30,41,59,.55);border:1px solid rgba(148,163,184,.15);border-radius:6px;padding:5px 7px;cursor:pointer;display:flex;flex-direction:column;gap:3px}",
      "#rm-dps-hud .rd-sk:hover{border-color:rgba(96,165,250,.45)}",
      "#rm-dps-hud .rd-bar-bg{height:4px;border-radius:99px;background:rgba(148,163,184,.18);overflow:hidden}",
      "#rm-dps-hud .rd-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#3b82f6,#38bdf8)}",
      "#rm-dps-hud .rd-tags{display:flex;flex-wrap:wrap;gap:3px;font-size:10px}",
      "#rm-dps-hud .rd-tag{padding:1px 5px;border-radius:4px;background:rgba(148,163,184,.18);color:#cbd5e1}",
      "#rm-dps-hud .rd-tag.d{background:rgba(167,139,250,.22);color:#ddd6fe}",
      "#rm-dps-hud .rd-tag.c{background:rgba(251,191,36,.18);color:#fde68a}",
      "#rm-dps-hud .rd-tag.g{background:rgba(52,211,153,.18);color:#a7f3d0}",
      "#rm-dps-hud .rd-sub{border-top:1px dashed rgba(148,163,184,.2);padding-top:4px;margin-top:2px;font-size:11px;color:#cbd5e1;display:flex;flex-direction:column;gap:2px}",
      "#rm-dps-hud .rd-muted{color:#94a3b8;font-size:11px}",
      "#rm-dps-hud .rd-cmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:7px;border:1px solid rgba(96,165,250,.38);border-radius:7px;background:rgba(15,23,42,.75)}",
      "#rm-dps-hud .rd-mini{padding:5px 10px;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px}",
      "#rm-gw-hud{position:fixed;top:64px;right:16px;z-index:2147482999;width:min(316px,calc(100vw - 24px));max-height:calc(100vh - 96px);display:flex;flex-direction:column;background:rgba(16,21,30,.95);color:#e6eaf2;border:1px solid rgba(148,163,184,.28);border-radius:9px;box-shadow:0 10px 26px rgba(0,0,0,.48);font:12px/1.38 'Microsoft JhengHei','Noto Sans TC',system-ui,sans-serif;user-select:none}",
      "#rm-gw-hud[hidden]{display:none}",
      "#rm-gw-hud *{box-sizing:border-box}",
      "#rm-gw-hud .gw-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 9px;background:rgba(12,16,24,.94);border-bottom:1px solid rgba(148,163,184,.2);border-radius:9px 9px 0 0;cursor:move}",
      "#rm-gw-hud .gw-title{display:flex;align-items:center;gap:6px;font-weight:700;font-size:12px;color:#f8fafc;min-width:0}",
      "#rm-gw-hud .gw-lock-pill{padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600;background:rgba(148,163,184,.18);color:#cbd5e1;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#rm-gw-hud .gw-lock-pill.on{background:rgba(245,158,11,.24);color:#fde68a;border:1px solid rgba(251,191,36,.35)}",
      "#rm-gw-hud .gw-head-acts{display:flex;align-items:center;gap:4px;flex-shrink:0}",
      "#rm-gw-hud .gw-btn{background:rgba(148,163,184,.16);color:#e2e8f0;border:none;border-radius:5px;padding:2px 6px;font-size:11px;font-weight:600;cursor:pointer}",
      "#rm-gw-hud .gw-btn:hover{background:rgba(148,163,184,.3)}",
      "#rm-gw-hud .gw-btn.on{background:#334155;color:#fde68a}",
      "#rm-gw-hud .gw-body{padding:7px 9px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}",
      "#rm-gw-hud .gw-body[hidden]{display:none}",
      "#rm-gw-hud .gw-keys{display:grid;grid-template-columns:1fr 1fr;gap:4px 6px;padding:6px 7px;border-radius:6px;background:rgba(30,41,59,.62);border:1px solid rgba(148,163,184,.16)}",
      "#rm-gw-hud .gw-keys[hidden]{display:none}",
      "#rm-gw-hud .gw-key-item{display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;white-space:nowrap}",
      "#rm-gw-hud .gw-key-item kbd{display:inline-block;padding:0 4px;border-radius:3px;background:rgba(15,23,42,.9);border:1px solid rgba(148,163,184,.35);color:#f8fafc;font:700 10px/1.5 ui-monospace,Consolas,monospace}",
      "#rm-gw-hud .gw-sec{display:flex;flex-direction:column;gap:4px}",
      "#rm-gw-hud .gw-sec-head{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;color:#94a3b8;padding:0 2px}",
      "#rm-gw-hud .gw-sec-toggle{cursor:pointer}",
      "#rm-gw-hud .gw-sec-toggle:hover{color:#e2e8f0}",
      "#rm-gw-hud .gw-sec-sub{font-weight:500;color:#94a3b8;font-size:10px}",
      "#rm-gw-hud .gw-list{display:flex;flex-direction:column;gap:4px;max-height:210px;overflow-y:auto;padding-right:2px}",
      "#rm-gw-hud .gw-list[hidden]{display:none}",
      "#rm-gw-hud .gw-row{display:flex;align-items:center;gap:7px;padding:5px 7px;border-radius:6px;background:rgba(30,41,59,.52);border:1px solid rgba(148,163,184,.16);cursor:pointer;transition:border-color .12s,background .12s}",
      "#rm-gw-hud .gw-row:hover{border-color:rgba(148,163,184,.42);background:rgba(30,41,59,.78)}",
      "#rm-gw-hud .gw-row.locked{border-color:rgba(251,191,36,.72);background:rgba(120,53,15,.28)}",
      "#rm-gw-hud .gw-row.disabled{opacity:.65;cursor:default}",
      "#rm-gw-hud .gw-row.mate{cursor:default;background:rgba(22,33,48,.48)}",
      "#rm-gw-hud .gw-row.dead{opacity:.5}",
      "#rm-gw-hud .gw-row input[type=checkbox]{width:15px;height:15px;margin:0;accent-color:#f59e0b;cursor:pointer;flex-shrink:0}",
      "#rm-gw-hud .gw-row-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}",
      "#rm-gw-hud .gw-row-top{display:flex;align-items:center;justify-content:space-between;gap:6px}",
      "#rm-gw-hud .gw-row-mid{display:flex;align-items:center;gap:6px}",
      "#rm-gw-hud .gw-row-mid .gw-bar-bg{flex:1}",
      "#rm-gw-hud .gw-name-wrap{display:flex;align-items:center;gap:4px;min-width:0}",
      "#rm-gw-hud .gw-name{font-size:12px;color:#f1f5f9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#rm-gw-hud .gw-id-tag{padding:0 4px;border-radius:3px;font-size:10px;font-weight:700;background:rgba(239,68,68,.22);color:#fca5a5;flex-shrink:0}",
      "#rm-gw-hud .gw-id-tag.mvp{background:rgba(168,85,247,.25);color:#d8b4fe}",
      "#rm-gw-hud .gw-id-tag.ally{background:rgba(34,197,94,.2);color:#86efac}",
      "#rm-gw-hud .gw-dist{font-size:10px;color:#94a3b8;flex-shrink:0}",
      "#rm-gw-hud .gw-hp-txt{font-size:10px;color:#cbd5e1;font-variant-numeric:tabular-nums;flex-shrink:0}",
      "#rm-gw-hud .gw-bar-bg{height:5px;border-radius:99px;background:rgba(148,163,184,.18);overflow:hidden}",
      "#rm-gw-hud .gw-bar-fill{height:100%;border-radius:99px;transition:width .18s linear}",
      "#rm-gw-hud .gw-bar-fill.metal{background:#eab308}",
      "#rm-gw-hud .gw-bar-fill.foe{background:#ef4444}",
      "#rm-gw-hud .gw-bar-fill.mvp{background:#a855f7}",
      "#rm-gw-hud .gw-bar-fill.ally{background:#22c55e}",
      "#rm-gw-hud .gw-empty{font-size:11px;color:#94a3b8;padding:4px 2px}",
    ].join("");
    document.head.appendChild(style);
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function getCardEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const acc = readJson(ACCOUNT_KEY, {});
    const owned = (acc && acc.cards) || {};
    const map = new Map();
    if (bridge && bridge.cards) {
      for (const [idStr, def] of Object.entries(bridge.cards)) {
        const id = Number(idStr);
        let name = "#" + id;
        try {
          if (typeof bridge.cardName === "function") name = bridge.cardName(id) || name;
        } catch {}
        map.set(id, { id, name, compound: def.compound || "", count: owned[id] || 0 });
      }
    }
    for (const [idStr, cnt] of Object.entries(owned)) {
      const id = Number(idStr);
      if (!map.has(id)) map.set(id, { id, name: "卡片 #" + id, compound: "", count: cnt || 0 });
    }
    return [...map.values()].sort((a, b) => a.id - b.id);
  }

  function getStageUnlockPayload() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const mvps = new Set();
    const stories = new Set(["sunken_story"]);
    if (bridge && Array.isArray(bridge.stages)) {
      for (const st of bridge.stages) {
        if (st && st.mvp && st.mvp.id) mvps.add(st.mvp.id);
        if (st && st.story) stories.add(st.story);
        if (st && st.id && !st.storyOnly) stories.add(st.id);
      }
    } else {
      ["mastering", "golden_thief_bug", "drake", "kraken", "eddga", "moonlight", "baphomet", "doppleganger", "osiris", "orc_hero", "bacsojin"].forEach((m) => mvps.add(m));
      ["prontera", "sewer", "sunken", "sunken_story", "byalan", "payon", "payon_cave", "geffen", "goblin_camp", "goblin_throne", "pyramid", "orc_village", "labyrinth", "louyang"].forEach((s) => stories.add(s));
    }
    return { mvps: [...mvps], stages: [...stories] };
  }

  function getGearName(item) {
    if (!item) return "";
    const bridge = globalThis.__RO_MOD_BRIDGE;
    try {
      if (bridge && typeof bridge.itemName === "function") return bridge.itemName(item.itemId) || ("裝備 #" + item.itemId);
    } catch {}
    return "裝備 #" + item.itemId;
  }

  function getSkillList() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || !bridge.skills) return [];
    const list = [];
    for (const [id, def] of Object.entries(bridge.skills)) {
      if (!def || def.kind !== "weapon" || id.startsWith("atk_")) continue;
      list.push({ id, name: def.name || id });
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }

  function getSkillListForChar(ch, showAll) {
    const all = getSkillList();
    if (showAll || !ch) return all;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || !bridge.skills) return all;
    const effJob = getEffectiveCharJob(ch);
    const jobs = typeof bridge.jobChain === "function" ? bridge.jobChain(effJob) : [effJob];
    const allowedIds = [];
    const seen = new Set();
    const pushIfValid = (id) => {
      if (!id || seen.has(id) || id.startsWith("atk_")) return;
      const def = bridge.skills[id];
      if (!def || def.kind !== "weapon") return;
      seen.add(id);
      allowedIds.push({ id, name: def.name || id });
    };
    if (typeof bridge.classSkills === "function") {
      try {
        for (const entry of bridge.classSkills(effJob, [])) {
          if (entry && entry.id) pushIfValid(entry.id);
        }
      } catch {}
    }
    if (bridge.talents) {
      for (const jobId of jobs) {
        for (const tdef of Object.values(bridge.talents)) {
          if (tdef && tdef.job === jobId && tdef.learn) pushIfValid(tdef.learn);
        }
      }
    }
    return allowedIds.length ? allowedIds : all;
  }

  function formatJewelLabel(key) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (bridge && typeof bridge.jewelParse === "function") {
      try {
        const parsed = bridge.jewelParse(key);
        if (parsed) {
          const name = typeof bridge.jewelName === "function" ? bridge.jewelName(parsed) : key;
          const eff = typeof bridge.jewelText === "function" ? bridge.jewelText(parsed, 1) : "";
          return { parsed, name, eff };
        }
      } catch {}
    }
    return { parsed: null, name: key, eff: "" };
  }

  function getAllTopJewels() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const keys = [];
    const seen = new Set();
    const push = (k) => {
      if (seen.has(k)) return;
      if (bridge && typeof bridge.jewelParse === "function" && !bridge.jewelParse(k)) return;
      seen.add(k);
      keys.push(k);
    };
    const fw = (bridge && bridge.jewelFw) || {
      g: ["str", "agi", "vit", "int", "dex", "luk"],
      o: ["crit", "cd", "area", "critDmg"],
      b: ["hp", "regen", "dr"],
    };
    for (const color of ["g", "o", "b"]) {
      for (const stat of fw[color] || []) push(`${color}.${stat}.4`);
    }
    const Gr = bridge && bridge.jewelSkills;
    if (Gr) {
      for (const [job, skills] of Object.entries(Gr)) {
        for (const [sk, spec] of Object.entries(skills || {})) {
          const what = sk === "basic" ? `basic-${job}` : sk;
          if (spec && spec.dmg) push(`r.${what}.4`);
          for (const util of (spec && spec.utils) || []) push(`y.${what}.${util}.4`);
        }
      }
    }
    return keys.map((key) => {
      const info = formatJewelLabel(key);
      return { key, color: key.split(".")[0], quality: Number(key.split(".").pop()) || 4, name: info.name, eff: info.eff };
    });
  }

  function getJewelInventoryEntries() {
    const acc = readJson(ACCOUNT_KEY, {});
    const owned = (acc && acc.jewels) || {};
    const map = new Map();
    for (const j of getAllTopJewels()) {
      map.set(j.key, { ...j, count: owned[j.key] || 0 });
    }
    for (const [key, cnt] of Object.entries(owned)) {
      if (!map.has(key)) {
        const info = formatJewelLabel(key);
        map.set(key, { key, color: key.split(".")[0], quality: Number(key.split(".").pop()) || 0, name: info.name, eff: info.eff, count: cnt || 0 });
      }
    }
    return [...map.values()];
  }

  function jewelMatchesSlot(color, gearSlot) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const slotsMap = (bridge && bridge.jewelSlots) || {
      g: null,
      r: ["weapon", "shield"],
      y: ["acc"],
      o: ["head_top", "head_mid", "head_low"],
      b: ["armor", "garment", "shoes"],
    };
    const allowed = slotsMap[color];
    return !allowed || allowed.includes(gearSlot);
  }

  function ensureGearDraft(item) {
    if (!item) {
      gearDraftUid = "";
      gearDraft = null;
      return null;
    }
    if (gearDraftUid !== item.uid || !gearDraft) {
      gearDraftUid = item.uid;
      gearDraft = {
        uid: item.uid,
        itemId: item.itemId,
        quality: Number.isInteger(item.quality) ? item.quality : 0,
        tier: Number.isInteger(item.tier) ? item.tier : 1,
        refine: Number.isInteger(item.refine) ? item.refine : 0,
        cardCount: Array.isArray(item.cards) ? item.cards.length : 0,
        cards: Array.isArray(item.cards) ? [...item.cards] : [],
        affixes: Array.isArray(item.affixes) ? item.affixes.map((a) => ({ ...a })) : [],
        jewels: Array.isArray(item.jewels) ? [...item.jewels] : [],
      };
    }
    return gearDraft;
  }

  function formatAffixInputVal(affix) {
    const meta = AFFIX_BY_STAT[affix.stat];
    const v = Number(affix.value) || 0;
    return meta && meta.pct ? Number((v * 100).toFixed(2)) : v;
  }

  function renderGearTab() {
    const chars = readJson(CHARS_KEY, []);
    if (!Array.isArray(chars) || !chars.length) {
      return `<div class="rm-group"><div class="rm-muted">目前尚無角色存檔，請先在遊戲內建立角色後再開啟修改器。</div></div>`;
    }
    if (!selectedCharId || !chars.some((c) => c.id === selectedCharId)) {
      selectedCharId = getPreferredCharId(chars);
      gearDraftUid = "";
      gearDraft = null;
    }
    const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
    const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, jewels: {} });
    const inv = Array.isArray(acc.inventory) ? acc.inventory : [];
    const byUid = new Map(inv.map((it) => [it.uid, it]));
    const eq = ch.equipped || {};

    // 若目前選的部位沒裝備，自動切到第一個有穿裝備的部位
    if (!eq[selectedEquipSlot] || !byUid.has(eq[selectedEquipSlot])) {
      const first = EQUIP_SLOTS.find((s) => eq[s.id] && byUid.has(eq[s.id]));
      if (first) selectedEquipSlot = first.id;
    }
    const slotMeta = EQUIP_SLOTS.find((s) => s.id === selectedEquipSlot) || EQUIP_SLOTS[0];
    const currentItem = eq[selectedEquipSlot] ? byUid.get(eq[selectedEquipSlot]) : null;
    const draft = ensureGearDraft(currentItem);
    const allSkills = getSkillList();
    const skills = getSkillListForChar(ch, gearSkillAllJobs);
    if (!newAffixSkill || !skills.some((s) => s.id === newAffixSkill)) {
      newAffixSkill = skills.length ? skills[0].id : "";
    }

    let editorHtml = `<div class="rm-group"><div class="rm-muted">此角色目前身上沒有可編輯的裝備，請先穿戴裝備後再開啟。</div></div>`;
    if (draft) {
      const qMeta = QUALITIES[draft.quality] || QUALITIES[0];
      const bridgeTiers = globalThis.__RO_MOD_BRIDGE && Array.isArray(globalThis.__RO_MOD_BRIDGE.tiers) ? globalThis.__RO_MOD_BRIDGE.tiers : null;
      const gameMaxTier = bridgeTiers && bridgeTiers.length ? Math.max(...bridgeTiers.map((x) => Number(x && x.tier) || 1)) : 4;
      const jewelSockets = draft.tier >= 3 ? (draft.quality >= 5 ? 2 : 1) : 0;
      const topJewels = getAllTopJewels();
      const jq = gearJewelSearch.trim().toLowerCase();
      const filteredJewels = topJewels.filter((j) => {
        if (!gearJewelAllColors && !jewelMatchesSlot(j.color, slotMeta.gear)) return false;
        if (!jq) return true;
        return j.key.toLowerCase().includes(jq) || j.name.toLowerCase().includes(jq) || j.eff.toLowerCase().includes(jq);
      });
      const addMeta = AFFIX_BY_STAT[newAffixStat] || AFFIX_META[0];
      const skillNameMap = Object.fromEntries(allSkills.map((s) => [s.id, s.name]));

      editorHtml = `
        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec" style="color:${qMeta.color}">${esc(slotMeta.label)}：${esc(getGearName(draft))}</span>
            <button type="button" class="rm-btn xs" id="rm-gear-max-relic">一鍵升 T4 聖物 +10</button>
          </div>
          <div class="rm-row">
            <label>品質
              <select id="rm-gear-quality">
                ${QUALITIES.map((q) => `<option value="${q.id}" ${draft.quality === q.id ? "selected" : ""}>${q.id} · ${q.name}</option>`).join("")}
              </select>
            </label>
            <label>Tier
              <select id="rm-gear-tier">
                ${Array.from({ length: Math.max(4, getGameMaxTier()) }, (_, i) => i + 1).map((t) => `<option value="${t}" ${draft.tier === t ? "selected" : ""}>T${t}</option>`).join("")}
              </select>
            </label>
            <label>精煉 <input type="number" id="rm-gear-refine" min="0" max="10" value="${draft.refine}" style="width:62px"></label>
            <label>卡洞數 <input type="number" id="rm-gear-slots" min="0" max="8" value="${draft.cardCount}" style="width:62px"></label>
          </div>
          ${draft.tier >= 4 && gameMaxTier < 4 ? `<div class="rm-muted" style="color:#fbbf24">注意：目前線上版本最高僅到 T${gameMaxTier}，請先到 GitHub 同步上游（Sync fork）更新至含 T4 版本，否則 T4 存檔載入時會被遊戲重置。</div>` : ""}
          <div class="rm-muted">目前插卡：${draft.cards.filter(Boolean).length}/${draft.cardCount} 洞（縮減洞數時已插卡片會自動退回帳號卡片庫存，不會遺失）。</div>
        </div>

        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec">裝備詞綴（目前 ${draft.affixes.length} 條，不限條數）</span>
            <button type="button" class="rm-btn xs sub" id="rm-affix-clear">清空詞綴</button>
          </div>
          <div class="rm-list" data-scroll-id="gear-affixes" style="max-height:165px">
            ${draft.affixes.map((af, idx) => {
              const meta = AFFIX_BY_STAT[af.stat];
              const label = af.stat === "skill"
                ? `技能傷害：${skillNameMap[af.skill] || af.skill || "?"} (%)`
                : (meta ? meta.label : af.stat);
              const unit = meta && meta.pct ? "%" : "";
              return `<div class="rm-item">
                <span style="flex:1">${esc(label)}</span>
                <div class="rm-row" style="gap:4px">
                  <input type="number" step="${meta ? meta.step : 0.1}" data-affix-idx="${idx}" value="${formatAffixInputVal(af)}" style="width:78px">
                  <span class="rm-muted" style="min-width:14px">${unit}</span>
                  <button type="button" class="rm-btn xs danger" data-affix-del="${idx}">刪</button>
                </div>
              </div>`;
            }).join("") || `<div class="rm-muted">目前無詞綴，可從下方自由新增。</div>`}
          </div>
          <div class="rm-row" style="padding-top:4px;border-top:1px dashed rgba(148,163,184,.2)">
            <select id="rm-new-affix-stat" style="flex:1;min-width:140px">
              ${AFFIX_META.map((a) => `<option value="${a.stat}" ${newAffixStat === a.stat ? "selected" : ""}>${esc(a.label)}</option>`).join("")}
            </select>
            ${newAffixStat === "skill" ? `<select id="rm-new-affix-skill" style="flex:1;min-width:130px">
              ${skills.map((s) => `<option value="${esc(s.id)}" ${newAffixSkill === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
            </select>` : ""}
            <input type="number" id="rm-new-affix-val" step="${addMeta.step}" value="${newAffixVal}" style="width:74px" title="${addMeta.pct ? "直接填百分比，例如 20 代表 +20%" : "填數值"}">
            <span class="rm-muted">${addMeta.pct ? "%" : "點"}</span>
            <button type="button" class="rm-btn xs" id="rm-affix-add">＋新增</button>
          </div>
          ${newAffixStat === "skill" ? `<div class="rm-row">
            <span class="rm-muted">${gearSkillAllJobs ? `目前顯示全職業技能（共 ${skills.length} 項）` : `已依角色職業（${esc(getEffectiveCharJob(ch))}）篩選（共 ${skills.length} 項）`}</span>
            <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-gs-all" ${gearSkillAllJobs ? "checked" : ""}>顯示全職業技能</label>
          </div>` : ""}
        </div>

        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec">頂級寶石直接鑲嵌（本裝目前 ${jewelSockets} 孔）</span>
            <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-gj-all" ${gearJewelAllColors ? "checked" : ""}>顯示全部顏色</label>
          </div>
          ${jewelSockets === 0
            ? `<div class="rm-muted">需要 Tier 3 以上（T3 / T4）裝備才會開放寶石孔（一般裝 1 孔、聖物 2 孔）。把上方改成 T3 或 T4 聖物即可直接鑲嵌 2 顆頂級寶石。</div>`
            : `<div class="rm-row">
                <input type="text" id="rm-gj-search" placeholder="篩選頂級寶石（例：DEX / 二連矢 / 暴擊）..." value="${esc(gearJewelSearch)}" style="flex:1">
              </div>
              ${Array.from({ length: jewelSockets }, (_, holeIdx) => {
                const curKey = draft.jewels[holeIdx] || "";
                const curInfo = curKey ? formatJewelLabel(curKey) : null;
                const opts = filteredJewels.slice(0, 150);
                const curInOpts = !curKey || opts.some((j) => j.key === curKey);
                return `<div class="rm-row">
                  <span style="min-width:46px">孔 ${holeIdx + 1}</span>
                  <select data-gear-jewel="${holeIdx}" style="flex:1;max-width:420px">
                    <option value="">（空孔）</option>
                    ${!curInOpts ? `<option value="${esc(curKey)}" selected>${esc(curInfo ? curInfo.name + (curInfo.eff ? " · " + curInfo.eff : "") : curKey)}</option>` : ""}
                    ${opts.map((j) => `<option value="${esc(j.key)}" ${curKey === j.key ? "selected" : ""}>[${j.color.toUpperCase()}] ${esc(j.name)}${j.eff ? " · " + esc(j.eff) : ""}</option>`).join("")}
                  </select>
                  <button type="button" class="rm-btn xs sub" data-gear-jewel-clr="${holeIdx}">拔除</button>
                </div>`;
              }).join("")}`}
        </div>

        <div class="rm-row">
          <span class="rm-muted">會自動保留備份並寫入存檔，可繼續修改其他裝備或分頁，全部改完按上方「立即重新整理套用」。</span>
          <button type="button" class="rm-btn" id="rm-save-gear">暫存這件裝備修改</button>
        </div>
      `;
    }

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">選擇角色</span>
          <select id="rm-gear-char-select" style="flex:1;max-width:340px">
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(getEffectiveCharJob(c))} (Lv.${c.level ?? 1})${c.id === loggedInCharId ? " [登入中]" : ""}</option>`).join("")}
          </select>
        </div>
        <div class="rm-slots">
          ${EQUIP_SLOTS.map((s) => {
            const it = eq[s.id] ? byUid.get(eq[s.id]) : null;
            const qm = it ? (QUALITIES[it.quality ?? 0] || QUALITIES[0]) : null;
            return `<button type="button" class="rm-slot-btn ${selectedEquipSlot === s.id ? "on" : ""}" data-equip-slot="${s.id}" ${it ? "" : "disabled"}>
              <span class="rm-muted">${esc(s.label)}</span>
              ${it
                ? `<span style="color:${qm.color};font-weight:700">${it.refine ? "+" + it.refine + " " : ""}${esc(getGearName(it))}</span>
                   <span class="rm-muted">T${it.tier ?? 1} · ${qm.name} · ${(it.cards || []).length}洞</span>`
                : `<span class="rm-muted">（未穿戴）</span>`}
            </button>`;
          }).join("")}
        </div>
      </div>
      ${editorHtml}
    `;
  }

  function getGameMaxTier() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const bridgeTiers = bridge && Array.isArray(bridge.tiers) ? bridge.tiers : null;
    if (bridgeTiers && bridgeTiers.length) {
      const m = Math.max(...bridgeTiers.map((x) => Number(x && x.tier) || 1));
      if (Number.isFinite(m) && m >= 1) return m;
    }
    return 4;
  }

  function tierToIlvl(tier) {
    const t = Math.max(1, Math.floor(Number(tier) || 1));
    const map = { 1: 10, 2: 28, 3: 48, 4: 60 };
    return map[t] ?? (t * 15);
  }

  function genItemUid(idx) {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36) + (idx ? "_" + idx : "");
  }

  function getSpawnCatalogEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (!bridge || !bridge.items) return [];
    const list = [];
    for (const [idStr, def] of Object.entries(bridge.items)) {
      if (!def || def.starter || !def.slot || !SPAWN_SLOT_LABEL[def.slot]) continue;
      const id = Number(def.id ?? idStr);
      if (!Number.isFinite(id)) continue;
      let name = "裝備 #" + id;
      try {
        if (typeof bridge.itemName === "function") name = bridge.itemName(id) || name;
      } catch {}
      const wtype = def.wtype || "";
      const wtypeZh = WTYPE_LABELS[wtype] || wtype;
      const jobs = Array.isArray(def.jobs) ? def.jobs : null;
      list.push({ id, slot: def.slot, name, wtype, wtypeZh, jobs, rare: !!def.rare, cardSlots: def.cardSlots ?? 0, def });
    }
    return list.sort((a, b) => a.id - b.id);
  }

  function itemMatchesCharJob(item, ch) {
    if (!item || !item.jobs || !item.jobs.length || !ch) return true;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const effJob = getEffectiveCharJob(ch);
    const chain = bridge && typeof bridge.jobChain === "function" ? bridge.jobChain(effJob) : [effJob];
    return chain.some((j) => item.jobs.includes(j));
  }

  function renderSpawnTab() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const catalog = getSpawnCatalogEntries();
    if (!catalog.length) {
      return `<div class="rm-group"><div class="rm-muted">尚未讀取到遊戲裝備資料表，請等待遊戲完全載入後再開啟本分頁。</div></div>`;
    }
    const chars = readJson(CHARS_KEY, []);
    if (Array.isArray(chars) && chars.length && (!selectedCharId || !chars.some((c) => c.id === selectedCharId))) {
      selectedCharId = getPreferredCharId(chars);
    }
    const ch = Array.isArray(chars) ? (chars.find((c) => c.id === selectedCharId) || chars[0] || null) : null;
    const acc = readJson(ACCOUNT_KEY, { inventory: [] });
    const invCount = Array.isArray(acc.inventory) ? acc.inventory.length : 0;

    const slotCounts = {};
    for (const s of SPAWN_SLOTS) slotCounts[s.id] = 0;
    for (const it of catalog) slotCounts[it.slot] = (slotCounts[it.slot] || 0) + 1;

    const sq = spawnSearch.trim().toLowerCase();
    const filtered = catalog.filter((it) => {
      if (it.slot !== spawnSlotFilter) return false;
      if (spawnJobOnly && ch && !itemMatchesCharJob(it, ch)) return false;
      if (!sq) return true;
      const jobStr = it.jobs ? it.jobs.join(" ").toLowerCase() : "";
      return String(it.id).includes(sq) || it.name.toLowerCase().includes(sq) || it.wtypeZh.toLowerCase().includes(sq) || jobStr.includes(sq);
    });

    if (!filtered.some((it) => it.id === spawnItemId)) {
      spawnItemId = filtered.length ? filtered[0].id : 0;
    }
    const chosen = filtered.find((it) => it.id === spawnItemId) || null;
    const maxTier = Math.max(4, getGameMaxTier());
    if (spawnDraft.tier > maxTier) spawnDraft.tier = maxTier;
    const qMeta = QUALITIES[spawnDraft.quality] || QUALITIES[5];
    const jewelSockets = spawnDraft.tier >= 3 ? (spawnDraft.quality >= 5 ? 2 : 1) : 0;

    const allSkills = getSkillList();
    const skills = getSkillListForChar(ch, spawnSkillAllJobs);
    if (!spawnNewAffixSkill || !skills.some((s) => s.id === spawnNewAffixSkill)) {
      spawnNewAffixSkill = skills.length ? skills[0].id : "";
    }
    const addMeta = AFFIX_BY_STAT[spawnNewAffixStat] || AFFIX_META[0];
    const skillNameMap = Object.fromEntries(allSkills.map((s) => [s.id, s.name]));

    const topJewels = getAllTopJewels();
    const jq = spawnJewelSearch.trim().toLowerCase();
    const filteredJewels = topJewels.filter((j) => {
      if (!spawnJewelAllColors && !jewelMatchesSlot(j.color, spawnSlotFilter)) return false;
      if (!jq) return true;
      return j.key.toLowerCase().includes(jq) || j.name.toLowerCase().includes(jq) || j.eff.toLowerCase().includes(jq);
    });

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">動態裝備目錄（共讀取 ${catalog.length} 件，隨遊戲更新自動納入新裝）</span>
          <span class="rm-muted">目前背包：${invCount} 件</span>
        </div>
        ${chars.length ? `<div class="rm-row">
          <span class="rm-muted">參考角色（篩選可穿戴裝備與技能詞綴）</span>
          <select id="rm-spawn-char" style="flex:1;max-width:260px">
            ${chars.map((c) => `<option value="${esc(c.id)}" ${ch && c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(getEffectiveCharJob(c))}${c.id === loggedInCharId ? " [登入中]" : ""}</option>`).join("")}
          </select>
        </div>` : ""}
        <div class="rm-row" style="gap:4px;justify-content:flex-start">
          ${SPAWN_SLOTS.map((s) => `<button type="button" class="rm-btn xs ${spawnSlotFilter === s.id ? "" : "sub"}" data-spawn-slot="${s.id}">${esc(s.label)} (${slotCounts[s.id] || 0})</button>`).join("")}
        </div>
        <div class="rm-row">
          <input type="text" id="rm-spawn-search" placeholder="搜尋裝備名稱 / 武器類型（弓、短劍、斧…）/ ID..." value="${esc(spawnSearch)}" style="flex:1">
          ${ch ? `<label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-spawn-job-only" ${spawnJobOnly ? "checked" : ""}>僅本角色可穿</label>` : ""}
        </div>
        <div class="rm-row">
          <span style="min-width:58px">選擇裝備</span>
          <select id="rm-spawn-item" style="flex:1;max-width:440px">
            ${filtered.length
              ? filtered.map((it) => {
                  const extra = [it.wtypeZh, it.rare ? "稀有" : "", it.jobs ? it.jobs.join("/") : ""].filter(Boolean).join(" · ");
                  return `<option value="${it.id}" ${it.id === spawnItemId ? "selected" : ""}>${esc(it.name)} (#${it.id}${extra ? " · " + esc(extra) : ""})</option>`;
                }).join("")
              : `<option value="0">（此篩選條件下無裝備）</option>`}
          </select>
        </div>
        ${chosen ? `<div class="rm-muted">部位：<b>${esc(SPAWN_SLOT_LABEL[chosen.slot])}</b>${chosen.wtypeZh ? ` · 類型：<b>${esc(chosen.wtypeZh)}</b>` : ""}${chosen.jobs ? ` · 適用職業：${esc(chosen.jobs.join(", "))}` : " · 全職業通用"}${chosen.rare ? " · ★ 稀有裝備" : ""}</div>` : ""}
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec" style="color:${qMeta.color}">新增裝備屬性設定${chosen ? "：" + esc(chosen.name) : ""}</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs" id="rm-spawn-max-relic">一鍵設 T${maxTier} 聖物 +10</button>
            <button type="button" class="rm-btn xs sub" id="rm-spawn-reset-draft">重設表單</button>
          </div>
        </div>
        <div class="rm-row">
          <label>品質
            <select id="rm-spawn-quality">
              ${QUALITIES.map((q) => `<option value="${q.id}" ${spawnDraft.quality === q.id ? "selected" : ""}>${q.id} · ${q.name}</option>`).join("")}
            </select>
          </label>
          <label>Tier
            <select id="rm-spawn-tier">
              ${Array.from({ length: maxTier }, (_, i) => i + 1).map((t) => `<option value="${t}" ${spawnDraft.tier === t ? "selected" : ""}>T${t}</option>`).join("")}
            </select>
          </label>
          <label>精煉 <input type="number" id="rm-spawn-refine" min="0" max="10" value="${spawnDraft.refine}" style="width:58px"></label>
          <label>卡洞 <input type="number" id="rm-spawn-slots" min="0" max="8" value="${spawnDraft.cardCount}" style="width:58px"></label>
          <label>數量 <input type="number" id="rm-spawn-qty" min="1" max="10" value="${spawnQty}" style="width:54px"></label>
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">附加詞綴（目前 ${spawnDraft.affixes.length} 條，不限條數）</span>
          <button type="button" class="rm-btn xs sub" id="rm-spawn-affix-clear">清空詞綴</button>
        </div>
        <div class="rm-list" data-scroll-id="spawn-affixes" style="max-height:165px">
          ${spawnDraft.affixes.map((af, idx) => {
            const meta = AFFIX_BY_STAT[af.stat];
            const label = af.stat === "skill"
              ? `技能傷害：${skillNameMap[af.skill] || af.skill || "?"} (%)`
              : (meta ? meta.label : af.stat);
            const unit = meta && meta.pct ? "%" : "";
            return `<div class="rm-item">
              <span style="flex:1">${esc(label)}</span>
              <div class="rm-row" style="gap:4px">
                <input type="number" step="${meta ? meta.step : 0.1}" data-spawn-affix-idx="${idx}" value="${formatAffixInputVal(af)}" style="width:78px">
                <span class="rm-muted" style="min-width:14px">${unit}</span>
                <button type="button" class="rm-btn xs danger" data-spawn-affix-del="${idx}">刪</button>
              </div>
            </div>`;
          }).join("") || `<div class="rm-muted">目前無附加詞綴（可留空或於下方自由新增）。</div>`}
        </div>
        <div class="rm-row" style="padding-top:4px;border-top:1px dashed rgba(148,163,184,.2)">
          <select id="rm-spawn-new-stat" style="flex:1;min-width:140px">
            ${AFFIX_META.map((a) => `<option value="${a.stat}" ${spawnNewAffixStat === a.stat ? "selected" : ""}>${esc(a.label)}</option>`).join("")}
          </select>
          ${spawnNewAffixStat === "skill" ? `<select id="rm-spawn-new-skill" style="flex:1;min-width:130px">
            ${skills.map((s) => `<option value="${esc(s.id)}" ${spawnNewAffixSkill === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
          </select>` : ""}
          <input type="number" id="rm-spawn-new-val" step="${addMeta.step}" value="${spawnNewAffixVal}" style="width:74px">
          <span class="rm-muted">${addMeta.pct ? "%" : "點"}</span>
          <button type="button" class="rm-btn xs" id="rm-spawn-affix-add">＋新增</button>
        </div>
        ${spawnNewAffixStat === "skill" ? `<div class="rm-row">
          <span class="rm-muted">${spawnSkillAllJobs || !ch ? `目前顯示全職業技能（共 ${skills.length} 項）` : `已依角色職業（${esc(getEffectiveCharJob(ch))}）篩選（共 ${skills.length} 項）`}</span>
          <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-spawn-sk-all" ${spawnSkillAllJobs ? "checked" : ""}>顯示全職業技能</label>
        </div>` : ""}
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">預先鑲嵌頂級寶石（本裝目前 ${jewelSockets} 孔）</span>
          <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-sj-all" ${spawnJewelAllColors ? "checked" : ""}>顯示全部顏色</label>
        </div>
        ${jewelSockets === 0
          ? `<div class="rm-muted">需要 Tier 3 以上（T3 / T4）才會開放寶石孔（一般裝 1 孔、聖物 2 孔）。</div>`
          : `<div class="rm-row">
              <input type="text" id="rm-sj-search" placeholder="篩選頂級寶石（例：DEX / 神聖之光 / 暴擊）..." value="${esc(spawnJewelSearch)}" style="flex:1">
            </div>
            ${Array.from({ length: jewelSockets }, (_, holeIdx) => {
              const curKey = spawnDraft.jewels[holeIdx] || "";
              const curInfo = curKey ? formatJewelLabel(curKey) : null;
              const opts = filteredJewels.slice(0, 150);
              const curInOpts = !curKey || opts.some((j) => j.key === curKey);
              return `<div class="rm-row">
                <span style="min-width:46px">孔 ${holeIdx + 1}</span>
                <select data-spawn-jewel="${holeIdx}" style="flex:1;max-width:420px">
                  <option value="">（空孔）</option>
                  ${!curInOpts ? `<option value="${esc(curKey)}" selected>${esc(curInfo ? curInfo.name + (curInfo.eff ? " · " + curInfo.eff : "") : curKey)}</option>` : ""}
                  ${opts.map((j) => `<option value="${esc(j.key)}" ${curKey === j.key ? "selected" : ""}>[${j.color.toUpperCase()}] ${esc(j.name)}${j.eff ? " · " + esc(j.eff) : ""}</option>`).join("")}
                </select>
                <button type="button" class="rm-btn xs sub" data-spawn-jewel-clr="${holeIdx}">拔除</button>
              </div>`;
            }).join("")}`}
      </div>

      <div class="rm-row">
        <span class="rm-muted">新增後會暫存寫入帳號物品欄，可連續製作多件裝備，最後按上方「立即重新整理套用」。</span>
        <button type="button" class="rm-btn" id="rm-spawn-add-btn" ${chosen ? "" : "disabled style='opacity:.5;cursor:not-allowed'"}>加入物品欄（背包）</button>
      </div>
    `;
  }

  function renderMultRow(key, label, presets) {
    const val = cfg[key];
    return `<div class="rm-row">
      <span>${label}</span>
      <div class="rm-row" style="gap:4px">
        ${presets.map((p) => `<button type="button" class="rm-btn xs ${val === p ? "" : "sub"}" data-mult="${key}" data-val="${p}">${p}x</button>`).join("")}
        <input type="number" step="0.5" min="0.1" max="1000" data-mult-input="${key}" value="${val}" style="width:72px">
      </div>
    </div>`;
  }

  function renderLiveTab() {
    const mode = cfg.cardRarityMode || "normal";
    const rarityModes = [
      ["normal", "原版"],
      ["epic", "保底紫卡"],
      ["gold", "必出金卡"],
      ["plus1", "必定 +1"],
    ];
    return `
      <div class="rm-group">
        <div class="rm-sec">翻牌與卡片品質（即時生效，戰鬥中可隨時切換）</div>
        <label class="rm-chk"><input type="checkbox" data-cfg-chk="infReroll" ${cfg.infReroll ? "checked" : ""}>無限翻牌（升級選卡與寶箱翻牌顯示 ∞ 且不扣次數）</label>
        <div class="rm-row">
          <span>升級選卡品質</span>
          <div class="rm-row" style="gap:4px">
            ${rarityModes.map(([id, label]) => `<button type="button" class="rm-btn xs ${mode === id ? "" : "sub"}" data-rarity-mode="${id}">${label}</button>`).join("")}
          </div>
        </div>
        <div class="rm-muted">提示：前期可先開「必定 +1」優先把身上各技能的 +1 投射物／目標／數量抽滿（同武器同時有兩種 +1 會依剩餘次數輪流加權，按單張 Reroll 可直接切換），抽滿後再切「必出金卡」衝雙詞綴。</div>
        <label class="rm-chk"><input type="checkbox" data-cfg-chk="chestGold" ${cfg.chestGold ? "checked" : ""}>寶箱必出金卡（開啟後局內寶箱全部出金卡品質）</label>
        <label class="rm-chk"><input type="checkbox" data-cfg-chk="unlockAllStages" ${cfg.unlockAllStages ? "checked" : ""}>無視關卡門檻（所有關卡無視戰力、Job 等級與前置限制）</label>
        <div class="rm-row" style="padding-top:4px;border-top:1px dashed rgba(148,163,184,.18)">
          <label class="rm-chk"><input type="checkbox" data-cfg-chk="showDpsHud" ${cfg.showDpsHud ? "checked" : ""}>顯示即時傷害／DPS 小視窗（平時可按 F8 開關）</label>
          <button type="button" class="rm-btn xs sub" id="rm-open-dps-history">開啟戰報／兩場對比</button>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">戰鬥屬性倍率（即時生效，戰鬥中可隨時調整）</div>
        ${renderMultRow("dmgMult", "傷害倍率", [1, 2, 5, 10, 50])}
        ${renderMultRow("defMult", "防禦倍率", [1, 2, 5, 10, 50])}
        ${renderMultRow("hpMult", "血量倍率", [1, 2, 5, 10, 50])}
        <div class="rm-muted">說明：傷害倍率直接放大輸出；防禦倍率使實際承受傷害 ÷ 倍率（最低扣 1 滴血）；血量倍率等比放大最大 HP 並於場內即時更新血條。</div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">經驗與掉寶倍率（外部角色 Base / Job 經驗，非場內升級經驗）</div>
        ${renderMultRow("baseExpMult", "Base 經驗倍率", [1, 2, 5, 10, 50])}
        ${renderMultRow("jobExpMult", "Job 經驗倍率", [1, 2, 5, 10, 50])}
        ${renderMultRow("gearDropMult", "裝備掉寶倍率", [1, 2, 5, 10, 20])}
        ${renderMultRow("cardDropMult", "卡片／寵物蛋掉率", [1, 2, 5, 10, 50])}
      </div>
      <div class="rm-row">
        <span class="rm-muted">設定自動儲存於本機瀏覽器，切回 1x 即恢復原版數值。</span>
        <button type="button" class="rm-btn sub" id="rm-reset-live">全部恢復原版 (1x)</button>
      </div>
    `;
  }

  function renderCharTab() {
    const chars = readJson(CHARS_KEY, []);
    if (!Array.isArray(chars) || !chars.length) {
      return `<div class="rm-group"><div class="rm-muted">目前尚無角色存檔，請先在遊戲內建立角色後再開啟修改器。</div></div>`;
    }
    if (!selectedCharId || !chars.some((c) => c.id === selectedCharId)) {
      selectedCharId = getPreferredCharId(chars);
    }
    const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
    const st = ch.stats || { str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1 };
    const bonusStat = Math.floor(Number(ch._modBonusStat) || 0);
    const bonusTalent = Math.floor(Number(ch._modBonusTalent) || 0);
    const spent = STAT_KEYS.reduce((sum, k) => sum + statCostTo(st[k] ?? 1), 0);
    const budget = levelBaseStatBudget(ch.level ?? 1) + Math.max(bonusStat, cfg.globalBonusStat);
    const freeStat = budget - spent;
    const tower = (ch.endless && typeof ch.endless === "object") ? ch.endless : {};
    const towerSpent = Math.max(0, Math.floor(Number(tower.spent) || 0));
    const towerEarned = Math.max(towerSpent, Math.floor(Number(tower.earned) || 0));
    const towerFree = towerEarned - towerSpent;

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">選擇角色</span>
          <select id="rm-char-select" style="flex:1;max-width:300px">
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(c.job)} (Lv.${c.level ?? 1} / Job.${c.jobLevel ?? 1})${c.id === loggedInCharId ? " [登入中]" : ""}</option>`).join("")}
          </select>
        </div>
        <div class="rm-row">
          <label>Base 等級 <input type="number" id="rm-ch-lv" min="1" max="99" value="${ch.level ?? 1}"></label>
          <label>Job 等級 <input type="number" id="rm-ch-jlv" min="1" max="100" value="${ch.jobLevel ?? 1}"></label>
        </div>
        <div class="rm-row">
          <label>額外素質點數 <input type="number" id="rm-ch-bstat" min="0" max="99999" value="${bonusStat}"></label>
          <label>額外 Job 天賦點數 <input type="number" id="rm-ch-btalent" min="0" max="9999" value="${bonusTalent}"></label>
        </div>
        <div class="rm-muted">目前剩餘素質點數估算：<b>${freeStat}</b>（若六維點高，套用時會自動補足額外素質點數，避免被遊戲重置）。</div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">無限之塔點數（Endless Tower）</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" data-add-input="rm-ch-tower" data-add="100">+100</button>
            <button type="button" class="rm-btn xs sub" data-add-input="rm-ch-tower" data-add="1000">+1千</button>
            <button type="button" class="rm-btn xs sub" data-add-input="rm-ch-tower" data-add="10000">+1萬</button>
          </div>
        </div>
        <div class="rm-row">
          <label>可用塔點數 <input type="number" id="rm-ch-tower" min="0" max="99999999" value="${towerFree}" style="width:120px"></label>
          <span class="rm-muted">已花費：${towerSpent}（修改時保留已購強化與層數紀錄）</span>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">六維能力素質（1～99）</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" id="rm-stat-50">全設 50</button>
            <button type="button" class="rm-btn xs sub" id="rm-stat-99">全設 99</button>
          </div>
        </div>
        <div class="rm-grid6">
          ${STAT_KEYS.map((k) => `<div class="rm-stat"><b>${k.toUpperCase()}</b><input type="number" data-ch-stat="${k}" min="1" max="99" value="${st[k] ?? 1}"></div>`).join("")}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <div>
            <div class="rm-sec">關卡進度解鎖</div>
            <div class="rm-muted">一鍵寫入所有關卡與 MVP 通關紀錄（不影響尚未轉職角色的城堡進度）。</div>
          </div>
          <button type="button" class="rm-btn sub" id="rm-unlock-stages">寫入全關卡解鎖</button>
        </div>
      </div>
      <div class="rm-row">
        <span class="rm-muted">修改會先寫入存檔（自動留備份），全部改完後再按上方「立即重新整理套用」即可生效。</span>
        <button type="button" class="rm-btn" id="rm-save-char">暫存角色與塔點修改</button>
      </div>
    `;
  }

  const COS_SLOT_META = [
    { id: "head_top", label: "頭上" },
    { id: "head_mid", label: "頭中" },
    { id: "head_low", label: "頭下" },
    { id: "weapon", label: "武器" },
    { id: "shield", label: "盾牌" },
  ];
  const COS_SLOT_LABEL = Object.fromEntries(COS_SLOT_META.map((s) => [s.id, s.label]));
  const SPECIAL_DYE_ZH = {
    "Bronze Sentry": "青銅哨兵 (Bronze Sentry)",
    "Blood Savage": "血色狂野 (Blood Savage)",
    "Black Guard": "暗黑衛士 (Black Guard)",
    "Shadow": "暗影染色 (Shadow)",
  };
  const FALLBACK_SPECIAL_DYES = [
    { name: "Bronze Sentry", hint: "無盡塔第 30 層" },
    { name: "Blood Savage", hint: "無盡塔第 50 層" },
    { name: "Black Guard", hint: "無盡塔第 60 層" },
    { name: "Shadow", hint: "龍之城燈籠祭擊敗邪惡蛇王" },
  ];

  function getPetEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const raw = readJson(PETS_KEY, { pets: {} });
    const ownedMap = (raw && raw.pets && typeof raw.pets === "object") ? raw.pets : {};
    const catalog = bridge && Array.isArray(bridge.pets) ? bridge.pets : [];
    const seen = new Set();
    const out = [];
    for (const def of catalog) {
      if (!def || !def.id) continue;
      seen.add(def.id);
      let name = def.id;
      try { if (bridge && typeof bridge.petName === "function") name = bridge.petName(def.id) || def.id; } catch {}
      const own = ownedMap[def.id] || null;
      out.push({
        id: def.id,
        name,
        egg: def.egg || 0,
        hasAccDef: !!def.acc,
        from: def.from || "",
        secret: !!def.secret,
        owned: !!own,
        intimacy: own ? Math.max(0, Math.min(1000, Math.floor(Number(own.intimacy) || 0))) : 0,
        accOwned: !!(own && own.acc),
      });
    }
    for (const [pid, own] of Object.entries(ownedMap)) {
      if (seen.has(pid)) continue;
      out.push({
        id: pid,
        name: pid,
        egg: 0,
        hasAccDef: !!(own && own.acc),
        from: "",
        secret: false,
        owned: true,
        intimacy: Math.max(0, Math.min(1000, Math.floor(Number(own && own.intimacy) || 0))),
        accOwned: !!(own && own.acc),
      });
    }
    return out;
  }

  function classifyCosmeticSource(def) {
    if (!def) return { key: "other", label: "其他" };
    if (Array.isArray(def.kills) && def.kills.length) return { key: "kills", label: "頭目 200 殺" };
    if (def.ball !== undefined && def.ball !== null) return { key: "ball", label: "節慶／聖誕扭蛋" };
    if (def.tower) return { key: "tower", label: `無盡塔 ${def.tower} 層` };
    if (def.drop || def.collection) return { key: "drop", label: "掉落／收藏" };
    return { key: "other", label: "其他" };
  }

  function getCosmeticEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const raw = readJson(COS_KEY, { owned: [], worn: {} });
    const ownedSet = new Set(Array.isArray(raw && raw.owned) ? raw.owned.map(Number) : []);
    const catalog = bridge && bridge.cosmetics && typeof bridge.cosmetics === "object" ? bridge.cosmetics : {};
    const out = [];
    for (const [idStr, def] of Object.entries(catalog)) {
      const id = Number(idStr);
      if (!Number.isInteger(id) || !def) continue;
      let name = "#" + id;
      try { if (bridge && typeof bridge.cosmeticName === "function") name = bridge.cosmeticName(id) || name; } catch {}
      const src = classifyCosmeticSource(def);
      out.push({
        id,
        name,
        slot: def.slot || "other",
        slotLabel: COS_SLOT_LABEL[def.slot] || def.slot || "其他",
        sourceKey: src.key,
        sourceLabel: src.label,
        owned: ownedSet.has(id),
      });
    }
    out.sort((a, b) => a.id - b.id);
    return out;
  }

  function getSpecialDyeEntries() {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const ach = readJson(ACH_KEY, null);
    const ownedSet = new Set(Array.isArray(ach && ach.dyes) ? ach.dyes : []);
    const catalog = bridge && Array.isArray(bridge.specialDyes) && bridge.specialDyes.length
      ? bridge.specialDyes
      : FALLBACK_SPECIAL_DYES;
    return catalog.map((d) => ({
      name: d.name,
      label: SPECIAL_DYE_ZH[d.name] || d.name,
      hint: d.hint || "",
      owned: ownedSet.has(d.name),
    }));
  }

  function renderAccountTab() {
    const acc = readJson(ACCOUNT_KEY, { kafra: 0, dust: 0, materials: {}, cards: {}, jewels: {}, inventory: [], unlocks: [] });
    const mats = acc.materials || {};
    const cards = getCardEntries();
    const cardSlotCounts = { all: cards.length, other: 0 };
    for (const s of CARD_SLOT_META) cardSlotCounts[s.id] = 0;
    for (const c of cards) {
      const k = CARD_SLOT_LABEL[c.compound] ? c.compound : "other";
      cardSlotCounts[k] = (cardSlotCounts[k] || 0) + 1;
    }
    const q = cardSearch.trim().toLowerCase();
    const filtered = cards.filter((c) => {
      const slotKey = CARD_SLOT_LABEL[c.compound] ? c.compound : "other";
      if (cardSlotFilter !== "all" && slotKey !== cardSlotFilter) return false;
      const curCount = pendingCardEdits.has(c.id) ? pendingCardEdits.get(c.id) : c.count;
      if (onlyOwnedCards && !(curCount > 0)) return false;
      if (onlyRareCards && !CLOUD_RARE_CARDS.has(c.id)) return false;
      if (!q) return true;
      const slotZh = CARD_SLOT_LABEL[c.compound] || c.compound || "";
      return String(c.id).includes(q) || c.name.toLowerCase().includes(q) || c.compound.toLowerCase().includes(q) || slotZh.includes(q);
    });
    const jewels = getJewelInventoryEntries();
    const jq = jewelSearch.trim().toLowerCase();
    const filteredJewels = jewels.filter((j) => {
      if (onlyOwnedJewels && !(j.count > 0)) return false;
      if (jewelColorFilter !== "all" && j.color !== jewelColorFilter) return false;
      if (!jq) return true;
      return j.key.toLowerCase().includes(jq) || j.name.toLowerCase().includes(jq) || j.eff.toLowerCase().includes(jq);
    });

    const pets = getPetEntries();
    const ownedPetsCount = pets.filter((p) => p.owned).length;
    const pq = petSearch.trim().toLowerCase();
    const filteredPets = pets.filter((p) => {
      if (onlyMissingPets && p.owned) return false;
      if (!pq) return true;
      return p.name.toLowerCase().includes(pq) || p.id.toLowerCase().includes(pq) || String(p.egg).includes(pq);
    });

    const cosmetics = getCosmeticEntries();
    const ownedCosCount = cosmetics.filter((c) => c.owned).length;
    const cosSlotCounts = { all: cosmetics.length };
    for (const s of COS_SLOT_META) cosSlotCounts[s.id] = 0;
    for (const c of cosmetics) {
      if (cosSlotCounts[c.slot] !== undefined) cosSlotCounts[c.slot] += 1;
    }
    const cq = cosSearch.trim().toLowerCase();
    const filteredCos = cosmetics.filter((c) => {
      if (onlyMissingCos && c.owned) return false;
      if (cosSlotFilter !== "all" && c.slot !== cosSlotFilter) return false;
      if (cosSourceFilter !== "all" && c.sourceKey !== cosSourceFilter) return false;
      if (!cq) return true;
      return String(c.id).includes(cq) || c.name.toLowerCase().includes(cq) || c.slotLabel.includes(cq) || c.sourceLabel.includes(cq);
    });
    const missingFilteredCosCount = filteredCos.filter((c) => !c.owned).length;

    const dyes = getSpecialDyeEntries();
    const ownedDyesCount = dyes.filter((d) => d.owned).length;

    return `
      <div class="rm-group">
        <div class="rm-sec">帳號共通點數</div>
        <div class="rm-row">
          <label>卡普拉點數 <input type="number" id="rm-acc-kafra" min="0" max="999999999" value="${acc.kafra ?? 0}" style="width:120px"></label>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" data-add-input="rm-acc-kafra" data-add="10000">+1萬</button>
            <button type="button" class="rm-btn xs sub" data-add-input="rm-acc-kafra" data-add="100000">+10萬</button>
          </div>
        </div>
        <div class="rm-row">
          <label>粉塵 (Dust) <input type="number" id="rm-acc-dust" min="0" max="999999999" value="${acc.dust ?? 0}" style="width:120px"></label>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" data-add-input="rm-acc-dust" data-add="1000">+1千</button>
            <button type="button" class="rm-btn xs sub" data-add-input="rm-acc-dust" data-add="10000">+1萬</button>
          </div>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">精煉與強化材料／活動召喚物</span>
          <button type="button" class="rm-btn xs sub" id="rm-mat-999">精煉礦石全設 999</button>
        </div>
        <div class="rm-list" style="max-height:175px">
          ${MATERIALS_META.map((m) => `<div class="rm-item">
            <span>${esc(m.name)} <span class="rm-muted">#${m.id}</span></span>
            <input type="number" data-mat-id="${m.id}" min="0" max="99999" value="${mats[m.id] ?? 0}" style="width:82px">
          </div>`).join("")}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">季節／節慶扭蛋（${SEASON_BALLS_META.length} 種）</span>
          <button type="button" class="rm-btn xs sub" id="rm-ball-99">全部扭蛋設 99</button>
        </div>
        <div class="rm-list" style="max-height:220px">
          ${SEASON_BALLS_META.map((b) => `<div class="rm-item">
            <span>${esc(b.name)} <span class="rm-muted">#${b.id}</span></span>
            <input type="number" data-ball-id="${b.id}" min="0" max="99999" value="${mats[b.id] ?? 0}" style="width:82px">
          </div>`).join("")}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">寶石庫存（頂級 Q4 與現有庫存，共 ${jewels.length} 種）</span>
          <button type="button" class="rm-btn xs sub" id="rm-jewel-core10">頂級綠／橘／藍各 +10</button>
        </div>
        <div class="rm-row">
          <select id="rm-jewel-color">
            <option value="all" ${jewelColorFilter === "all" ? "selected" : ""}>全部顏色</option>
            ${Object.entries(JEWEL_COLOR_LABELS).map(([k, lbl]) => `<option value="${k}" ${jewelColorFilter === k ? "selected" : ""}>${esc(lbl)}</option>`).join("")}
          </select>
          <input type="text" id="rm-jewel-search" placeholder="搜尋寶石名 / 技能..." value="${esc(jewelSearch)}" style="flex:1;min-width:120px">
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" id="rm-jewel-owned" ${onlyOwnedJewels ? "checked" : ""}>只看已擁有</label>
        </div>
        <div class="rm-list" data-scroll-id="acc-jewels" style="max-height:180px">
          ${filteredJewels.slice(0, 100).map((j) => {
            const val = pendingJewelEdits.has(j.key) ? pendingJewelEdits.get(j.key) : j.count;
            return `<div class="rm-item">
            <span>[${j.color.toUpperCase()}] ${esc(j.name)} <span class="rm-muted">${esc(j.eff || j.key)}</span></span>
            <input type="number" data-jewel-key="${esc(j.key)}" min="0" max="9999" value="${val}" style="width:74px">
          </div>`;
          }).join("") || `<div class="rm-muted">找不到符合條件的寶石。</div>`}
          ${filteredJewels.length > 100 ? `<div class="rm-muted">僅顯示前 100 筆，請選顏色或輸入關鍵字縮小範圍。</div>` : ""}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">卡片庫存（共 ${cards.length} 種，目前篩選 ${filtered.length} 種）</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" id="rm-card-all1">全部卡片各 +1</button>
          </div>
        </div>
        <div class="rm-row" style="gap:4px;justify-content:flex-start">
          ${[
            ...CARD_SLOT_META.map((s) => ({ id: s.id, label: `${s.label} (${cardSlotCounts[s.id] || 0})` })),
            ...(cardSlotCounts.other > 0 ? [{ id: "other", label: `其他 (${cardSlotCounts.other})` }] : []),
            { id: "all", label: `全部 (${cardSlotCounts.all})` },
          ].map((s) => `<button type="button" class="rm-btn xs ${cardSlotFilter === s.id ? "" : "sub"}" data-card-slot="${s.id}">${esc(s.label)}</button>`).join("")}
        </div>
        <div class="rm-row">
          <input type="text" id="rm-card-search" placeholder="搜尋卡名 / 部位 / ID..." value="${esc(cardSearch)}" style="flex:1">
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" id="rm-card-owned" ${onlyOwnedCards ? "checked" : ""}>只看已擁有</label>
          <label class="rm-chk" style="font-weight:400" title="僅顯示計入官方 2,000 稀有資產上限的 ${CLOUD_RARE_CARDS.size} 種高階／MVP／活動卡"><input type="checkbox" id="rm-card-rare" ${onlyRareCards ? "checked" : ""}>只看稀有卡(${CLOUD_RARE_CARDS.size})</label>
        </div>
        <div class="rm-list" data-scroll-id="acc-cards">
          ${filtered.slice(0, 300).map((c) => {
            const val = pendingCardEdits.has(c.id) ? pendingCardEdits.get(c.id) : c.count;
            const slotLabel = CARD_SLOT_LABEL[c.compound] || c.compound || "";
            const rareTag = CLOUD_RARE_CARDS.has(c.id) ? ` <span class="rm-tag w" title="計入 2,000 稀有資產上限">稀有</span>` : "";
            return `<div class="rm-item">
              <span>${esc(c.name)}${rareTag} <span class="rm-muted">#${c.id}${slotLabel ? " · " + esc(slotLabel) : ""}</span></span>
              <input type="number" data-card-id="${c.id}" min="0" max="9999" value="${val}" style="width:74px">
            </div>`;
          }).join("") || `<div class="rm-muted">找不到符合條件的卡片。</div>`}
          ${filtered.length > 300 ? `<div class="rm-muted">僅顯示前 300 筆，請選裝備部位或輸入關鍵字縮小範圍。</div>` : ""}
        </div>
      </div>
      <div class="rm-row">
        <span class="rm-muted">點暫存會寫入帳號存檔，可繼續編輯其他分頁，全部改完再按上方「立即重新整理套用」。</span>
        <button type="button" class="rm-btn" id="rm-save-acc">暫存資源／寶石／卡片修改</button>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">寵物解鎖與養成（已擁有 ${ownedPetsCount} / ${pets.length} 種 · 不佔雲端資產上限）</span>
        </div>
        <div class="rm-row" style="gap:4px;justify-content:flex-start;flex-wrap:wrap">
          <button type="button" class="rm-btn xs" id="rm-pet-unlock-all-max" ${ownedPetsCount >= pets.length ? "disabled" : ""}>解鎖全部未擁有（滿親密 1000＋飾品）</button>
          <button type="button" class="rm-btn xs sub" id="rm-pet-unlock-all-base" ${ownedPetsCount >= pets.length ? "disabled" : ""}>解鎖全部未擁有（預設 250）</button>
          <button type="button" class="rm-btn xs sub" id="rm-pet-max-owned" ${ownedPetsCount === 0 ? "disabled" : ""}>已擁有全滿親密＋飾品</button>
        </div>
        <div class="rm-row">
          <input type="text" id="rm-pet-search" placeholder="搜尋寵物名稱 / ID..." value="${esc(petSearch)}" style="flex:1;min-width:120px">
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" id="rm-pet-missing" ${onlyMissingPets ? "checked" : ""}>只看未擁有 (${pets.length - ownedPetsCount})</label>
        </div>
        <div class="rm-list" data-scroll-id="acc-pets" style="max-height:200px">
          ${filteredPets.map((p) => `
            <div class="rm-item">
              <span>${esc(p.name)}${p.from ? ` <span class="rm-tag">進化</span>` : ""}${p.secret ? ` <span class="rm-tag w">隱藏</span>` : ""} <span class="rm-muted">${esc(p.id)}${p.owned ? ` · 親密 ${p.intimacy}${p.hasAccDef ? (p.accOwned ? " · 有飾品" : " · 無飾品") : ""}` : " · 未擁有"}</span></span>
              <div class="rm-row" style="gap:4px;flex-shrink:0">
                ${p.owned ? `
                  <input type="number" data-pet-intimacy="${esc(p.id)}" min="0" max="1000" value="${p.intimacy}" title="親密度（0～1000，910 忠誠）" style="width:66px">
                  ${p.hasAccDef ? `<label class="rm-chk" style="font-weight:400;gap:3px"><input type="checkbox" data-pet-acc="${esc(p.id)}" ${p.accOwned ? "checked" : ""}>飾品</label>` : ""}
                ` : `
                  <button type="button" class="rm-btn xs sub" data-pet-unlock="${esc(p.id)}" data-pet-mode="base">解鎖</button>
                  <button type="button" class="rm-btn xs" data-pet-unlock="${esc(p.id)}" data-pet-mode="max">解鎖(滿)</button>
                `}
              </div>
            </div>
          `).join("") || `<div class="rm-muted">${onlyMissingPets && pets.length > 0 ? "已解鎖全部寵物！" : "找不到符合條件的寵物。"}</div>`}
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">裝備外觀解鎖（已擁有 ${ownedCosCount} / ${cosmetics.length} 種 · 不佔雲端資產上限）</span>
        </div>
        <div class="rm-row" style="gap:4px;justify-content:flex-start;flex-wrap:wrap">
          <button type="button" class="rm-btn xs" id="rm-cos-unlock-filtered" ${missingFilteredCosCount === 0 ? "disabled" : ""}>解鎖目前篩選 (${missingFilteredCosCount} 件)</button>
          <button type="button" class="rm-btn xs sub" id="rm-cos-unlock-all" ${ownedCosCount >= cosmetics.length ? "disabled" : ""}>解鎖全部未擁有外觀 (${cosmetics.length - ownedCosCount} 件)</button>
        </div>
        <div class="rm-row" style="gap:4px;justify-content:flex-start;flex-wrap:wrap">
          ${[
            { id: "all", label: `全部 (${cosSlotCounts.all})` },
            ...COS_SLOT_META.map((s) => ({ id: s.id, label: `${s.label} (${cosSlotCounts[s.id] || 0})` })),
          ].map((s) => `<button type="button" class="rm-btn xs ${cosSlotFilter === s.id ? "" : "sub"}" data-cos-slot="${s.id}">${esc(s.label)}</button>`).join("")}
        </div>
        <div class="rm-row">
          <select id="rm-cos-source">
            <option value="all" ${cosSourceFilter === "all" ? "selected" : ""}>全部來源</option>
            <option value="kills" ${cosSourceFilter === "kills" ? "selected" : ""}>頭目成就 (200殺)</option>
            <option value="ball" ${cosSourceFilter === "ball" ? "selected" : ""}>節慶／聖誕扭蛋</option>
            <option value="drop" ${cosSourceFilter === "drop" ? "selected" : ""}>掉落／收藏</option>
            <option value="tower" ${cosSourceFilter === "tower" ? "selected" : ""}>無盡塔獎勵</option>
          </select>
          <input type="text" id="rm-cos-search" placeholder="搜尋外觀名 / ID..." value="${esc(cosSearch)}" style="flex:1;min-width:110px">
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" id="rm-cos-missing" ${onlyMissingCos ? "checked" : ""}>只看未擁有</label>
        </div>
        <div class="rm-list" data-scroll-id="acc-cos" style="max-height:220px">
          ${filteredCos.slice(0, 260).map((c) => `
            <div class="rm-item">
              <span>${esc(c.name)} <span class="rm-muted">#${c.id} · ${esc(c.slotLabel)} · ${esc(c.sourceLabel)}</span></span>
              ${c.owned ? `<span class="rm-tag ok">已擁有</span>` : `<button type="button" class="rm-btn xs" data-cos-unlock="${c.id}">解鎖</button>`}
            </div>
          `).join("") || `<div class="rm-muted">${onlyMissingCos && cosmetics.length > 0 ? "目前篩選條件下的外觀已全數解鎖！" : "找不到符合條件的裝備外觀。"}</div>`}
          ${filteredCos.length > 260 ? `<div class="rm-muted">僅顯示前 260 筆，可縮小部位／來源篩選或直接按上方「解鎖目前篩選」。</div>` : ""}
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">造型師特殊服裝染色（已解鎖 ${ownedDyesCount} / ${dyes.length} 種）</span>
          <button type="button" class="rm-btn xs" id="rm-dye-unlock-all" ${ownedDyesCount >= dyes.length ? "disabled" : ""}>一鍵解鎖全部特殊染色</button>
        </div>
        <div class="rm-list" style="max-height:150px">
          ${dyes.map((d) => `
            <div class="rm-item">
              <span>${esc(d.label)} <span class="rm-muted">${esc(d.hint)}</span></span>
              ${d.owned ? `<span class="rm-tag ok">已解鎖</span>` : `<button type="button" class="rm-btn xs" data-dye-unlock="${esc(d.name)}">解鎖</button>`}
            </div>
          `).join("")}
        </div>
        <div class="rm-muted">寵物、裝備外觀與特殊染色解鎖後皆直接寫入對應全帳號存檔，點上方「立即重新整理套用」即可於遊戲內「外觀／寵物管理員／造型師」使用。</div>
      </div>
    `;
  }

  function renderAssetGuardSection() {
    const gcfg = guardCfg;
    const chars = readJson(CHARS_KEY, []);
    const acc = readJson(ACCOUNT_KEY, { kafra: 0, dust: 0, cards: {}, inventory: [] });
    const inv = Array.isArray(acc && acc.inventory) ? acc.inventory : [];
    const eqMap = getEquippedUidMap(Array.isArray(chars) ? chars : []);
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const itemTable = bridge && bridge.items ? bridge.items : {};

    // 預覽目前倉庫套用規則組的保留／待清理件數與預估賣價
    let batchRemoveCount = 0;
    let batchKeepCount = 0;
    let batchEstKafra = 0;
    const ruleHitCounts = new Map();
    for (const r of gcfg.keepRules) ruleHitCounts.set(r.id, 0);

    for (const it of inv) {
      if (!it || !it.uid) continue;
      const def = itemTable[it.itemId];
      if (def) {
        for (const r of gcfg.keepRules) {
          if (r.enabled && itemMatchesKeepRule(it, def, r)) {
            ruleHitCounts.set(r.id, (ruleHitCounts.get(r.id) || 0) + 1);
          }
        }
      }
      const v = evaluateGearAgainstGuard(it, eqMap, gcfg);
      if (v.remove) {
        batchRemoveCount += 1;
        batchEstKafra += estimateGearSellPrice(it);
      } else {
        batchKeepCount += 1;
      }
    }

    // 預覽卡片拆分保留 N 張統計
    const cardMap = (acc && acc.cards && typeof acc.cards === "object") ? acc.cards : {};
    let splitTypes = 0;
    let splitExcess = 0;
    let splitEstKafra = 0;
    for (const [cidStr, rawVal] of Object.entries(cardMap)) {
      const cid = Number(cidStr);
      const cnt = Math.max(0, Math.floor(Number(rawVal) || 0));
      const isRare = CLOUD_RARE_CARDS.has(cid);
      if (guardCardSplitScope === "rare" && !isRare) continue;
      if (guardCardSplitScope === "normal" && isRare) continue;
      if (cnt > guardCardSplitKeep) {
        const diff = cnt - guardCardSplitKeep;
        splitTypes += 1;
        splitExcess += diff;
        splitEstKafra += diff * estimateCardSellPrice(cid);
      }
    }

    const curKafra = Math.max(0, Math.floor(Number(acc && acc.kafra) || 0));
    const curDust = Math.max(0, Math.floor(Number(acc && acc.dust) || 0));
    const kafraOver = curKafra > gcfg.kafraCap;
    const dustOver = curDust > gcfg.dustCap;

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">資產自動封頂與防爆倉攔截（即時生效 · 防超過雲端上限）</span>
          <span class="rm-muted" style="font-size:11px">本次已攔截：裝 ${guardStats.gearCleaned} · 卡 ${guardStats.cardsCapped}</span>
        </div>
        <div class="rm-muted">以下攔截於寫入倉庫前即時執行；<b>不會無故扣除原本已超標的舊點數或舊卡</b>，只擋住新增超過上限的部分（想裁切舊資產請按右側按鈕）。</div>

        <div class="rm-row">
          <label class="rm-chk"><input type="checkbox" data-guard-chk="kafraCapEnabled" ${gcfg.kafraCapEnabled ? "checked" : ""}> 卡普拉封頂不再增加</label>
          <div class="rm-row" style="gap:4px">
            <input type="number" id="rm-guard-kafra-cap" min="0" max="10000000" step="100000" value="${gcfg.kafraCap}" style="width:105px">
            ${kafraOver ? `<button type="button" class="rm-btn xs warn" id="rm-guard-trim-kafra">裁切至上限</button>` : `<span class="rm-muted" style="font-size:11px">現 ${fmtNum(curKafra)}</span>`}
          </div>
        </div>
        <div class="rm-row">
          <label class="rm-chk"><input type="checkbox" data-guard-chk="dustCapEnabled" ${gcfg.dustCapEnabled ? "checked" : ""}> 粉塵 (Dust) 封頂不再增加</label>
          <div class="rm-row" style="gap:4px">
            <input type="number" id="rm-guard-dust-cap" min="0" max="1000000" step="10000" value="${gcfg.dustCap}" style="width:105px">
            ${dustOver ? `<button type="button" class="rm-btn xs warn" id="rm-guard-trim-dust">裁切至上限</button>` : `<span class="rm-muted" style="font-size:11px">現 ${fmtNum(curDust)}</span>`}
          </div>
        </div>

        <div style="border-top:1px dashed rgba(148,163,184,.2);padding-top:6px;display:flex;flex-direction:column;gap:5px">
          <label class="rm-chk"><input type="checkbox" data-guard-chk="cardCapEnabled" ${gcfg.cardCapEnabled ? "checked" : ""}> 啟用卡片自動上限（超過張數不再增加或自動折算賣出，設 0 為不限）</label>
          <div class="rm-row" style="gap:8px;justify-content:flex-start;flex-wrap:wrap">
            <label class="rm-row" style="gap:4px;font-size:12px">一般卡上限 <input type="number" id="rm-guard-norm-card-cap" min="0" max="9999" value="${gcfg.normalCardCap}" style="width:62px"></label>
            <label class="rm-row" style="gap:4px;font-size:12px">${CLOUD_RARE_CARDS.size} 種稀有卡上限 <input type="number" id="rm-guard-rare-card-cap" min="0" max="9999" value="${gcfg.rareCardCap}" style="width:62px"></label>
            <div class="rm-row" style="gap:4px">
              <button type="button" class="rm-btn xs ${gcfg.cardOverflowAction === "drop" ? "" : "sub"}" data-guard-card-act="drop">純攔截不加點</button>
              <button type="button" class="rm-btn xs ${gcfg.cardOverflowAction === "sell" ? "" : "sub"}" data-guard-card-act="sell">超出賣成卡普拉</button>
            </div>
          </div>
        </div>

        <div style="border-top:1px dashed rgba(148,163,184,.2);padding-top:6px;display:flex;flex-direction:column;gap:5px">
          <div class="rm-row">
            <label class="rm-chk"><input type="checkbox" data-guard-chk="gearAutoEnabled" ${gcfg.gearAutoEnabled ? "checked" : ""}> 啟用新掉裝備自動販賣／刪除（永遠保護穿著中、精煉、插卡、插寶石）</label>
            <div class="rm-row" style="gap:4px">
              <button type="button" class="rm-btn xs ${gcfg.gearAction === "sell" ? "" : "sub"}" data-guard-gear-act="sell">自動賣出</button>
              <button type="button" class="rm-btn xs ${gcfg.gearAction === "delete" ? "" : "sub"}" data-guard-gear-act="delete">直接刪除</button>
            </div>
          </div>
          <div class="rm-row" style="gap:4px;justify-content:flex-start;flex-wrap:wrap">
            <span style="font-size:12px">一般自動清品質：</span>
            ${QUALITIES.map((q) => {
              const on = gcfg.gearSellQualities.includes(q.id);
              return `<button type="button" class="rm-btn xs ${on ? "" : "sub"}" data-guard-qual="${q.id}" style="${on ? "" : "opacity:.6"}">${esc(q.name)}</button>`;
            }).join("")}
          </div>
          <div class="rm-row" style="gap:8px;justify-content:flex-start;flex-wrap:wrap">
            <label class="rm-row" style="gap:4px;font-size:12px">一般清理階級範圍
              <select id="rm-guard-max-tier">
                <option value="1" ${gcfg.gearMaxTier === 1 ? "selected" : ""}>僅 T1</option>
                <option value="2" ${gcfg.gearMaxTier === 2 ? "selected" : ""}>T1～T2</option>
                <option value="3" ${gcfg.gearMaxTier === 3 ? "selected" : ""}>T1～T3（保留 T4）</option>
                <option value="4" ${gcfg.gearMaxTier === 4 ? "selected" : ""}>T1～T4 全部階級</option>
              </select>
            </label>
            <label class="rm-chk" style="font-weight:400;font-size:12px"><input type="checkbox" data-guard-chk="gearProtectRelic" ${gcfg.gearProtectRelic ? "checked" : ""}>保護聖物</label>
            <label class="rm-chk" style="font-weight:400;font-size:12px"><input type="checkbox" data-guard-chk="gearProtectRareItem" ${gcfg.gearProtectRareItem ? "checked" : ""}>保護指定罕見裝</label>
            <label class="rm-chk" style="font-weight:400;font-size:12px"><input type="checkbox" data-guard-chk="gearAutoCollectCos" ${gcfg.gearAutoCollectCos ? "checked" : ""}>先收錄新外觀</label>
          </div>
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">自訂 6 維屬性保留規則組（共 ${gcfg.keepRules.length} 組 · 符合任一組即保留）</span>
          <button type="button" class="rm-btn xs" id="rm-guard-add-rule">+ 新增規則組</button>
        </div>
        <div class="rm-row" style="gap:10px;justify-content:flex-start;flex-wrap:wrap">
          <label class="rm-chk" style="font-weight:400;font-size:12px"><input type="checkbox" data-guard-chk="keepRulesEnabled" ${gcfg.keepRulesEnabled ? "checked" : ""}>啟用保留規則組</label>
          <label class="rm-chk" style="font-weight:400;font-size:12px" title="例如設了「法杖留 INT+DEX」與「法杖留 INT+VIT」，則未同時符合任一組的其他法杖（含 T4 傳說）一律自動賣刪"><input type="checkbox" data-guard-chk="keepRulesStrict" ${gcfg.keepRulesStrict ? "checked" : ""}>嚴格模式：已設規則的武器／部位，不符任一組即自動賣刪</label>
        </div>
        <div class="rm-list" data-scroll-id="guard-rules-list" style="max-height:270px">
          ${gcfg.keepRules.map((r, idx) => {
            const hits = ruleHitCounts.get(r.id) || 0;
            return `
              <div class="rm-auto-card ${r.enabled ? "on" : ""}" style="gap:5px">
                <div class="rm-row" style="gap:5px;flex-wrap:wrap">
                  <label class="rm-chk" style="font-weight:700;font-size:12px"><input type="checkbox" data-rule-en="${esc(r.id)}" ${r.enabled ? "checked" : ""}>第 ${idx + 1} 組</label>
                  <select data-rule-target="${esc(r.id)}" style="flex:1;min-width:130px">
                    ${GUARD_TARGET_OPTIONS.map((o) => `<option value="${esc(o.id)}" ${r.target === o.id ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
                  </select>
                  <select data-rule-tier="${esc(r.id)}" style="width:74px" title="最低階級">
                    <option value="1" ${r.minTier === 1 ? "selected" : ""}>T1+</option>
                    <option value="2" ${r.minTier === 2 ? "selected" : ""}>T2+</option>
                    <option value="3" ${r.minTier === 3 ? "selected" : ""}>T3+</option>
                    <option value="4" ${r.minTier === 4 ? "selected" : ""}>僅 T4</option>
                  </select>
                  <select data-rule-qual="${esc(r.id)}" style="width:86px" title="最低品質">
                    <option value="0" ${r.minQuality === 0 ? "selected" : ""}>品質不限</option>
                    <option value="2" ${r.minQuality === 2 ? "selected" : ""}>稀有+</option>
                    <option value="3" ${r.minQuality === 3 ? "selected" : ""}>史詩+</option>
                    <option value="4" ${r.minQuality === 4 ? "selected" : ""}>傳說+</option>
                    <option value="5" ${r.minQuality === 5 ? "selected" : ""}>僅聖物</option>
                  </select>
                  <span class="rm-tag ${hits > 0 ? "ok" : ""}" title="目前倉庫命中此規則件數">命中 ${hits}</span>
                  <button type="button" class="rm-btn xs danger" data-rule-del="${esc(r.id)}" title="刪除此規則組">−</button>
                </div>
                <div class="rm-row" style="gap:6px;justify-content:flex-start;flex-wrap:wrap">
                  <span class="rm-muted" style="font-size:11px">同時包含詞綴：</span>
                  ${STAT_KEYS.map((sk) => {
                    const has = r.stats.includes(sk);
                    return `<label class="rm-chk" style="font-weight:${has ? "700" : "400"};font-size:11.5px;gap:3px"><input type="checkbox" data-rule-stat="${esc(r.id)}:${sk}" ${has ? "checked" : ""}>${sk.toUpperCase()}</label>`;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("") || `<div class="rm-muted">尚無規則組，點右上角「+ 新增規則組」即可建立（例如法杖留 INT+DEX、弓留 DEX+STR）。</div>`}
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-sec">手動批次整理現有倉庫（執行前自動備份快照，誤刪可一鍵還原）</div>
        <div class="rm-row" style="background:rgba(15,23,42,.5);padding:7px 9px;border-radius:6px;flex-wrap:wrap;gap:6px">
          <div style="font-size:12px">
            <b>現有裝備依上方規則整理</b>：保留 <b>${fmtNum(batchKeepCount)}</b> 件 · 可清理裸裝 <b style="color:#fbbf24">${fmtNum(batchRemoveCount)}</b> 件
            <span class="rm-muted">（估計賣價 ${fmtNum(batchEstKafra)} 卡普拉）</span>
          </div>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs" id="rm-guard-batch-gear-sell" ${batchRemoveCount <= 0 ? "disabled" : ""}>一鍵賣出 (${fmtNum(batchRemoveCount)})</button>
            <button type="button" class="rm-btn xs warn" id="rm-guard-batch-gear-del" ${batchRemoveCount <= 0 ? "disabled" : ""}>一鍵刪除 (${fmtNum(batchRemoveCount)})</button>
          </div>
        </div>
        <div class="rm-row" style="background:rgba(15,23,42,.5);padding:7px 9px;border-radius:6px;flex-wrap:wrap;gap:6px">
          <div class="rm-row" style="gap:6px;flex-wrap:wrap;font-size:12px">
            <b>卡片拆分保留</b>
            <select id="rm-guard-card-scope">
              <option value="all" ${guardCardSplitScope === "all" ? "selected" : ""}>全部卡片</option>
              <option value="normal" ${guardCardSplitScope === "normal" ? "selected" : ""}>僅一般卡</option>
              <option value="rare" ${guardCardSplitScope === "rare" ? "selected" : ""}>僅 ${CLOUD_RARE_CARDS.size} 種稀有卡</option>
            </select>
            <span>每種保留</span>
            <input type="number" id="rm-guard-card-keep" min="0" max="999" value="${guardCardSplitKeep}" style="width:60px">
            <span>張（多出 <b>${fmtNum(splitExcess)}</b> 張 / ${splitTypes} 種 · 估 ${fmtNum(splitEstKafra)} 卡普拉）</span>
          </div>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs" id="rm-guard-split-card-sell" ${splitExcess <= 0 ? "disabled" : ""}>多餘賣出 (${fmtNum(splitExcess)})</button>
            <button type="button" class="rm-btn xs warn" id="rm-guard-split-card-del" ${splitExcess <= 0 ? "disabled" : ""}>多餘刪除 (${fmtNum(splitExcess)})</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderTransferTab() {
    const hasBackup = !!localStorage.getItem(getBackupStorageKey());
    const autoCount = Object.keys(loadAutoStore()).length;
    return `
      ${renderAuditDetailSection()}
      ${renderAssetGuardSection()}
      <div class="rm-group">
        <div class="rm-sec">完整存檔匯出／匯入（桌機 ↔ 筆電／手機／平板一鍵搬家）</div>
        <div class="rm-muted">匯出 JSON 包含遊戲完整存檔（角色、裝備、卡片、成就）以及本面板所有「選卡／掛機／金手指」設定，且仍 100% 相容原版遊戲匯入；從本面板匯入會一次全數還原。</div>
        <div class="rm-row">
          <button type="button" class="rm-btn" id="rm-export-json">匯出完整存檔＋面板設定 JSON</button>
          <button type="button" class="rm-btn sub" id="rm-import-json">匯入完整存檔 JSON</button>
          <input type="file" id="rm-import-file" accept=".json,application/json" hidden>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">單獨匯出／匯入面板設定（選卡、掛機、金手指）</div>
        <div class="rm-muted">只同步自動選卡（目前含 ${autoCount} 隻角色規則）、自動掛機與即時金手指設定，<b>不會覆蓋角色與背包存檔</b>，匯入後免重整立即生效（也支援直接選擇完整存檔 JSON 只套用裡面的設定）。</div>
        <div class="rm-row">
          <button type="button" class="rm-btn" id="rm-export-mod">單獨匯出選卡／掛機設定</button>
          <button type="button" class="rm-btn sub" id="rm-import-mod">單獨匯入選卡／掛機設定</button>
          <input type="file" id="rm-import-mod-file" accept=".json,application/json" hidden>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">手機／平板開啟方式與浮動按鈕</div>
        <div class="rm-muted">預設隱藏浮動按鈕（外人打開網頁不會看到任何修改痕跡）。手機／平板可用「三指同時輕點畫面」或網址加 <code>?mod=1</code> 開關面板。</div>
        <div class="rm-row">
          <span>浮動「MOD」按鈕顯示</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${cfg.fabMode === "hide" ? "" : "sub"}" data-fab-mode="hide">隱藏（預設）</button>
            <button type="button" class="rm-btn xs ${cfg.fabMode === "auto" ? "" : "sub"}" data-fab-mode="auto">僅手機/平板顯示</button>
            <button type="button" class="rm-btn xs ${cfg.fabMode === "show" ? "" : "sub"}" data-fab-mode="show">永遠顯示</button>
          </div>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">Xbox 搖桿呼叫與操作</div>
        <div class="rm-muted">面板開啟時會自動鎖住底層角色移動。操作：<b>LB/RB</b> 換分頁 · <b>十字鍵/左搖桿</b> 移動焦點 · <b>右搖桿</b> 捲動 · <b>A</b> 確認／調整下拉與數字（左右微調、LT/RT 大步加減）· <b>B</b> 返回／關閉 · <b>Y</b> 立即重整或開關掛機。</div>
        <div class="rm-row">
          <span>搖桿呼叫／關閉熱鍵</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${cfg.padHotkey === "l3r3" ? "" : "sub"}" data-pad-hotkey="l3r3">L3 + R3（預設）</button>
            <button type="button" class="rm-btn xs ${cfg.padHotkey === "lbview" ? "" : "sub"}" data-pad-hotkey="lbview">LB + View</button>
            <button type="button" class="rm-btn xs ${cfg.padHotkey === "off" ? "" : "sub"}" data-pad-hotkey="off">停用</button>
          </div>
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-sec">防呆安全還原</div>
        <div class="rm-muted">每次透過本修改器套用存檔變更前，都會自動保留修改前的完整快照。</div>
        <div class="rm-row">
          <button type="button" class="rm-btn warn" id="rm-restore-snap" ${hasBackup ? "" : "disabled style='opacity:.5;cursor:not-allowed'"}>還原上次修改前的備份並重整</button>
        </div>
      </div>
    `;
  }

  function getChestOptionsBySlot(slotId, ch, plan) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    const opts = [
      { id: "", label: "任意（不指定）" },
      { id: "__ban__", label: "不拿（跳過此類）" },
    ];
    const items = bridge && bridge.chestItems ? Object.values(bridge.chestItems) : [];
    const seen = new Set();
    if (slotId === "deity") {
      // 優先照常見輸出／功能順序展示 13 種神器（同時支援遊戲未來新增神器）
      for (const [aid, alabel] of Object.entries(ARTIFACT_LABELS)) {
        seen.add(aid);
        opts.push({ id: aid, label: alabel });
      }
      for (const it of items) {
        if (!it || it.slot !== "deity" || seen.has(it.id)) continue;
        seen.add(it.id);
        opts.push({ id: it.id, label: it.name || it.id });
      }
      opts.push({ id: "__auto__", label: "無限之塔：自動跟隨最優先已學技能神格" });
      return opts;
    }
    for (const it of items) {
      if (!it || it.slot !== slotId || seen.has(it.id)) continue;
      seen.add(it.id);
      let desc = "";
      try {
        if (typeof it.text === "function" && Array.isArray(it.range)) {
          desc = String(it.text(it.range[1]) || "").trim();
        }
      } catch {}
      opts.push({ id: it.id, label: desc ? `${it.name || it.id} · ${desc}` : (it.name || it.id) });
    }
    return opts;
  }

  function renderAutoTab() {
    const chars = readJson(CHARS_KEY, []);
    if (!Array.isArray(chars) || !chars.length) {
      return `<div class="rm-group"><div class="rm-muted">目前尚無角色存檔，請先在遊戲內建立角色後再開啟設定。</div></div>`;
    }
    if (!selectedCharId || !chars.some((c) => c.id === selectedCharId)) {
      selectedCharId = getPreferredCharId(chars);
    }
    const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
    const isGwMode = autoEditMode === "gw";
    const plan = getCharAutoPlan(ch, autoEditMode);
    const catalog = plan._catalog || { items: [], maxActive: 4, wtype: "" };
    const catMap = new Map(catalog.items.map((it) => [it.id, it]));
    const visibleSkills = plan.skills.filter((s) => catMap.has(s.id));
    const enabledCount = visibleSkills.filter((s) => s.enabled).length;
    const enabledNonBasic = visibleSkills.filter((s) => s.enabled && !catMap.get(s.id).isBasic).length;
    const effMode = !isGwMode && activeGame && !activeGame.guildWar && runChar && runChar.id === ch.id ? getEffectiveRarityMode() : "";

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">設定對象角色（各角色獨立儲存）</span>
          <select id="rm-auto-char" style="flex:1;max-width:300px">
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(getEffectiveCharJob(c))} (Lv.${c.level ?? 1})${c.id === loggedInCharId ? " [登入中]" : ""}</option>`).join("")}
          </select>
        </div>
        <div class="rm-row" style="padding-top:4px;border-top:1px dashed rgba(148,163,184,.2)">
          <div class="rm-row" style="gap:6px">
            <button type="button" class="rm-btn xs ${!isGwMode ? "" : "sub"}" data-auto-mode="pve">一般副本／世界王</button>
            <button type="button" class="rm-btn xs ${isGwMode ? "" : "sub"}" data-auto-mode="gw">公會戰專用</button>
          </div>
          ${isGwMode ? `<button type="button" class="rm-btn xs sub" id="rm-auto-copy-pve">從一般副本複製規則</button>` : `<span class="rm-muted">進公會戰會自動切用「公會戰專用」規則</span>`}
        </div>
        ${isGwMode ? `<div class="rm-muted">公會戰模式：已自動列出本職業全分支與進階技能供勾選。若此頁未勾選啟用，進公會戰時會自動沿用「一般副本」規則（公會戰卡面由伺服器固定 3 選 1，重抽與金卡切換不適用）。</div>` : ""}
        <label class="rm-chk"><input type="checkbox" data-auto-chk="enabled" ${plan.enabled ? "checked" : ""}>啟用${isGwMode ? "公會戰" : "戰鬥"}自動選技能卡（進場不彈窗，自動照下方順序選取）</label>
        ${!isGwMode ? `<label class="rm-chk"><input type="checkbox" data-auto-chk="autoSwitchGold" ${plan.autoSwitchGold ? "checked" : ""}>勾選技能 +1 全滿後，自動從「必定 +1」切換成「必出金卡」</label>` : ""}
        <label class="rm-chk"><input type="checkbox" data-auto-chk="chestEnabled" ${plan.chestEnabled ? "checked" : ""}>啟用${isGwMode ? "公會戰" : "戰鬥"}自動選寶箱卡（依下方順序自動選擇）</label>
        <div class="rm-row">
          ${!isGwMode ? `<label class="rm-chk" style="font-weight:400"><input type="checkbox" data-auto-chk="autoReroll" ${plan.autoReroll ? "checked" : ""}>未命中目標自動翻牌（需開無限翻牌，上限 15 次）</label>` : ""}
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" data-auto-chk="autoDeity" ${plan.autoDeity ? "checked" : ""}>自動領神祇（Lv.20 自動選排最前的出戰技能）</label>
        </div>
        ${effMode ? `<div class="rm-muted">目前對局品質模式：<b>${effMode === "plus1" ? "必定 +1（尚有技能 +1 未滿）" : effMode === "gold" ? "必出金卡（+1 已全滿）" : esc(effMode)}</b></div>` : ""}
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">戰鬥技能清單與個別詞條優先序（已勾選 ${enabledCount} 項，建議武器 + ${catalog.maxActive} 技能）</span>
        </div>
        <div class="rm-muted">
          依本角色職業、已點天賦與目前武器自動列出（武器外已勾選 ${enabledNonBasic}/${catalog.maxActive}）。順序越上越優先；進戰鬥後會先湊齊勾選技能 → 抽滿各技能 +1 → 補滿有限詞條（範圍／持續等）→ 最後自動無限衝傷害／冷卻（未勾技能不放逐、權重最低）。
        </div>
        <div class="rm-list" data-scroll-id="auto-skills" style="max-height:270px;gap:6px">
          ${visibleSkills.length ? visibleSkills.map((sk, idx) => {
            const meta = catMap.get(sk.id);
            const isExp = expandedAutoSkill === sk.id;
            const tagHtml = meta.isBasic
              ? `<span class="rm-tag w">裝備武器</span>`
              : meta.isPassive
              ? `<span class="rm-tag p">被動</span>`
              : `<span class="rm-tag">主動</span>`;
            const preview = !meta.isPassive && sk.aspects.length
              ? sk.aspects.slice(0, 4).map((a) => (ASPECT_META[a] ? ASPECT_META[a].label : a)).join(" › ") + (sk.aspects.length > 4 ? " …" : "")
              : "";
            return `<div class="rm-auto-card ${sk.enabled ? "on" : ""}">
              <div class="rm-row" style="gap:6px">
                <label class="rm-chk" style="flex:1;min-width:160px;gap:6px">
                  <input type="checkbox" data-auto-sk-en="${esc(sk.id)}" ${sk.enabled ? "checked" : ""}>
                  <span class="rm-muted" style="min-width:18px">#${idx + 1}</span>
                  <span>${esc(meta.name)}</span>
                  ${tagHtml}
                </label>
                <div class="rm-row" style="gap:3px">
                  <button type="button" class="rm-btn xs sub" data-auto-sk-move="${esc(sk.id)}" data-dir="-1" ${idx === 0 ? "disabled style='opacity:.4'" : ""}>▲</button>
                  <button type="button" class="rm-btn xs sub" data-auto-sk-move="${esc(sk.id)}" data-dir="1" ${idx === visibleSkills.length - 1 ? "disabled style='opacity:.4'" : ""}>▼</button>
                  ${meta.isPassive
                    ? `<span class="rm-muted" style="padding:0 4px">無詞條</span>`
                    : `<button type="button" class="rm-btn xs ${isExp ? "" : "sub"}" data-auto-sk-exp="${esc(sk.id)}">${isExp ? "收合詞條 ▴" : "詞條排序 ▾"}</button>`}
                </div>
              </div>
              ${!isExp && preview ? `<div class="rm-muted" style="padding-left:24px">優先序：${esc(preview)}</div>` : ""}
              ${isExp && !meta.isPassive ? `<div class="rm-auto-sub">
                <div class="rm-row">
                  <span class="rm-muted">此技能專屬詞條順序（越上方越優先，有限詞條滿後自動衝 ∞ 詞條）</span>
                  <button type="button" class="rm-btn xs sub" data-auto-asp-reset="${esc(sk.id)}">重設推薦</button>
                </div>
                ${sk.aspects.map((asp, aIdx) => {
                  const am = ASPECT_META[asp] || { label: asp, capped: true };
                  return `<div class="rm-item" style="padding:3px 6px">
                    <span><span class="rm-muted">${aIdx + 1}.</span> ${esc(am.label)} ${am.capped ? `<span class="rm-tag">有限</span>` : `<span class="rm-tag inf">∞無上限</span>`}</span>
                    <div class="rm-row" style="gap:3px">
                      <button type="button" class="rm-btn xs sub" data-auto-asp-move="${esc(sk.id)}" data-asp="${esc(asp)}" data-dir="-1" ${aIdx === 0 ? "disabled style='opacity:.4'" : ""}>▲</button>
                      <button type="button" class="rm-btn xs sub" data-auto-asp-move="${esc(sk.id)}" data-asp="${esc(asp)}" data-dir="1" ${aIdx === sk.aspects.length - 1 ? "disabled style='opacity:.4'" : ""}>▼</button>
                    </div>
                  </div>`;
                }).join("")}
              </div>` : ""}
            </div>`;
          }).join("") : `<div class="rm-muted">尚未讀到技能表，請等遊戲完全載入後再開啟 F9 面板。</div>`}
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-sec">寶箱 5 種類優先順序、目標與上限放逐</div>
        <div class="rm-muted">順序越上方越優先：會先依序收齊各類別第 1 張目標卡（不卡單一升級），收齊後再依序疊滿上限並自動放逐（上限填 0＝不限）；5 類全達上限後切回原版自動隨機選取。</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${(plan.chestOrder || DEFAULT_CHEST_ORDER).map((slotId, cIdx, arr) => {
            const slot = CHEST_SLOT_BY_ID[slotId];
            if (!slot) return "";
            const rule = plan.chests[slot.id] || { item: "", max: 0 };
            const opts = getChestOptionsBySlot(slot.id, ch, plan);
            return `<div class="rm-item" style="flex-wrap:wrap;gap:6px">
              <div class="rm-row" style="gap:3px">
                <span class="rm-muted" style="min-width:18px">#${cIdx + 1}</span>
                <button type="button" class="rm-btn xs sub" data-auto-chest-move="${slot.id}" data-dir="-1" ${cIdx === 0 ? "disabled style='opacity:.4'" : ""}>▲</button>
                <button type="button" class="rm-btn xs sub" data-auto-chest-move="${slot.id}" data-dir="1" ${cIdx === arr.length - 1 ? "disabled style='opacity:.4'" : ""}>▼</button>
              </div>
              <span style="min-width:105px;font-weight:600">${esc(slot.label)}</span>
              <select data-auto-chest-item="${slot.id}" style="flex:1;min-width:155px">
                ${opts.map((o) => `<option value="${esc(o.id)}" ${rule.item === o.id ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
              </select>
              <label class="rm-row" style="gap:4px;font-size:12px">上限
                <input type="number" min="0" max="99" data-auto-chest-max="${slot.id}" value="${rule.max}" style="width:54px" title="拿滿幾張後自動放逐（0 = 不限）">
              </label>
            </div>`;
          }).join("")}
        </div>
      </div>
      <div class="rm-muted">提示：本頁所有勾選、順序與寶箱上限都會即時自動儲存（依角色獨立保存），不需重新整理，進戰鬥即生效。</div>
    `;
  }

  function renderFarmTab() {
    const chars = readJson(CHARS_KEY, []);
    if (!chars.length) return `<div class="rm-muted">尚無角色資料，請先建立並登入一個角色。</div>`;
    if (!selectedCharId || !chars.some((c) => c.id === selectedCharId)) {
      selectedCharId = (loggedInCharId && chars.some((c) => c.id === loggedInCharId)) ? loggedInCharId : chars[0].id;
    }
    const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
    const entries = getFarmStageEntries();
    const selStageId = resolveFarmStageId(entries);
    const curStage = entries.find((e) => e.id === selStageId);
    const plan = getCharAutoPlan(ch);
    const missingAuto = !plan.enabled || !plan.chestEnabled;
    const bossCatalog = getBossCatalog();
    const startBtnLabel = farmCfg.bossSchedEnabled
      ? (farmCfg.bossSchedMode === "wait_only" ? "開始定時等王掛機（大廳待機）" : "開始掛機（平時刷本＋到點自動搶王）")
      : "開始自動掛機";

    const normalList = entries.filter((e) => e.group === "normal");
    const raidList = entries.filter((e) => e.group === "raid");
    const seasonList = entries.filter((e) => e.group === "season");
    const specialList = entries.filter((e) => e.group === "special");
    const wbList = entries.filter((e) => e.group === "worldboss");
    const raidLevelDefs = (globalThis.__RO_MOD_BRIDGE && Array.isArray(globalThis.__RO_MOD_BRIDGE.raidLevels) && globalThis.__RO_MOD_BRIDGE.raidLevels.length >= 4)
      ? globalThis.__RO_MOD_BRIDGE.raidLevels
      : [
          { name: "簡單", note: "略高於五人強度", hp: 5, boss: 8, damage: 2, loot: 1 },
          { name: "標準", note: "約五人強度的 2 倍", hp: 8.2, boss: 13.4, damage: 2.5, loot: 2 },
          { name: "困難", note: "約五人強度的 3 倍", hp: 11.6, boss: 18.8, damage: 3.2, loot: 3, rolls: 1 },
          { name: "噩夢", note: "約五人強度的 4 倍", hp: 16.5, boss: 26.7, damage: 4.2, loot: 5, rolls: 2, blink: true },
        ];
    const curRaidLv = raidLevelDefs[farmCfg.raidLevel] || raidLevelDefs[1];

    const optGroup = (label, arr) =>
      arr.length
        ? `<optgroup label="${esc(label)}">${arr.map((e) => `<option value="${esc(e.id)}" ${e.id === selStageId ? "selected" : ""}>${esc(e.label)}</option>`).join("")}</optgroup>`
        : "";

    const elapsedStr = (() => {
      if (!farmRuntime.running || !farmRuntime.startedAt) return "--:--";
      const sec = Math.max(0, Math.floor((Date.now() - farmRuntime.startedAt) / 1000));
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      return (h > 0 ? String(h).padStart(2, "0") + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    })();

    return `
      <div class="rm-group">
        <div class="rm-row">
          <div class="rm-sec">自動掛機控制台</div>
          <span class="rm-tag ${farmRuntime.running ? "inf" : ""}" id="rm-farm-stat-phase">${esc(farmRuntime.phaseNote)}</span>
        </div>
        <div class="rm-grid6">
          <div class="rm-stat"><span class="rm-muted">一般場數</span><b id="rm-farm-stat-runs">${farmCfg.maxRuns > 0 ? `${farmRuntime.runsDone} / ${farmCfg.maxRuns}` : `${farmRuntime.runsDone} 場`}</b></div>
          <div class="rm-stat"><span class="rm-muted">打王場數</span><b id="rm-farm-boss-runs">${farmRuntime.boss.bossRunsDone} 場</b></div>
          <div class="rm-stat"><span class="rm-muted">累計擊殺</span><b id="rm-farm-stat-kills">${farmRuntime.totalKills + farmRuntime.currentRunKills}</b></div>
          <div class="rm-stat"><span class="rm-muted">已掛時間</span><b id="rm-farm-stat-elapsed">${elapsedStr}</b></div>
        </div>
        <div class="rm-row" style="gap:6px">
          ${farmRuntime.running
            ? `<button type="button" class="rm-btn danger" id="rm-farm-stop" style="flex:1">停止自動掛機（原地交回操作）</button>
               <button type="button" class="rm-btn sub" id="rm-farm-stop-lobby">停止並回大廳</button>`
            : `<button type="button" class="rm-btn" id="rm-farm-start" style="flex:1">${startBtnLabel}</button>`}
        </div>
        ${missingAuto ? `<div class="rm-warn-box">提醒：此角色目前尚未開啟「${!plan.enabled && !plan.chestEnabled ? "自動選卡與自動開寶箱" : !plan.enabled ? "自動選卡" : "自動開寶箱"}」。建議先到「自動選卡」分頁開啟，否則掛機升級或開箱時會暫停等待手動選擇。</div>` : ""}
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <div class="rm-sec">世界王／副本王定時自動搶房（無需站 NPC 旁）</div>
          <button type="button" class="rm-btn xs sub" id="rm-farm-boss-probe">立即查詢伺服器狀態</button>
        </div>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="bossSchedEnabled" ${farmCfg.bossSchedEnabled ? "checked" : ""}> <b>啟用定時自動搶房打王</b>（自動對齊伺服器時間，整點副本王／半點世界王第 1 秒自動進房、打完安全領獎離開）</label>
        <div class="rm-muted" id="rm-farm-boss-next" style="padding:4px 8px;border:1px solid var(--rm-border);border-radius:6px;background:rgba(255,255,255,.03)">${esc(getBossNextSummaryText())}</div>
        <div class="rm-row">
          <span>待機模式</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${farmCfg.bossSchedMode === "wait_only" ? "" : "sub"}" data-boss-sched-mode="wait_only" ${farmRuntime.running ? "disabled" : ""}>模式 A：純等王（大廳待機）</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossSchedMode === "interrupt" ? "" : "sub"}" data-boss-sched-mode="interrupt" ${farmRuntime.running ? "disabled" : ""}>模式 B：平時刷本＋到點搶王</button>
          </div>
        </div>
        <div class="rm-row">
          <span>參加場次</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${farmCfg.bossTargetModes === "both" ? "" : "sub"}" data-boss-target-modes="both">副本王 + 世界王都打</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossTargetModes === "world" ? "" : "sub"}" data-boss-target-modes="world">僅世界王 (:30)</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossTargetModes === "dungeon" ? "" : "sub"}" data-boss-target-modes="dungeon">僅副本王 (:00)</button>
          </div>
        </div>
        <div class="rm-row">
          <span style="min-width:74px">目標 MVP</span>
          <select id="rm-farm-boss-mvp" style="flex:1">
            <option value="all" ${farmCfg.bossTargetMvp === "all" ? "selected" : ""}>全部開放中的 MVP（自動 · 未來新王自動支援）</option>
            ${bossCatalog.mvps.map((m) => `<option value="${esc(m.id)}" ${farmCfg.bossTargetMvp === m.id ? "selected" : ""}>僅打：${esc(m.name)}</option>`).join("")}
          </select>
        </div>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="bossMvpPriority" ${farmCfg.bossMvpPriority ? "checked" : ""}> 場內以 <b>MVP 為最優先打擊對象</b>（前期邊打王邊掃球開箱，達標自動切全力輸出）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="bossDodgeControl" ${farmCfg.bossDodgeControl ? "checked" : ""}> 皮里恩自動閃避強控／吸咬招式（偵測「大口吞食」繞側後方不停輸出；偵測「石化紅圈」自動走位避開 6 秒定身）</label>
        <div class="rm-row">
          <span>成型後打王走位</span>
          <div class="rm-row" style="gap:4px;flex-wrap:wrap">
            <button type="button" class="rm-btn xs ${farmCfg.bossPostMoveMode === "chase" ? "" : "sub"}" data-boss-post-move="chase">貼王輸出（預設）</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossPostMoveMode === "stand" ? "" : "sub"}" data-boss-post-move="stand">原地站樁</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossPostMoveMode === "kite" ? "" : "sub"}" data-boss-post-move="kite">繞王風箏</button>
            <button type="button" class="rm-btn xs ${farmCfg.bossPostMoveMode === "inherit" ? "" : "sub"}" data-boss-post-move="inherit">沿用一般走位</button>
          </div>
        </div>
        <div class="rm-row" style="flex-wrap:wrap;gap:8px">
          <label class="rm-row" style="gap:6px">目標採集藥水<input type="number" id="rm-farm-boss-pot" min="0" max="10" value="${farmCfg.bossPotionTarget}" style="width:52px">瓶</label>
          <label class="rm-row" style="gap:6px">王旁掃球圈<input type="number" id="rm-farm-boss-warmr" min="160" max="600" step="20" value="${farmCfg.bossWarmupRange}" style="width:64px">px</label>
          <label class="rm-row" style="gap:6px">保底時間<input type="number" id="rm-farm-boss-warmsec" min="0" max="600" step="10" value="${farmCfg.bossWarmupSec}" style="width:62px">秒</label>
          <label class="rm-row" style="gap:6px">保底等級<input type="number" id="rm-farm-boss-warmlv" min="0" max="150" value="${farmCfg.bossWarmupLevel}" style="width:58px">級</label>
        </div>
        <div class="rm-muted">前期邊打邊發育（不躲王）：在王周圍 ${farmCfg.bossWarmupRange}px 技能輸出圈內掃經驗球，同時搶開寶箱／磁鐵；王鑽地空檔自動擴大至 850px 狂吃球衝等。採集藥水達 ${farmCfg.bossPotionTarget} 瓶，或達保底時間／等級後自動切為全力輸出（設 0 瓶可略過前期）。</div>
        ${farmCfg.bossPotionTarget > 0 && plan && plan.chests && plan.chests.potion && plan.chests.potion.item && plan.chests.potion.item !== "p_pickup" ? `<div class="rm-warn-box">提示：此角色在「自動選卡」的寶箱藥水欄目前不是設為「採集藥水」，開箱不會自動抽採集藥水，屆時將改由保底時間（${farmCfg.bossWarmupSec}秒）／保底等級（Lv.${farmCfg.bossWarmupLevel}）切換全力輸出。</div>` : ""}
        <label class="rm-chk"><input type="checkbox" data-farm-chk="bossReenterOnDeath" ${farmCfg.bossReenterOnDeath ? "checked" : ""}> 意外陣亡或單場時間到、且王還沒倒時<b>自動重進續打</b>（保住參與獎與前 5 名貢獻獎）</label>
        <div class="rm-row" style="flex-wrap:wrap;gap:8px">
          <label class="rm-row" style="gap:6px">單場最多重進<input type="number" id="rm-farm-boss-reentries" min="1" max="10" value="${farmCfg.bossMaxReentries}" style="width:58px">次</label>
          <label class="rm-row" style="gap:6px">打王撿寶半徑<input type="number" id="rm-farm-boss-pickr" min="150" max="900" step="30" value="${farmCfg.bossPickupRadius}" style="width:68px">px</label>
          <label class="rm-row" style="gap:6px">領獎緩衝<input type="number" id="rm-farm-boss-exit" min="3" max="15" step="0.5" value="${farmCfg.bossExitDelaySec}" style="width:58px">秒</label>
        </div>
        <div class="rm-muted">${farmCfg.bossSchedMode === "interrupt" ? "模式 B 運作方式：平時自動掛下方選擇的一般副本，整點／半點開王第 1 秒會先安全結算保存當場戰利品，立刻搶進打王，打完等獎勵入庫再自動接回一般副本。" : "模式 A 運作方式：平時留在大廳低耗電待機倒數，整點／半點開王第 1 秒自動進房打王，打完等獎勵入庫後自動回大廳等下一場。"}</div>
      </div>

      <div class="rm-group">
        <div class="rm-sec">角色與${farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "interrupt" ? "平時掛機副本（非開王時段自動刷此關）" : "掛機副本（隨遊戲更新自動讀取）"}</div>
        <div class="rm-row">
          <span style="min-width:60px">掛機角色</span>
          <select id="rm-farm-char" style="flex:1" ${farmRuntime.running ? "disabled" : ""}>
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${c.id === loggedInCharId ? "[登入中] " : ""}${esc(c.name)} · Lv.${c.level} (${esc(c.advancedJob || c.promotion || c.job)})</option>`).join("")}
          </select>
        </div>
        <div class="rm-row">
          <span style="min-width:60px">目標副本</span>
          <select id="rm-farm-stage" style="flex:1" ${farmRuntime.running || (farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "wait_only") ? "disabled" : ""}>
            ${optGroup("一般副本（依等級）", normalList)}
            ${optGroup("大型遠征（3 層樓 · 可選 4 種難度）", raidList)}
            ${optGroup("活動副本", seasonList)}
            ${optGroup("特殊挑戰副本（刷全 MVP 成就推薦）", specialList)}
            ${optGroup("世界王／副本王（手動立即進場用）", wbList)}
          </select>
        </div>
        <div class="rm-row">
          <span>大型遠征難度</span>
          <div class="rm-row" style="gap:4px;flex-wrap:wrap">
            ${raidLevelDefs.map((lv, idx) => `<button type="button" class="rm-btn xs ${farmCfg.raidLevel === idx ? "" : "sub"}" data-farm-raid-level="${idx}" ${farmRuntime.running ? "disabled" : ""}>${esc(lv.name)}（掉寶×${lv.loot}）</button>`).join("")}
          </div>
        </div>
        <div class="rm-muted">大型遠征（深淵湖／無名島修道院）選用「<b>${esc(curRaidLv.name)}</b>」：${esc(curRaidLv.note)} · 普怪 HP ×${curRaidLv.hp} · 頭目 HP ×${curRaidLv.boss} · 傷害 ×${curRaidLv.damage} · 戰利品 ×${curRaidLv.loot}${curRaidLv.rolls ? ` · 頭目多判定 ${curRaidLv.rolls} 次掉寶` : ""}${curRaidLv.blink ? " · 頭目會瞬移" : ""}。</div>
        ${farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "wait_only" ? `<div class="rm-muted">目前為「模式 A：純等王」，啟動後將直接大廳待機等王，不刷一般副本。</div>` : ""}
        ${farmCfg.bossSchedEnabled && farmCfg.bossSchedMode === "interrupt" && curStage && curStage.group === "worldboss" ? `<div class="rm-warn-box">提示：模式 B 啟動時會自動挑選一般副本作為平時掛機目標，建議上方目標副本直接選你想平時刷的一般副本（例如古城監獄 2 樓）。</div>` : ""}
        ${curStage && curStage.group === "special" ? `<div class="rm-muted">全 MVP 挑戰副本：前 45 秒刷波利開 1 z 寶箱，1 分鐘後全場所有 MVP / Mini 同時登場，可直接掛機解 MVP 擊殺成就（本關無一般裝備掉落與角色經驗）。</div>` : ""}
        ${!farmCfg.bossSchedEnabled && curStage && curStage.group === "worldboss" ? `<div class="rm-warn-box">手動進王模式：進場前會先檢查全服活動是否開放，固定標準難度與 2 倍速；若想要每半小時自動搶房免顧機，請直接勾選上方「啟用定時自動搶房打王」。</div>` : ""}
        <div class="rm-row">
          <span>場內戰鬥速率（保留原難度滑桿，不影響掉率）</span>
          <div class="rm-row" style="gap:4px">
            ${[1, 2, 3].map((p) => `<button type="button" class="rm-btn xs ${farmCfg.pace === p ? "" : "sub"}" data-farm-pace="${p}">${p}x</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="rm-group">
        <div class="rm-sec">場內走位 AI 與拾取策略</div>
        <div class="rm-row">
          <span>走位模式</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${farmCfg.moveMode === "chase" ? "" : "sub"}" data-farm-move="chase">主動貼怪（近戰/坦）</button>
            <button type="button" class="rm-btn xs ${farmCfg.moveMode === "kite" ? "" : "sub"}" data-farm-move="kite">遠距風箏（弓/法）</button>
            <button type="button" class="rm-btn xs ${farmCfg.moveMode === "stand" ? "" : "sub"}" data-farm-move="stand">原地站樁（只撿寶）</button>
          </div>
        </div>
        ${farmCfg.moveMode === "kite" ? `<div class="rm-row"><span>風箏保持距離 (px)</span><input type="number" id="rm-farm-kite" min="80" max="360" step="10" value="${farmCfg.kiteRange}"></div>` : ""}
        <label class="rm-chk"><input type="checkbox" data-farm-chk="pickupPriority" ${farmCfg.pickupPriority ? "checked" : ""}> 優先自動撿取：寶箱（錢夠才撿）、裝備、卡片、寵物蛋、扭蛋、磁鐵、低血補肉</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="prioritizeT3Objects" ${farmCfg.prioritizeT3Objects ? "checked" : ""}> 優先偵測並擊殺：薩滿圖騰、薩滿施法者（高難度修飾詞）與部落旗幟（自動避牆尋路清除）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="pickupGems" ${farmCfg.pickupGems ? "checked" : ""}> 空檔順路吸經驗球與金幣（加速升等與湊寶箱錢）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="skipDropReveal" ${farmCfg.skipDropReveal ? "checked" : ""}> 自動略過掉寶展示彈窗（裝備／卡片照常入袋，不中斷掛機）</label>
        <div class="rm-muted">掛機中隨時按 WASD / 方向鍵都可立即接管走位，放開按鍵後自動恢復 AI 尋怪。</div>
      </div>

      <div class="rm-group">
        <div class="rm-sec">背景防暫停與自動循環</div>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="bgWorker" ${farmCfg.bgWorker ? "checked" : ""}> Web Worker 背景持續步進（切換去剪片不暫停，含百人世界王多人同步心跳）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="audioKeepAlive" ${farmCfg.audioKeepAlive ? "checked" : ""}> 靜音 WebAudio 防休眠保活（防止 Chrome/Edge 凍結背景分頁）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="preventIdleKick" ${farmCfg.preventIdleKick ? "checked" : ""}> 防大廳 5 分鐘閒置強制登出（中央大廳純等王待機／切去剪片也不會被踢回首頁）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="autoRestart" ${farmCfg.autoRestart ? "checked" : ""}> 結算完成後自動重開下一場</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="restartOnDeath" ${farmCfg.restartOnDeath ? "checked" : ""}> 意外陣亡時也自動重開（取消則陣亡即停掛）</label>
        <div class="rm-row">
          <label class="rm-row" style="gap:6px">目標場數（0＝無限）<input type="number" id="rm-farm-maxruns" min="0" max="9999" value="${farmCfg.maxRuns}" style="width:74px"></label>
          <label class="rm-row" style="gap:6px">結算重開延遲 (秒)<input type="number" id="rm-farm-delay" min="1" max="30" step="0.5" value="${farmCfg.restartDelaySec}" style="width:68px"></label>
        </div>
        <div class="rm-muted">邊剪片掛機建議：把遊戲開在「獨立瀏覽器視窗」不要按最小化（直接被剪片軟體蓋在後面即可），Chrome 就完全不會凍結畫面與掛機心跳。</div>
      </div>

      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">公會戰專用操作輔助（不需啟動上方副本掛機，進公會戰自動生效）</span>
          <span class="rm-tag ${farmCfg.gwAutoMove ? "inf" : ""}">${farmCfg.gwAutoMove ? "半自動走位：開" : "半自動走位：關"}</span>
        </div>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="gwAutoLock" ${farmCfg.gwAutoLock ? "checked" : ""}> 30 秒無敵結束後「自動鎖定華麗金屬」（若手動解除鎖定，本輪不會硬搶重鎖）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="gwAssistHud" ${farmCfg.gwAssistHud ? "checked" : ""}> 進公會戰自動顯示「戰鬥輔助小視窗」（可拖移、看鍵位、即時查看華麗金屬與全部玩家血量並打勾鎖定）</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="gwHotkeys" ${farmCfg.gwHotkeys ? "checked" : ""}> 啟用公會戰鍵盤與 Xbox 搖桿快捷鍵：<b>A／T</b> 鎖金屬 · <b>X／R</b> 鎖切敵方玩家 · <b>B／U</b> 解除鎖定 · <b>Y／Tab</b> 開關戰況 · <b>View／V</b> 開關輔助小視窗 · <b>G</b> 半自動走位</label>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="gwAutoMove" ${farmCfg.gwAutoMove ? "checked" : ""}> 啟用公會戰半自動走位（無敵期追殘血怪衝個人 +5 等 → 無敵結束走位拆金屬）</label>
        <div class="rm-row">
          <span>公會戰走位距離</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs ${farmCfg.gwMoveStyle === "range" ? "" : "sub"}" data-gw-style="range">遠程保持距離 (約 225px)</button>
            <button type="button" class="rm-btn xs ${farmCfg.gwMoveStyle === "melee" ? "" : "sub"}" data-gw-style="melee">近戰貼臉拆金屬 (約 68px)</button>
          </div>
        </div>
        <label class="rm-chk"><input type="checkbox" data-farm-chk="gwLootInWar" ${farmCfg.gwLootInWar ? "checked" : ""}> 半自動走位時順手撿取近處經驗寶石、低血補肉與開得起的寶箱</label>
        <div class="rm-muted">手動按 WASD／方向鍵或點擊地板移動時，自動走位會立刻讓權 1.5 秒；團戰想切回全手動直接按 <b>G</b> 即可隨時關閉。</div>
      </div>
    `;
  }

  function renderPanel(opts) {
    if (!panelEl) return;
    const curPrefix = getSavePrefix();
    if (lastRenderedSavePrefix !== null && lastRenderedSavePrefix !== curPrefix) {
      batchSnapshotTaken = false;
      pendingReloadCount = 0;
      pendingReloadSummary = [];
      gearDraftUid = "";
      gearDraft = null;
      pendingCardEdits.clear();
      pendingJewelEdits.clear();
      rareGearExpanded.clear();
      selectedCharId = "";
    }
    lastRenderedSavePrefix = curPrefix;
    const cloudSlot = isCloudSlotActive();
    const resetScroll = !!(opts && opts.resetScroll);
    let savedBodyScroll = 0;
    const savedInnerScrolls = new Map();
    if (!resetScroll) {
      const prevBody = panelEl.querySelector(".rm-body");
      if (prevBody) savedBodyScroll = prevBody.scrollTop;
      panelEl.querySelectorAll("[data-scroll-id]").forEach((el) => {
        if (el.dataset.scrollId) savedInnerScrolls.set(el.dataset.scrollId, el.scrollTop);
      });
    }

    const tabs = [
      ["live", "即時金手指"],
      ["auto", "自動選卡"],
      ["farm", "自動掛機"],
      ["char", "角色與塔點"],
      ["gear", "身上裝備"],
      ["spawn", "新增裝備"],
      ["acc", "資源／寶石／卡"],
      ["transfer", "存檔與還原"],
    ];
    let bodyHtml = "";
    if (activeTab === "live") bodyHtml = renderLiveTab();
    else if (activeTab === "auto") bodyHtml = renderAutoTab();
    else if (activeTab === "farm") bodyHtml = renderFarmTab();
    else if (activeTab === "char") bodyHtml = renderCharTab();
    else if (activeTab === "gear") bodyHtml = renderGearTab();
    else if (activeTab === "spawn") bodyHtml = renderSpawnTab();
    else if (activeTab === "acc") bodyHtml = renderAccountTab();
    else bodyHtml = renderTransferTab();

    const reloadBarHtml = pendingReloadCount > 0
      ? `<div class="rm-reload-bar">
          <span>已暫存 <b>${pendingReloadCount}</b> 項存檔變更${pendingReloadSummary.length ? `（${esc(pendingReloadSummary.join("、"))}）` : ""}，全部改完再按一次重整即可套用${cloudSlot ? "（將同步至官方雲端，請留意官方資產上限）" : ""}。</span>
          <button type="button" class="rm-btn xs" id="rm-reload-now">立即重新整理套用</button>
        </div>`
      : "";

    const slotBadgeHtml = cloudSlot
      ? `<span class="rm-slot-badge cloud" title="目前讀寫官方雲端帳號存檔，修改後將自動同步至雲端，請留意官方資產上限">雲端帳號</span>`
      : `<span class="rm-slot-badge" title="目前讀寫本機訪客存檔槽位">訪客槽位</span>`;

    const auditBarHtml = (activeTab === "char" || activeTab === "gear" || activeTab === "spawn" || activeTab === "acc")
      ? renderAuditSummaryBar()
      : "";

    panelEl.innerHTML = `
      <div class="rm-head" id="rm-drag-head" title="按住標題列可拖曳移動">
        <div class="rm-title">RO 單機修改面板 ${slotBadgeHtml} <span class="rm-farm-badge" id="rm-farm-head-badge" style="display:${farmRuntime.running ? "inline-flex" : "none"}"><span class="rm-farm-dot"></span>掛機中</span> <span class="rm-kbd">按住拖曳 · F9 / Esc 關閉</span></div>
        <button type="button" class="rm-btn xs sub" id="rm-close">關閉</button>
      </div>
      <div class="rm-tabs">
        ${tabs.map(([id, label]) => `<button type="button" class="rm-tab ${activeTab === id ? "on" : ""}" data-tab="${id}">${label}</button>`).join("")}
      </div>
      ${reloadBarHtml}
      <div class="rm-body">
        ${statusMsg ? `<div class="rm-msg">${esc(statusMsg)}</div>` : ""}
        ${auditBarHtml}
        ${bodyHtml}
      </div>
      <div class="rm-pad-bar${padState.active ? " show" : ""}" id="rm-pad-bar"></div>
    `;
    bindPanelEvents();

    if (!resetScroll) {
      const nextBody = panelEl.querySelector(".rm-body");
      if (nextBody) nextBody.scrollTop = savedBodyScroll;
      panelEl.querySelectorAll("[data-scroll-id]").forEach((el) => {
        const sid = el.dataset.scrollId;
        if (sid && savedInnerScrolls.has(sid)) el.scrollTop = savedInnerScrolls.get(sid);
      });
    }
    if (padState.active) {
      restorePadFocus(resetScroll);
      renderPadBar();
    }
  }

  function setStatus(msg) {
    statusMsg = msg;
    renderPanel();
  }

  let dragState = null;

  function applyPanelPosition(left, top) {
    if (!panelEl) return;
    const rect = panelEl.getBoundingClientRect();
    const maxLeft = Math.max(0, window.innerWidth - Math.min(rect.width || 320, 120));
    const maxTop = Math.max(0, window.innerHeight - 48);
    const clampedLeft = Math.max(-Math.max(0, (rect.width || 320) - 120), Math.min(maxLeft, left));
    const clampedTop = Math.max(0, Math.min(maxTop, top));
    panelEl.style.left = clampedLeft + "px";
    panelEl.style.top = clampedTop + "px";
    panelEl.style.right = "auto";
  }

  window.addEventListener("mousemove", (e) => {
    if (!dragState || !panelEl) return;
    applyPanelPosition(dragState.startLeft + (e.clientX - dragState.startX), dragState.startTop + (e.clientY - dragState.startY));
  });

  window.addEventListener("mouseup", () => {
    dragState = null;
  });

  window.addEventListener("touchmove", (e) => {
    if (!dragState || !panelEl || !e.touches || !e.touches[0]) return;
    const t = e.touches[0];
    applyPanelPosition(dragState.startLeft + (t.clientX - dragState.startX), dragState.startTop + (t.clientY - dragState.startY));
  }, { passive: true });

  window.addEventListener("touchend", () => {
    dragState = null;
  });

  function bindPanelEvents() {
    if (!panelEl) return;
    const dragHead = panelEl.querySelector("#rm-drag-head");
    dragHead?.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault();
      const rect = panelEl.getBoundingClientRect();
      dragState = { startX: e.clientX, startY: e.clientY, startLeft: rect.left, startTop: rect.top };
    });
    dragHead?.addEventListener("touchstart", (e) => {
      if (e.target.closest("button") || !e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      const rect = panelEl.getBoundingClientRect();
      dragState = { startX: t.clientX, startY: t.clientY, startLeft: rect.left, startTop: rect.top };
    }, { passive: true });
    panelEl.querySelector("#rm-close")?.addEventListener("click", () => togglePanel(false));
    panelEl.querySelector("#rm-reload-now")?.addEventListener("click", async () => {
      await flushProgressStore();
      location.reload();
    });
    panelEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        if (activeTab !== "transfer") auditReturnTab = "";
        statusMsg = "";
        renderPanel({ resetScroll: true });
      });
    });
    panelEl.querySelector("#rm-audit-open")?.addEventListener("click", () => {
      auditReturnTab = activeTab;
      rareCleanerOpen = true;
      activeTab = "transfer";
      statusMsg = "";
      renderPanel({ resetScroll: true });
    });
    panelEl.querySelector("#rm-audit-back")?.addEventListener("click", () => {
      const targetTab = auditReturnTab || "acc";
      auditReturnTab = "";
      activeTab = targetTab;
      statusMsg = "";
      renderPanel({ resetScroll: true });
    });
    panelEl.querySelector("#rm-audit-refresh")?.addEventListener("click", () => {
      statusMsg = "已重新計算目前槽位的雲端資產上限健檢。";
      renderPanel();
    });
    panelEl.querySelector("#rm-rare-toggle")?.addEventListener("click", () => {
      rareCleanerOpen = !rareCleanerOpen;
      renderPanel();
    });
    panelEl.querySelectorAll("[data-rare-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rareCleanerSub = btn.dataset.rareSub;
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-rare-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rareGearSlotFilter = btn.dataset.rareSlot;
        renderPanel();
      });
    });
    const bindSearchInput = (selector, setter) => {
      const inp = panelEl.querySelector(selector);
      if (!inp) return;
      let composing = false;
      const apply = (el) => {
        const val = el.value;
        const pos = el.selectionStart;
        setter(val);
        renderPanel();
        const nextInp = panelEl.querySelector(selector);
        if (nextInp) {
          nextInp.focus();
          try {
            const p = typeof pos === "number" ? pos : val.length;
            nextInp.setSelectionRange(p, p);
          } catch {}
        }
      };
      inp.addEventListener("compositionstart", () => {
        composing = true;
      });
      inp.addEventListener("compositionend", (e) => {
        composing = false;
        apply(e.target);
      });
      inp.addEventListener("input", (e) => {
        if (composing || e.isComposing) return;
        apply(e.target);
      });
    };

    bindSearchInput("#rm-rare-gear-search", (v) => { rareGearSearch = v; });
    panelEl.querySelector("#rm-rare-cleanable-only")?.addEventListener("change", (e) => {
      rareGearCleanableOnly = e.target.checked;
      renderPanel();
    });
    panelEl.querySelectorAll("[data-rare-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.rareExp);
        if (rareGearExpanded.has(id)) rareGearExpanded.delete(id);
        else rareGearExpanded.add(id);
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-rare-clean-filtered")?.addEventListener("click", () => {
      const chars = readJson(CHARS_KEY, []);
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      if (!Array.isArray(acc.inventory)) return;
      const eqMap = getEquippedUidMap(chars);
      const q = rareGearSearch.trim().toLowerCase();
      let removed = 0;
      const kept = [];
      for (const g of acc.inventory) {
        if (!g || typeof g !== "object") { kept.push(g); continue; }
        const itemId = Number(g.itemId);
        const qual = Math.floor(Number(g.quality) || 0);
        const isRare = qual >= 4 || CLOUD_RARE_ITEMS.has(itemId);
        const slotKey = getGearSlotKey(itemId);
        const slotLabel = SPAWN_SLOT_LABEL[slotKey] || "其他";
        const name = getGearName(g);
        const matchSlot = rareGearSlotFilter === "all" || slotKey === rareGearSlotFilter;
        const matchQ = !q || name.toLowerCase().includes(q) || String(itemId).includes(q) || slotLabel.includes(q);
        const prot = classifyRareGearProtection(g, eqMap);
        if (isRare && matchSlot && matchQ && prot.cleanable) {
          removed += 1;
        } else {
          kept.push(g);
        }
      }
      if (removed <= 0) {
        setStatus("目前篩選條件下沒有可安全清理的稀有裸裝。");
        return;
      }
      snapshotBeforeEdit();
      acc.inventory = kept;
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("清理稀有裸裝", `已安全清理 ${removed} 件未穿戴裸裝稀有裝備（已自動保留穿著中／精煉／插卡／插寶石裝備），全部改完請按上方「立即重新整理套用」。`);
    });
    panelEl.querySelectorAll("[data-rare-clean-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = Number(btn.dataset.rareCleanItem);
        const chars = readJson(CHARS_KEY, []);
        const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
        if (!Array.isArray(acc.inventory)) return;
        const eqMap = getEquippedUidMap(chars);
        let removed = 0;
        const kept = [];
        let itemName = `#${targetId}`;
        for (const g of acc.inventory) {
          if (g && Number(g.itemId) === targetId) {
            itemName = getGearName(g);
            const qual = Math.floor(Number(g.quality) || 0);
            const isRare = qual >= 4 || CLOUD_RARE_ITEMS.has(targetId);
            const prot = classifyRareGearProtection(g, eqMap);
            if (isRare && prot.cleanable) {
              removed += 1;
              continue;
            }
          }
          kept.push(g);
        }
        if (removed <= 0) return;
        snapshotBeforeEdit();
        acc.inventory = kept;
        writeSaveJson(ACCOUNT_KEY, acc);
        markPendingReload("清理稀有裸裝", `已安全清理 ${removed} 件「${itemName}」未穿戴裸裝（已保留穿著中／精煉／插卡／插寶石裝備）。`);
      });
    });
    panelEl.querySelectorAll("[data-rare-del-uid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.rareDelUid;
        if (!uid) return;
        const chars = readJson(CHARS_KEY, []);
        const eqMap = getEquippedUidMap(chars);
        if (eqMap.has(uid)) {
          setStatus("此裝備目前穿在角色身上，為防誤刪已鎖定禁止刪除。");
          return;
        }
        const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
        if (!Array.isArray(acc.inventory)) return;
        const idx = acc.inventory.findIndex((g) => g && g.uid === uid);
        if (idx < 0) return;
        const target = acc.inventory[idx];
        const name = getGearName(target);
        snapshotBeforeEdit();
        acc.inventory.splice(idx, 1);
        writeSaveJson(ACCOUNT_KEY, acc);
        markPendingReload("刪除稀有裝", `已從背包移除 1 件「${name}」（如需反悔可於下方還原修改前備份）。`);
      });
    });
    panelEl.querySelector("#rm-rare-card-cap")?.addEventListener("change", (e) => {
      rareCardCapVal = Math.floor(clampNum(e.target.value, 0, 999, 15));
      renderPanel();
    });
    panelEl.querySelector("#rm-rare-card-trim")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      acc.cards = { ...(acc.cards || {}) };
      let reduced = 0;
      let touchedTypes = 0;
      for (const cid of CLOUD_RARE_CARDS) {
        const cur = Math.max(0, Math.floor(Number(acc.cards[cid]) || 0));
        if (cur > rareCardCapVal) {
          reduced += cur - rareCardCapVal;
          touchedTypes += 1;
          if (rareCardCapVal > 0) acc.cards[cid] = rareCardCapVal;
          else delete acc.cards[cid];
          pendingCardEdits.delete(cid);
        }
      }
      if (reduced <= 0) {
        setStatus(`所有背包稀有卡皆未超過 ${rareCardCapVal} 張。`);
        return;
      }
      snapshotBeforeEdit();
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("壓縮稀有卡", `已將 ${touchedTypes} 種背包稀有卡壓縮至上限 ${rareCardCapVal} 張（共省下 ${fmtNum(reduced)} 張額度，已鑲嵌卡片未動）。`);
    });
    bindSearchInput("#rm-rare-card-search", (v) => { rareCardSearch = v; });
    panelEl.querySelector("#rm-rare-card-owned")?.addEventListener("change", (e) => {
      rareCardOwnedOnly = e.target.checked;
      renderPanel();
    });
    panelEl.querySelectorAll("[data-rare-card-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = Number(btn.dataset.rareCardSet);
        const inp = panelEl.querySelector(`[data-rare-card-inp="${cid}"]`);
        if (!inp) return;
        const nextVal = Math.floor(clampNum(inp.value, 0, 9999, 0));
        const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
        acc.cards = { ...(acc.cards || {}) };
        snapshotBeforeEdit();
        if (nextVal > 0) acc.cards[cid] = nextVal;
        else delete acc.cards[cid];
        pendingCardEdits.delete(cid);
        writeSaveJson(ACCOUNT_KEY, acc);
        markPendingReload("調整稀有卡", `已將背包中的「${getAuditCardName(cid)}」調整為 ${nextVal} 張。`);
      });
    });

    panelEl.querySelectorAll("[data-cfg-chk]").forEach((el) => {
      el.addEventListener("change", () => {
        const key = el.dataset.cfgChk;
        api.set({ [key]: el.checked });
        if (key === "showDpsHud") {
          toggleDpsHud(el.checked);
        }
        setStatus("已即時更新設定。");
      });
    });
    panelEl.querySelector("#rm-open-dps-history")?.addEventListener("click", () => {
      openDpsHistoryView();
    });
    panelEl.querySelectorAll("[data-rarity-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        api.set({ cardRarityMode: btn.dataset.rarityMode });
        setStatus("已即時切換升級選卡品質模式。");
      });
    });
    panelEl.querySelectorAll("[data-mult]").forEach((btn) => {
      btn.addEventListener("click", () => {
        api.set({ [btn.dataset.mult]: Number(btn.dataset.val) });
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-mult-input]").forEach((inp) => {
      inp.addEventListener("change", () => {
        api.set({ [inp.dataset.multInput]: clampNum(inp.value, 0.1, 1000, 1) });
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-reset-live")?.addEventListener("click", () => {
      api.set({ infReroll: false, cardRarityMode: "normal", chestGold: false, dmgMult: 1, defMult: 1, hpMult: 1, baseExpMult: 1, jobExpMult: 1, gearDropMult: 1, cardDropMult: 1, unlockAllStages: false });
      setStatus("已將即時金手指全部恢復為原版預設。");
    });

    // 自動選卡分頁事件（即時自動儲存，免重整）
    const mutateAutoPlan = (fn, msg) => {
      const chars = readJson(CHARS_KEY, []);
      const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
      if (!ch) return;
      const plan = getCharAutoPlan(ch, autoEditMode);
      fn(plan, ch);
      saveAutoPlan(ch.id, stripPlanForSave(plan), autoEditMode);
      if (msg) statusMsg = msg;
      renderPanel();
    };
    panelEl.querySelectorAll("[data-auto-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        autoEditMode = btn.dataset.autoMode === "gw" ? "gw" : "pve";
        expandedAutoSkill = "";
        statusMsg = "";
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-auto-copy-pve")?.addEventListener("click", () => {
      const chars = readJson(CHARS_KEY, []);
      const ch = chars.find((c) => c.id === selectedCharId) || chars[0];
      if (!ch) return;
      const pvePlan = stripPlanForSave(getCharAutoPlan(ch, "pve"));
      saveAutoPlan(ch.id, pvePlan, "gw");
      setStatus("已從「一般副本」複製選卡與寶箱規則到「公會戰專用」，現在可獨立微調。");
    });
    panelEl.querySelector("#rm-auto-char")?.addEventListener("change", (e) => {
      selectedCharId = e.target.value;
      expandedAutoSkill = "";
      statusMsg = "";
      renderPanel();
    });
    panelEl.querySelectorAll("[data-auto-chk]").forEach((el) => {
      el.addEventListener("change", () => {
        mutateAutoPlan((plan) => { plan[el.dataset.autoChk] = el.checked; }, "已即時儲存自動選卡設定。");
      });
    });
    panelEl.querySelectorAll("[data-auto-sk-en]").forEach((el) => {
      el.addEventListener("change", () => {
        const sid = el.dataset.autoSkEn;
        mutateAutoPlan((plan) => {
          const item = plan.skills.find((s) => s.id === sid);
          if (item) item.enabled = el.checked;
        });
      });
    });
    panelEl.querySelectorAll("[data-auto-sk-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.autoSkMove;
        const dir = Number(btn.dataset.dir);
        mutateAutoPlan((plan) => {
          const catSet = new Set((plan._catalog && plan._catalog.items ? plan._catalog.items : []).map((i) => i.id));
          const visIdxs = [];
          plan.skills.forEach((s, i) => { if (catSet.has(s.id)) visIdxs.push(i); });
          const pos = visIdxs.findIndex((i) => plan.skills[i].id === sid);
          const swapPos = pos + dir;
          if (pos < 0 || swapPos < 0 || swapPos >= visIdxs.length) return;
          const iA = visIdxs[pos], iB = visIdxs[swapPos];
          const tmp = plan.skills[iA];
          plan.skills[iA] = plan.skills[iB];
          plan.skills[iB] = tmp;
        });
      });
    });
    panelEl.querySelectorAll("[data-auto-sk-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.autoSkExp;
        expandedAutoSkill = expandedAutoSkill === sid ? "" : sid;
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-auto-asp-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.autoAspMove;
        const asp = btn.dataset.asp;
        const dir = Number(btn.dataset.dir);
        mutateAutoPlan((plan) => {
          const sk = plan.skills.find((s) => s.id === sid);
          if (!sk || !Array.isArray(sk.aspects)) return;
          const idx = sk.aspects.indexOf(asp);
          const swap = idx + dir;
          if (idx < 0 || swap < 0 || swap >= sk.aspects.length) return;
          const tmp = sk.aspects[idx];
          sk.aspects[idx] = sk.aspects[swap];
          sk.aspects[swap] = tmp;
        });
      });
    });
    panelEl.querySelectorAll("[data-auto-asp-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.autoAspReset;
        mutateAutoPlan((plan) => {
          const sk = plan.skills.find((s) => s.id === sid);
          if (!sk) return;
          const legal = getSkillLegalAspects(sid);
          sk.aspects = ASPECT_DEFAULT_ORDER.filter((a) => legal.includes(a));
          for (const a of legal) if (!sk.aspects.includes(a)) sk.aspects.push(a);
        }, "已重設此技能詞條為推薦優先序。");
      });
    });
    panelEl.querySelectorAll("[data-auto-chest-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.autoChestMove;
        const dir = Number(btn.dataset.dir);
        mutateAutoPlan((plan) => {
          const arr = Array.isArray(plan.chestOrder) && plan.chestOrder.length ? [...plan.chestOrder] : [...DEFAULT_CHEST_ORDER];
          const idx = arr.indexOf(sid);
          const swap = idx + dir;
          if (idx < 0 || swap < 0 || swap >= arr.length) return;
          const tmp = arr[idx];
          arr[idx] = arr[swap];
          arr[swap] = tmp;
          plan.chestOrder = arr;
        });
      });
    });
    panelEl.querySelectorAll("[data-auto-chest-item]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const slot = sel.dataset.autoChestItem;
        mutateAutoPlan((plan) => {
          plan.chests[slot] = { ...(plan.chests[slot] || { item: "", max: 0 }), item: sel.value };
        }, "已儲存寶箱目標設定。");
      });
    });
    panelEl.querySelectorAll("[data-auto-chest-max]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const slot = inp.dataset.autoChestMax;
        const val = Math.max(0, Math.min(99, Math.floor(Number(inp.value) || 0)));
        mutateAutoPlan((plan) => {
          plan.chests[slot] = { ...(plan.chests[slot] || { item: "", max: 0 }), max: val };
        }, "已儲存寶箱上限設定。");
      });
    });

    // 自動掛機分頁事件（即時生效，不需重整）
    panelEl.querySelector("#rm-farm-start")?.addEventListener("click", () => {
      void startAutoFarm();
    });
    panelEl.querySelector("#rm-farm-stop")?.addEventListener("click", () => {
      stopAutoFarm("已手動停止掛機。");
    });
    panelEl.querySelector("#rm-farm-stop-lobby")?.addEventListener("click", () => {
      const cid = farmRuntime.charId || selectedCharId || loggedInCharId;
      stopAutoFarm("已停止掛機並返回大廳。");
      const bridge = globalThis.__RO_MOD_BRIDGE;
      if (bridge && typeof bridge.returnToLobby === "function") bridge.returnToLobby(cid);
    });
    panelEl.querySelector("#rm-farm-char")?.addEventListener("change", (e) => {
      selectedCharId = e.target.value;
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-stage")?.addEventListener("change", (e) => {
      saveFarmCfg({ stageId: e.target.value });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-farm-pace]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pace = Number(btn.dataset.farmPace);
        saveFarmCfg({ pace });
        if (farmRuntime.running) {
          const bridge = globalThis.__RO_MOD_BRIDGE;
          const g = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
          if (g && !g.script?.worldRun && !g.isStory && bridge && typeof bridge.setPace === "function") {
            bridge.setPace(pace);
          }
        }
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-farm-raid-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lv = Number(btn.dataset.farmRaidLevel);
        if (Number.isInteger(lv) && lv >= 0 && lv <= 3) {
          saveFarmCfg({ raidLevel: lv });
          renderPanel();
        }
      });
    });
    panelEl.querySelector("#rm-farm-boss-probe")?.addEventListener("click", () => {
      farmRuntime.boss.statusText = "正在向伺服器查詢最新開王時間…";
      updateFarmLiveDom();
      void pollBossScheduleNow(true);
    });
    panelEl.querySelectorAll("[data-boss-sched-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveFarmCfg({ bossSchedMode: btn.dataset.bossSchedMode === "wait_only" ? "wait_only" : "interrupt" });
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-boss-target-modes]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.dataset.bossTargetModes;
        saveFarmCfg({ bossTargetModes: m === "world" || m === "dungeon" ? m : "both" });
        if (farmRuntime.running && farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun) {
          void pollBossScheduleNow(false);
        }
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-farm-boss-mvp")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossTargetMvp: e.target.value || "all" });
      if (farmRuntime.running && farmCfg.bossSchedEnabled && !farmRuntime.boss.inBossRun) {
        void pollBossScheduleNow(false);
      }
      renderPanel();
    });
    panelEl.querySelectorAll("[data-boss-post-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.bossPostMove;
        saveFarmCfg({ bossPostMoveMode: v === "stand" || v === "kite" || v === "inherit" ? v : "chase" });
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-farm-boss-pot")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossPotionTarget: Math.floor(clampNum(e.target.value, 0, 10, 4)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-warmr")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossWarmupRange: Math.round(clampNum(e.target.value, 160, 600, 320)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-warmsec")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossWarmupSec: Math.floor(clampNum(e.target.value, 0, 600, 120)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-warmlv")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossWarmupLevel: Math.floor(clampNum(e.target.value, 0, 150, 30)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-reentries")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossMaxReentries: Math.floor(clampNum(e.target.value, 1, 10, 3)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-pickr")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossPickupRadius: Math.round(clampNum(e.target.value, 150, 900, 360)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-boss-exit")?.addEventListener("change", (e) => {
      saveFarmCfg({ bossExitDelaySec: Number(clampNum(e.target.value, 3, 15, 5).toFixed(1)) });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-farm-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveFarmCfg({ moveMode: btn.dataset.farmMove });
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-farm-kite")?.addEventListener("change", (e) => {
      saveFarmCfg({ kiteRange: Math.round(clampNum(e.target.value, 80, 360, 170)) });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-farm-chk]").forEach((el) => {
      el.addEventListener("change", () => {
        const key = el.dataset.farmChk;
        saveFarmCfg({ [key]: el.checked });
        if (key === "gwAssistHud") {
          toggleGwAssistHud(el.checked, true);
        }
        if (farmRuntime.running) {
          if (key === "bgWorker" || key === "bossSchedEnabled") {
            if (farmCfg.bgWorker || farmCfg.bossSchedEnabled) startFarmWorker();
            else stopFarmWorker();
          }
          if (key === "audioKeepAlive") {
            if (el.checked) startAudioKeepAlive();
            else stopAudioKeepAlive();
          }
          if (key === "bossSchedEnabled") {
            if (el.checked) {
              void pollBossScheduleNow(false);
            } else {
              clearBossSchedTimers();
            }
          }
        }
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-farm-maxruns")?.addEventListener("change", (e) => {
      saveFarmCfg({ maxRuns: Math.floor(clampNum(e.target.value, 0, 9999, 0)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-farm-delay")?.addEventListener("change", (e) => {
      saveFarmCfg({ restartDelaySec: Number(clampNum(e.target.value, 1, 30, 2.5).toFixed(1)) });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-gw-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveFarmCfg({ gwMoveStyle: btn.dataset.gwStyle === "melee" ? "melee" : "range" });
        renderPanel();
      });
    });

    panelEl.querySelector("#rm-char-select")?.addEventListener("change", (e) => {
      selectedCharId = e.target.value;
      statusMsg = "";
      renderPanel();
    });
    panelEl.querySelector("#rm-stat-50")?.addEventListener("click", () => {
      panelEl.querySelectorAll("[data-ch-stat]").forEach((i) => (i.value = "50"));
    });
    panelEl.querySelector("#rm-stat-99")?.addEventListener("click", () => {
      panelEl.querySelectorAll("[data-ch-stat]").forEach((i) => (i.value = "99"));
    });
    panelEl.querySelector("#rm-unlock-stages")?.addEventListener("click", () => {
      const chars = readJson(CHARS_KEY, []);
      const idx = chars.findIndex((c) => c.id === selectedCharId);
      if (idx < 0) return;
      snapshotBeforeEdit();
      const payload = getStageUnlockPayload();
      const ch = chars[idx];
      ch.mvpsDefeated = [...new Set([...(ch.mvpsDefeated || []), ...payload.mvps])];
      ch.stagesCleared = [...new Set([...(ch.stagesCleared || []), ...payload.stages])];
      writeSaveJson(CHARS_KEY, chars);
      markPendingReload("關卡解鎖", "已暫存全關卡與 MVP 解鎖紀錄，可繼續編輯或按上方「立即重新整理套用」。");
    });
    panelEl.querySelector("#rm-save-char")?.addEventListener("click", () => {
      const chars = readJson(CHARS_KEY, []);
      const idx = chars.findIndex((c) => c.id === selectedCharId);
      if (idx < 0) return;
      snapshotBeforeEdit();
      const ch = chars[idx];
      const nextLv = Math.floor(clampNum(panelEl.querySelector("#rm-ch-lv").value, 1, 99, ch.level ?? 1));
      const nextJlv = Math.floor(clampNum(panelEl.querySelector("#rm-ch-jlv").value, 1, 100, ch.jobLevel ?? 1));
      let nextBStat = Math.floor(clampNum(panelEl.querySelector("#rm-ch-bstat").value, 0, 99999, 0));
      const nextBTalent = Math.floor(clampNum(panelEl.querySelector("#rm-ch-btalent").value, 0, 9999, 0));
      const nextStats = { ...(ch.stats || {}) };
      panelEl.querySelectorAll("[data-ch-stat]").forEach((i) => {
        nextStats[i.dataset.chStat] = Math.floor(clampNum(i.value, 1, 99, 1));
      });
      const spent = STAT_KEYS.reduce((s, k) => s + statCostTo(nextStats[k]), 0);
      const baseBudget = levelBaseStatBudget(nextLv);
      if (baseBudget + nextBStat < spent) {
        nextBStat = spent - baseBudget;
      }
      ch.level = nextLv;
      ch.jobLevel = nextJlv;
      ch.stats = nextStats;
      ch._modBonusStat = nextBStat;
      ch._modBonusTalent = nextBTalent;
      const towerInp = panelEl.querySelector("#rm-ch-tower");
      if (towerInp) {
        const oldEnd = (ch.endless && typeof ch.endless === "object") ? ch.endless : {};
        const oldSpent = Math.max(0, Math.floor(Number(oldEnd.spent) || 0));
        const oldEarned = Math.max(oldSpent, Math.floor(Number(oldEnd.earned) || 0));
        const nextTowerFree = Math.floor(clampNum(towerInp.value, 0, 99999999, oldEarned - oldSpent));
        ch.endless = {
          ...oldEnd,
          reached: Math.max(1, Math.floor(Number(oldEnd.reached) || 1)),
          best: Math.max(0, Math.floor(Number(oldEnd.best) || 0)),
          spent: oldSpent,
          earned: oldSpent + nextTowerFree,
          ups: { ...(oldEnd.ups && typeof oldEnd.ups === "object" ? oldEnd.ups : {}) },
          skills: Array.isArray(oldEnd.skills) ? [...oldEnd.skills] : [],
        };
      }
      writeSaveJson(CHARS_KEY, chars);
      markPendingReload("角色與塔點", "已暫存角色與塔點修改，可繼續編輯其他項目，全部改完按上方「立即重新整理套用」。");
    });

    panelEl.querySelectorAll("[data-add-input]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inp = panelEl.querySelector("#" + btn.dataset.addInput);
        if (!inp) return;
        inp.value = String((Number(inp.value) || 0) + Number(btn.dataset.add));
      });
    });
    panelEl.querySelector("#rm-mat-999")?.addEventListener("click", () => {
      panelEl.querySelectorAll("[data-mat-id]").forEach((i) => {
        const mid = Number(i.dataset.matId);
        if (mid !== 7555 && mid !== 7219 && mid !== 6499) i.value = "999";
      });
    });
    panelEl.querySelector("#rm-ball-99")?.addEventListener("click", () => {
      panelEl.querySelectorAll("[data-ball-id]").forEach((i) => {
        i.value = "99";
      });
    });
    panelEl.querySelectorAll("[data-card-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardSlotFilter = btn.dataset.cardSlot;
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-card-id]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const cid = Number(inp.dataset.cardId);
        const v = Math.floor(clampNum(inp.value, 0, 9999, 0));
        pendingCardEdits.set(cid, v);
      });
    });
    bindSearchInput("#rm-card-search", (v) => { cardSearch = v; });
    panelEl.querySelector("#rm-card-owned")?.addEventListener("change", (e) => {
      onlyOwnedCards = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-card-rare")?.addEventListener("change", (e) => {
      onlyRareCards = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-card-all1")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      snapshotBeforeEdit();
      acc.cards = acc.cards || {};
      for (const entry of getCardEntries()) {
        acc.cards[entry.id] = (acc.cards[entry.id] || 0) + 1;
      }
      pendingCardEdits.clear();
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("全部卡片 +1", "已暫存：全部卡片各 +1 張，可繼續編輯其他項目，最後按上方「立即重新整理套用」。");
    });
    panelEl.querySelectorAll("[data-jewel-key]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const jkey = inp.dataset.jewelKey;
        const v = Math.floor(clampNum(inp.value, 0, 9999, 0));
        pendingJewelEdits.set(jkey, v);
      });
    });
    panelEl.querySelector("#rm-jewel-color")?.addEventListener("change", (e) => {
      jewelColorFilter = e.target.value;
      renderPanel();
    });
    bindSearchInput("#rm-jewel-search", (v) => { jewelSearch = v; });
    panelEl.querySelector("#rm-jewel-owned")?.addEventListener("change", (e) => {
      onlyOwnedJewels = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-jewel-core10")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      snapshotBeforeEdit();
      acc.jewels = acc.jewels || {};
      for (const j of getAllTopJewels()) {
        if (j.color === "g" || j.color === "o" || j.color === "b") {
          acc.jewels[j.key] = (acc.jewels[j.key] || 0) + 10;
        }
      }
      pendingJewelEdits.clear();
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("頂級寶石 +10", "已暫存：全部頂級綠／橘／藍寶石各 +10 顆，可繼續編輯，最後按上方「立即重新整理套用」。");
    });
    panelEl.querySelector("#rm-save-acc")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      snapshotBeforeEdit();
      acc.kafra = Math.floor(clampNum(panelEl.querySelector("#rm-acc-kafra").value, 0, 999999999, acc.kafra ?? 0));
      acc.dust = Math.floor(clampNum(panelEl.querySelector("#rm-acc-dust").value, 0, 999999999, acc.dust ?? 0));
      acc.materials = { ...(acc.materials || {}) };
      panelEl.querySelectorAll("[data-mat-id]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 99999, 0));
        if (v > 0) acc.materials[i.dataset.matId] = v;
        else delete acc.materials[i.dataset.matId];
      });
      panelEl.querySelectorAll("[data-ball-id]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 99999, 0));
        if (v > 0) acc.materials[i.dataset.ballId] = v;
        else delete acc.materials[i.dataset.ballId];
      });
      acc.jewels = { ...(acc.jewels || {}) };
      for (const [jkey, v] of pendingJewelEdits.entries()) {
        if (v > 0) acc.jewels[jkey] = v;
        else delete acc.jewels[jkey];
      }
      panelEl.querySelectorAll("[data-jewel-key]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 9999, 0));
        if (v > 0) acc.jewels[i.dataset.jewelKey] = v;
        else delete acc.jewels[i.dataset.jewelKey];
      });
      pendingJewelEdits.clear();
      acc.cards = { ...(acc.cards || {}) };
      for (const [cid, v] of pendingCardEdits.entries()) {
        if (v > 0) acc.cards[cid] = v;
        else delete acc.cards[cid];
      }
      panelEl.querySelectorAll("[data-card-id]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 9999, 0));
        if (v > 0) acc.cards[i.dataset.cardId] = v;
        else delete acc.cards[i.dataset.cardId];
      });
      pendingCardEdits.clear();
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("資源／寶石／卡片", "已暫存帳號資源、寶石與卡片修改，可繼續編輯其他分頁，全部改完按上方「立即重新整理套用」。");
    });

    // 寵物／裝備外觀／特殊染色解鎖事件
    bindSearchInput("#rm-pet-search", (v) => { petSearch = v; });
    panelEl.querySelector("#rm-pet-missing")?.addEventListener("change", (e) => {
      onlyMissingPets = e.target.checked;
      renderPanel();
    });
    const mutatePets = (fn, tag, msg) => {
      const data = readJson(PETS_KEY, { pets: {} });
      const next = { pets: { ...((data && data.pets && typeof data.pets === "object") ? data.pets : {}) } };
      snapshotBeforeEdit();
      const changed = fn(next.pets);
      if (!changed) return;
      writeSaveJson(PETS_KEY, next);
      markPendingReload(tag, msg);
    };
    panelEl.querySelectorAll("[data-pet-unlock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.petUnlock;
        const maxMode = btn.dataset.petMode === "max";
        const entry = getPetEntries().find((p) => p.id === pid);
        if (!entry) return;
        mutatePets((map) => {
          const rec = { intimacy: maxMode ? 1000 : 250, at: Date.now() };
          if (maxMode && entry.hasAccDef) rec.acc = true;
          map[pid] = rec;
          return true;
        }, "解鎖寵物", `已暫存解鎖寵物「${entry.name}」${maxMode ? "（滿親密 1000" + (entry.hasAccDef ? "＋飾品" : "") + "）" : "（預設親密 250）"}。`);
      });
    });
    panelEl.querySelector("#rm-pet-unlock-all-max")?.addEventListener("click", () => {
      const entries = getPetEntries().filter((p) => !p.owned);
      if (!entries.length) return;
      mutatePets((map) => {
        const now = Date.now();
        for (const p of entries) {
          const rec = { intimacy: 1000, at: now };
          if (p.hasAccDef) rec.acc = true;
          map[p.id] = rec;
        }
        return true;
      }, "全寵物解鎖", `已暫存解鎖全部 ${entries.length} 種未擁有寵物（滿親密 1000＋專屬飾品）。`);
    });
    panelEl.querySelector("#rm-pet-unlock-all-base")?.addEventListener("click", () => {
      const entries = getPetEntries().filter((p) => !p.owned);
      if (!entries.length) return;
      mutatePets((map) => {
        const now = Date.now();
        for (const p of entries) {
          map[p.id] = { intimacy: 250, at: now };
        }
        return true;
      }, "全寵物解鎖", `已暫存解鎖全部 ${entries.length} 種未擁有寵物（預設親密 250）。`);
    });
    panelEl.querySelector("#rm-pet-max-owned")?.addEventListener("click", () => {
      const entries = getPetEntries().filter((p) => p.owned);
      if (!entries.length) return;
      mutatePets((map) => {
        for (const p of entries) {
          const cur = map[p.id] || { at: Date.now() };
          const rec = { ...cur, intimacy: 1000 };
          if (p.hasAccDef) rec.acc = true;
          map[p.id] = rec;
        }
        return true;
      }, "寵物滿親密", `已將全部 ${entries.length} 種已擁有寵物設為親密 1000 並補齊專屬飾品。`);
    });
    panelEl.querySelectorAll("[data-pet-intimacy]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const pid = inp.dataset.petIntimacy;
        const val = Math.floor(clampNum(inp.value, 0, 1000, 250));
        mutatePets((map) => {
          if (!map[pid]) return false;
          map[pid] = { ...map[pid], intimacy: val };
          return true;
        }, "調整寵物親密", `已暫存調整寵物親密度為 ${val}。`);
      });
    });
    panelEl.querySelectorAll("[data-pet-acc]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const pid = chk.dataset.petAcc;
        mutatePets((map) => {
          if (!map[pid]) return false;
          const next = { ...map[pid] };
          if (chk.checked) next.acc = true;
          else delete next.acc;
          map[pid] = next;
          return true;
        }, "調整寵物飾品", chk.checked ? "已暫存裝上寵物專屬飾品。" : "已暫存卸下寵物專屬飾品。");
      });
    });

    panelEl.querySelectorAll("[data-cos-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cosSlotFilter = btn.dataset.cosSlot;
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-cos-source")?.addEventListener("change", (e) => {
      cosSourceFilter = e.target.value;
      renderPanel();
    });
    bindSearchInput("#rm-cos-search", (v) => { cosSearch = v; });
    panelEl.querySelector("#rm-cos-missing")?.addEventListener("change", (e) => {
      onlyMissingCos = e.target.checked;
      renderPanel();
    });
    const unlockCosmeticIds = (ids, label) => {
      const clean = [...new Set(ids.map(Number).filter((n) => Number.isInteger(n) && n > 0))];
      if (!clean.length) return;
      const cur = readJson(COS_KEY, { owned: [], worn: {} });
      const owned = new Set(Array.isArray(cur && cur.owned) ? cur.owned.map(Number).filter(Number.isInteger) : []);
      let added = 0;
      for (const id of clean) {
        if (!owned.has(id)) {
          owned.add(id);
          added += 1;
        }
      }
      if (!added) return;
      snapshotBeforeEdit();
      const next = {
        owned: [...owned].sort((a, b) => a - b),
        worn: (cur && cur.worn && typeof cur.worn === "object") ? cur.worn : {},
      };
      writeSaveJson(COS_KEY, next);
      markPendingReload("解鎖外觀", label || `已暫存解鎖 ${added} 件裝備外觀，按上方「立即重新整理套用」即可穿戴。`);
    };
    panelEl.querySelectorAll("[data-cos-unlock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.cosUnlock);
        const entry = getCosmeticEntries().find((c) => c.id === id);
        unlockCosmeticIds([id], `已暫存解鎖外觀「${entry ? entry.name : "#" + id}」。`);
      });
    });
    panelEl.querySelector("#rm-cos-unlock-filtered")?.addEventListener("click", () => {
      const cq = cosSearch.trim().toLowerCase();
      const list = getCosmeticEntries().filter((c) => {
        if (c.owned) return false;
        if (cosSlotFilter !== "all" && c.slot !== cosSlotFilter) return false;
        if (cosSourceFilter !== "all" && c.sourceKey !== cosSourceFilter) return false;
        if (!cq) return true;
        return String(c.id).includes(cq) || c.name.toLowerCase().includes(cq) || c.slotLabel.includes(cq) || c.sourceLabel.includes(cq);
      });
      unlockCosmeticIds(list.map((c) => c.id), `已暫存解鎖目前篩選的 ${list.length} 件未擁有裝備外觀。`);
    });
    panelEl.querySelector("#rm-cos-unlock-all")?.addEventListener("click", () => {
      const list = getCosmeticEntries().filter((c) => !c.owned);
      unlockCosmeticIds(list.map((c) => c.id), `已暫存解鎖全部 ${list.length} 件未擁有裝備外觀。`);
    });

    const unlockSpecialDyes = (names, label) => {
      const cur = readJson(ACH_KEY, null);
      const base = (cur && typeof cur === "object") ? { ...cur } : {};
      const owned = new Set(Array.isArray(base.dyes) ? base.dyes : []);
      let added = 0;
      for (const n of names) {
        if (n && !owned.has(n)) {
          owned.add(n);
          added += 1;
        }
      }
      if (!added) return;
      snapshotBeforeEdit();
      base.dyes = [...owned];
      writeSaveJson(ACH_KEY, base);
      markPendingReload("解鎖特殊染色", label || `已暫存解鎖 ${added} 種造型師特殊服裝染色。`);
    };
    panelEl.querySelectorAll("[data-dye-unlock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.dyeUnlock;
        const label = SPECIAL_DYE_ZH[name] || name;
        unlockSpecialDyes([name], `已暫存解鎖特殊染色「${label}」，重整後即可到南門造型師換色。`);
      });
    });
    panelEl.querySelector("#rm-dye-unlock-all")?.addEventListener("click", () => {
      const missing = getSpecialDyeEntries().filter((d) => !d.owned).map((d) => d.name);
      unlockSpecialDyes(missing, `已暫存解鎖全部 ${missing.length} 種造型師特殊服裝染色（青銅哨兵／血色狂野／暗黑衛士／暗影）。`);
    });

    // 身上裝備與寶石分頁事件
    panelEl.querySelector("#rm-gear-char-select")?.addEventListener("change", (e) => {
      selectedCharId = e.target.value;
      gearDraftUid = "";
      gearDraft = null;
      statusMsg = "";
      renderPanel();
    });
    panelEl.querySelectorAll("[data-equip-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedEquipSlot = btn.dataset.equipSlot;
        gearDraftUid = "";
        gearDraft = null;
        statusMsg = "";
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-gear-max-relic")?.addEventListener("click", () => {
      if (!gearDraft) return;
      gearDraft.quality = 5;
      gearDraft.tier = Math.max(4, getGameMaxTier());
      gearDraft.refine = 10;
      gearDraft.cardCount = Math.max(gearDraft.cardCount, 4);
      setStatus(`已設為 T${gearDraft.tier} 聖物 +10（至少 4 洞），記得按下方「暫存這件裝備修改」。`);
    });
    panelEl.querySelector("#rm-gear-quality")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.quality = Math.floor(clampNum(e.target.value, 0, 5, gearDraft.quality));
      renderPanel();
    });
    panelEl.querySelector("#rm-gear-tier")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.tier = Math.floor(clampNum(e.target.value, 1, 4, gearDraft.tier));
      renderPanel();
    });
    panelEl.querySelector("#rm-gear-refine")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.refine = Math.floor(clampNum(e.target.value, 0, 10, gearDraft.refine));
    });
    panelEl.querySelector("#rm-gear-slots")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.cardCount = Math.floor(clampNum(e.target.value, 0, 8, gearDraft.cardCount));
      renderPanel();
    });
    panelEl.querySelectorAll("[data-affix-idx]").forEach((inp) => {
      inp.addEventListener("change", () => {
        if (!gearDraft) return;
        const idx = Number(inp.dataset.affixIdx);
        const af = gearDraft.affixes[idx];
        if (!af) return;
        const meta = AFFIX_BY_STAT[af.stat];
        const raw = Number(inp.value);
        if (!Number.isFinite(raw)) return;
        af.value = meta && meta.pct ? Number((raw / 100).toFixed(4)) : raw;
      });
    });
    panelEl.querySelectorAll("[data-affix-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!gearDraft) return;
        gearDraft.affixes.splice(Number(btn.dataset.affixDel), 1);
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-affix-clear")?.addEventListener("click", () => {
      if (!gearDraft) return;
      gearDraft.affixes = [];
      renderPanel();
    });
    panelEl.querySelector("#rm-new-affix-stat")?.addEventListener("change", (e) => {
      newAffixStat = e.target.value;
      const meta = AFFIX_BY_STAT[newAffixStat];
      if (meta) newAffixVal = meta.def;
      renderPanel();
    });
    panelEl.querySelector("#rm-new-affix-skill")?.addEventListener("change", (e) => {
      newAffixSkill = e.target.value;
    });
    panelEl.querySelector("#rm-gs-all")?.addEventListener("change", (e) => {
      gearSkillAllJobs = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-new-affix-val")?.addEventListener("change", (e) => {
      const n = Number(e.target.value);
      if (Number.isFinite(n)) newAffixVal = n;
    });
    panelEl.querySelector("#rm-affix-add")?.addEventListener("click", () => {
      if (!gearDraft) return;
      const meta = AFFIX_BY_STAT[newAffixStat] || AFFIX_META[0];
      const valInp = panelEl.querySelector("#rm-new-affix-val");
      const raw = Number(valInp ? valInp.value : newAffixVal);
      if (!Number.isFinite(raw)) return;
      newAffixVal = raw;
      const entry = {
        stat: newAffixStat,
        value: meta.pct ? Number((raw / 100).toFixed(4)) : raw,
      };
      if (newAffixStat === "skill") {
        const skSel = panelEl.querySelector("#rm-new-affix-skill");
        entry.skill = (skSel && skSel.value) || newAffixSkill;
        if (!entry.skill) return;
      }
      gearDraft.affixes.push(entry);
      renderPanel();
    });
    panelEl.querySelector("#rm-gj-all")?.addEventListener("change", (e) => {
      gearJewelAllColors = e.target.checked;
      renderPanel();
    });
    bindSearchInput("#rm-gj-search", (v) => { gearJewelSearch = v; });
    panelEl.querySelectorAll("[data-gear-jewel]").forEach((sel) => {
      sel.addEventListener("change", () => {
        if (!gearDraft) return;
        const hole = Number(sel.dataset.gearJewel);
        while (gearDraft.jewels.length <= hole) gearDraft.jewels.push(null);
        gearDraft.jewels[hole] = sel.value || null;
      });
    });
    panelEl.querySelectorAll("[data-gear-jewel-clr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!gearDraft) return;
        const hole = Number(btn.dataset.gearJewelClr);
        if (hole < gearDraft.jewels.length) gearDraft.jewels[hole] = null;
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-save-gear")?.addEventListener("click", () => {
      if (!gearDraft) return;
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      const inv = Array.isArray(acc.inventory) ? acc.inventory : [];
      const target = inv.find((it) => it && it.uid === gearDraft.uid);
      if (!target) {
        setStatus("找不到該件裝備，請重新整理後再試。");
        return;
      }
      snapshotBeforeEdit();
      // 同步讀取目前輸入框值，避免尚未觸發 change
      const refInp = panelEl.querySelector("#rm-gear-refine");
      if (refInp) gearDraft.refine = Math.floor(clampNum(refInp.value, 0, 10, gearDraft.refine));
      const slInp = panelEl.querySelector("#rm-gear-slots");
      if (slInp) gearDraft.cardCount = Math.floor(clampNum(slInp.value, 0, 8, gearDraft.cardCount));
      panelEl.querySelectorAll("[data-affix-idx]").forEach((inp) => {
        const idx = Number(inp.dataset.affixIdx);
        const af = gearDraft.affixes[idx];
        if (!af) return;
        const meta = AFFIX_BY_STAT[af.stat];
        const raw = Number(inp.value);
        if (Number.isFinite(raw)) af.value = meta && meta.pct ? Number((raw / 100).toFixed(4)) : raw;
      });
      // 調整插卡洞數：被縮掉洞裡若原本有插卡，安全退回帳號卡片庫存
      const oldCards = Array.isArray(target.cards) ? target.cards : [];
      const nextCards = Array.from({ length: gearDraft.cardCount }, (_, idx) => oldCards[idx] ?? null);
      acc.cards = acc.cards || {};
      for (let idx = gearDraft.cardCount; idx < oldCards.length; idx++) {
        const cid = oldCards[idx];
        if (cid !== null && cid !== undefined) {
          acc.cards[cid] = (acc.cards[cid] || 0) + 1;
        }
      }
      target.quality = gearDraft.quality;
      target.tier = gearDraft.tier;
      if (gearDraft.refine > 0) target.refine = gearDraft.refine;
      else delete target.refine;
      target.cards = nextCards;
      target.affixes = gearDraft.affixes.map((a) => (a.stat === "skill" ? { stat: "skill", skill: a.skill, value: a.value } : { stat: a.stat, value: a.value }));
      const maxJewels = gearDraft.tier >= 3 ? (gearDraft.quality >= 5 ? 2 : 1) : 0;
      if (maxJewels > 0) {
        const nextJewels = Array.from({ length: maxJewels }, (_, idx) => gearDraft.jewels[idx] || null);
        if (nextJewels.some(Boolean)) target.jewels = nextJewels;
        else delete target.jewels;
      } else {
        delete target.jewels;
      }
      delete target.unid;
      const savedName = getGearName(target);
      writeSaveJson(ACCOUNT_KEY, acc);
      gearDraftUid = "";
      gearDraft = null;
      markPendingReload("身上裝備", `已暫存裝備「${savedName}」修改，可繼續改其他部位或分頁，全部改完按上方「立即重新整理套用」。`);
    });

    // 新增裝備至物品欄分頁事件
    panelEl.querySelector("#rm-spawn-char")?.addEventListener("change", (e) => {
      selectedCharId = e.target.value;
      renderPanel();
    });
    panelEl.querySelectorAll("[data-spawn-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        spawnSlotFilter = btn.dataset.spawnSlot;
        spawnItemId = 0;
        spawnDraft.jewels = [];
        renderPanel();
      });
    });
    bindSearchInput("#rm-spawn-search", (v) => { spawnSearch = v; });
    panelEl.querySelector("#rm-spawn-job-only")?.addEventListener("change", (e) => {
      spawnJobOnly = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-item")?.addEventListener("change", (e) => {
      spawnItemId = Number(e.target.value) || 0;
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-max-relic")?.addEventListener("click", () => {
      const maxT = Math.max(4, getGameMaxTier());
      spawnDraft.quality = 5;
      spawnDraft.tier = maxT;
      spawnDraft.refine = 10;
      spawnDraft.cardCount = Math.max(spawnDraft.cardCount, 4);
      setStatus(`已設為 T${maxT} 聖物 +10（至少 4 洞）。`);
    });
    panelEl.querySelector("#rm-spawn-reset-draft")?.addEventListener("click", () => {
      spawnDraft = { quality: 5, tier: Math.max(4, getGameMaxTier()), refine: 10, cardCount: 4, affixes: [], jewels: [] };
      spawnQty = 1;
      setStatus("已重設新增裝備表單。");
    });
    panelEl.querySelector("#rm-spawn-quality")?.addEventListener("change", (e) => {
      spawnDraft.quality = Math.floor(clampNum(e.target.value, 0, 5, spawnDraft.quality));
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-tier")?.addEventListener("change", (e) => {
      spawnDraft.tier = Math.floor(clampNum(e.target.value, 1, Math.max(4, getGameMaxTier()), spawnDraft.tier));
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-refine")?.addEventListener("change", (e) => {
      spawnDraft.refine = Math.floor(clampNum(e.target.value, 0, 10, spawnDraft.refine));
    });
    panelEl.querySelector("#rm-spawn-slots")?.addEventListener("change", (e) => {
      spawnDraft.cardCount = Math.floor(clampNum(e.target.value, 0, 8, spawnDraft.cardCount));
    });
    panelEl.querySelector("#rm-spawn-qty")?.addEventListener("change", (e) => {
      spawnQty = Math.floor(clampNum(e.target.value, 1, 10, 1));
    });
    panelEl.querySelectorAll("[data-spawn-affix-idx]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const idx = Number(inp.dataset.spawnAffixIdx);
        const af = spawnDraft.affixes[idx];
        if (!af) return;
        const meta = AFFIX_BY_STAT[af.stat];
        const raw = Number(inp.value);
        if (!Number.isFinite(raw)) return;
        af.value = meta && meta.pct ? Number((raw / 100).toFixed(4)) : raw;
      });
    });
    panelEl.querySelectorAll("[data-spawn-affix-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        spawnDraft.affixes.splice(Number(btn.dataset.spawnAffixDel), 1);
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-spawn-affix-clear")?.addEventListener("click", () => {
      spawnDraft.affixes = [];
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-new-stat")?.addEventListener("change", (e) => {
      spawnNewAffixStat = e.target.value;
      const meta = AFFIX_BY_STAT[spawnNewAffixStat];
      if (meta) spawnNewAffixVal = meta.def;
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-new-skill")?.addEventListener("change", (e) => {
      spawnNewAffixSkill = e.target.value;
    });
    panelEl.querySelector("#rm-spawn-sk-all")?.addEventListener("change", (e) => {
      spawnSkillAllJobs = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-spawn-new-val")?.addEventListener("change", (e) => {
      const n = Number(e.target.value);
      if (Number.isFinite(n)) spawnNewAffixVal = n;
    });
    panelEl.querySelector("#rm-spawn-affix-add")?.addEventListener("click", () => {
      const meta = AFFIX_BY_STAT[spawnNewAffixStat] || AFFIX_META[0];
      const valInp = panelEl.querySelector("#rm-spawn-new-val");
      const raw = Number(valInp ? valInp.value : spawnNewAffixVal);
      if (!Number.isFinite(raw)) return;
      spawnNewAffixVal = raw;
      const entry = {
        stat: spawnNewAffixStat,
        value: meta.pct ? Number((raw / 100).toFixed(4)) : raw,
      };
      if (spawnNewAffixStat === "skill") {
        const skSel = panelEl.querySelector("#rm-spawn-new-skill");
        entry.skill = (skSel && skSel.value) || spawnNewAffixSkill;
        if (!entry.skill) return;
      }
      spawnDraft.affixes.push(entry);
      renderPanel();
    });
    panelEl.querySelector("#rm-sj-all")?.addEventListener("change", (e) => {
      spawnJewelAllColors = e.target.checked;
      renderPanel();
    });
    bindSearchInput("#rm-sj-search", (v) => { spawnJewelSearch = v; });
    panelEl.querySelectorAll("[data-spawn-jewel]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const hole = Number(sel.dataset.spawnJewel);
        while (spawnDraft.jewels.length <= hole) spawnDraft.jewels.push(null);
        spawnDraft.jewels[hole] = sel.value || null;
      });
    });
    panelEl.querySelectorAll("[data-spawn-jewel-clr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hole = Number(btn.dataset.spawnJewelClr);
        if (hole < spawnDraft.jewels.length) spawnDraft.jewels[hole] = null;
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-spawn-add-btn")?.addEventListener("click", () => {
      const selEl = panelEl.querySelector("#rm-spawn-item");
      const chosenId = Number(selEl ? selEl.value : spawnItemId);
      const bridge = globalThis.__RO_MOD_BRIDGE;
      if (!chosenId || !bridge || !bridge.items || !bridge.items[chosenId]) {
        setStatus("請先選擇一件有效裝備。");
        return;
      }
      const refInp = panelEl.querySelector("#rm-spawn-refine");
      if (refInp) spawnDraft.refine = Math.floor(clampNum(refInp.value, 0, 10, spawnDraft.refine));
      const slInp = panelEl.querySelector("#rm-spawn-slots");
      if (slInp) spawnDraft.cardCount = Math.floor(clampNum(slInp.value, 0, 8, spawnDraft.cardCount));
      const qtyInp = panelEl.querySelector("#rm-spawn-qty");
      if (qtyInp) spawnQty = Math.floor(clampNum(qtyInp.value, 1, 10, spawnQty));
      panelEl.querySelectorAll("[data-spawn-affix-idx]").forEach((inp) => {
        const idx = Number(inp.dataset.spawnAffixIdx);
        const af = spawnDraft.affixes[idx];
        if (!af) return;
        const meta = AFFIX_BY_STAT[af.stat];
        const raw = Number(inp.value);
        if (Number.isFinite(raw)) af.value = meta && meta.pct ? Number((raw / 100).toFixed(4)) : raw;
      });

      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      if (!Array.isArray(acc.inventory)) acc.inventory = [];
      snapshotBeforeEdit();

      const maxJewels = spawnDraft.tier >= 3 ? (spawnDraft.quality >= 5 ? 2 : 1) : 0;
      const jewelsClean = maxJewels > 0 ? Array.from({ length: maxJewels }, (_, idx) => spawnDraft.jewels[idx] || null) : [];
      const hasJewels = jewelsClean.some(Boolean);
      const affixesClean = spawnDraft.affixes.map((a) => (a.stat === "skill" ? { stat: "skill", skill: a.skill, value: a.value } : { stat: a.stat, value: a.value }));

      for (let i = 0; i < spawnQty; i++) {
        const itemObj = {
          uid: genItemUid(i),
          itemId: chosenId,
          quality: spawnDraft.quality,
          tier: spawnDraft.tier,
          ilvl: tierToIlvl(spawnDraft.tier),
          cards: Array.from({ length: spawnDraft.cardCount }, () => null),
          affixes: affixesClean.map((a) => ({ ...a })),
        };
        if (spawnDraft.refine > 0) itemObj.refine = spawnDraft.refine;
        if (hasJewels) itemObj.jewels = [...jewelsClean];
        acc.inventory.push(itemObj);
      }

      writeSaveJson(ACCOUNT_KEY, acc);
      const itemName = getGearName({ itemId: chosenId });
      markPendingReload("新增裝備", `已將 ${spawnQty} 件「${spawnDraft.refine ? "+" + spawnDraft.refine + " " : ""}${itemName}」加入物品欄（目前背包共 ${acc.inventory.length} 件），全部改完再按上方「立即重新整理套用」。`);
    });

    panelEl.querySelector("#rm-export-json")?.addEventListener("click", () => {
      const save = collectSaveData();
      const stamp = save.exportedAt.replace(/[:.]/g, "-");
      downloadJson(save, "ro-survivors-save-" + stamp + ".json");
      setStatus("已下載完整存檔＋面板設定 JSON（可直接傳至筆電／手機／平板匯入）。");
    });

    // 資產防護閥、6 維保留規則組與手動批次整理事件
    panelEl.querySelectorAll("[data-guard-chk]").forEach((el) => {
      el.addEventListener("change", () => {
        const key = el.dataset.guardChk;
        saveGuardCfg({ [key]: el.checked });
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-guard-kafra-cap")?.addEventListener("change", (e) => {
      saveGuardCfg({ kafraCap: Math.floor(clampNum(e.target.value, 0, 10000000, DEFAULT_GUARD.kafraCap)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-guard-dust-cap")?.addEventListener("change", (e) => {
      saveGuardCfg({ dustCap: Math.floor(clampNum(e.target.value, 0, 1000000, DEFAULT_GUARD.dustCap)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-guard-norm-card-cap")?.addEventListener("change", (e) => {
      saveGuardCfg({ normalCardCap: Math.floor(clampNum(e.target.value, 0, 9999, DEFAULT_GUARD.normalCardCap)) });
      renderPanel();
    });
    panelEl.querySelector("#rm-guard-rare-card-cap")?.addEventListener("change", (e) => {
      saveGuardCfg({ rareCardCap: Math.floor(clampNum(e.target.value, 0, 9999, DEFAULT_GUARD.rareCardCap)) });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-guard-card-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveGuardCfg({ cardOverflowAction: btn.dataset.guardCardAct === "sell" ? "sell" : "drop" });
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-guard-gear-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveGuardCfg({ gearAction: btn.dataset.guardGearAct === "delete" ? "delete" : "sell" });
        renderPanel();
      });
    });
    panelEl.querySelectorAll("[data-guard-qual]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = Number(btn.dataset.guardQual);
        const cur = new Set(guardCfg.gearSellQualities);
        if (cur.has(qid)) cur.delete(qid);
        else cur.add(qid);
        saveGuardCfg({ gearSellQualities: [...cur].sort((a, b) => a - b) });
        renderPanel();
      });
    });
    panelEl.querySelector("#rm-guard-max-tier")?.addEventListener("change", (e) => {
      saveGuardCfg({ gearMaxTier: Math.max(1, Math.min(4, Math.floor(Number(e.target.value) || 3))) });
      renderPanel();
    });
    panelEl.querySelector("#rm-guard-trim-kafra")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      if ((acc.kafra || 0) <= guardCfg.kafraCap) return;
      snapshotBeforeEdit();
      acc.kafra = guardCfg.kafraCap;
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("裁切卡普拉", `已將卡普拉點數裁切至封頂上限 ${fmtNum(guardCfg.kafraCap)}。`);
    });
    panelEl.querySelector("#rm-guard-trim-dust")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      if ((acc.dust || 0) <= guardCfg.dustCap) return;
      snapshotBeforeEdit();
      acc.dust = guardCfg.dustCap;
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload("裁切粉塵", `已將粉塵 (Dust) 裁切至封頂上限 ${fmtNum(guardCfg.dustCap)}。`);
    });
    panelEl.querySelector("#rm-guard-add-rule")?.addEventListener("click", () => {
      const next = [...guardCfg.keepRules, normalizeGuardRule({
        id: "rule_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 5),
        enabled: true,
        target: "all",
        minTier: 4,
        minQuality: 3,
        stats: ["int", "dex"],
      }, guardCfg.keepRules.length)];
      saveGuardCfg({ keepRules: next });
      renderPanel();
    });
    panelEl.querySelectorAll("[data-rule-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.dataset.ruleDel;
        saveGuardCfg({ keepRules: guardCfg.keepRules.filter((r) => r.id !== rid) });
        renderPanel();
      });
    });
    const mutateRule = (rid, fn) => {
      const next = guardCfg.keepRules.map((r) => (r.id === rid ? fn({ ...r, stats: [...r.stats] }) : r));
      saveGuardCfg({ keepRules: next });
      renderPanel();
    };
    panelEl.querySelectorAll("[data-rule-en]").forEach((chk) => {
      chk.addEventListener("change", () => mutateRule(chk.dataset.ruleEn, (r) => ({ ...r, enabled: chk.checked })));
    });
    panelEl.querySelectorAll("[data-rule-target]").forEach((sel) => {
      sel.addEventListener("change", () => mutateRule(sel.dataset.ruleTarget, (r) => ({ ...r, target: sel.value })));
    });
    panelEl.querySelectorAll("[data-rule-tier]").forEach((sel) => {
      sel.addEventListener("change", () => mutateRule(sel.dataset.ruleTier, (r) => ({ ...r, minTier: Number(sel.value) || 1 })));
    });
    panelEl.querySelectorAll("[data-rule-qual]").forEach((sel) => {
      sel.addEventListener("change", () => mutateRule(sel.dataset.ruleQual, (r) => ({ ...r, minQuality: Number(sel.value) || 0 })));
    });
    panelEl.querySelectorAll("[data-rule-stat]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const [rid, sk] = (chk.dataset.ruleStat || "").split(":");
        if (!rid || !sk) return;
        mutateRule(rid, (r) => {
          const set = new Set(r.stats);
          if (chk.checked) set.add(sk);
          else set.delete(sk);
          return { ...r, stats: STAT_KEYS.filter((k) => set.has(k)) };
        });
      });
    });

    const runBatchGearCleanup = (sellMode) => {
      const chars = readJson(CHARS_KEY, []);
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      if (!Array.isArray(acc.inventory) || !acc.inventory.length) return;
      const eqMap = getEquippedUidMap(Array.isArray(chars) ? chars : []);
      const kept = [];
      let removed = 0;
      let earnedKafra = 0;
      const cosAdd = [];
      const cosTable = globalThis.__RO_MOD_BRIDGE?.cosmetics || null;
      for (const it of acc.inventory) {
        const v = evaluateGearAgainstGuard(it, eqMap, guardCfg);
        if (v.remove) {
          removed += 1;
          if (sellMode) earnedKafra += estimateGearSellPrice(it);
          if (guardCfg.gearAutoCollectCos && cosTable && cosTable[it.itemId]?.collection) {
            cosAdd.push(Number(it.itemId));
          }
        } else {
          kept.push(it);
        }
      }
      if (removed <= 0) return;
      snapshotBeforeEdit();
      acc.inventory = kept;
      if (sellMode && earnedKafra > 0) {
        const prevK = Math.max(0, Math.floor(Number(acc.kafra) || 0));
        let nextK = prevK + earnedKafra;
        if (guardCfg.kafraCapEnabled) {
          const effCap = Math.max(guardCfg.kafraCap, prevK);
          nextK = Math.min(nextK, effCap);
        }
        acc.kafra = nextK;
      }
      writeSaveJson(ACCOUNT_KEY, acc);
      if (cosAdd.length) {
        const cos = readJson(COS_KEY, { owned: [], worn: {} });
        const owned = new Set(Array.isArray(cos && cos.owned) ? cos.owned.map(Number).filter(Number.isInteger) : []);
        let addedCos = 0;
        for (const id of cosAdd) {
          if (Number.isInteger(id) && !owned.has(id)) { owned.add(id); addedCos += 1; }
        }
        if (addedCos > 0) {
          writeSaveJson(COS_KEY, { owned: [...owned].sort((a, b) => a - b), worn: (cos && cos.worn && typeof cos.worn === "object") ? cos.worn : {} });
        }
      }
      markPendingReload(
        sellMode ? "批次賣出裝備" : "批次刪除裝備",
        `已依規則${sellMode ? "賣出" : "刪除"} ${fmtNum(removed)} 件裸裝（保留 ${fmtNum(kept.length)} 件${sellMode ? `，卡普拉結算為 ${fmtNum(acc.kafra)}` : ""}），可隨時還原備份。`
      );
    };
    panelEl.querySelector("#rm-guard-batch-gear-sell")?.addEventListener("click", () => runBatchGearCleanup(true));
    panelEl.querySelector("#rm-guard-batch-gear-del")?.addEventListener("click", () => runBatchGearCleanup(false));

    panelEl.querySelector("#rm-guard-card-scope")?.addEventListener("change", (e) => {
      guardCardSplitScope = e.target.value === "rare" || e.target.value === "normal" ? e.target.value : "all";
      renderPanel();
    });
    panelEl.querySelector("#rm-guard-card-keep")?.addEventListener("change", (e) => {
      guardCardSplitKeep = Math.floor(clampNum(e.target.value, 0, 999, 4));
      renderPanel();
    });
    const runBatchCardSplit = (sellMode) => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      acc.cards = { ...(acc.cards || {}) };
      let types = 0;
      let removed = 0;
      let earnedKafra = 0;
      for (const [cidStr, rawVal] of Object.entries(acc.cards)) {
        const cid = Number(cidStr);
        const cnt = Math.max(0, Math.floor(Number(rawVal) || 0));
        const isRare = CLOUD_RARE_CARDS.has(cid);
        if (guardCardSplitScope === "rare" && !isRare) continue;
        if (guardCardSplitScope === "normal" && isRare) continue;
        if (cnt > guardCardSplitKeep) {
          const diff = cnt - guardCardSplitKeep;
          types += 1;
          removed += diff;
          if (sellMode) earnedKafra += diff * estimateCardSellPrice(cid);
          if (guardCardSplitKeep > 0) acc.cards[cidStr] = guardCardSplitKeep;
          else delete acc.cards[cidStr];
        }
      }
      if (removed <= 0) return;
      snapshotBeforeEdit();
      if (sellMode && earnedKafra > 0) {
        const prevK = Math.max(0, Math.floor(Number(acc.kafra) || 0));
        let nextK = prevK + earnedKafra;
        if (guardCfg.kafraCapEnabled) {
          const effCap = Math.max(guardCfg.kafraCap, prevK);
          nextK = Math.min(nextK, effCap);
        }
        acc.kafra = nextK;
      }
      pendingCardEdits.clear();
      writeSaveJson(ACCOUNT_KEY, acc);
      markPendingReload(
        sellMode ? "拆分賣出卡片" : "拆分刪除卡片",
        `已將 ${types} 種卡片各保留 ${guardCardSplitKeep} 張，${sellMode ? "賣出" : "刪除"}多餘 ${fmtNum(removed)} 張${sellMode ? `（卡普拉結算為 ${fmtNum(acc.kafra)}）` : ""}。`
      );
    };
    panelEl.querySelector("#rm-guard-split-card-sell")?.addEventListener("click", () => runBatchCardSplit(true));
    panelEl.querySelector("#rm-guard-split-card-del")?.addEventListener("click", () => runBatchCardSplit(false));
    const fileInp = panelEl.querySelector("#rm-import-file");
    panelEl.querySelector("#rm-import-json")?.addEventListener("click", () => fileInp?.click());
    fileInp?.addEventListener("change", async () => {
      const f = fileInp.files && fileInp.files[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        if (!parsed || parsed.format !== "ro-survivors-save" || !parsed.data) {
          setStatus("檔案格式不符，請選擇正確的 ro-survivors 存檔 JSON。");
          return;
        }
        snapshotBeforeEdit();
        const pref = getSavePrefix();
        const store = getProgressStore();
        const nextKeys = new Set(Object.keys(parsed.data));
        const cur = [];
        for (const k of listProgressStoreKeys()) {
          if (!k) continue;
          if (pref && !k.startsWith(pref)) continue;
          const rawKey = pref ? k.slice(pref.length) : k;
          if (isGameProgressKey(rawKey)) cur.push({ full: k, raw: rawKey });
        }
        for (const item of cur) if (!nextKeys.has(item.raw)) store.removeItem(item.full);
        for (const [k, v] of Object.entries(parsed.data)) {
          if (isGameProgressKey(k)) writeSaveJson(k, v);
        }
        await flushProgressStore();
        const hasMod = !!(parsed.modSettings && applyModSettings(parsed.modSettings));
        setStatus(hasMod ? "存檔與選卡／掛機設定已全部匯入，重新整理中…" : "存檔匯入成功，重新整理中…");
        setTimeout(() => location.reload(), 400);
      } catch (err) {
        setStatus("匯入失敗：" + (err && err.message ? err.message : String(err)));
      }
    });
    panelEl.querySelector("#rm-export-mod")?.addEventListener("click", () => {
      const payload = {
        format: "ro-survivors-mod-settings",
        version: 1,
        exportedAt: new Date().toISOString(),
        modSettings: collectModSettings(),
      };
      const stamp = payload.exportedAt.replace(/[:.]/g, "-");
      downloadJson(payload, "ro-survivors-mod-settings-" + stamp + ".json");
      setStatus("已下載選卡／掛機／金手指設定檔（不含角色存檔）。");
    });
    const modFileInp = panelEl.querySelector("#rm-import-mod-file");
    panelEl.querySelector("#rm-import-mod")?.addEventListener("click", () => modFileInp?.click());
    modFileInp?.addEventListener("change", async () => {
      const f = modFileInp.files && modFileInp.files[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        const modObj = parsed && (parsed.format === "ro-survivors-mod-settings" || parsed.format === "ro-survivors-save")
          ? parsed.modSettings
          : null;
        if (!modObj || !applyModSettings(modObj)) {
          setStatus("檔案中找不到面板設定資料，請確認選擇正確的設定或新版完整存檔 JSON。");
          return;
        }
        setStatus("已即時套用選卡／掛機／金手指設定（角色存檔未更動，免重整）。");
      } catch (err) {
        setStatus("設定匯入失敗：" + (err && err.message ? err.message : String(err)));
      }
    });
    panelEl.querySelectorAll("[data-fab-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        api.set({ fabMode: btn.dataset.fabMode });
        syncFabVisibility();
        setStatus("已更新浮動「MOD」按鈕顯示模式。");
      });
    });
    panelEl.querySelectorAll("[data-pad-hotkey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        api.set({ padHotkey: btn.dataset.padHotkey });
        padState.hasConnectedPad = hasAnyConnectedGamepad();
        scheduleGamepadPoll(false);
        setStatus("已即時更新 Xbox 搖桿呼叫熱鍵。");
      });
    });
    panelEl.querySelector("#rm-restore-snap")?.addEventListener("click", async () => {
      if (restoreLastSnapshot()) {
        await flushProgressStore();
        setStatus("已還原修改前的存檔備份，重新整理中…");
        setTimeout(() => location.reload(), 400);
      }
    });
  }

  let fabEl = null;

  function isTouchDevice() {
    try {
      if (typeof window === "undefined") return false;
      if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return true;
      return (navigator.maxTouchPoints || 0) > 0;
    } catch {
      return false;
    }
  }

  function shouldShowFab() {
    if (cfg.fabMode === "show") return true;
    if (cfg.fabMode === "hide") return false;
    return isTouchDevice();
  }

  function applyFabPos(left, top) {
    if (!fabEl) return;
    const w = fabEl.offsetWidth || 48;
    const h = fabEl.offsetHeight || 30;
    const cl = Math.max(4, Math.min(window.innerWidth - w - 4, left));
    const ct = Math.max(4, Math.min(window.innerHeight - h - 4, top));
    fabEl.style.left = cl + "px";
    fabEl.style.top = ct + "px";
    fabEl.style.right = "auto";
    return { left: cl, top: ct };
  }

  function updateFabVisual() {
    if (!fabEl) return;
    fabEl.classList.toggle("open", !!(panelEl && !panelEl.hidden));
    fabEl.classList.toggle("farming", !!farmRuntime.running);
  }

  function syncFabVisibility() {
    if (!document.body) return;
    if (!shouldShowFab()) {
      if (fabEl) fabEl.hidden = true;
      return;
    }
    ensureFab();
    fabEl.hidden = false;
    updateFabVisual();
  }

  function ensureFab() {
    if (fabEl || !document.body) return fabEl;
    ensureStyles();
    fabEl = document.createElement("button");
    fabEl.type = "button";
    fabEl.id = "rm-fab";
    fabEl.title = "開啟／關閉修改面板（可拖曳移動）";
    fabEl.innerHTML = `<span class="rm-fab-dot"></span><span>MOD</span>`;
    ["mousedown", "pointerdown", "touchstart"].forEach((ev) => {
      fabEl.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
    });

    let fabDrag = null;
    const startDrag = (cx, cy) => {
      const rect = fabEl.getBoundingClientRect();
      fabDrag = { sx: cx, sy: cy, sl: rect.left, st: rect.top, moved: false };
    };
    const moveDrag = (cx, cy) => {
      if (!fabDrag) return;
      const dx = cx - fabDrag.sx;
      const dy = cy - fabDrag.sy;
      if (!fabDrag.moved && Math.hypot(dx, dy) > 6) fabDrag.moved = true;
      if (fabDrag.moved) applyFabPos(fabDrag.sl + dx, fabDrag.st + dy);
    };
    const endDrag = () => {
      if (!fabDrag) return;
      const wasMoved = fabDrag.moved;
      fabDrag = null;
      if (wasMoved) {
        const rect = fabEl.getBoundingClientRect();
        try { localStorage.setItem(FAB_POS_KEY, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) })); } catch {}
      } else {
        togglePanel();
      }
    };

    fabEl.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      try { fabEl.setPointerCapture(e.pointerId); } catch {}
      startDrag(e.clientX, e.clientY);
    });
    fabEl.addEventListener("pointermove", (e) => {
      if (!fabDrag) return;
      moveDrag(e.clientX, e.clientY);
    });
    fabEl.addEventListener("pointerup", () => endDrag());
    fabEl.addEventListener("pointercancel", () => { fabDrag = null; });

    document.body.appendChild(fabEl);
    const savedPos = readJson(FAB_POS_KEY, null);
    if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
      applyFabPos(savedPos.left, savedPos.top);
    }
    updateFabVisual();
    return fabEl;
  }

  const PANEL_TAB_IDS = ["live", "auto", "farm", "char", "gear", "spawn", "acc", "transfer"];
  const padState = {
    active: false,
    adjusting: false,
    focusedEl: null,
    focusKey: "",
    focusIdx: 0,
    blockUntil: 0,
    lastToggleAt: 0,
    prevCombo: false,
    prevBtns: new Uint8Array(20),
    curBtns: new Uint8Array(20),
    repeatDir: "",
    repeatAt: 0,
    triggerRepeatDir: 0,
    triggerRepeatAt: 0,
    pollTimer: 0,
    hasConnectedPad: false,
  };

  function isGamepadBlocked() {
    if (panelEl && !panelEl.hidden) return true;
    return performance.now() < padState.blockUntil;
  }

  function getPadFocusables() {
    if (!panelEl || panelEl.hidden) return [];
    const body = panelEl.querySelector(".rm-body");
    if (!body) return [];
    const nodes = body.querySelectorAll("button, input:not([type=hidden]), select");
    const out = [];
    for (const el of nodes) {
      if (el.disabled || el.hidden) continue;
      if (el.offsetParent === null) continue;
      out.push(el);
    }
    return out;
  }

  function padKeyForEl(el) {
    if (!el) return "";
    if (el.id) return "#" + el.id;
    const ds = el.dataset;
    if (ds) {
      const keys = Object.keys(ds).sort();
      if (keys.length) return el.tagName + ":" + keys.map((k) => k + "=" + ds[k]).join("&");
    }
    return "";
  }

  function padVisualHost(el) {
    if (!el) return null;
    if (el.tagName === "INPUT" && el.type === "checkbox") {
      const lbl = el.closest("label");
      if (lbl) return lbl;
    }
    return el;
  }

  function clearPadFocusClasses() {
    if (!panelEl) return;
    panelEl.querySelectorAll(".rm-pad-focus, .rm-pad-adjust").forEach((n) => {
      n.classList.remove("rm-pad-focus", "rm-pad-adjust");
    });
  }

  function setPadFocus(el, scrollInto = true) {
    clearPadFocusClasses();
    padState.focusedEl = el || null;
    if (!el) {
      padState.adjusting = false;
      renderPadBar();
      return;
    }
    const list = getPadFocusables();
    const idx = list.indexOf(el);
    padState.focusIdx = idx >= 0 ? idx : 0;
    padState.focusKey = padKeyForEl(el);
    const host = padVisualHost(el);
    if (host) {
      host.classList.add("rm-pad-focus");
      if (padState.adjusting) host.classList.add("rm-pad-adjust");
      if (scrollInto && typeof host.scrollIntoView === "function") {
        try { host.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch {}
      }
    }
    renderPadBar();
  }

  function restorePadFocus(resetToTop) {
    const list = getPadFocusables();
    if (!list.length) {
      setPadFocus(null, false);
      return;
    }
    if (resetToTop) {
      padState.adjusting = false;
      setPadFocus(list[0], false);
      return;
    }
    let found = null;
    if (padState.focusKey) {
      found = list.find((el) => padKeyForEl(el) === padState.focusKey) || null;
    }
    if (!found) {
      found = list[Math.max(0, Math.min(list.length - 1, padState.focusIdx))] || list[0];
    }
    padState.adjusting = false;
    setPadFocus(found, false);
  }

  function renderPadBar() {
    if (!panelEl) return;
    const bar = panelEl.querySelector("#rm-pad-bar");
    if (!bar) return;
    bar.classList.toggle("show", !!padState.active);
    if (!padState.active) return;
    const k = (btn, txt) => `<span><span class="rm-pad-k">${btn}</span>${txt}</span>`;
    const el = padState.focusedEl;
    if (padState.adjusting && el) {
      if (el.tagName === "SELECT") {
        bar.innerHTML = [k("方向鍵", "切換選項"), k("A / B", "完成調整")].join("");
        return;
      }
      if (el.tagName === "INPUT" && el.type === "number") {
        bar.innerHTML = [k("左 / 右", "微調"), k("LT / RT", "大步加減"), k("A / B", "套用並完成")].join("");
        return;
      }
    }
    const items = [
      k("LB / RB", "換分頁"),
      k("方向鍵", "移動"),
      k("A", el && (el.tagName === "SELECT" || (el.tagName === "INPUT" && el.type === "number")) ? "進入調整" : "確認"),
      k("B", "關閉"),
      k("右搖桿", "捲動"),
    ];
    if (pendingReloadCount > 0) items.push(k("Y", "立即重整套用"));
    else if (activeTab === "farm") items.push(k("Y", farmRuntime.running ? "停止掛機" : "開始掛機"));
    bar.innerHTML = items.join("");
  }

  function movePadFocus(dir) {
    const list = getPadFocusables();
    if (!list.length) return;
    const cur = padState.focusedEl && list.includes(padState.focusedEl) ? padState.focusedEl : null;
    if (!cur) {
      setPadFocus(list[0], true);
      return;
    }
    const curIdx = list.indexOf(cur);
    const curRect = padVisualHost(cur).getBoundingClientRect();
    const cx = curRect.left + curRect.width / 2;
    const cy = curRect.top + curRect.height / 2;

    if (dir === "left" || dir === "right") {
      // 同列優先左右移動，找不到則按順序前後移動
      let best = null;
      let bestDist = Infinity;
      for (const el of list) {
        if (el === cur) continue;
        const r = padVisualHost(el).getBoundingClientRect();
        const ex = r.left + r.width / 2;
        const ey = r.top + r.height / 2;
        if (Math.abs(ey - cy) > 24) continue;
        const dx = dir === "right" ? ex - cx : cx - ex;
        if (dx <= 4) continue;
        if (dx < bestDist) {
          bestDist = dx;
          best = el;
        }
      }
      if (best) {
        setPadFocus(best, true);
      } else {
        const nextIdx = dir === "right" ? Math.min(list.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
        setPadFocus(list[nextIdx], true);
      }
      return;
    }

    // 上／下：2D 空間尋找上一排或下一排最近元件
    let best = null;
    let bestScore = Infinity;
    for (const el of list) {
      if (el === cur) continue;
      const r = padVisualHost(el).getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const dy = dir === "down" ? ey - cy : cy - ey;
      if (dy <= 10) continue;
      const score = dy * 2.4 + Math.abs(ex - cx);
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }
    if (best) {
      setPadFocus(best, true);
    } else {
      const nextIdx = dir === "down" ? Math.min(list.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
      setPadFocus(list[nextIdx], true);
    }
  }

  function stepPadAdjust(delta, big) {
    const el = padState.focusedEl;
    if (!el) return;
    if (el.tagName === "SELECT") {
      const len = el.options ? el.options.length : 0;
      if (!len) return;
      const step = big ? 5 : 1;
      const next = Math.max(0, Math.min(len - 1, el.selectedIndex + delta * step));
      if (next !== el.selectedIndex) {
        el.selectedIndex = next;
        el.dispatchEvent(new Event("change", { bubbles: true }));
        // 若 change 觸發 renderPanel()，重新鎖定同一 select 並維持調整狀態
        const list = getPadFocusables();
        const same = padState.focusKey ? list.find((n) => padKeyForEl(n) === padState.focusKey) : null;
        if (same && same.tagName === "SELECT") {
          padState.adjusting = true;
          setPadFocus(same, true);
        }
      }
      return;
    }
    if (el.tagName === "INPUT" && el.type === "number") {
      const stepAttr = Number(el.step);
      const baseStep = Number.isFinite(stepAttr) && stepAttr > 0 ? stepAttr : 1;
      const inc = baseStep * (big ? 10 : 1) * delta;
      const cur = Number(el.value);
      let next = (Number.isFinite(cur) ? cur : 0) + inc;
      const minAttr = el.min !== "" ? Number(el.min) : -Infinity;
      const maxAttr = el.max !== "" ? Number(el.max) : Infinity;
      if (Number.isFinite(minAttr)) next = Math.max(minAttr, next);
      if (Number.isFinite(maxAttr)) next = Math.min(maxAttr, next);
      const decimals = String(baseStep).includes(".") ? String(baseStep).split(".")[1].length : 0;
      el.value = decimals > 0 ? Number(next.toFixed(decimals)).toString() : String(Math.round(next));
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  function exitPadAdjust(commit) {
    const el = padState.focusedEl;
    padState.adjusting = false;
    if (commit && el && el.tagName === "INPUT" && el.type === "number") {
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (el && el.isConnected) setPadFocus(el, false);
    else restorePadFocus(false);
  }

  function handlePadScroll(ry) {
    if (!panelEl || panelEl.hidden) return;
    const speed = ry * 14;
    const el = padState.focusedEl;
    const inner = el ? el.closest("[data-scroll-id]") : null;
    if (inner && inner.scrollHeight > inner.clientHeight + 2) {
      const before = inner.scrollTop;
      inner.scrollTop += speed;
      if (Math.abs(inner.scrollTop - before) > 0.5) return;
    }
    const body = panelEl.querySelector(".rm-body");
    if (body) body.scrollTop += speed;
  }

  function pickActiveGamepad() {
    if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return null;
    const pads = navigator.getGamepads();
    if (!pads) return null;
    let fallback = null;
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (!p || !p.connected || !p.buttons || p.buttons.length < 12) continue;
      if (p.mapping === "standard") return p;
      if (!fallback) fallback = p;
    }
    return fallback;
  }

  function hasAnyConnectedGamepad() {
    if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return false;
    try {
      const pads = navigator.getGamepads();
      if (!pads) return false;
      for (let i = 0; i < pads.length; i++) {
        const p = pads[i];
        if (p && p.connected && p.buttons && p.buttons.length >= 12) return true;
      }
    } catch {}
    return false;
  }

  function getDesiredGamepadPollInterval() {
    if (typeof document !== "undefined" && document.hidden) return 0;
    if (!padState.hasConnectedPad) return 0;
    const panelOpen = !!(panelEl && !panelEl.hidden);
    if (panelOpen) return 33;
    if (gwRuntime.inWar && farmCfg.gwHotkeys) return 33;
    if (cfg.padHotkey === "off") return 0;
    return 150;
  }

  function scheduleGamepadPoll(immediate) {
    if (padState.pollTimer) {
      clearTimeout(padState.pollTimer);
      padState.pollTimer = 0;
    }
    const interval = getDesiredGamepadPollInterval();
    if (interval <= 0) {
      padState.prevCombo = false;
      padState.prevBtns.fill(0);
      return;
    }
    padState.pollTimer = window.setTimeout(pollGamepadStep, immediate ? 0 : interval);
  }

  function pollGamepadStep() {
    padState.pollTimer = 0;
    if (getDesiredGamepadPollInterval() <= 0) {
      padState.prevCombo = false;
      padState.prevBtns.fill(0);
      return;
    }
    try {
      const gp = pickActiveGamepad();
      if (!gp) {
        padState.hasConnectedPad = false;
        padState.prevCombo = false;
        padState.prevBtns.fill(0);
        return;
      }
      const now = performance.now();
      const isDown = (idx) => !!(gp.buttons[idx] && (gp.buttons[idx].pressed || gp.buttons[idx].value > 0.55));
      const curBtns = padState.curBtns;
      curBtns.fill(0);
      for (let i = 0; i < Math.min(20, gp.buttons.length); i++) curBtns[i] = isDown(i) ? 1 : 0;
      const just = (idx) => curBtns[idx] === 1 && padState.prevBtns[idx] === 0;

      // 1. 檢查呼叫／關閉熱鍵
      let comboDown = false;
      if (cfg.padHotkey === "l3r3") comboDown = curBtns[10] === 1 && curBtns[11] === 1;
      else if (cfg.padHotkey === "lbview") comboDown = curBtns[4] === 1 && curBtns[8] === 1;

      if (comboDown && !padState.prevCombo && now - padState.lastToggleAt > 380) {
        padState.lastToggleAt = now;
        padState.prevCombo = true;
        padState.prevBtns.set(curBtns);
        const willShow = !panelEl || panelEl.hidden;
        padState.active = true;
        padState.adjusting = false;
        togglePanel(willShow);
        if (willShow) {
          restorePadFocus(true);
        } else {
          padState.blockUntil = now + 260;
        }
        return;
      }
      padState.prevCombo = comboDown;

      // 面板未開啟時：若在公會戰戰場內，提供 Xbox 搖桿專用鎖定／戰況／輔助小視窗快捷操作
      if (!panelEl || panelEl.hidden) {
        if (document.getElementById("guild-war-hud") && farmCfg.gwHotkeys && !isGwOverlayBlocking()) {
          const glx = (gp.axes && gp.axes[0]) || 0;
          const gly = (gp.axes && gp.axes[1]) || 0;
          if (Math.abs(glx) > 0.25 || Math.abs(gly) > 0.25) {
            gwRuntime.manualUntil = now + 1500;
          }
          if (just(0)) {
            lockGuildWarMetal();
          } else if (just(2)) {
            cycleGuildWarEnemy();
          } else if (just(1)) {
            unlockGuildWarTarget();
          } else if (just(3)) {
            // Y 鍵開關公會戰戰況，並攔截原版手把派發的合成 c 鍵避免同時彈出 #run-stats
            gwRuntime.suppressCKeyUntil = now + 240;
            const ranksBtn = document.querySelector("#guild-war-hud .war-ranks");
            if (ranksBtn) ranksBtn.click();
          } else if (just(8) && !curBtns[4]) {
            toggleGwAssistHud();
          }
        }
        padState.prevBtns.set(curBtns);
        return;
      }

      // 偵測到任何搖桿輸入時自動啟用搖桿焦點與底部提示列
      const lx = (gp.axes && gp.axes[0]) || 0;
      const ly = (gp.axes && gp.axes[1]) || 0;
      const ry = (gp.axes && gp.axes[3]) || 0;
      const anyBtn = curBtns.some((v) => v === 1);
      if (!padState.active && (anyBtn || Math.abs(lx) > 0.45 || Math.abs(ly) > 0.45 || Math.abs(ry) > 0.25)) {
        padState.active = true;
        restorePadFocus(false);
      }

      // 2. 右蘑菇頭捲動
      if (Math.abs(ry) > 0.22) {
        handlePadScroll(ry);
      }

      // 3. 方向鍵／左蘑菇頭（支援連發）
      let dir = "";
      if (curBtns[12] || ly < -0.5) dir = "up";
      else if (curBtns[13] || ly > 0.5) dir = "down";
      else if (curBtns[14] || lx < -0.5) dir = "left";
      else if (curBtns[15] || lx > 0.5) dir = "right";

      if (dir) {
        const fire = dir !== padState.repeatDir || now >= padState.repeatAt;
        if (fire) {
          padState.repeatAt = dir !== padState.repeatDir ? now + 320 : now + 105;
          padState.repeatDir = dir;
          if (padState.adjusting) {
            if (dir === "left" || dir === "up") stepPadAdjust(-1, false);
            else stepPadAdjust(1, false);
          } else {
            movePadFocus(dir);
          }
        }
      } else {
        padState.repeatDir = "";
        padState.repeatAt = 0;
      }

      // 4. 調整模式下的 LT / RT 大步加減（支援連發）
      if (padState.adjusting) {
        const trigDir = curBtns[7] ? 1 : (curBtns[6] ? -1 : 0);
        if (trigDir !== 0) {
          if (trigDir !== padState.triggerRepeatDir || now >= padState.triggerRepeatAt) {
            padState.triggerRepeatAt = trigDir !== padState.triggerRepeatDir ? now + 280 : now + 95;
            padState.triggerRepeatDir = trigDir;
            stepPadAdjust(trigDir, true);
          }
        } else {
          padState.triggerRepeatDir = 0;
          padState.triggerRepeatAt = 0;
        }
        if (just(0) || just(1)) {
          exitPadAdjust(true);
        }
        padState.prevBtns.set(curBtns);
        return;
      }

      // 5. 一般模式按鍵：LB / RB 換頁、A 確認、B 關閉、Y 快捷
      if (just(4) || just(5)) {
        const step = just(5) ? 1 : -1;
        const curIdx = PANEL_TAB_IDS.indexOf(activeTab);
        const nextIdx = (curIdx + step + PANEL_TAB_IDS.length) % PANEL_TAB_IDS.length;
        activeTab = PANEL_TAB_IDS[nextIdx];
        statusMsg = "";
        padState.adjusting = false;
        padState.focusKey = "";
        padState.focusIdx = 0;
        renderPanel({ resetScroll: true });
      } else if (just(0)) {
        const el = padState.focusedEl && padState.focusedEl.isConnected ? padState.focusedEl : getPadFocusables()[0];
        if (el) {
          if (el.tagName === "SELECT" || (el.tagName === "INPUT" && el.type === "number")) {
            padState.adjusting = true;
            setPadFocus(el, true);
          } else {
            el.click();
          }
        }
      } else if (just(1)) {
        padState.blockUntil = now + 260;
        togglePanel(false);
      } else if (just(3)) {
        const reloadBtn = panelEl.querySelector("#rm-reload-now");
        if (reloadBtn) {
          reloadBtn.click();
        } else if (activeTab === "farm") {
          const farmBtn = panelEl.querySelector("#rm-farm-stop") || panelEl.querySelector("#rm-farm-start");
          if (farmBtn) farmBtn.click();
        }
      }

      padState.prevBtns.set(curBtns);
    } finally {
      scheduleGamepadPoll(false);
    }
  }

  function ensurePanel() {
    if (panelEl) return panelEl;
    ensureStyles();
    panelEl = document.createElement("div");
    panelEl.id = "ro-local-mod";
    panelEl.hidden = true;
    ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "touchstart", "wheel"].forEach((ev) => {
      panelEl.addEventListener(ev, (e) => {
        if (ev === "keydown" && (e.key === "F9" || e.key === "Escape")) return;
        e.stopPropagation();
        if (ev === "mousedown" && padState.adjusting) {
          padState.adjusting = false;
          renderPadBar();
        }
      }, ev === "touchstart" ? { passive: true } : undefined);
    });
    document.body.appendChild(panelEl);
    return panelEl;
  }

  function togglePanel(force) {
    if (!document.body) return;
    const el = ensurePanel();
    const show = typeof force === "boolean" ? force : el.hidden;
    el.hidden = !show;
    if (show) {
      statusMsg = "";
      syncSelectedCharToLoggedIn();
      renderPanel();
    } else {
      padState.adjusting = false;
      padState.blockUntil = Math.max(padState.blockUntil, performance.now() + 220);
    }
    updateFabVisual();
    if (show) padState.hasConnectedPad = hasAnyConnectedGamepad();
    scheduleGamepadPoll(show);
  }

  if (typeof window !== "undefined") {
    padState.hasConnectedPad = hasAnyConnectedGamepad();
    scheduleGamepadPoll(false);
    window.addEventListener("gamepadconnected", () => {
      padState.hasConnectedPad = true;
      scheduleGamepadPoll(true);
    });
    window.addEventListener("gamepaddisconnected", () => {
      padState.hasConnectedPad = hasAnyConnectedGamepad();
      scheduleGamepadPoll(false);
    });
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          if (padState.pollTimer) {
            clearTimeout(padState.pollTimer);
            padState.pollTimer = 0;
          }
        } else {
          padState.hasConnectedPad = hasAnyConnectedGamepad();
          scheduleGamepadPoll(false);
        }
      });
    }
  }

  // 手機／平板三指輕點備援手勢（即使隱藏浮動按鈕也能叫出面板）
  let triTapAt = 0;
  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 3) {
      const now = Date.now();
      if (now - triTapAt > 450) {
        triTapAt = now;
        togglePanel();
      }
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (fabEl && !fabEl.hidden) {
      const rect = fabEl.getBoundingClientRect();
      applyFabPos(rect.left, rect.top);
    }
  });

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      window.addEventListener("DOMContentLoaded", () => syncFabVisibility());
    } else {
      syncFabVisibility();
    }
  }

  // ---------- 即時傷害監控小視窗（DPS Meter）＋ 歷史戰報與兩場對比 ----------
  const dpsRecordedGames = new WeakSet();
  const dpsTracker = {
    game: null,
    recent: new Map(),      // skillId -> [{ sec, dmg }]
    bossTotal: new Map(),   // skillId -> number
    bossSince: new Map(),   // skillId -> gameTime
    bossRecent: new Map(),  // skillId -> [{ sec, dmg }]
    bossParts: new Map(),   // skillId -> Map<part, number>
  };
  const dpsUi = {
    el: null,
    visible: false,
    minimized: false,
    view: "live",           // "live" | "history"
    scope: "all",           // "all" | "boss"
    metric: "eff",          // "eff" | "avg" | "recent" | "total"
    expandedSkill: "",
    expandedReportId: "",
    compareA: "",
    compareB: "",
    timer: 0,
    drag: null,
    clearArmedUntil: 0,
  };

  function ensureDpsTrackerGame(g) {
    if (!g || typeof g !== "object") return;
    if (dpsTracker.game !== g) {
      dpsTracker.game = g;
      dpsTracker.recent = new Map();
      dpsTracker.bossTotal = new Map();
      dpsTracker.bossSince = new Map();
      dpsTracker.bossRecent = new Map();
      dpsTracker.bossParts = new Map();
      if (cfg.showDpsHud && !dpsUi.visible) {
        toggleDpsHud(true);
      }
    }
  }

  function pushBucket(map, src, sec, dmg) {
    let arr = map.get(src);
    if (!arr) { arr = []; map.set(src, arr); }
    const last = arr.length ? arr[arr.length - 1] : null;
    if (last && last.sec === sec) last.dmg += dmg;
    else arr.push({ sec, dmg });
    const minSec = sec - 6;
    while (arr.length && arr[0].sec < minSec) arr.shift();
  }

  function sumRecent5s(map, src, curSec) {
    const arr = map.get(src);
    if (!arr || !arr.length) return 0;
    const minSec = curSec - 4;
    let s = 0;
    for (let i = arr.length - 1; i >= 0; i--) {
      if (arr[i].sec < minSec) break;
      s += arr[i].dmg;
    }
    return s / 5;
  }

  function onDamageLog(g, src, part, dmg) {
    try {
      if (!g || !(dmg > 0)) return;
      ensureDpsTrackerGame(g);
      const key = src || "otros";
      const sec = Math.floor(Number(g.time) || 0);
      pushBucket(dpsTracker.recent, key, sec, dmg);
    } catch {}
  }

  function onBossDamage(g, src, part, mainDmg, provDmg) {
    try {
      if (!g) return;
      ensureDpsTrackerGame(g);
      const t = Number(g.time) || 0;
      const sec = Math.floor(t);
      const addOne = (k, pName, val) => {
        if (!(val > 0)) return;
        const key = k || "otros";
        if (!dpsTracker.bossSince.has(key)) dpsTracker.bossSince.set(key, t);
        dpsTracker.bossTotal.set(key, (dpsTracker.bossTotal.get(key) || 0) + val);
        pushBucket(dpsTracker.bossRecent, key, sec, val);
        let pm = dpsTracker.bossParts.get(key);
        if (!pm) { pm = new Map(); dpsTracker.bossParts.set(key, pm); }
        pm.set(pName, (pm.get(pName) || 0) + val);
      };
      addOne(src, part || "Golpe", mainDmg);
      if (provDmg > 0) addOne("provoke", "Golpe", provDmg);
    } catch {}
  }

  function fmtNum(n) {
    const v = Number(n) || 0;
    if (v >= 1e9) return (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return (v / 1e6).toFixed(2) + "M";
    if (v >= 1e4) return (v / 1e3).toFixed(1) + "K";
    return Math.round(v).toLocaleString("en-US");
  }

  function fmtDur(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function getDpsSkillName(id) {
    if (!id || id === "otros") return "其他 / 反擊與觸發";
    if (id === "provoke") return "挑釁（增傷貢獻）";
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (bridge && bridge.skills && bridge.skills[id] && bridge.skills[id].name) return bridge.skills[id].name;
    return String(id);
  }

  function getDpsStageName(stageId) {
    const bridge = globalThis.__RO_MOD_BRIDGE;
    if (stageId === "sograt_desert") return "討伐戰：蘇克拉特沙漠 (皮里恩)";
    if (bridge && stageId === bridge.worldBossStage) return "世界王：蟻穴 (蟻后 Maya)";
    if (bridge && stageId === bridge.arenaId) return "全 MVP 挑戰副本";
    if (bridge && typeof bridge.stageName === "function") {
      try { const n = bridge.stageName(stageId); if (n) return n; } catch {}
    }
    return stageId || "未知副本";
  }

  function buildSkillBoostInfo(g, sid) {
    const tags = [];
    const details = [];
    const w = Array.isArray(g.weapons) ? g.weapons.find((x) => x && x.id === sid) : null;
    let deityLv = 0;
    try {
      if (g.runItems && typeof g.runItems.deityLevel === "function") deityLv = g.runItems.deityLevel(sid) || 0;
    } catch {}
    if (deityLv > 0) tags.push({ cls: "d", text: `神祇 Lv.${deityLv}` });

    if (w) {
      const up = w.up || {};
      const parts = [];
      if (up.targets > 0) parts.push(`+${up.targets}目標`);
      if (up.count > 0) parts.push(`+${up.count}數量`);
      if (up.dmg > 0) parts.push(`+${Math.round(up.dmg * 100)}%傷`);
      if (up.cd > 0) parts.push(`+${Math.round(up.cd * 100)}%急速`);
      if (up.area > 0) parts.push(`+${Math.round(up.area * 100)}%範圍`);
      if (up.duration > 0) parts.push(`+${Math.round(up.duration * 100)}%持續`);
      if (up.pierce > 0) parts.push(`+${up.pierce}穿透`);
      let effN = 0;
      if (Array.isArray(w.effects) && typeof w.effCount === "function") {
        for (const ef of w.effects) {
          try { if (w.effCount(ef.key) > 0) effN++; } catch {}
        }
      }
      if (effN > 0) parts.push(`特效×${effN}`);
      const rank = Math.max(0, (Number(w.rank) || 1) - 1);
      if (rank > 0 || parts.length) {
        tags.push({ cls: "c", text: `升卡×${rank}${parts.length ? "：" + parts.slice(0, 4).join("/") : ""}` });
      }
    }

    const mod = g.loadout && g.loadout.mods ? g.loadout.mods[sid] : null;
    if (mod) {
      const gp = [];
      if (mod.dmg > 0) gp.push(`+${Math.round(mod.dmg * 100)}%傷`);
      if (mod.cd > 0) gp.push(`+${Math.round(mod.cd * 100)}%急速`);
      if (mod.area > 0) gp.push(`+${Math.round(mod.area * 100)}%範圍`);
      if (mod.count > 0) gp.push(`+${mod.count}數量`);
      if (gp.length) tags.push({ cls: "g", text: `裝/寶/天賦 ${gp.join(" ")}` });
    }
    const talList = g.loadout && g.loadout.skillTalents ? g.loadout.skillTalents[sid] : null;
    if (Array.isArray(talList)) {
      for (const item of talList.slice(0, 6)) {
        if (item && item.name) details.push(`${item.name}：${item.text || ""}`);
      }
    }
    return { tags, details, deityLv, rank: w ? Math.max(0, (Number(w.rank) || 1) - 1) : 0 };
  }

  function buildChestSummary(g) {
    const out = [];
    if (!g || !g.runItems || !g.runItems.slots) return out;
    const bridge = globalThis.__RO_MOD_BRIDGE;
    for (const [slot, val] of g.runItems.slots.entries()) {
      if (!val || !val.item) continue;
      const cnt = Array.isArray(val.vals) ? val.vals.length : 1;
      let label = ARTIFACT_LABELS[val.item] ? ARTIFACT_LABELS[val.item].split(" · ")[0] : "";
      if (!label && bridge && bridge.chestItems && bridge.chestItems[val.item]) {
        label = bridge.chestItems[val.item].name || val.item;
      }
      out.push(`${label || val.item}×${cnt}`);
    }
    return out;
  }

  function collectLiveDpsSnapshot(g, scope) {
    if (!g || typeof g !== "object") return null;
    const time = Math.max(0.1, Number(g.time) || 0);
    const curSec = Math.floor(time);
    const isBoss = scope === "boss";
    const rows = [];
    let grandTotal = 0;
    let grandRecent = 0;

    if (isBoss) {
      for (const [sid, total] of dpsTracker.bossTotal.entries()) {
        if (!(total > 0)) continue;
        const since = dpsTracker.bossSince.get(sid) ?? 0;
        const activeSec = Math.max(1, time - since);
        const recent = sumRecent5s(dpsTracker.bossRecent, sid, curSec);
        const pMap = dpsTracker.bossParts.get(sid);
        const parts = pMap ? [...pMap.entries()].map(([k, v]) => ({ part: k, dmg: Math.round(v) })).sort((a, b) => b.dmg - a.dmg) : [];
        let maxHit = 0;
        if (g.dmgMax) {
          for (const [mk, mv] of g.dmgMax.entries()) {
            if (mk.startsWith(sid + "|") && mv > maxHit) maxHit = mv;
          }
        }
        const boost = buildSkillBoostInfo(g, sid);
        grandTotal += total;
        grandRecent += recent;
        rows.push({
          id: sid,
          name: getDpsSkillName(sid),
          total: Math.round(total),
          avgDps: total / time,
          effDps: total / activeSec,
          recentDps: recent,
          maxHit: Math.round(maxHit),
          activeSec: Math.round(activeSec),
          parts,
          tags: boost.tags,
          details: boost.details,
          deityLv: boost.deityLv,
          rank: boost.rank,
        });
      }
    } else if (g.dmgLog && typeof g.dmgLog.entries === "function") {
      for (const [sid, pMap] of g.dmgLog.entries()) {
        let total = 0;
        const parts = [];
        for (const [pk, pv] of pMap.entries()) {
          total += pv;
          parts.push({ part: pk, dmg: Math.round(pv) });
        }
        if (!(total > 0)) continue;
        parts.sort((a, b) => b.dmg - a.dmg);
        const since = (g.dmgSince && g.dmgSince.has(sid)) ? g.dmgSince.get(sid) : 0;
        const activeSec = Math.max(1, time - since);
        const recent = sumRecent5s(dpsTracker.recent, sid, curSec);
        let maxHit = 0;
        if (g.dmgMax) {
          for (const [mk, mv] of g.dmgMax.entries()) {
            if (mk.startsWith(sid + "|") && mv > maxHit) maxHit = mv;
          }
        }
        const boost = buildSkillBoostInfo(g, sid);
        grandTotal += total;
        grandRecent += recent;
        rows.push({
          id: sid,
          name: getDpsSkillName(sid),
          total: Math.round(total),
          avgDps: total / time,
          effDps: total / activeSec,
          recentDps: recent,
          maxHit: Math.round(maxHit),
          activeSec: Math.round(activeSec),
          parts,
          tags: boost.tags,
          details: boost.details,
          deityLv: boost.deityLv,
          rank: boost.rank,
        });
      }
    }

    for (const r of rows) {
      r.pct = grandTotal > 0 ? (r.total / grandTotal) * 100 : 0;
    }
    const bossTotalSum = [...dpsTracker.bossTotal.values()].reduce((a, b) => a + b, 0);
    return {
      time,
      stageId: g.stageId || "",
      stageName: getDpsStageName(g.stageId),
      isWorldBoss: !!(g.wbRun || g.script?.worldRun),
      wbPoints: g.wbRun ? Math.round(g.wbRun.earned || 0) : 0,
      wbRank: g.wbRun && g.wbRun.state && g.wbRun.state.me ? g.wbRun.state.me.rank : null,
      mvpDealt: Math.round(g.mvpDealt || bossTotalSum || 0),
      kills: g.kills || 0,
      grandTotal: Math.round(grandTotal),
      grandAvgDps: grandTotal / time,
      grandRecentDps: grandRecent,
      bossTotalSum: Math.round(bossTotalSum),
      bossAvgDps: bossTotalSum / time,
      rows,
      chests: buildChestSummary(g),
    };
  }

  function loadDpsReports() {
    const arr = readJson(REPORTS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveDpsReports(arr) {
    try {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(arr.slice(0, 20)));
    } catch {}
  }

  function recordCombatReport(g, win, abandoned) {
    if (!g || typeof g !== "object" || dpsRecordedGames.has(g)) return;
    if ((Number(g.time) || 0) < 3) return;
    const snapAll = collectLiveDpsSnapshot(g, "all");
    if (!snapAll || snapAll.grandTotal <= 0) return;
    dpsRecordedGames.add(g);

    const snapBoss = collectLiveDpsSnapshot(g, "boss");
    const bossById = new Map((snapBoss ? snapBoss.rows : []).map((r) => [r.id, r]));
    const ch = runChar || activeChar;
    const now = new Date();
    const pad2 = (x) => String(x).padStart(2, "0");
    const timeLabel = `${pad2(now.getMonth() + 1)}/${pad2(now.getDate())} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`;

    const skills = snapAll.rows
      .sort((a, b) => b.total - a.total)
      .slice(0, 10)
      .map((r) => {
        const br = bossById.get(r.id);
        return {
          id: r.id,
          name: r.name,
          total: r.total,
          pct: Number(r.pct.toFixed(1)),
          avgDps: Math.round(r.avgDps),
          effDps: Math.round(r.effDps),
          maxHit: r.maxHit,
          bossTotal: br ? br.total : 0,
          bossEffDps: br ? Math.round(br.effDps) : 0,
          tags: r.tags.map((t) => t.text),
        };
      });

    const report = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      at: timeLabel,
      charName: (ch && ch.name) || "角色",
      job: (g.jobLabel) || (ch && (ch.advancedJob || ch.promotion || ch.job)) || "",
      stageId: snapAll.stageId,
      stageName: snapAll.stageName,
      isWorldBoss: snapAll.isWorldBoss,
      wbPoints: snapAll.wbPoints,
      wbRank: snapAll.wbRank,
      win: !!win,
      abandoned: !!abandoned,
      duration: Math.round(snapAll.time),
      kills: snapAll.kills,
      totalDmg: snapAll.grandTotal,
      avgDps: Math.round(snapAll.grandAvgDps),
      bossTotal: snapAll.bossTotalSum,
      bossDps: Math.round(snapAll.bossAvgDps),
      chests: snapAll.chests,
      skills,
    };

    const list = loadDpsReports();
    list.unshift(report);
    saveDpsReports(list);
    if (dpsUi.visible && dpsUi.view === "history") renderDpsHud();
  }

  function applyDpsHudPos(left, top) {
    if (!dpsUi.el) return;
    const rect = dpsUi.el.getBoundingClientRect();
    const w = rect.width || 340;
    const cl = Math.max(4, Math.min(window.innerWidth - Math.min(w, 120), left));
    const ct = Math.max(4, Math.min(window.innerHeight - 40, top));
    dpsUi.el.style.left = cl + "px";
    dpsUi.el.style.top = ct + "px";
    dpsUi.el.style.right = "auto";
  }

  function ensureDpsHud() {
    if (dpsUi.el || !document.body) return dpsUi.el;
    ensureStyles();
    const el = document.createElement("div");
    el.id = "rm-dps-hud";
    el.hidden = true;
    ["mousedown", "pointerdown", "touchstart", "wheel"].forEach((ev) => {
      el.addEventListener(ev, (e) => e.stopPropagation(), ev === "touchstart" ? { passive: true } : undefined);
    });
    document.body.appendChild(el);
    dpsUi.el = el;

    const saved = readJson(DPS_POS_KEY, null);
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      applyDpsHudPos(saved.left, saved.top);
    }

    window.addEventListener("mousemove", (e) => {
      if (!dpsUi.drag || !dpsUi.el) return;
      applyDpsHudPos(dpsUi.drag.sl + (e.clientX - dpsUi.drag.sx), dpsUi.drag.st + (e.clientY - dpsUi.drag.sy));
    });
    window.addEventListener("mouseup", () => {
      if (!dpsUi.drag || !dpsUi.el) return;
      const r = dpsUi.el.getBoundingClientRect();
      try { localStorage.setItem(DPS_POS_KEY, JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch {}
      dpsUi.drag = null;
    });
    window.addEventListener("touchmove", (e) => {
      if (!dpsUi.drag || !dpsUi.el || !e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      applyDpsHudPos(dpsUi.drag.sl + (t.clientX - dpsUi.drag.sx), dpsUi.drag.st + (t.clientY - dpsUi.drag.sy));
    }, { passive: true });
    window.addEventListener("touchend", () => {
      if (!dpsUi.drag || !dpsUi.el) return;
      const r = dpsUi.el.getBoundingClientRect();
      try { localStorage.setItem(DPS_POS_KEY, JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch {}
      dpsUi.drag = null;
    });
    return el;
  }

  function renderDpsCompareBox(rA, rB) {
    const diffPct = (a, b) => {
      if (!(a > 0) && !(b > 0)) return "0%";
      if (!(a > 0)) return "+∞";
      const d = ((b - a) / a) * 100;
      const sign = d > 0 ? "+" : "";
      const col = d > 0 ? "#4ade80" : d < 0 ? "#f87171" : "#cbd5e1";
      return `<span style="color:${col};font-weight:700">${sign}${d.toFixed(1)}%</span>`;
    };
    const colHtml = (tag, r) => `
      <div style="display:flex;flex-direction:column;gap:4px">
        <div style="font-weight:700;color:#93c5fd">[${tag}] ${esc(r.stageName)}</div>
        <div class="rd-muted">${esc(r.at)} · ${esc(r.charName)} (${esc(r.job)}) · ${fmtDur(r.duration)}</div>
        <div class="rd-row"><span>全場 DPS</span><b>${fmtNum(r.avgDps)}/s</b></div>
        <div class="rd-row"><span>對王 DPS</span><b>${fmtNum(r.bossDps)}/s</b></div>
        ${r.isWorldBoss ? `<div class="rd-row"><span>世界王討伐點</span><b>${fmtNum(r.wbPoints)}</b></div>` : ""}
        <div style="border-top:1px dashed rgba(148,163,184,.2);padding-top:3px;display:flex;flex-direction:column;gap:2px">
          ${r.skills.slice(0, 6).map((s) => `<div class="rd-row" style="font-size:11px"><span>${esc(s.name)} (${s.pct}%)</span><b>${fmtNum(s.effDps)}/s</b></div>`).join("")}
        </div>
        ${r.chests && r.chests.length ? `<div class="rd-muted">寶箱：${esc(r.chests.join(" · "))}</div>` : ""}
      </div>
    `;
    return `
      <div style="display:flex;flex-direction:column;gap:5px">
        <div class="rd-row">
          <span style="font-weight:700;color:#fde68a">兩場並排對比（B 相對於 A）</span>
          <span style="font-size:11px">全場 DPS ${diffPct(rA.avgDps, rB.avgDps)} · 對王 DPS ${diffPct(rA.bossDps, rB.bossDps)}</span>
          <button type="button" class="rd-btn" data-rd-act="clear-cmp">清除對比</button>
        </div>
        <div class="rd-cmp">${colHtml("場 A", rA)}${colHtml("場 B", rB)}</div>
      </div>
    `;
  }

  function renderDpsHud() {
    if (!dpsUi.visible) return;
    const el = ensureDpsHud();
    if (!el) return;
    el.hidden = false;
    el.classList.toggle("wide", dpsUi.view === "history" && !dpsUi.minimized);

    const bridge = globalThis.__RO_MOD_BRIDGE;
    const g = (bridge && typeof bridge.getGame === "function" ? bridge.getGame() : null) || activeGame;
    const snap = g ? collectLiveDpsSnapshot(g, dpsUi.scope) : null;

    if (dpsUi.minimized) {
      el.innerHTML = `
        <div class="rd-head" id="rd-drag-head" title="按住拖曳">
          <div class="rd-title">即時傷害 ${snap ? `<span style="color:#38bdf8">${fmtNum(snap.grandAvgDps)}/s</span>` : `<span class="rd-muted">待機</span>`}</div>
          <div class="rd-row" style="gap:4px">
            <button type="button" class="rd-btn" data-rd-act="min">展開</button>
            <button type="button" class="rd-btn" data-rd-act="close">×</button>
          </div>
        </div>
        ${snap ? `<div class="rd-mini"><span>近5秒 <b>${fmtNum(snap.grandRecentDps)}/s</b></span><span>對王 <b>${fmtNum(snap.bossAvgDps)}/s</b></span><span>${fmtDur(snap.time)}</span></div>` : ""}
      `;
      bindDpsHudEvents();
      return;
    }

    const headHtml = `
      <div class="rd-head" id="rd-drag-head" title="按住標題列拖曳移動 · F8 開關">
        <div class="rd-title">即時傷害監控 <span class="rd-muted">F8</span></div>
        <div class="rd-row" style="gap:4px">
          <button type="button" class="rd-btn ${dpsUi.view === "live" ? "on" : ""}" data-rd-view="live">即時</button>
          <button type="button" class="rd-btn ${dpsUi.view === "history" ? "on" : ""}" data-rd-view="history">戰報 (${loadDpsReports().length})</button>
          <button type="button" class="rd-btn" data-rd-act="min" title="折疊為精簡條">─</button>
          <button type="button" class="rd-btn" data-rd-act="close" title="關閉小視窗">×</button>
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (dpsUi.view === "live") {
      if (!snap) {
        bodyHtml = `<div class="rd-muted" style="padding:8px 2px">目前不在戰鬥中。進入副本或世界王後將自動即時顯示各技能 DPS、佔比與增幅拆解；也可點右上角「戰報」回看歷史紀錄。</div>`;
      } else {
        const sortKey = dpsUi.metric === "avg" ? "avgDps" : dpsUi.metric === "recent" ? "recentDps" : dpsUi.metric === "total" ? "total" : "effDps";
        const sorted = [...snap.rows].sort((a, b) => b[sortKey] - a[sortKey]);
        const metricLabel = dpsUi.metric === "avg" ? "全場 DPS" : dpsUi.metric === "recent" ? "近5秒 DPS" : dpsUi.metric === "total" ? "總傷" : "生效 DPS";

        bodyHtml = `
          <div class="rd-row">
            <div class="rd-row" style="gap:3px">
              <button type="button" class="rd-btn ${dpsUi.scope === "all" ? "on" : ""}" data-rd-scope="all">全部傷害</button>
              <button type="button" class="rd-btn ${dpsUi.scope === "boss" ? "on" : ""}" data-rd-scope="boss">僅對王/世界王</button>
            </div>
            <div class="rd-row" style="gap:3px">
              <button type="button" class="rd-btn ${dpsUi.metric === "eff" ? "on" : ""}" data-rd-metric="eff">生效DPS</button>
              <button type="button" class="rd-btn ${dpsUi.metric === "avg" ? "on" : ""}" data-rd-metric="avg">全場</button>
              <button type="button" class="rd-btn ${dpsUi.metric === "recent" ? "on" : ""}" data-rd-metric="recent">近5秒</button>
              <button type="button" class="rd-btn ${dpsUi.metric === "total" ? "on" : ""}" data-rd-metric="total">總傷</button>
            </div>
          </div>
          <div class="rd-kpis">
            <div class="rd-kpi"><span>${dpsUi.scope === "boss" ? "對王總 DPS" : "全場總 DPS"}</span><b>${fmtNum(snap.grandAvgDps)}/s</b></div>
            <div class="rd-kpi"><span>近 5 秒爆發</span><b style="color:#38bdf8">${fmtNum(snap.grandRecentDps)}/s</b></div>
            <div class="rd-kpi"><span>${snap.isWorldBoss ? `討伐點 (${fmtDur(snap.time)})` : `時長 / 總傷`}</span><b>${snap.isWorldBoss ? fmtNum(snap.wbPoints) : `${fmtDur(snap.time)} · ${fmtNum(snap.grandTotal)}`}</b></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px">
            ${sorted.length ? sorted.map((r) => {
              const isExp = dpsUi.expandedSkill === r.id;
              const mainVal = dpsUi.metric === "total" ? fmtNum(r.total) : fmtNum(r[sortKey]) + "/s";
              return `<div class="rd-sk" data-rd-sk="${esc(r.id)}">
                <div class="rd-row">
                  <span style="font-weight:700;color:#f8fafc">${esc(r.name)} <span class="rd-muted">${r.pct.toFixed(1)}%</span></span>
                  <span><b style="color:#7dd3fc">${mainVal}</b> <span class="rd-muted">(${metricLabel})</span></span>
                </div>
                <div class="rd-bar-bg"><div class="rd-bar-fill" style="width:${Math.min(100, Math.max(1, r.pct)).toFixed(1)}%"></div></div>
                <div class="rd-row" style="font-size:10px;color:#94a3b8">
                  <span>總傷 ${fmtNum(r.total)} · 生效 ${fmtNum(r.effDps)}/s · 近5秒 ${fmtNum(r.recentDps)}/s</span>
                  <span>最高 ${fmtNum(r.maxHit)}</span>
                </div>
                ${r.tags.length ? `<div class="rd-tags">${r.tags.map((t) => `<span class="rd-tag ${t.cls}">${esc(t.text)}</span>`).join("")}</div>` : ""}
                ${isExp ? `<div class="rd-sub">
                  <div><b>傷害構成：</b>${r.parts.map((p) => `${esc(p.part)} ${fmtNum(p.dmg)} (${r.total > 0 ? Math.round((p.dmg / r.total) * 100) : 0}%)`).join(" · ") || "無明細"}</div>
                  <div><b>生效時長：</b>${fmtDur(r.activeSec)}（全場 ${fmtDur(snap.time)}）</div>
                  ${r.details.length ? `<div><b>裝備／寶石／天賦來源：</b><br>${r.details.map((d) => "• " + esc(d)).join("<br>")}</div>` : ""}
                </div>` : ""}
              </div>`;
            }).join("") : `<div class="rd-muted">目前尚無${dpsUi.scope === "boss" ? "對王" : ""}傷害紀錄（打中敵人後自動顯示）。</div>`}
          </div>
          ${snap.chests.length ? `<div class="rd-muted">本場寶箱：${esc(snap.chests.join(" · "))}</div>` : ""}
        `;
      }
    } else {
      const reports = loadDpsReports();
      const rA = reports.find((x) => x.id === dpsUi.compareA) || null;
      const rB = reports.find((x) => x.id === dpsUi.compareB) || null;
      const clearArmed = Date.now() < dpsUi.clearArmedUntil;
      bodyHtml = `
        <div class="rd-row">
          <span class="rd-muted">每場結算自動保存（最多 20 場），選「設為 A」與「設為 B」可並排對比配招效益。</span>
          ${reports.length ? `<button type="button" class="rd-btn ${clearArmed ? "warn" : ""}" data-rd-act="clear-all">${clearArmed ? "再按一次確認清空" : "清空戰報"}</button>` : ""}
        </div>
        ${rA && rB ? renderDpsCompareBox(rA, rB) : (rA || rB ? `<div class="rd-muted">已選擇 ${rA ? "場 A" : "場 B"}，再點另一筆戰報的「設為 ${rA ? "B" : "A"}」即可並排對比。</div>` : "")}
        <div style="display:flex;flex-direction:column;gap:5px">
          ${reports.length ? reports.map((r) => {
            const isExp = dpsUi.expandedReportId === r.id;
            const isA = dpsUi.compareA === r.id;
            const isB = dpsUi.compareB === r.id;
            return `<div class="rd-sk" style="cursor:default">
              <div class="rd-row">
                <span><b>${esc(r.stageName)}</b> <span class="rd-muted">${esc(r.at)} · ${esc(r.charName)} (${esc(r.job)}) · ${fmtDur(r.duration)}</span></span>
                <div class="rd-row" style="gap:3px">
                  <button type="button" class="rd-btn ${isA ? "on" : ""}" data-rd-cmp-a="${esc(r.id)}">${isA ? "已選 A" : "設為 A"}</button>
                  <button type="button" class="rd-btn ${isB ? "on" : ""}" data-rd-cmp-b="${esc(r.id)}">${isB ? "已選 B" : "設為 B"}</button>
                  <button type="button" class="rd-btn" data-rd-rep-exp="${esc(r.id)}">${isExp ? "收合" : "明細"}</button>
                </div>
              </div>
              <div class="rd-row" style="font-size:11px">
                <span>全場 DPS <b>${fmtNum(r.avgDps)}/s</b> · 對王 DPS <b style="color:#38bdf8">${fmtNum(r.bossDps)}/s</b></span>
                <span>${r.isWorldBoss ? `討伐點 <b style="color:#fde68a">${fmtNum(r.wbPoints)}</b>` : `總傷 ${fmtNum(r.totalDmg)}`}</span>
              </div>
              ${isExp ? `<div class="rd-sub">
                ${r.skills.map((s) => `<div style="display:flex;flex-direction:column;gap:2px;padding:3px 0;border-bottom:1px solid rgba(148,163,184,.1)">
                  <div class="rd-row"><span><b>${esc(s.name)}</b> (${s.pct}%)</span><span>生效 <b>${fmtNum(s.effDps)}/s</b> · 對王 <b>${fmtNum(s.bossEffDps)}/s</b> · 最高 ${fmtNum(s.maxHit)}</span></div>
                  ${s.tags && s.tags.length ? `<div class="rd-muted">${esc(s.tags.join(" · "))}</div>` : ""}
                </div>`).join("")}
                ${r.chests && r.chests.length ? `<div class="rd-muted" style="margin-top:3px">寶箱：${esc(r.chests.join(" · "))}</div>` : ""}
              </div>` : ""}
            </div>`;
          }).join("") : `<div class="rd-muted" style="padding:8px 2px">尚無歷史戰報。完成任一場副本或世界王結算後會自動記錄在這裡。</div>`}
        </div>
      `;
    }

    const prevBody = el.querySelector(".rd-body");
    const savedScroll = prevBody ? prevBody.scrollTop : 0;
    el.innerHTML = `${headHtml}<div class="rd-body">${bodyHtml}</div>`;
    const nextBody = el.querySelector(".rd-body");
    if (nextBody) nextBody.scrollTop = savedScroll;
    bindDpsHudEvents();
  }

  function bindDpsHudEvents() {
    const el = dpsUi.el;
    if (!el) return;
    const head = el.querySelector("#rd-drag-head");
    head?.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      dpsUi.drag = { sx: e.clientX, sy: e.clientY, sl: r.left, st: r.top };
    });
    head?.addEventListener("touchstart", (e) => {
      if (e.target.closest("button") || !e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      const r = el.getBoundingClientRect();
      dpsUi.drag = { sx: t.clientX, sy: t.clientY, sl: r.left, st: r.top };
    }, { passive: true });

    el.querySelectorAll("[data-rd-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dpsUi.view = btn.dataset.rdView;
        dpsUi.minimized = false;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dpsUi.scope = btn.dataset.rdScope;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dpsUi.metric = btn.dataset.rdMetric;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-sk]").forEach((card) => {
      card.addEventListener("click", () => {
        const sid = card.dataset.rdSk;
        dpsUi.expandedSkill = dpsUi.expandedSkill === sid ? "" : sid;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-rep-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.rdRepExp;
        dpsUi.expandedReportId = dpsUi.expandedReportId === id ? "" : id;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-cmp-a]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.rdCmpA;
        dpsUi.compareA = dpsUi.compareA === id ? "" : id;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-cmp-b]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.rdCmpB;
        dpsUi.compareB = dpsUi.compareB === id ? "" : id;
        renderDpsHud();
      });
    });
    el.querySelectorAll("[data-rd-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.rdAct;
        if (act === "close") {
          toggleDpsHud(false);
        } else if (act === "min") {
          dpsUi.minimized = !dpsUi.minimized;
          renderDpsHud();
        } else if (act === "clear-cmp") {
          dpsUi.compareA = "";
          dpsUi.compareB = "";
          renderDpsHud();
        } else if (act === "clear-all") {
          if (Date.now() < dpsUi.clearArmedUntil) {
            saveDpsReports([]);
            dpsUi.compareA = "";
            dpsUi.compareB = "";
            dpsUi.clearArmedUntil = 0;
          } else {
            dpsUi.clearArmedUntil = Date.now() + 4000;
          }
          renderDpsHud();
        }
      });
    });
  }

  function startDpsHudTimer() {
    if (dpsUi.timer) clearInterval(dpsUi.timer);
    dpsUi.timer = window.setInterval(() => {
      if (!dpsUi.visible || dpsUi.view !== "live" || dpsUi.drag || (typeof document !== "undefined" && document.hidden)) return;
      try { renderDpsHud(); } catch {}
    }, 850);
  }

  function stopDpsHudTimer() {
    if (dpsUi.timer) {
      clearInterval(dpsUi.timer);
      dpsUi.timer = 0;
    }
  }

  function toggleDpsHud(force) {
    if (!document.body) return;
    const next = typeof force === "boolean" ? force : !dpsUi.visible;
    dpsUi.visible = next;
    const el = ensureDpsHud();
    if (!el) return;
    if (next) {
      el.hidden = false;
      renderDpsHud();
      startDpsHudTimer();
    } else {
      el.hidden = true;
      stopDpsHudTimer();
    }
  }

  function openDpsHistoryView() {
    dpsUi.view = "history";
    dpsUi.minimized = false;
    toggleDpsHud(true);
    renderDpsHud();
  }

  if (typeof document !== "undefined") {
    const initDps = () => {
      if (cfg.showDpsHud) toggleDpsHud(true);
    };
    if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", initDps);
    else initDps();
  }

  window.addEventListener("pointerdown", (e) => {
    if (!document.getElementById("guild-war-hud")) return;
    if (e.target && e.target.closest && (e.target.closest("#ro-local-mod") || e.target.closest("#rm-dps-hud") || e.target.closest("#rm-gw-hud") || e.target.closest("#guild-war-hud"))) return;
    gwRuntime.manualUntil = performance.now() + 1500;
  }, true);

  window.addEventListener("keydown", (e) => {
    if (document.getElementById("guild-war-hud") && performance.now() < gwRuntime.suppressCKeyUntil && (e.key || "").toLowerCase() === "c") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      return;
    }
    if (e.key === "F8" || e.code === "F8") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      toggleDpsHud();
    } else if (e.key === "F9" || e.code === "F9") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      togglePanel();
    } else if ((e.key === "Escape" || e.code === "Escape") && panelEl && !panelEl.hidden) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      togglePanel(false);
    } else if (document.getElementById("guild-war-hud") && (!panelEl || panelEl.hidden) && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const tgt = e.target;
      const inInput = !!(tgt && (tgt.tagName === "INPUT" || tgt.tagName === "TEXTAREA" || tgt.tagName === "SELECT" || tgt.isContentEditable));
      if (inInput) return;
      const k = (e.key || "").toLowerCase();
      if (k === "w" || k === "a" || k === "s" || k === "d" || k === "arrowup" || k === "arrowdown" || k === "arrowleft" || k === "arrowright") {
        gwRuntime.manualUntil = performance.now() + 1500;
        return;
      }
      if (!farmCfg.gwHotkeys || e.repeat) return;
      if (k === "t") {
        e.preventDefault();
        e.stopPropagation();
        lockGuildWarMetal();
      } else if (k === "r") {
        e.preventDefault();
        e.stopPropagation();
        cycleGuildWarEnemy();
      } else if (k === "u") {
        e.preventDefault();
        e.stopPropagation();
        unlockGuildWarTarget();
      } else if (k === "v") {
        e.preventDefault();
        e.stopPropagation();
        toggleGwAssistHud();
      } else if (e.key === "Tab" || e.code === "Tab") {
        const btn = document.querySelector("#guild-war-hud .war-ranks");
        if (btn) {
          e.preventDefault();
          e.stopPropagation();
          btn.click();
        }
      } else if (k === "g") {
        e.preventDefault();
        e.stopPropagation();
        const next = !farmCfg.gwAutoMove;
        saveFarmCfg({ gwAutoMove: next });
        if (!next && activeGame && activeGame.guildWar) activeGame.movePath = null;
        showGwToast(next ? `公會戰半自動走位：開啟（${farmCfg.gwMoveStyle === "melee" ? "近戰" : "遠程"}）` : "公會戰半自動走位：已關閉（手動）");
      }
    }
  }, true);

  if (typeof location !== "undefined" && new URLSearchParams(location.search).get("mod") === "1") {
    window.addEventListener("DOMContentLoaded", () => togglePanel(true));
  }
})();
