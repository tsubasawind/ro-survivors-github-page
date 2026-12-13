(() => {
  const MOD_KEY = "ro-survivors.local-mod.cfg.v1";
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
  ];
  const SEASON_BALLS_META = [
    { id: 25761, name: "節慶扭蛋 (Festival Ball)" },
    { id: 25764, name: "白素貞扭蛋 (White Lady Ball)" },
    { id: 25759, name: "蛇王扭蛋 (Evil Snake Lord Ball)" },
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

  const DEFAULT_CFG = {
    infReroll: false,
    cardRarityMode: "normal",
    chestGold: false,
    baseExpMult: 1,
    jobExpMult: 1,
    gearDropMult: 1,
    cardDropMult: 1,
    unlockAllStages: false,
    globalBonusStat: 0,
    globalBonusTalent: 0,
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
        baseExpMult: clampNum(raw.baseExpMult, 0.1, 1000, 1),
        jobExpMult: clampNum(raw.jobExpMult, 0.1, 1000, 1),
        gearDropMult: clampNum(raw.gearDropMult, 0.1, 1000, 1),
        cardDropMult: clampNum(raw.cardDropMult, 0.1, 1000, 1),
        unlockAllStages: !!raw.unlockAllStages,
        globalBonusStat: Math.floor(clampNum(raw.globalBonusStat, 0, 99999, 0)),
        globalBonusTalent: Math.floor(clampNum(raw.globalBonusTalent, 0, 9999, 0)),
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

  function readJson(key, fallback) {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : fallback;
    } catch {
      return fallback;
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

  const api = {
    get: () => cfg,
    set: (patch) => saveCfg({ ...cfg, ...patch }),
    setActiveChar: (ch) => {
      activeChar = ch && typeof ch === "object" ? ch : null;
    },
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

  // ---------- 存檔快照備份與匯出（100% 相容 save-transfer.js） ----------
  const PROGRESS_KEYS = new Set([CHARS_KEY, ACCOUNT_KEY, PETS_KEY, ACH_KEY, COS_KEY]);
  const CHAR_KEY_RE = /^ro-survivors\.(?:run|stages-seen)\.v1\.[\w-]{1,40}$/;

  function collectSaveData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (PROGRESS_KEYS.has(k) || CHAR_KEY_RE.test(k)) {
        try {
          data[k] = JSON.parse(localStorage.getItem(k));
        } catch {}
      }
    }
    if (!Array.isArray(data[CHARS_KEY])) data[CHARS_KEY] = [];
    return {
      format: "ro-survivors-save",
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    };
  }

  function snapshotBeforeEdit() {
    try {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(collectSaveData()));
    } catch {}
  }

  function restoreLastSnapshot() {
    const snap = readJson(BACKUP_KEY, null);
    if (!snap || !snap.data) return false;
    const nextKeys = new Set(Object.keys(snap.data));
    const currentKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (PROGRESS_KEYS.has(k) || CHAR_KEY_RE.test(k))) currentKeys.push(k);
    }
    for (const k of currentKeys) {
      if (!nextKeys.has(k)) localStorage.removeItem(k);
    }
    for (const [k, v] of Object.entries(snap.data)) {
      localStorage.setItem(k, JSON.stringify(v));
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
  let gearJewelSearch = "";
  let gearJewelAllColors = false;
  let cardSearch = "";
  let onlyOwnedCards = false;
  let jewelSearch = "";
  let jewelColorFilter = "all";
  let onlyOwnedJewels = false;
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
      "#ro-local-mod .rm-muted{color:#94a3b8;font-size:11px}",
      "#ro-local-mod .rm-msg{padding:7px 10px;border-radius:6px;background:rgba(34,197,94,.16);border:1px solid rgba(34,197,94,.35);color:#bbf7d0;font-size:12px}",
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
      selectedCharId = chars[0].id;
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
    const skills = getSkillList();
    if (!newAffixSkill && skills.length) newAffixSkill = skills[0].id;

    let editorHtml = `<div class="rm-group"><div class="rm-muted">此角色目前身上沒有可編輯的裝備，請先穿戴裝備後再開啟。</div></div>`;
    if (draft) {
      const qMeta = QUALITIES[draft.quality] || QUALITIES[0];
      const jewelSockets = draft.tier >= 3 ? (draft.quality >= 5 ? 2 : 1) : 0;
      const topJewels = getAllTopJewels();
      const jq = gearJewelSearch.trim().toLowerCase();
      const filteredJewels = topJewels.filter((j) => {
        if (!gearJewelAllColors && !jewelMatchesSlot(j.color, slotMeta.gear)) return false;
        if (!jq) return true;
        return j.key.toLowerCase().includes(jq) || j.name.toLowerCase().includes(jq) || j.eff.toLowerCase().includes(jq);
      });
      const addMeta = AFFIX_BY_STAT[newAffixStat] || AFFIX_META[0];
      const skillNameMap = Object.fromEntries(skills.map((s) => [s.id, s.name]));

      editorHtml = `
        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec" style="color:${qMeta.color}">${esc(slotMeta.label)}：${esc(getGearName(draft))}</span>
            <button type="button" class="rm-btn xs" id="rm-gear-max-relic">一鍵升 T3 聖物 +10</button>
          </div>
          <div class="rm-row">
            <label>品質
              <select id="rm-gear-quality">
                ${QUALITIES.map((q) => `<option value="${q.id}" ${draft.quality === q.id ? "selected" : ""}>${q.id} · ${q.name}</option>`).join("")}
              </select>
            </label>
            <label>Tier
              <select id="rm-gear-tier">
                ${[1, 2, 3].map((t) => `<option value="${t}" ${draft.tier === t ? "selected" : ""}>T${t}</option>`).join("")}
              </select>
            </label>
            <label>精煉 <input type="number" id="rm-gear-refine" min="0" max="10" value="${draft.refine}" style="width:62px"></label>
            <label>卡洞數 <input type="number" id="rm-gear-slots" min="0" max="8" value="${draft.cardCount}" style="width:62px"></label>
          </div>
          <div class="rm-muted">目前插卡：${draft.cards.filter(Boolean).length}/${draft.cardCount} 洞（縮減洞數時已插卡片會自動退回帳號卡片庫存，不會遺失）。</div>
        </div>

        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec">裝備詞綴（目前 ${draft.affixes.length} 條，不限條數）</span>
            <button type="button" class="rm-btn xs sub" id="rm-affix-clear">清空詞綴</button>
          </div>
          <div class="rm-list" style="max-height:165px">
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
        </div>

        <div class="rm-group">
          <div class="rm-row">
            <span class="rm-sec">頂級寶石直接鑲嵌（本裝目前 ${jewelSockets} 孔）</span>
            <label class="rm-chk" style="font-weight:400;font-size:11px"><input type="checkbox" id="rm-gj-all" ${gearJewelAllColors ? "checked" : ""}>顯示全部顏色</label>
          </div>
          ${jewelSockets === 0
            ? `<div class="rm-muted">需要 Tier 3 裝備才會開放寶石孔（T3 一般裝 1 孔、T3 聖物 2 孔）。把上方改成 T3 聖物即可直接鑲嵌 2 顆頂級寶石。</div>`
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
          <span class="rm-muted">會自動保留備份快照，套用後重新整理生效。</span>
          <button type="button" class="rm-btn" id="rm-save-gear">套用這件裝備修改並重整</button>
        </div>
      `;
    }

    return `
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">選擇角色</span>
          <select id="rm-gear-char-select" style="flex:1;max-width:340px">
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(c.job)} (Lv.${c.level ?? 1})</option>`).join("")}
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
      selectedCharId = chars[0].id;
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
            ${chars.map((c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.name)} · ${esc(c.job)} (Lv.${c.level ?? 1} / Job.${c.jobLevel ?? 1})</option>`).join("")}
          </select>
        </div>
        <div class="rm-row">
          <label>Base 等級 <input type="number" id="rm-ch-lv" min="1" max="99" value="${ch.level ?? 1}"></label>
          <label>Job 等級 <input type="number" id="rm-ch-jlv" min="1" max="70" value="${ch.jobLevel ?? 1}"></label>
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
        <span class="rm-muted">修改存檔前會自動保留備份，點套用後頁面會重新整理生效。</span>
        <button type="button" class="rm-btn" id="rm-save-char">套用角色修改並重整</button>
      </div>
    `;
  }

  function renderAccountTab() {
    const acc = readJson(ACCOUNT_KEY, { kafra: 0, dust: 0, materials: {}, cards: {}, jewels: {}, inventory: [], unlocks: [] });
    const mats = acc.materials || {};
    const cards = getCardEntries();
    const q = cardSearch.trim().toLowerCase();
    const filtered = cards.filter((c) => {
      if (onlyOwnedCards && !(c.count > 0)) return false;
      if (!q) return true;
      return String(c.id).includes(q) || c.name.toLowerCase().includes(q) || c.compound.toLowerCase().includes(q);
    });
    const jewels = getJewelInventoryEntries();
    const jq = jewelSearch.trim().toLowerCase();
    const filteredJewels = jewels.filter((j) => {
      if (onlyOwnedJewels && !(j.count > 0)) return false;
      if (jewelColorFilter !== "all" && j.color !== jewelColorFilter) return false;
      if (!jq) return true;
      return j.key.toLowerCase().includes(jq) || j.name.toLowerCase().includes(jq) || j.eff.toLowerCase().includes(jq);
    });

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
          <span class="rm-sec">精煉與強化材料</span>
          <button type="button" class="rm-btn xs sub" id="rm-mat-999">精煉礦石全設 999</button>
        </div>
        <div class="rm-list" style="max-height:150px">
          ${MATERIALS_META.map((m) => `<div class="rm-item">
            <span>${esc(m.name)} <span class="rm-muted">#${m.id}</span></span>
            <input type="number" data-mat-id="${m.id}" min="0" max="99999" value="${mats[m.id] ?? 0}" style="width:82px">
          </div>`).join("")}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">季節扭蛋（3 種）</span>
          <button type="button" class="rm-btn xs sub" id="rm-ball-99">3 種扭蛋全設 99</button>
        </div>
        <div class="rm-list" style="max-height:120px">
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
        <div class="rm-list" style="max-height:180px">
          ${filteredJewels.slice(0, 100).map((j) => `<div class="rm-item">
            <span>[${j.color.toUpperCase()}] ${esc(j.name)} <span class="rm-muted">${esc(j.eff || j.key)}</span></span>
            <input type="number" data-jewel-key="${esc(j.key)}" min="0" max="9999" value="${j.count}" style="width:74px">
          </div>`).join("") || `<div class="rm-muted">找不到符合條件的寶石。</div>`}
          ${filteredJewels.length > 100 ? `<div class="rm-muted">僅顯示前 100 筆，請選顏色或輸入關鍵字縮小範圍。</div>` : ""}
        </div>
      </div>
      <div class="rm-group">
        <div class="rm-row">
          <span class="rm-sec">卡片庫存（共 ${cards.length} 種）</span>
          <div class="rm-row" style="gap:4px">
            <button type="button" class="rm-btn xs sub" id="rm-card-all1">全部卡片各 +1</button>
          </div>
        </div>
        <div class="rm-row">
          <input type="text" id="rm-card-search" placeholder="搜尋卡名 / 部位 / ID..." value="${esc(cardSearch)}" style="flex:1">
          <label class="rm-chk" style="font-weight:400"><input type="checkbox" id="rm-card-owned" ${onlyOwnedCards ? "checked" : ""}>只看已擁有</label>
        </div>
        <div class="rm-list">
          ${filtered.slice(0, 120).map((c) => `<div class="rm-item">
            <span>${esc(c.name)} <span class="rm-muted">#${c.id}${c.compound ? " · " + esc(c.compound) : ""}</span></span>
            <input type="number" data-card-id="${c.id}" min="0" max="9999" value="${c.count}" style="width:74px">
          </div>`).join("") || `<div class="rm-muted">找不到符合條件的卡片。</div>`}
          ${filtered.length > 120 ? `<div class="rm-muted">僅顯示前 120 筆，請輸入關鍵字縮小範圍。</div>` : ""}
        </div>
      </div>
      <div class="rm-row">
        <span class="rm-muted">點套用後會寫入帳號存檔並重新整理生效。</span>
        <button type="button" class="rm-btn" id="rm-save-acc">套用資源／寶石／卡片並重整</button>
      </div>
    `;
  }

  function renderTransferTab() {
    const hasBackup = !!localStorage.getItem(BACKUP_KEY);
    return `
      <div class="rm-group">
        <div class="rm-sec">存檔匯出／匯入（桌機 ↔ 筆電搬移）</div>
        <div class="rm-muted">匯出的 JSON 格式與遊戲內建「選角畫面 → 匯入存檔」100% 相容，包含角色六維與額外素質／天賦點數。</div>
        <div class="rm-row">
          <button type="button" class="rm-btn" id="rm-export-json">匯出完整存檔 JSON</button>
          <button type="button" class="rm-btn sub" id="rm-import-json">匯入存檔 JSON</button>
          <input type="file" id="rm-import-file" accept=".json,application/json" hidden>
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

  function renderPanel() {
    if (!panelEl) return;
    const tabs = [
      ["live", "即時金手指"],
      ["char", "角色與塔點"],
      ["gear", "身上裝備與寶石"],
      ["acc", "資源／寶石／卡片"],
      ["transfer", "存檔與還原"],
    ];
    let bodyHtml = "";
    if (activeTab === "live") bodyHtml = renderLiveTab();
    else if (activeTab === "char") bodyHtml = renderCharTab();
    else if (activeTab === "gear") bodyHtml = renderGearTab();
    else if (activeTab === "acc") bodyHtml = renderAccountTab();
    else bodyHtml = renderTransferTab();

    panelEl.innerHTML = `
      <div class="rm-head" id="rm-drag-head" title="按住標題列可拖曳移動">
        <div class="rm-title">RO 單機修改面板 <span class="rm-kbd">按住拖曳 · F9 / Esc 關閉</span></div>
        <button type="button" class="rm-btn xs sub" id="rm-close">關閉</button>
      </div>
      <div class="rm-tabs">
        ${tabs.map(([id, label]) => `<button type="button" class="rm-tab ${activeTab === id ? "on" : ""}" data-tab="${id}">${label}</button>`).join("")}
      </div>
      <div class="rm-body">
        ${statusMsg ? `<div class="rm-msg">${esc(statusMsg)}</div>` : ""}
        ${bodyHtml}
      </div>
    `;
    bindPanelEvents();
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

  function bindPanelEvents() {
    if (!panelEl) return;
    panelEl.querySelector("#rm-drag-head")?.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault();
      const rect = panelEl.getBoundingClientRect();
      dragState = { startX: e.clientX, startY: e.clientY, startLeft: rect.left, startTop: rect.top };
    });
    panelEl.querySelector("#rm-close")?.addEventListener("click", () => togglePanel(false));
    panelEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        statusMsg = "";
        renderPanel();
      });
    });

    panelEl.querySelectorAll("[data-cfg-chk]").forEach((el) => {
      el.addEventListener("change", () => {
        api.set({ [el.dataset.cfgChk]: el.checked });
        setStatus("已即時更新設定。");
      });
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
      api.set({ infReroll: false, cardRarityMode: "normal", chestGold: false, baseExpMult: 1, jobExpMult: 1, gearDropMult: 1, cardDropMult: 1, unlockAllStages: false });
      setStatus("已將即時金手指全部恢復為原版預設。");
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
      localStorage.setItem(CHARS_KEY, JSON.stringify(chars));
      setStatus("已寫入全關卡與 MVP 解鎖紀錄，重新整理中…");
      setTimeout(() => location.reload(), 400);
    });
    panelEl.querySelector("#rm-save-char")?.addEventListener("click", () => {
      const chars = readJson(CHARS_KEY, []);
      const idx = chars.findIndex((c) => c.id === selectedCharId);
      if (idx < 0) return;
      snapshotBeforeEdit();
      const ch = chars[idx];
      const nextLv = Math.floor(clampNum(panelEl.querySelector("#rm-ch-lv").value, 1, 99, ch.level ?? 1));
      const nextJlv = Math.floor(clampNum(panelEl.querySelector("#rm-ch-jlv").value, 1, 70, ch.jobLevel ?? 1));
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
      localStorage.setItem(CHARS_KEY, JSON.stringify(chars));
      setStatus("已儲存角色修改，重新整理中…");
      setTimeout(() => location.reload(), 400);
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
        if (Number(i.dataset.matId) !== 7555) i.value = "999";
      });
    });
    panelEl.querySelector("#rm-ball-99")?.addEventListener("click", () => {
      panelEl.querySelectorAll("[data-ball-id]").forEach((i) => {
        i.value = "99";
      });
    });
    panelEl.querySelector("#rm-card-search")?.addEventListener("input", (e) => {
      cardSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderPanel();
      const nextInp = panelEl.querySelector("#rm-card-search");
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(pos, pos);
      }
    });
    panelEl.querySelector("#rm-card-owned")?.addEventListener("change", (e) => {
      onlyOwnedCards = e.target.checked;
      renderPanel();
    });
    panelEl.querySelector("#rm-card-all1")?.addEventListener("click", () => {
      const acc = readJson(ACCOUNT_KEY, { inventory: [], cards: {}, kafra: 0, materials: {}, jewels: {}, unlocks: [], dust: 0 });
      snapshotBeforeEdit();
      acc.cards = acc.cards || {};
      for (const entry of getCardEntries()) {
        acc.cards[entry.id] = (acc.cards[entry.id] || 0) + 1;
      }
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
      setStatus("已為全部卡片各 +1 張，重新整理中…");
      setTimeout(() => location.reload(), 400);
    });
    panelEl.querySelector("#rm-jewel-color")?.addEventListener("change", (e) => {
      jewelColorFilter = e.target.value;
      renderPanel();
    });
    panelEl.querySelector("#rm-jewel-search")?.addEventListener("input", (e) => {
      jewelSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderPanel();
      const nextInp = panelEl.querySelector("#rm-jewel-search");
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(pos, pos);
      }
    });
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
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
      setStatus("已為全部頂級綠／橘／藍寶石各 +10 顆，重新整理中…");
      setTimeout(() => location.reload(), 400);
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
      panelEl.querySelectorAll("[data-jewel-key]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 9999, 0));
        if (v > 0) acc.jewels[i.dataset.jewelKey] = v;
        else delete acc.jewels[i.dataset.jewelKey];
      });
      acc.cards = { ...(acc.cards || {}) };
      panelEl.querySelectorAll("[data-card-id]").forEach((i) => {
        const v = Math.floor(clampNum(i.value, 0, 9999, 0));
        if (v > 0) acc.cards[i.dataset.cardId] = v;
        else delete acc.cards[i.dataset.cardId];
      });
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
      setStatus("已儲存帳號資源、寶石與卡片，重新整理中…");
      setTimeout(() => location.reload(), 400);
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
      gearDraft.tier = 3;
      gearDraft.refine = 10;
      gearDraft.cardCount = Math.max(gearDraft.cardCount, 4);
      setStatus("已套用暫存：T3 聖物 +10（至少 4 洞），記得按下方「套用這件裝備修改並重整」。");
    });
    panelEl.querySelector("#rm-gear-quality")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.quality = Math.floor(clampNum(e.target.value, 0, 5, gearDraft.quality));
      renderPanel();
    });
    panelEl.querySelector("#rm-gear-tier")?.addEventListener("change", (e) => {
      if (!gearDraft) return;
      gearDraft.tier = Math.floor(clampNum(e.target.value, 1, 3, gearDraft.tier));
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
    panelEl.querySelector("#rm-gj-search")?.addEventListener("input", (e) => {
      gearJewelSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderPanel();
      const nextInp = panelEl.querySelector("#rm-gj-search");
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(pos, pos);
      }
    });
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
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
      gearDraftUid = "";
      gearDraft = null;
      setStatus("已儲存裝備與寶石修改，重新整理中…");
      setTimeout(() => location.reload(), 400);
    });

    panelEl.querySelector("#rm-export-json")?.addEventListener("click", () => {
      const save = collectSaveData();
      const stamp = save.exportedAt.replace(/[:.]/g, "-");
      downloadJson(save, "ro-survivors-save-" + stamp + ".json");
      setStatus("已下載完整存檔 JSON（可直接傳至筆電匯入）。");
    });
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
        const nextKeys = new Set(Object.keys(parsed.data));
        const cur = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && (PROGRESS_KEYS.has(k) || CHAR_KEY_RE.test(k))) cur.push(k);
        }
        for (const k of cur) if (!nextKeys.has(k)) localStorage.removeItem(k);
        for (const [k, v] of Object.entries(parsed.data)) localStorage.setItem(k, JSON.stringify(v));
        setStatus("匯入成功，重新整理中…");
        setTimeout(() => location.reload(), 400);
      } catch (err) {
        setStatus("匯入失敗：" + (err && err.message ? err.message : String(err)));
      }
    });
    panelEl.querySelector("#rm-restore-snap")?.addEventListener("click", () => {
      if (restoreLastSnapshot()) {
        setStatus("已還原修改前的存檔備份，重新整理中…");
        setTimeout(() => location.reload(), 400);
      }
    });
  }

  function ensurePanel() {
    if (panelEl) return panelEl;
    ensureStyles();
    panelEl = document.createElement("div");
    panelEl.id = "ro-local-mod";
    panelEl.hidden = true;
    ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"].forEach((ev) => {
      panelEl.addEventListener(ev, (e) => {
        if (ev === "keydown" && (e.key === "F9" || e.key === "Escape")) return;
        e.stopPropagation();
      });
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
      renderPanel();
    }
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "F9" || e.code === "F9") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      togglePanel();
    } else if ((e.key === "Escape" || e.code === "Escape") && panelEl && !panelEl.hidden) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      togglePanel(false);
    }
  }, true);

  if (typeof location !== "undefined" && new URLSearchParams(location.search).get("mod") === "1") {
    window.addEventListener("DOMContentLoaded", () => togglePanel(true));
  }
})();
