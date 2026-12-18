/**
 * BPT TH345 Interactive Scheduler Card for Home Assistant Lovelace
 * 3 livelli di temperatura (T1, T2, T3) x 48 fasce da 30 minuti x 7 giorni.
 * Supporta sia modalità zona singola (entity_prefix/days) sia multi-stanza (rooms)
 * con menù a tendina, copia programmazione tra stanze (settimana o giorno),
 * blocco touch, fuocherello di zona, evidenziazione fascia attiva e lcd_mono fixato.
 */

const DAYS = [
  { key: "lun", num: "1", short: "Lun", full: "Lunedì" },
  { key: "mar", num: "2", short: "Mar", full: "Martedì" },
  { key: "mer", num: "3", short: "Mer", full: "Mercoledì" },
  { key: "gio", num: "4", short: "Gio", full: "Giovedì" },
  { key: "ven", num: "5", short: "Ven", full: "Venerdì" },
  { key: "sab", num: "6", short: "Sab", full: "Sabato" },
  { key: "dom", num: "7", short: "Dom", full: "Domenica" },
];

const DEFAULT_PATTERN = "111111112222333311111111333222222222333333331111";

const ICON_LOCK_CLOSED =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

const ICON_LOCK_OPEN =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';

const ICON_FLAME =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>';

const ICON_CHEVRON =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

function escapeHtml(str) {
  const amp = String.fromCharCode(38);
  return String(str ?? "")
    .split(amp).join(amp + "amp;")
    .split("<").join(amp + "lt;")
    .split(">").join(amp + "gt;")
    .split('"').join(amp + "quot;")
    .split("'").join(amp + "#39;");
}

function slugifyId(str, fallback) {
  const s = String(str ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return s || fallback;
}

class BptTh345SchedulerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._domBuilt = false;

    const todayIdx = (new Date().getDay() + 6) % 7;
    this._selectedDay = DAYS[todayIdx].key;
    this._selectedRoomId = null;
    this._copyRoomScope = "week";
    this._brush = "auto";
    this._viewMode = "all";
    this._locked = true;
    this._roomsModalOpen = false;

    this._drafts = {};
    this._dirtyMap = {};
    this._isDragging = false;
    this._lastSlot = null;
    this._activePointerId = null;
    this._hoverSlot = null;
    this._saving = false;
    this._statusMsg = "";
    this._statusType = "";
    this._statusTimer = null;
    this._clockTimer = null;
    this._mediaQuery = null;
    this._onThemeChange = null;
    this._lastSig = "";
    this._primaryTempEntityId = null;
    this._primaryIsGroup = false;
    this._coldestEntityId = null;
  }

  static getConfigElement() {
    return undefined;
  }

  static getStubConfig() {
    return {
      title: "Zona Giorno",
      entity_prefix: "input_text.crono_giorno",
      temps: {
        t1: "input_number.t_sleep_giorno",
        t2: "input_number.t_home_giorno",
        t3: "input_number.t_comfort_giorno",
      },
      labels: {
        t1: "Sleep",
        t2: "Home",
        t3: "Comfort",
      },
      room_entities: [
        { entity: "climate.termostato_salotto", name: "Salotto" },
        { entity: "climate.termostato_cucina", name: "Cucina" },
      ],
      switch_entity: "switch.tasmota2_2",
      show_border: true,
      show_header_badge: false,
      show_zone_flame: true,
      show_coldest: true,
      show_coldest_name: true,
      show_heating_badge: true,
      heating_label: "In riscaldamento",
      start_locked: true,
      auto_lock_on_save: true,
      lcd_mono: false,
    };
  }

  _parseDayEntities(src, label) {
    const dayEntities = {};
    for (const d of DAYS) {
      if (src.days && src.days[d.key]) {
        dayEntities[d.key] = src.days[d.key];
      } else if (src.entity_prefix) {
        dayEntities[d.key] = `${src.entity_prefix}_${d.key}`;
      }
      if (!dayEntities[d.key]) {
        throw new Error(`Entità mancante per il giorno '${d.key}' (${label}).`);
      }
    }
    return dayEntities;
  }

  _parseRoomEntities(src) {
    const roomEntities = [];
    if (Array.isArray(src.room_entities)) {
      for (const item of src.room_entities) {
        if (typeof item === "string" && item.trim()) {
          roomEntities.push({ entity: item.trim(), name: null });
        } else if (
          item &&
          typeof item === "object" &&
          typeof item.entity === "string" &&
          item.entity.trim()
        ) {
          roomEntities.push({
            entity: item.entity.trim(),
            name: typeof item.name === "string" && item.name.trim() ? item.name.trim() : null,
          });
        }
      }
    } else if (typeof src.entity === "string" && src.entity.trim()) {
      roomEntities.push({
        entity: src.entity.trim(),
        name: typeof src.short_name === "string" && src.short_name.trim()
          ? src.short_name.trim()
          : typeof src.name === "string" && src.name.trim()
          ? src.name.trim()
          : null,
      });
    } else if (typeof src.current_temp_entity === "string" && src.current_temp_entity.trim()) {
      roomEntities.push({ entity: src.current_temp_entity.trim(), name: null });
    }
    return roomEntities;
  }

  setConfig(config) {
    const defaultPattern =
      typeof config.default_pattern === "string" && /^[123]{48}$/.test(config.default_pattern)
        ? config.default_pattern
        : DEFAULT_PATTERN;

    const rooms = [];
    const usedIds = new Set();

    if (Array.isArray(config.rooms) && config.rooms.length > 0) {
      config.rooms.forEach((item, idx) => {
        if (!item || typeof item !== "object") {
          throw new Error(`Voce non valida in 'rooms' alla posizione ${idx + 1}.`);
        }
        if (!item.entity_prefix && !item.days) {
          throw new Error(
            `Specifica 'entity_prefix' oppure 'days' per la stanza '${item.name || idx + 1}'.`
          );
        }
        const name = typeof item.name === "string" && item.name.trim()
          ? item.name.trim()
          : `Stanza ${idx + 1}`;
        let baseId = slugifyId(item.id || name || item.entity_prefix, `room_${idx + 1}`);
        let uniqueId = baseId;
        let suffix = 2;
        while (usedIds.has(uniqueId)) {
          uniqueId = `${baseId}_${suffix++}`;
        }
        usedIds.add(uniqueId);

        const roomDefault =
          typeof item.default_pattern === "string" && /^[123]{48}$/.test(item.default_pattern)
            ? item.default_pattern
            : defaultPattern;

        rooms.push({
          id: uniqueId,
          name,
          shortName:
            typeof item.short_name === "string" && item.short_name.trim()
              ? item.short_name.trim()
              : null,
          dayEntities: this._parseDayEntities(item, name),
          room_entities: this._parseRoomEntities(item),
          defaultPattern: roomDefault,
        });
      });
    } else {
      if (!config.entity_prefix && !config.days) {
        throw new Error(
          "Specifica 'rooms' oppure 'entity_prefix' / la mappa 'days' (lun..dom)."
        );
      }
      rooms.push({
        id: "__default__",
        name: config.title || "Cronotermostato",
        shortName: null,
        dayEntities: this._parseDayEntities(config, config.title || "zona"),
        room_entities: this._parseRoomEntities(config),
        defaultPattern,
      });
    }

    const barHeightNum = Number(config.bar_height);
    const rawOn = config.switch_labels?.on ?? config.switch_labels?.true;
    const rawOff = config.switch_labels?.off ?? config.switch_labels?.false;

    const allZoneEntities = [];
    const seenEntities = new Set();
    for (const r of rooms) {
      for (const re of r.room_entities) {
        if (!seenEntities.has(re.entity)) {
          seenEntities.add(re.entity);
          allZoneEntities.push(re);
        }
      }
    }
    if (Array.isArray(config.room_entities)) {
      for (const re of this._parseRoomEntities(config)) {
        if (!seenEntities.has(re.entity)) {
          seenEntities.add(re.entity);
          allZoneEntities.push(re);
        }
      }
    }

    this._config = {
      title: config.title || "Cronotermostato",
      rooms,
      isMultiRoom: rooms.length > 1,
      allZoneEntities,
      temps: {
        t1: config.temps?.t1 ?? 16.0,
        t2: config.temps?.t2 ?? 18.5,
        t3: config.temps?.t3 ?? 20.5,
      },
      labels: {
        t1: config.labels?.t1 || "Sleep",
        t2: config.labels?.t2 || "Home",
        t3: config.labels?.t3 || "Comfort",
      },
      colors: {
        t1: typeof config.colors?.t1 === "string" ? config.colors.t1.trim() : null,
        t2: typeof config.colors?.t2 === "string" ? config.colors.t2.trim() : null,
        t3: typeof config.colors?.t3 === "string" ? config.colors.t3.trim() : null,
        accent: typeof config.colors?.accent === "string" ? config.colors.accent.trim() : null,
        now_ring:
          typeof config.colors?.now_ring === "string" ? config.colors.now_ring.trim() : null,
      },
      switch_labels: {
        on: typeof rawOn === "string" ? rawOn : "ON",
        off: typeof rawOff === "string" ? rawOff : "OFF",
      },
      switch_entity: config.switch_entity || null,
      lcd_mono: Boolean(config.lcd_mono),
      show_border: config.show_border !== false,
      show_copy_bar: config.show_copy_bar !== false,
      show_room_copy_bar: config.show_room_copy_bar !== false,
      show_header_badge: config.show_header_badge === true,
      show_zone_flame: config.show_zone_flame !== false,
      show_coldest: config.show_coldest !== false,
      show_coldest_name: config.show_coldest_name !== false,
      show_heating_badge: config.show_heating_badge !== false,
      heating_label:
        typeof config.heating_label === "string" ? config.heating_label : "In riscaldamento",
      bar_height: Number.isFinite(barHeightNum) && barHeightNum >= 48 ? Math.round(barHeightNum) : null,
      start_locked: config.start_locked !== false,
      auto_lock_on_save: config.auto_lock_on_save !== false,
      defaultPattern,
    };

    if (!this._selectedRoomId || !rooms.some((r) => r.id === this._selectedRoomId)) {
      this._selectedRoomId = rooms[0].id;
    }

    this._locked = this._config.start_locked;
    this._roomsModalOpen = false;
    this._copyRoomScope = "week";

    if (this._domBuilt) {
      this._domBuilt = false;
      this.shadowRoot.innerHTML = "";
    }
    this._drafts = {};
    this._dirtyMap = {};
    this._lastSig = "";

    this._buildDom();
    if (this._hass) this._refresh(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    if (!this._domBuilt) this._buildDom();

    this._applyTheme();

    const sig = this._computeHassSignature();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._refresh(false);
    }
  }

  connectedCallback() {
    if (this._clockTimer) clearInterval(this._clockTimer);
    this._clockTimer = setInterval(() => {
      if (this._config && this._hass && this._domBuilt) {
        this._updateClockAndNowBar();
      }
    }, 30000);

    this._mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)") || null;
    if (this._mediaQuery) {
      this._onThemeChange = () => this._applyTheme();
      if (this._mediaQuery.addEventListener) {
        this._mediaQuery.addEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.addListener) {
        this._mediaQuery.addListener(this._onThemeChange);
      }
    }
    this._applyTheme();
  }

  disconnectedCallback() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
      this._statusTimer = null;
    }
    if (this._mediaQuery && this._onThemeChange) {
      if (this._mediaQuery.removeEventListener) {
        this._mediaQuery.removeEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.removeListener) {
        this._mediaQuery.removeListener(this._onThemeChange);
      }
      this._onThemeChange = null;
    }
  }

  _isDarkMode() {
    if (typeof this._hass?.themes?.darkMode === "boolean") {
      return this._hass.themes.darkMode;
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
  }

  _applyTheme() {
    if (!this._elCard) return;
    this._elCard.dataset.theme = this._isDarkMode() ? "dark" : "light";
  }

  _applyCustomStyles() {
    if (!this._elCard || !this._config) return;
    const { colors, bar_height, lcd_mono } = this._config;
    if (!lcd_mono) {
      if (colors.t1) this._elCard.style.setProperty("--c-t1", colors.t1);
      if (colors.t2) this._elCard.style.setProperty("--c-t2", colors.t2);
      if (colors.t3) this._elCard.style.setProperty("--c-t3", colors.t3);
      if (colors.now_ring) this._elCard.style.setProperty("--now-ring", colors.now_ring);
    }
    if (colors.accent) this._elCard.style.setProperty("--accent", colors.accent);
    if (bar_height) this._elCard.style.setProperty("--bar-height", `${bar_height}px`);
  }

  getCardSize() {
    return this._config?.isMultiRoom ? 10 : 9;
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
    };
  }

  _getRoomById(roomId) {
    if (!this._config?.rooms?.length) return null;
    return this._config.rooms.find((r) => r.id === roomId) || this._config.rooms[0];
  }

  _currentRoom() {
    return this._getRoomById(this._selectedRoomId);
  }

  _getDirtySet(roomId, create = false) {
    if (!this._dirtyMap[roomId]) {
      if (!create) return null;
      this._dirtyMap[roomId] = new Set();
    }
    return this._dirtyMap[roomId];
  }

  _isDayDirty(roomId, dayKey) {
    return Boolean(this._dirtyMap[roomId]?.has(dayKey));
  }

  _isRoomDirty(roomId) {
    return (this._dirtyMap[roomId]?.size || 0) > 0;
  }

  _getDirtyEntries() {
    const out = [];
    for (const room of this._config.rooms) {
      const set = this._dirtyMap[room.id];
      if (!set || set.size === 0) continue;
      for (const dayKey of set) {
        out.push({ room, dayKey });
      }
    }
    return out;
  }

  _getDirtyStats() {
    let totalDays = 0;
    let totalRooms = 0;
    for (const room of this._config.rooms) {
      const sz = this._dirtyMap[room.id]?.size || 0;
      if (sz > 0) {
        totalRooms++;
        totalDays += sz;
      }
    }
    return { totalDays, totalRooms };
  }

  _setDraftPattern(roomId, dayKey, pattern) {
    const room = this._getRoomById(roomId);
    if (!room) return;
    const saved = this._getSavedState(dayKey, roomId);
    if (!saved.valid || pattern !== saved.pattern) {
      if (!this._drafts[roomId]) this._drafts[roomId] = {};
      this._drafts[roomId][dayKey] = pattern;
      this._getDirtySet(roomId, true).add(dayKey);
    } else {
      if (this._drafts[roomId]) {
        delete this._drafts[roomId][dayKey];
        if (Object.keys(this._drafts[roomId]).length === 0) {
          delete this._drafts[roomId];
        }
      }
      if (this._dirtyMap[roomId]) {
        this._dirtyMap[roomId].delete(dayKey);
        if (this._dirtyMap[roomId].size === 0) {
          delete this._dirtyMap[roomId];
        }
      }
    }
  }

  _todayKey() {
    return DAYS[(new Date().getDay() + 6) % 7].key;
  }

  _nowSlot() {
    const now = new Date();
    return now.getHours() * 2 + (now.getMinutes() >= 30 ? 1 : 0);
  }

  _slotToTime(slot) {
    const h = Math.floor(slot / 2);
    const m = slot % 2 === 0 ? "00" : "30";
    return `${String(h).padStart(2, "0")}:${m}`;
  }

  _slotRangeLabel(slot) {
    return `${this._slotToTime(slot)}–${this._slotToTime(slot + 1)}`;
  }

  _viewRange() {
    if (this._viewMode === "am") {
      return { start: 0, count: 24, startH: 0, spanH: 12, ticks: [0, 2, 4, 6, 8, 10, 12] };
    }
    if (this._viewMode === "pm") {
      return { start: 24, count: 24, startH: 12, spanH: 12, ticks: [12, 14, 16, 18, 20, 22, 24] };
    }
    return { start: 0, count: 48, startH: 0, spanH: 24, ticks: [0, 4, 8, 12, 16, 20, 24] };
  }

  _computeHassSignature() {
    const parts = [this._isDarkMode() ? "dark" : "light"];
    for (const room of this._config.rooms) {
      for (const d of DAYS) {
        const eid = room.dayEntities[d.key];
        parts.push(this._hass.states[eid]?.state ?? "__MISSING__");
      }
    }
    for (const k of ["t1", "t2", "t3"]) {
      const ref = this._config.temps[k];
      if (typeof ref === "string" && ref.includes(".")) {
        parts.push(this._hass.states[ref]?.state ?? "");
      }
    }
    for (const re of this._config.allZoneEntities) {
      const obj = this._hass.states[re.entity];
      const val = obj?.attributes?.current_temperature ?? obj?.state ?? "";
      const target = obj?.attributes?.temperature ?? "";
      const hvac = obj?.attributes?.hvac_action ?? obj?.state ?? "";
      parts.push(`${re.entity}=${val},${target},${hvac}`);
    }
    if (this._config.switch_entity) {
      parts.push(this._hass.states[this._config.switch_entity]?.state ?? "");
    }
    return parts.join("|");
  }

  _getSavedState(dayKey, roomId = this._selectedRoomId) {
    const room = this._getRoomById(roomId);
    const eid = room?.dayEntities?.[dayKey];
    const st = eid ? this._hass?.states?.[eid]?.state : undefined;
    const valid = typeof st === "string" && /^[123]{48}$/.test(st);
    return {
      pattern: valid ? st : room?.defaultPattern || this._config.defaultPattern,
      valid,
      entityId: eid,
      missing: !eid || !this._hass?.states?.[eid],
    };
  }

  _getUninitializedEntries() {
    const out = [];
    for (const room of this._config.rooms) {
      for (const d of DAYS) {
        const s = this._getSavedState(d.key, room.id);
        if (!s.valid && !s.missing) {
          out.push({ room, dayKey: d.key });
        }
      }
    }
    return out;
  }

  _getMissingEntities() {
    const missing = [];
    for (const room of this._config.rooms) {
      for (const d of DAYS) {
        const eid = room.dayEntities[d.key];
        if (!this._hass?.states?.[eid]) {
          missing.push(eid);
        }
      }
    }
    return missing;
  }

  _getDraftPattern(dayKey, roomId = this._selectedRoomId) {
    if (this._isDayDirty(roomId, dayKey) && this._drafts[roomId]?.[dayKey]) {
      return this._drafts[roomId][dayKey];
    }
    return this._getSavedState(dayKey, roomId).pattern;
  }

  _resolveTemp(levelChar) {
    const key = `t${levelChar}`;
    const ref = this._config.temps[key];
    if (typeof ref === "string" && ref.includes(".")) {
      const obj = this._hass?.states?.[ref];
      const num = parseFloat(obj?.state);
      return {
        num: Number.isFinite(num) ? num : null,
        text: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
        entityId: ref,
      };
    }
    const num = parseFloat(ref);
    return {
      num: Number.isFinite(num) ? num : null,
      text: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
      entityId: null,
    };
  }

  _getEntityLabel(roomEntity, stateObj) {
    if (roomEntity.name) return roomEntity.name;
    const friendly = stateObj?.attributes?.friendly_name;
    if (typeof friendly === "string" && friendly.trim()) {
      return friendly.replace(/^Termostato\s+/i, "").trim();
    }
    return roomEntity.entity.split(".").pop().replace(/_/g, " ");
  }

  _analyzeEntities(entities) {
    if (!entities || entities.length === 0) return null;

    const valid = [];
    const details = [];
    const tooltipParts = [];
    for (const re of entities) {
      const obj = this._hass?.states?.[re.entity];
      const label = this._getEntityLabel(re, obj);
      if (!obj) {
        tooltipParts.push(`${label}: --.-°C`);
        details.push({
          entityId: re.entity,
          name: label,
          tempText: "--.-°C",
          targetText: null,
          hvacAction: "",
          stateText: "Non disp.",
          isHeating: false,
        });
        continue;
      }
      const isClimate = re.entity.startsWith("climate.");
      const raw = isClimate ? obj.attributes?.current_temperature : obj.state;
      const num = parseFloat(raw);
      const targetNum = isClimate ? parseFloat(obj.attributes?.temperature) : NaN;
      const hvacAction = isClimate ? String(obj.attributes?.hvac_action || "") : "";
      const isHeating = hvacAction === "heating";
      let stateText = obj.state;
      if (isHeating) stateText = "In riscaldamento";
      else if (obj.state === "heat") stateText = "Attivo";
      else if (obj.state === "off") stateText = "Spento";

      details.push({
        entityId: re.entity,
        name: label,
        tempText: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
        targetText: Number.isFinite(targetNum) ? `${targetNum.toFixed(1)}°C` : null,
        hvacAction,
        stateText,
        isHeating,
      });

      if (Number.isFinite(num)) {
        valid.push({ entityId: re.entity, name: label, temp: num });
        tooltipParts.push(`${label}: ${num.toFixed(1)}°C`);
      } else {
        tooltipParts.push(`${label}: --.-°C`);
      }
    }

    const heatingRooms = details.filter((r) => r.isHeating);
    const isHeating = heatingRooms.length > 0;
    const heatingTooltip = isHeating
      ? `${this._config.heating_label}: ${heatingRooms.map((r) => r.name).join(", ")}`
      : "";

    const isGroup = entities.length > 1;
    let avgNum = null;
    let avgText = "--.-°C";
    let coldest = null;

    if (valid.length > 0) {
      avgNum = valid.reduce((acc, r) => acc + r.temp, 0) / valid.length;
      avgText = `${avgNum.toFixed(1)}°C`;

      if (valid.length > 1) {
        coldest = valid[0];
        for (let i = 1; i < valid.length; i++) {
          if (valid[i].temp < coldest.temp) {
            coldest = valid[i];
          }
        }
      }
    }

    return {
      isGroup,
      avgNum,
      avgText,
      primaryEntityId: entities[0].entity,
      primaryTitle: isGroup
        ? `Clicca per aprire tutti i termostati (${tooltipParts.join(" · ")})`
        : `Apri ${details[0]?.name || entities[0].entity}`,
      coldest: coldest
        ? {
            entityId: coldest.entityId,
            name: coldest.name,
            text: `${coldest.temp.toFixed(1)}°C`,
          }
        : null,
      rooms: details,
      isHeating,
      heatingTooltip,
    };
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId },
      })
    );
  }

  _toggleRoomsModal(forceState) {
    this._roomsModalOpen =
      typeof forceState === "boolean" ? forceState : !this._roomsModalOpen;
    if (!this._elRoomsModal) return;
    if (this._roomsModalOpen) {
      this._renderRoomsModal();
      this._elRoomsModal.hidden = false;
    } else {
      this._elRoomsModal.hidden = true;
    }
  }

  _renderRoomsModal() {
    if (!this._elRoomsList) return;
    const zoneInfo = this._analyzeEntities(this._config.allZoneEntities);
    this._elRoomsList.innerHTML = "";
    if (!zoneInfo || !zoneInfo.rooms.length) return;

    for (const room of zoneInfo.rooms) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "room-row";
      row.innerHTML = `
        <div class="room-left">
          <span class="room-name">${escapeHtml(room.name)}</span>
          <span class="room-sub">${escapeHtml(room.stateText)}${
        room.targetText ? ` · Set ${escapeHtml(room.targetText)}` : ""
      }</span>
        </div>
        <div class="room-right">
          <span class="room-temp${room.isHeating ? " heating" : ""}">${escapeHtml(room.tempText)}</span>
        </div>
      `;
      row.addEventListener("click", () => {
        this._toggleRoomsModal(false);
        this._openMoreInfo(room.entityId);
      });
      this._elRoomsList.appendChild(row);
    }
  }

  _setStatus(msg, type = "info", durationMs = 3000) {
    this._statusMsg = msg;
    this._statusType = type;
    if (this._statusTimer) clearTimeout(this._statusTimer);
    this._renderFooter();
    if (durationMs > 0) {
      this._statusTimer = setTimeout(() => {
        this._statusMsg = "";
        this._statusType = "";
        this._renderFooter();
      }, durationMs);
    }
  }

  _buildDom() {
    const monoClass = this._config.lcd_mono ? "lcd-mono" : "";
    const borderClass = this._config.show_border ? "" : "no-border";
    const initialTheme = this._isDarkMode() ? "dark" : "light";

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: transparent;
          height: auto;
        }

        [hidden] {
          display: none !important;
        }

        ha-card,
        ha-card[data-theme="dark"] {
          --text-main: var(--primary-text-color, #eef3f6);
          --text-muted: var(--secondary-text-color, #9bb0bc);
          --card-border: rgba(255, 255, 255, 0.16);
          --border-subtle: rgba(255, 255, 255, 0.12);
          --btn-bg: rgba(255, 255, 255, 0.06);
          --btn-hover: rgba(255, 255, 255, 0.13);
          --btn-border: rgba(255, 255, 255, 0.14);
          --btn-text: var(--primary-text-color, #d6e2e8);
          --select-opt-bg: #1e293b;
          --select-opt-ink: #eef3f6;
          --lcd-panel: rgba(0, 0, 0, 0.22);
          --lcd-ink: var(--primary-text-color, #e4eef2);
          --lcd-muted: var(--secondary-text-color, #8ea0aa);
          --lcd-shadow: inset 0 1px 6px rgba(0, 0, 0, 0.24);
          --modal-bg: #1e293b;
          --modal-border: rgba(255, 255, 255, 0.14);
          --seg-off: rgba(255, 255, 255, 0.08);
          --mark-hour: rgba(255, 255, 255, 0.10);
          --mark-major: rgba(255, 255, 255, 0.26);
          --c-t1: #38bdf8;
          --c-t2: #f59e0b;
          --c-t3: #ef4444;
          --accent: #38bdf8;
          --accent-soft: rgba(56, 189, 248, 0.18);
          --accent-border: rgba(56, 189, 248, 0.60);
          --ok: #4ade80;
          --ok-bg: rgba(74, 222, 128, 0.16);
          --ok-border: rgba(74, 222, 128, 0.35);
          --off-ink: #fca5a5;
          --off-bg: rgba(248, 113, 113, 0.14);
          --off-border: rgba(248, 113, 113, 0.32);
          --zone-heat-ink: #fb923c;
          --heat-ink: #fb923c;
          --heat-bg: rgba(249, 115, 22, 0.16);
          --heat-border: rgba(249, 115, 22, 0.42);
          --warn: #fbbf24;
          --danger: #f87171;
          --now-ring: #4ade80;
          --save-bg: #38bdf8;
          --save-ink: #0b1620;
          --hover-filter: brightness(1.22);
          --inactive-bar-opacity: 0.44;
          --editing-inactive-opacity: 0.72;
          --active-bar-filter: saturate(1.28) brightness(1.08);
          --bar-height: 92px;
        }

        ha-card[data-theme="light"] {
          --text-main: var(--primary-text-color, #1e293b);
          --text-muted: var(--secondary-text-color, #52606d);
          --card-border: rgba(15, 23, 42, 0.16);
          --border-subtle: rgba(15, 23, 42, 0.12);
          --btn-bg: rgba(15, 23, 42, 0.045);
          --btn-hover: rgba(15, 23, 42, 0.10);
          --btn-border: rgba(15, 23, 42, 0.15);
          --btn-text: var(--primary-text-color, #1e293b);
          --select-opt-bg: #ffffff;
          --select-opt-ink: #1e293b;
          --lcd-panel: rgba(15, 23, 42, 0.035);
          --lcd-ink: var(--primary-text-color, #0f172a);
          --lcd-muted: var(--secondary-text-color, #475569);
          --lcd-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.04);
          --modal-bg: #ffffff;
          --modal-border: rgba(15, 23, 42, 0.14);
          --seg-off: rgba(15, 23, 42, 0.09);
          --mark-hour: rgba(15, 23, 42, 0.12);
          --mark-major: rgba(15, 23, 42, 0.28);
          --c-t1: #0284c7;
          --c-t2: #d97706;
          --c-t3: #dc2626;
          --accent: #0284c7;
          --accent-soft: rgba(2, 132, 199, 0.14);
          --accent-border: rgba(2, 132, 199, 0.60);
          --ok: #15803d;
          --ok-bg: rgba(22, 163, 74, 0.13);
          --ok-border: rgba(22, 163, 74, 0.40);
          --off-ink: #b91c1c;
          --off-bg: rgba(220, 38, 38, 0.10);
          --off-border: rgba(220, 38, 38, 0.35);
          --zone-heat-ink: #ea580c;
          --heat-ink: #c2410c;
          --heat-bg: rgba(234, 88, 12, 0.12);
          --heat-border: rgba(234, 88, 12, 0.40);
          --warn: #b45309;
          --danger: #dc2626;
          --now-ring: #16a34a;
          --save-bg: #0284c7;
          --save-ink: #ffffff;
          --hover-filter: brightness(0.90);
          --inactive-bar-opacity: 0.40;
          --editing-inactive-opacity: 0.72;
          --active-bar-filter: saturate(1.28) brightness(0.92);
        }

        ha-card[data-theme].lcd-mono {
          --lcd-panel: #9aa78c;
          --lcd-ink: #1b2218;
          --lcd-muted: #2f392c;
          --lcd-shadow: inset 0 1px 6px rgba(27, 34, 24, 0.25);
          --seg-off: rgba(27, 34, 24, 0.11);
          --mark-hour: rgba(27, 34, 24, 0.16);
          --mark-major: rgba(27, 34, 24, 0.38);
          --c-t1: #232b20;
          --c-t2: #232b20;
          --c-t3: #232b20;
          --heat-ink: #1b2218;
          --heat-bg: rgba(27, 34, 24, 0.14);
          --heat-border: rgba(27, 34, 24, 0.36);
          --now-ring: #1b2218;
          --hover-filter: brightness(0.84);
          --inactive-bar-opacity: 0.36;
          --editing-inactive-opacity: 0.70;
          --active-bar-filter: brightness(0.72);
        }

        ha-card.lcd-mono .lcd-screen {
          border-color: rgba(27, 34, 24, 0.28);
        }

        ha-card.lcd-mono .swatch {
          box-shadow: 0 0 0 1px rgba(154, 167, 140, 0.85);
        }

        ha-card {
          position: relative;
          background: transparent !important;
          background-color: transparent !important;
          border: 1px solid var(--card-border);
          box-shadow: none;
          color: var(--text-main);
          border-radius: 16px;
          padding: 14px;
          height: auto;
          font-family: var(--ha-card-font-family, system-ui, -apple-system, sans-serif);
          box-sizing: border-box;
        }

        ha-card.no-border {
          border-color: transparent;
        }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .title-wrap {
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 0;
        }
        .zone-title {
          font-size: 22px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.2px;
          color: var(--text-main);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .zone-flame {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--zone-heat-ink);
          flex-shrink: 0;
          cursor: pointer;
        }
        .zone-flame svg {
          width: 20px;
          height: 20px;
          display: block;
          animation: flamePulse 1.6s ease-in-out infinite;
        }
        .top-badges {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }
        .badge {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          background: var(--btn-bg);
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
          letter-spacing: 0.25px;
        }
        .badge.on {
          background: var(--ok-bg);
          color: var(--ok);
          border: 1px solid var(--ok-border);
        }
        .badge.off {
          background: var(--off-bg);
          color: var(--off-ink);
          border: 1px solid var(--off-border);
        }

        .lock-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid var(--btn-border);
          background: var(--btn-bg);
          color: var(--btn-text);
          cursor: pointer;
          font-family: inherit;
          line-height: 1.2;
          transition: background 0.14s, border-color 0.14s, color 0.14s;
        }
        .lock-btn:hover {
          background: var(--btn-hover);
        }
        .lock-btn.unlocked {
          background: var(--accent-soft);
          border-color: var(--accent);
          color: var(--accent);
        }
        .lock-btn svg {
          display: block;
          flex-shrink: 0;
        }

        /* Selettore stanza a tendina */
        .room-selector-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }
        .room-selector-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          flex-shrink: 0;
        }
        .select-wrap {
          position: relative;
          flex: 1;
          min-width: 0;
        }
        .room-select,
        .copy-room-select {
          width: 100%;
          appearance: none;
          -webkit-appearance: none;
          background: var(--btn-bg);
          color: var(--text-main);
          border: 1px solid var(--btn-border);
          border-radius: 9px;
          padding: 6px 30px 6px 10px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.3;
          cursor: pointer;
          transition: background 0.12s, border-color 0.12s;
          box-sizing: border-box;
        }
        .copy-room-select {
          padding: 5px 26px 5px 8px;
          font-size: 11px;
          border-radius: 8px;
        }
        .room-select:hover,
        .copy-room-select:hover {
          background: var(--btn-hover);
          border-color: var(--accent-border);
        }
        .room-select:focus,
        .copy-room-select:focus {
          outline: none;
          border-color: var(--accent);
        }
        .room-select option,
        .copy-room-select option {
          background-color: var(--select-opt-bg);
          color: var(--select-opt-ink);
        }
        .select-chevron {
          position: absolute;
          right: 9px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
          display: flex;
          align-items: center;
        }
        .select-wrap.compact .select-chevron {
          right: 6px;
        }

        .day-selector {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 4px;
          margin-bottom: 10px;
        }
        .day-btn {
          position: relative;
          border: 1px solid var(--border-subtle);
          background: var(--btn-bg);
          color: var(--btn-text);
          border-radius: 8px;
          padding: 6px 2px 8px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1px;
          font-family: inherit;
          transition: background 0.12s, color 0.12s, border-color 0.12s;
        }
        .day-btn:hover {
          background: var(--btn-hover);
        }
        .day-btn .d-num {
          font-size: 10px;
          opacity: 0.72;
          font-weight: 600;
        }
        .day-btn .d-name {
          font-size: 12px;
          font-weight: 700;
        }
        .day-btn.selected {
          background: var(--accent-soft);
          border-color: var(--accent-border);
          color: var(--text-main);
        }
        .day-btn.selected::after {
          content: "";
          position: absolute;
          left: 20%;
          right: 20%;
          bottom: 2px;
          height: 3px;
          border-radius: 2px;
          background: var(--accent);
        }
        .day-btn .dot-today,
        .day-btn .dot-dirty {
          position: absolute;
          top: 4px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }
        .day-btn .dot-today {
          left: 5px;
          background: var(--ok);
        }
        .day-btn .dot-dirty {
          right: 5px;
          background: var(--warn);
        }

        .lcd-screen {
          background: var(--lcd-panel);
          color: var(--lcd-ink);
          border-radius: 12px;
          padding: 12px 12px 10px;
          border: 1px solid var(--border-subtle);
          box-shadow: var(--lcd-shadow);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        ha-card.is-editing .lcd-screen {
          border-color: var(--accent-border);
          box-shadow: 0 0 0 2px var(--accent-soft), var(--lcd-shadow);
        }

        .lcd-header {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 10px;
        }
        .lcd-time-temp {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 8px;
          flex-wrap: wrap;
        }
        .lcd-clock-wrap {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex-wrap: nowrap;
          flex-shrink: 0;
        }
        .lcd-temps-right {
          display: flex;
          align-items: baseline;
          justify-content: flex-end;
          gap: 8px;
          margin-left: auto;
          flex-wrap: nowrap;
          min-width: 0;
        }
        .lcd-clock {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: 0.8px;
          line-height: 1;
        }
        .heating-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 8px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.2;
          color: var(--heat-ink);
          background: var(--heat-bg);
          border: 1px solid var(--heat-border);
          white-space: nowrap;
        }
        .heating-badge svg {
          display: block;
          flex-shrink: 0;
          animation: flamePulse 1.6s ease-in-out infinite;
        }
        @keyframes flamePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.72; transform: scale(0.92); }
        }
        .lcd-temp {
          display: inline-flex;
          align-items: baseline;
          gap: 5px;
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 23px;
          font-weight: 700;
          letter-spacing: 0.4px;
          line-height: 1;
          cursor: pointer;
          opacity: 0.94;
          white-space: nowrap;
        }
        .lcd-temp:hover {
          text-decoration: underline;
        }
        .avg-badge {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--lcd-muted);
          opacity: 0.85;
        }
        .lcd-coldest {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--c-t1);
          line-height: 1.1;
          cursor: pointer;
          opacity: 0.92;
          white-space: nowrap;
        }
        .lcd-coldest:hover {
          text-decoration: underline;
          opacity: 1;
        }
        .lcd-readout {
          font-size: 12px;
          font-weight: 600;
          color: var(--lcd-muted);
          text-align: left;
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        }
        .lcd-readout strong {
          color: var(--lcd-ink);
        }

        .chart-grid {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 6px;
          align-items: stretch;
        }
        .y-axis {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          font-size: 11px;
          font-weight: 800;
          color: var(--lcd-muted);
          user-select: none;
          text-align: right;
          padding-right: 2px;
        }
        .bars {
          display: grid;
          grid-template-columns: repeat(var(--cols, 48), minmax(0, 1fr));
          gap: 1.5px;
          height: var(--bar-height, 92px);
          touch-action: pan-y pinch-zoom;
          user-select: none;
          -webkit-user-select: none;
          cursor: default;
          position: relative;
          --dim-opacity: var(--inactive-bar-opacity, 0.44);
        }
        ha-card.is-editing .bars {
          touch-action: none;
          cursor: crosshair;
          --dim-opacity: var(--editing-inactive-opacity, 0.72);
        }
        .bar {
          display: flex;
          flex-direction: column-reverse;
          gap: 3px;
          position: relative;
          border-radius: 2px;
          padding: 1px 0;
        }
        .bar.hour-mark {
          box-shadow: -1px 0 0 var(--mark-hour);
        }
        .bar.major-mark {
          box-shadow: -1px 0 0 var(--mark-major);
        }
        .bar.is-now {
          outline: 1.5px solid var(--now-ring);
          outline-offset: 0px;
          z-index: 2;
        }
        .bar.is-hover {
          filter: var(--hover-filter);
        }
        .seg {
          flex: 1;
          border-radius: 2px;
          background: var(--seg-off);
          transition: background 0.06s linear, opacity 0.14s ease;
        }
        .bar[data-level="1"] .seg-1 {
          background: var(--c-t1);
        }
        .bar[data-level="2"] .seg-1,
        .bar[data-level="2"] .seg-2 {
          background: var(--c-t2);
        }
        .bar[data-level="3"] .seg-1,
        .bar[data-level="3"] .seg-2,
        .bar[data-level="3"] .seg-3 {
          background: var(--c-t3);
        }
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="1"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="2"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="2"] .seg-2,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-2,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-3 {
          opacity: var(--dim-opacity);
        }
        .bars.has-now .bar.is-now[data-level="1"] .seg-1,
        .bars.has-now .bar.is-now[data-level="2"] .seg-1,
        .bars.has-now .bar.is-now[data-level="2"] .seg-2,
        .bars.has-now .bar.is-now[data-level="3"] .seg-1,
        .bars.has-now .bar.is-now[data-level="3"] .seg-2,
        .bars.has-now .bar.is-now[data-level="3"] .seg-3 {
          opacity: 1;
          filter: var(--active-bar-filter);
        }

        .x-axis-wrap {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 6px;
          margin-top: 5px;
        }
        .x-axis {
          position: relative;
          height: 14px;
          font-size: 10px;
          font-weight: 700;
          color: var(--lcd-muted);
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        }
        .x-tick {
          position: absolute;
          top: 0;
          transform: translateX(-50%);
          white-space: nowrap;
        }
        .x-tick.first {
          transform: translateX(0);
        }
        .x-tick.last {
          transform: translateX(-100%);
        }

        .controls-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .pill-group {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }
        .pill-btn {
          border: 1px solid var(--btn-border);
          background: var(--btn-bg);
          color: var(--btn-text);
          border-radius: 8px;
          padding: 5px 8px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: background 0.12s, border-color 0.12s;
        }
        .pill-btn:hover {
          background: var(--btn-hover);
        }
        .pill-btn.active {
          background: var(--accent-soft);
          border-color: var(--accent);
          color: var(--text-main);
        }
        .pill-btn.legend-chip {
          cursor: default;
          background: transparent;
          border-color: var(--border-subtle);
        }
        .pill-btn.legend-chip:hover {
          background: transparent;
        }
        .swatch {
          width: 8px;
          height: 8px;
          border-radius: 2px;
          display: inline-block;
        }
        .swatch.t1 { background: var(--c-t1); }
        .swatch.t2 { background: var(--c-t2); }
        .swatch.t3 { background: var(--c-t3); }
        .temp-link {
          opacity: 0.84;
          font-weight: 600;
          cursor: pointer;
        }
        .temp-link:hover {
          text-decoration: underline;
          opacity: 1;
        }

        .actions-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px solid var(--border-subtle);
        }
        .actions-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .room-copy-row {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          padding-top: 8px;
          border-top: 1px dashed var(--border-subtle);
        }
        .room-copy-select-wrap {
          flex: 1 1 130px;
          min-width: 120px;
        }
        .scope-group {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        .btn-copy-room {
          border: 1px solid var(--accent-border);
          background: var(--accent-soft);
          color: var(--text-main);
          border-radius: 8px;
          padding: 5px 10px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.12s;
        }
        .btn-copy-room:hover {
          background: var(--btn-hover);
        }
        .copy-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          margin-right: 2px;
          white-space: nowrap;
        }
        .save-group {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-left: auto;
        }
        .btn-save {
          background: var(--save-bg);
          color: var(--save-ink);
          border: none;
          border-radius: 8px;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          font-family: inherit;
          transition: opacity 0.12s, transform 0.08s;
        }
        .btn-save:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .btn-cancel {
          background: transparent;
          color: var(--btn-text);
          border: 1px solid var(--btn-border);
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
        .btn-cancel:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .status-line {
          margin-top: 6px;
          font-size: 11px;
          min-height: 15px;
          color: var(--text-muted);
        }
        .status-line.ok { color: var(--ok); }
        .status-line.err { color: var(--danger); }
        .status-line.warn { color: var(--warn); }

        /* Popup elenco termostati della zona */
        .rooms-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.48);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
          box-sizing: border-box;
        }
        .rooms-dialog {
          width: 100%;
          max-width: 380px;
          max-height: 80vh;
          display: flex;
          flex-direction: column;
          background: var(--modal-bg);
          color: var(--text-main);
          border: 1px solid var(--modal-border);
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
          overflow: hidden;
        }
        .rooms-dialog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .rooms-dialog-title {
          font-size: 15px;
          font-weight: 800;
          color: var(--text-main);
        }
        .rooms-close-btn {
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 18px;
          line-height: 1;
          padding: 4px 6px;
          border-radius: 8px;
          cursor: pointer;
        }
        .rooms-close-btn:hover {
          background: var(--btn-hover);
          color: var(--text-main);
        }
        .rooms-list {
          padding: 10px 12px 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          overflow-y: auto;
        }
        .room-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          background: var(--btn-bg);
          color: var(--text-main);
          font-family: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.12s, border-color 0.12s;
        }
        .room-row:hover {
          background: var(--btn-hover);
          border-color: var(--accent-border);
        }
        .room-left {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .room-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }
        .room-sub {
          font-size: 11px;
          color: var(--text-muted);
        }
        .room-temp {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
          white-space: nowrap;
        }
        .room-temp.heating {
          color: var(--zone-heat-ink);
        }

        @media (max-width: 520px) {
          ha-card { padding: 12px; }
          .zone-title { font-size: 19px; }
          .zone-flame svg { width: 17px; height: 17px; }
          .lcd-time-temp { gap: 4px; flex-wrap: nowrap; }
          .lcd-clock-wrap { gap: 4px; }
          .lcd-temps-right { gap: 6px; }
          .lcd-clock { font-size: 19px; letter-spacing: 0.4px; }
          .heating-badge { padding: 2px 4px; }
          .heating-label { display: none; }
          .lcd-temp { font-size: 17px; gap: 3px; }
          .avg-badge { font-size: 9px; }
          .lcd-coldest { font-size: 11px; }
          .lcd-readout { text-align: left; }
          .bars { height: calc(var(--bar-height, 92px) - 8px); gap: 1px; }
          .day-btn .d-name { font-size: 11px; }
          .pill-btn { padding: 5px 6px; font-size: 10.5px; }
        }
      </style>

      <ha-card class="${monoClass} ${borderClass}" data-theme="${initialTheme}">
        <div class="topbar">
          <div class="title-wrap">
            <div class="zone-title" id="zoneTitle"></div>
            <span class="zone-flame" id="zoneFlame" hidden aria-label="Almeno un termostato in riscaldamento">${ICON_FLAME}</span>
          </div>
          <div class="top-badges">
            <span class="badge" id="activeBandBadge" hidden></span>
            <span class="badge" id="switchBadge" hidden></span>
            <button type="button" class="lock-btn" id="lockBtn" aria-pressed="false"></button>
          </div>
        </div>

        <div class="room-selector-row" id="roomSelectorRow" hidden>
          <span class="room-selector-label">Stanza</span>
          <div class="select-wrap">
            <select class="room-select" id="roomSelect" aria-label="Seleziona stanza"></select>
            <span class="select-chevron">${ICON_CHEVRON}</span>
          </div>
        </div>

        <div class="day-selector" id="daySelector"></div>

        <div class="lcd-screen">
          <div class="lcd-header">
            <div class="lcd-time-temp">
              <div class="lcd-clock-wrap">
                <span class="lcd-clock" id="lcdClock">--:--</span>
                <span class="heating-badge" id="heatingBadge" hidden>${ICON_FLAME}<span class="heating-label" id="heatingLabel">In riscaldamento</span></span>
              </div>
              <div class="lcd-temps-right">
                <span class="lcd-temp" id="lcdTemp" hidden title="Temperatura">
                  <span class="avg-badge" id="avgBadge">AVG</span><span id="lcdTempVal"></span>
                </span>
                <span class="lcd-coldest" id="lcdColdest" hidden title="Stanza più fredda"></span>
              </div>
            </div>
            <div class="lcd-readout" id="lcdReadout"></div>
          </div>

          <div class="chart-grid">
            <div class="y-axis">
              <span>T3</span>
              <span>T2</span>
              <span>T1</span>
            </div>
            <div class="bars" id="bars"></div>
          </div>

          <div class="x-axis-wrap">
            <div></div>
            <div class="x-axis" id="xAxis"></div>
          </div>
        </div>

        <div class="controls-row">
          <div class="pill-group" id="brushGroup"></div>
          <div class="pill-group" id="zoomGroup"></div>
        </div>

        <div class="actions-wrap" id="actionsWrap">
          <div class="actions-row" id="actionsRow">
            <div class="pill-group" id="copyGroup">
              <span class="copy-label">Copia giorno su:</span>
              <button type="button" class="pill-btn" data-copy="weekdays">Lun–Ven</button>
              <button type="button" class="pill-btn" data-copy="weekend">Sab–Dom</button>
              <button type="button" class="pill-btn" data-copy="all">Tutti</button>
            </div>
            <div class="save-group">
              <button type="button" class="btn-cancel" id="btnCancel" disabled>Annulla</button>
              <button type="button" class="btn-save" id="btnSave" disabled>Salva</button>
            </div>
          </div>

          <div class="room-copy-row" id="roomCopyRow" hidden>
            <span class="copy-label">Copia stanza su:</span>
            <div class="select-wrap compact room-copy-select-wrap">
              <select class="copy-room-select" id="copyRoomSelect" aria-label="Stanza di destinazione"></select>
              <span class="select-chevron">${ICON_CHEVRON}</span>
            </div>
            <div class="scope-group">
              <button type="button" class="pill-btn active" id="copyScopeWeek" title="Copia tutti i 7 giorni della stanza selezionata">Settimana</button>
              <button type="button" class="pill-btn" id="copyScopeDay" title="Copia solo il giorno attualmente visualizzato">Solo giorno</button>
            </div>
            <button type="button" class="btn-copy-room" id="btnCopyRoom">Copia</button>
          </div>
        </div>

        <div class="status-line" id="statusLine" hidden></div>

        <div class="rooms-backdrop" id="roomsModal" hidden>
          <div class="rooms-dialog" role="dialog" aria-modal="true" aria-labelledby="roomsDialogTitle">
            <div class="rooms-dialog-header">
              <span class="rooms-dialog-title" id="roomsDialogTitle">Termostati zona</span>
              <button type="button" class="rooms-close-btn" id="roomsCloseBtn" aria-label="Chiudi">✕</button>
            </div>
            <div class="rooms-list" id="roomsList"></div>
          </div>
        </div>
      </ha-card>
    `;

    this._elCard = this.shadowRoot.querySelector("ha-card");
    this._elTitle = this.shadowRoot.getElementById("zoneTitle");
    this._elZoneFlame = this.shadowRoot.getElementById("zoneFlame");
    this._elBandBadge = this.shadowRoot.getElementById("activeBandBadge");
    this._elSwitchBadge = this.shadowRoot.getElementById("switchBadge");
    this._elLockBtn = this.shadowRoot.getElementById("lockBtn");
    this._elRoomSelectorRow = this.shadowRoot.getElementById("roomSelectorRow");
    this._elRoomSelect = this.shadowRoot.getElementById("roomSelect");
    this._elDaySelector = this.shadowRoot.getElementById("daySelector");
    this._elClock = this.shadowRoot.getElementById("lcdClock");
    this._elHeatingBadge = this.shadowRoot.getElementById("heatingBadge");
    this._elHeatingLabel = this.shadowRoot.getElementById("heatingLabel");
    this._elTemp = this.shadowRoot.getElementById("lcdTemp");
    this._elAvgBadge = this.shadowRoot.getElementById("avgBadge");
    this._elTempVal = this.shadowRoot.getElementById("lcdTempVal");
    this._elColdest = this.shadowRoot.getElementById("lcdColdest");
    this._elReadout = this.shadowRoot.getElementById("lcdReadout");
    this._elBars = this.shadowRoot.getElementById("bars");
    this._elXAxis = this.shadowRoot.getElementById("xAxis");
    this._elBrushGroup = this.shadowRoot.getElementById("brushGroup");
    this._elZoomGroup = this.shadowRoot.getElementById("zoomGroup");
    this._elActionsWrap = this.shadowRoot.getElementById("actionsWrap");
    this._elActionsRow = this.shadowRoot.getElementById("actionsRow");
    this._elCopyGroup = this.shadowRoot.getElementById("copyGroup");
    this._elRoomCopyRow = this.shadowRoot.getElementById("roomCopyRow");
    this._elCopyRoomSelect = this.shadowRoot.getElementById("copyRoomSelect");
    this._elCopyScopeWeek = this.shadowRoot.getElementById("copyScopeWeek");
    this._elCopyScopeDay = this.shadowRoot.getElementById("copyScopeDay");
    this._elBtnCopyRoom = this.shadowRoot.getElementById("btnCopyRoom");
    this._elBtnSave = this.shadowRoot.getElementById("btnSave");
    this._elBtnCancel = this.shadowRoot.getElementById("btnCancel");
    this._elStatus = this.shadowRoot.getElementById("statusLine");
    this._elRoomsModal = this.shadowRoot.getElementById("roomsModal");
    this._elRoomsDialogTitle = this.shadowRoot.getElementById("roomsDialogTitle");
    this._elRoomsCloseBtn = this.shadowRoot.getElementById("roomsCloseBtn");
    this._elRoomsList = this.shadowRoot.getElementById("roomsList");

    this._elTitle.textContent = this._config.title;
    this._elRoomsDialogTitle.textContent = `Termostati · ${this._config.title}`;
    if (this._elHeatingLabel) {
      this._elHeatingLabel.textContent = this._config.heating_label;
    }
    this._elRoomSelectorRow.hidden = !this._config.isMultiRoom;

    this._applyCustomStyles();

    this._elLockBtn.addEventListener("click", () => this._toggleLock());

    this._elZoneFlame.addEventListener("click", () => {
      if (this._config.allZoneEntities.length > 1) {
        this._toggleRoomsModal(true);
      } else if (this._config.allZoneEntities.length === 1) {
        this._openMoreInfo(this._config.allZoneEntities[0].entity);
      }
    });

    this._elRoomSelect.addEventListener("change", () => {
      this._selectedRoomId = this._elRoomSelect.value;
      this._hoverSlot = null;
      this._renderCopyRoomControls();
      this._renderDayButtons();
      this._updateHeader();
      this._renderBars();
      this._updateReadout();
      this._renderFooter();
    });

    this._elCopyScopeWeek.addEventListener("click", () => {
      this._copyRoomScope = "week";
      this._renderCopyRoomControls();
    });
    this._elCopyScopeDay.addEventListener("click", () => {
      this._copyRoomScope = "day";
      this._renderCopyRoomControls();
    });
    this._elBtnCopyRoom.addEventListener("click", () => this._copySelectedRoom());

    this._elDaySelector.innerHTML = "";
    for (const d of DAYS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-btn";
      btn.dataset.day = d.key;
      btn.innerHTML = `<span class="d-num">${d.num}</span><span class="d-name">${d.short}</span>`;
      btn.addEventListener("click", () => {
        this._selectedDay = d.key;
        this._hoverSlot = null;
        this._renderDayButtons();
        this._renderCopyRoomControls();
        this._renderBars();
        this._updateReadout();
      });
      this._elDaySelector.appendChild(btn);
    }

    const zooms = [
      { id: "all", label: "00–24" },
      { id: "am", label: "00–12" },
      { id: "pm", label: "12–24" },
    ];
    for (const z of zooms) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.dataset.zoom = z.id;
      btn.textContent = z.label;
      btn.addEventListener("click", () => {
        this._viewMode = z.id;
        this._renderZoomButtons();
        this._renderBars();
        this._renderXAxis();
      });
      this._elZoomGroup.appendChild(btn);
    }

    this._elCopyGroup.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => this._copySelectedDay(btn.dataset.copy));
    });

    this._elBtnSave.addEventListener("click", () => this._saveAll());
    this._elBtnCancel.addEventListener("click", () => this._cancelChanges());

    this._elTemp.addEventListener("click", () => {
      if (this._primaryIsGroup) {
        this._toggleRoomsModal(true);
      } else if (this._primaryTempEntityId) {
        this._openMoreInfo(this._primaryTempEntityId);
      }
    });

    this._elColdest.addEventListener("click", () => {
      if (this._coldestEntityId) {
        this._openMoreInfo(this._coldestEntityId);
      }
    });

    this._elRoomsCloseBtn.addEventListener("click", () => this._toggleRoomsModal(false));
    this._elRoomsModal.addEventListener("click", (e) => {
      if (e.target === this._elRoomsModal) {
        this._toggleRoomsModal(false);
      }
    });

    this._elBars.addEventListener("pointerdown", (e) => this._onPointerDown(e));
    this._elBars.addEventListener("pointermove", (e) => this._onPointerMove(e));
    this._elBars.addEventListener("pointerup", (e) => this._onPointerUp(e));
    this._elBars.addEventListener("pointercancel", (e) => this._onPointerCancel(e));
    this._elBars.addEventListener("pointerleave", () => {
      if (!this._isDragging) {
        this._hoverSlot = null;
        this._updateHoverHighlight();
        this._updateReadout();
      }
    });

    this._renderZoomButtons();
    this._renderXAxis();
    this._domBuilt = true;
    this._applyTheme();
    this._updateLockUi();
  }

  _toggleLock() {
    this._locked = !this._locked;
    if (this._locked) {
      this._isDragging = false;
      this._lastSlot = null;
      this._activePointerId = null;
    }
    this._updateLockUi();
    this._renderBrushButtons();
    this._renderCopyRoomControls();
    this._updateReadout();
    this._renderFooter();
  }

  _updateLockUi() {
    if (!this._elCard || !this._elLockBtn) return;
    this._elCard.classList.toggle("is-editing", !this._locked);
    this._elLockBtn.classList.toggle("unlocked", !this._locked);
    this._elLockBtn.setAttribute("aria-pressed", String(!this._locked));

    if (this._locked) {
      this._elLockBtn.innerHTML = `${ICON_LOCK_CLOSED}<span>Bloccato</span>`;
      this._elLockBtn.title = "Sblocca per modificare le fasce orarie";
    } else {
      this._elLockBtn.innerHTML = `${ICON_LOCK_OPEN}<span>Modifica</span>`;
      this._elLockBtn.title = "Blocca per scorrere senza modificare";
    }
  }

  _renderRoomSelector() {
    if (!this._config.isMultiRoom || !this._elRoomSelect) return;

    const existingOpts = this._elRoomSelect.options;
    const rooms = this._config.rooms;
    const needsRebuild =
      existingOpts.length !== rooms.length ||
      rooms.some((r, i) => existingOpts[i]?.value !== r.id);

    if (needsRebuild) {
      this._elRoomSelect.innerHTML = "";
      for (const r of rooms) {
        const opt = document.createElement("option");
        opt.value = r.id;
        this._elRoomSelect.appendChild(opt);
      }
    }

    rooms.forEach((r, i) => {
      const opt = this._elRoomSelect.options[i];
      const info = this._hass ? this._analyzeEntities(r.room_entities) : null;
      const heatPrefix = info?.isHeating ? "🔥 " : "";
      const tempSuffix = info ? ` · ${info.avgText}` : "";
      const dirtySuffix = this._isRoomDirty(r.id) ? " •" : "";
      const nextLabel = `${heatPrefix}${r.name}${tempSuffix}${dirtySuffix}`;
      if (opt.textContent !== nextLabel) opt.textContent = nextLabel;
    });

    if (this._elRoomSelect.value !== this._selectedRoomId) {
      this._elRoomSelect.value = this._selectedRoomId;
    }
  }

  _renderCopyRoomControls() {
    if (!this._config.isMultiRoom || !this._elCopyRoomSelect) return;

    const prevTarget = this._elCopyRoomSelect.value;
    const others = this._config.rooms.filter((r) => r.id !== this._selectedRoomId);
    const desiredValues = [...others.map((r) => r.id), "__all__"];

    const existingOpts = this._elCopyRoomSelect.options;
    const needsRebuild =
      existingOpts.length !== desiredValues.length ||
      desiredValues.some((v, i) => existingOpts[i]?.value !== v);

    if (needsRebuild) {
      this._elCopyRoomSelect.innerHTML = "";
      for (const r of others) {
        const opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.name;
        this._elCopyRoomSelect.appendChild(opt);
      }
      const allOpt = document.createElement("option");
      allOpt.value = "__all__";
      allOpt.textContent = "Tutte le stanze";
      this._elCopyRoomSelect.appendChild(allOpt);
    }

    if (prevTarget && desiredValues.includes(prevTarget)) {
      this._elCopyRoomSelect.value = prevTarget;
    } else if (desiredValues.length > 0) {
      this._elCopyRoomSelect.value = desiredValues[0];
    }

    const dayObj = DAYS.find((d) => d.key === this._selectedDay);
    this._elCopyScopeDay.textContent = `Solo ${dayObj?.short || this._selectedDay}`;
    this._elCopyScopeWeek.classList.toggle("active", this._copyRoomScope === "week");
    this._elCopyScopeDay.classList.toggle("active", this._copyRoomScope === "day");
  }

  _refresh(forceBars) {
    if (!this._domBuilt || !this._hass) return;

    this._applyTheme();
    this._updateLockUi();
    this._renderRoomSelector();
    this._renderCopyRoomControls();
    this._renderDayButtons();
    this._renderBrushButtons();
    this._updateHeader();
    this._updateClockAndNowBar();

    if (this._roomsModalOpen) {
      this._renderRoomsModal();
    }

    if (!this._isDragging && (forceBars || !this._isDayDirty(this._selectedRoomId, this._selectedDay))) {
      this._renderBars();
    } else if (!this._isDragging) {
      this._updateReadout();
    }

    this._renderFooter();
  }

  _updateHeader() {
    const curRoom = this._currentRoom();
    const roomInfo = curRoom ? this._analyzeEntities(curRoom.room_entities) : null;
    const zoneInfo = this._analyzeEntities(this._config.allZoneEntities);

    if (this._elZoneFlame) {
      const showZoneFlame = Boolean(this._config.show_zone_flame && zoneInfo?.isHeating);
      this._elZoneFlame.hidden = !showZoneFlame;
      if (showZoneFlame) {
        this._elZoneFlame.title = zoneInfo.heatingTooltip;
      }
    }

    if (roomInfo) {
      if (this._elHeatingBadge) {
        const showHeat = this._config.show_heating_badge && roomInfo.isHeating;
        this._elHeatingBadge.hidden = !showHeat;
        if (showHeat) {
          this._elHeatingBadge.title = roomInfo.heatingTooltip;
        }
      }

      this._elTemp.hidden = false;
      this._elAvgBadge.hidden = !roomInfo.isGroup;
      this._elTempVal.textContent = roomInfo.avgText;
      this._elTemp.title = roomInfo.primaryTitle;
      this._primaryTempEntityId = roomInfo.primaryEntityId;
      this._primaryIsGroup = roomInfo.isGroup;
    } else {
      if (this._elHeatingBadge) this._elHeatingBadge.hidden = true;
      this._elTemp.hidden = true;
      this._primaryTempEntityId = null;
      this._primaryIsGroup = false;
    }

    if (this._config.show_coldest && zoneInfo?.coldest) {
      this._elColdest.hidden = false;
      this._coldestEntityId = zoneInfo.coldest.entityId;
      this._elColdest.textContent = this._config.show_coldest_name
        ? `↓ ${zoneInfo.coldest.text} ${zoneInfo.coldest.name}`
        : `↓ ${zoneInfo.coldest.text}`;
      this._elColdest.title = `Stanza più fredda della zona: ${zoneInfo.coldest.name} (${zoneInfo.coldest.text}) — clicca per aprire`;
    } else {
      this._elColdest.hidden = true;
      this._coldestEntityId = null;
    }

    if (this._config.switch_entity) {
      const sw = this._hass?.states?.[this._config.switch_entity];
      const isOn = sw?.state === "on";
      this._elSwitchBadge.hidden = false;
      this._elSwitchBadge.textContent = isOn
        ? this._config.switch_labels.on
        : this._config.switch_labels.off;
      this._elSwitchBadge.className = `badge ${isOn ? "on" : "off"}`;
    } else {
      this._elSwitchBadge.hidden = true;
    }

    if (this._config.show_header_badge) {
      const todayPattern = this._getDraftPattern(this._todayKey(), this._selectedRoomId);
      const nowLevel = todayPattern[this._nowSlot()] || "1";
      const tInfo = this._resolveTemp(nowLevel);
      const bandLabel = this._config.labels["t" + nowLevel];
      this._elBandBadge.hidden = false;
      this._elBandBadge.textContent = `T${nowLevel} · ${bandLabel} (${tInfo.text})`;
    } else {
      this._elBandBadge.hidden = true;
    }
  }

  _updateClockAndNowBar() {
    const now = new Date();
    this._elClock.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const isToday = this._selectedDay === this._todayKey();
    const nowSlot = this._nowSlot();

    this._elBars.classList.toggle("has-now", isToday);
    this._elBars.querySelectorAll(".bar").forEach((bar) => {
      const s = Number(bar.dataset.slot);
      bar.classList.toggle("is-now", isToday && s === nowSlot);
    });
    this._updateHeader();
    this._updateReadout();
  }

  _renderDayButtons() {
    const today = this._todayKey();
    this._elDaySelector.querySelectorAll(".day-btn").forEach((btn) => {
      const key = btn.dataset.day;
      btn.classList.toggle("selected", key === this._selectedDay);

      btn.querySelector(".dot-today")?.remove();
      btn.querySelector(".dot-dirty")?.remove();

      if (key === today) {
        const dot = document.createElement("span");
        dot.className = "dot-today";
        dot.title = "Oggi";
        btn.appendChild(dot);
      }
      if (this._isDayDirty(this._selectedRoomId, key)) {
        const dot = document.createElement("span");
        dot.className = "dot-dirty";
        dot.title = "Modifiche non salvate";
        btn.appendChild(dot);
      }
    });
  }

  _renderBrushButtons() {
    this._elBrushGroup.innerHTML = "";

    if (!this._locked) {
      const autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = `pill-btn ${this._brush === "auto" ? "active" : ""}`;
      autoBtn.textContent = "Libero";
      autoBtn.title = "Trascina liberamente sull'altezza T1, T2 o T3";
      autoBtn.addEventListener("click", () => {
        this._brush = "auto";
        this._renderBrushButtons();
      });
      this._elBrushGroup.appendChild(autoBtn);
    }

    for (const lvl of ["1", "2", "3"]) {
      const tInfo = this._resolveTemp(lvl);
      const chip = this._locked
        ? document.createElement("div")
        : document.createElement("button");

      if (!this._locked) chip.type = "button";
      chip.className = this._locked
        ? "pill-btn legend-chip"
        : `pill-btn ${this._brush === lvl ? "active" : ""}`;
      chip.innerHTML = `<span class="swatch t${lvl}"></span><span>T${lvl}</span>`;

      const tempSpan = document.createElement("span");
      tempSpan.className = "temp-link";
      tempSpan.textContent = tInfo.text;
      if (tInfo.entityId) {
        tempSpan.title = `Regola ${this._config.labels["t" + lvl]}`;
        tempSpan.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this._openMoreInfo(tInfo.entityId);
        });
      }
      chip.appendChild(tempSpan);

      if (!this._locked) {
        chip.addEventListener("click", () => {
          this._brush = lvl;
          this._renderBrushButtons();
        });
      }
      this._elBrushGroup.appendChild(chip);
    }
  }

  _renderZoomButtons() {
    this._elZoomGroup.querySelectorAll("[data-zoom]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.zoom === this._viewMode);
    });
  }

  _renderXAxis() {
    const { startH, spanH, ticks } = this._viewRange();
    this._elXAxis.innerHTML = "";
    ticks.forEach((h, idx) => {
      const el = document.createElement("span");
      el.className = "x-tick";
      if (idx === 0) el.classList.add("first");
      if (idx === ticks.length - 1) el.classList.add("last");
      el.style.left = `${((h - startH) / spanH) * 100}%`;
      el.textContent = String(h);
      this._elXAxis.appendChild(el);
    });
  }

  _renderBars() {
    const { start, count } = this._viewRange();
    const pattern = this._getDraftPattern(this._selectedDay, this._selectedRoomId);
    const todayKey = this._todayKey();
    const nowSlot = this._nowSlot();
    const isToday = this._selectedDay === todayKey;

    this._elBars.style.setProperty("--cols", String(count));
    this._elBars.classList.toggle("has-now", isToday);
    this._elBars.innerHTML = "";

    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const slot = start + i;
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.dataset.slot = String(slot);
      bar.dataset.level = pattern[slot] || "1";

      if (i > 0 && slot % 8 === 0) bar.classList.add("major-mark");
      else if (i > 0 && slot % 2 === 0) bar.classList.add("hour-mark");

      if (isToday && slot === nowSlot) {
        bar.classList.add("is-now");
      }

      bar.innerHTML = `<span class="seg seg-1"></span><span class="seg seg-2"></span><span class="seg seg-3"></span>`;
      frag.appendChild(bar);
    }
    this._elBars.appendChild(frag);
    this._updateHoverHighlight();
  }

  _updateHoverHighlight() {
    this._elBars.querySelectorAll(".bar").forEach((bar) => {
      bar.classList.toggle("is-hover", Number(bar.dataset.slot) === this._hoverSlot);
    });
  }

  _updateReadout() {
    const pattern = this._getDraftPattern(this._selectedDay, this._selectedRoomId);
    let slot = this._hoverSlot;
    let prefix = "";
    if (slot === null) {
      if (this._selectedDay === this._todayKey()) {
        slot = this._nowSlot();
        prefix = "Adesso ";
      } else {
        const dayObj = DAYS.find((d) => d.key === this._selectedDay);
        this._elReadout.textContent = this._locked
          ? `${dayObj?.full || ""} · sblocca per modificare`
          : `${dayObj?.full || ""} · tocca o trascina`;
        return;
      }
    }
    const lvl = pattern[slot] || "1";
    const tInfo = this._resolveTemp(lvl);
    const lbl = this._config.labels["t" + lvl];
    this._elReadout.innerHTML = `${prefix}<strong>${this._slotRangeLabel(
      slot
    )}</strong> · T${lvl} ${escapeHtml(lbl)} (${escapeHtml(tInfo.text)})`;
  }

  _renderFooter() {
    const { totalDays, totalRooms } = this._getDirtyStats();
    const uninit = this._getUninitializedEntries();
    const missing = this._getMissingEntities();
    const canInitSave = totalDays === 0 && uninit.length > 0;
    const showActions = !this._locked || totalDays > 0 || canInitSave;

    this._elActionsWrap.hidden = !showActions;
    this._elCopyGroup.hidden = this._locked || !this._config.show_copy_bar;
    this._elRoomCopyRow.hidden =
      this._locked || !this._config.isMultiRoom || !this._config.show_room_copy_bar;

    this._elBtnSave.disabled = this._saving || (!totalDays && !canInitSave);
    this._elBtnCancel.disabled = this._saving || !totalDays;

    if (this._saving) {
      this._elBtnSave.textContent = "Salvataggio...";
    } else if (totalRooms > 1) {
      this._elBtnSave.textContent = `Salva (${totalRooms} stanze)`;
    } else if (totalDays > 1) {
      this._elBtnSave.textContent = `Salva (${totalDays})`;
    } else if (canInitSave) {
      this._elBtnSave.textContent =
        uninit.length > 7 ? `Inizializza (${uninit.length})` : "Inizializza";
    } else {
      this._elBtnSave.textContent = "Salva";
    }

    this._elStatus.className = "status-line";
    let text = "";
    if (this._statusMsg) {
      text = this._statusMsg;
      if (this._statusType) this._elStatus.classList.add(this._statusType);
    } else if (totalDays > 0) {
      this._elStatus.classList.add("warn");
      text =
        totalRooms > 1
          ? `Modifiche non salvate: ${totalRooms} stanze (${totalDays} giorni).`
          : `Modifiche non salvate su ${totalDays} giorn${totalDays === 1 ? "o" : "i"}.`;
      if (this._locked) text += " (disegno bloccato)";
    } else if (missing.length > 0 && this._hass) {
      this._elStatus.classList.add("err");
      const preview = missing.slice(0, 2).join(", ");
      text = `Entità mancanti in HA (${missing.length}): ${preview}${
        missing.length > 2 ? ", ..." : ""
      }`;
    } else if (canInitSave) {
      this._elStatus.classList.add("warn");
      text = `Profilo predefinito attivo (${uninit.length} giorn${
        uninit.length === 1 ? "o" : "i"
      } da inizializzare): premi Inizializza.`;
    } else if (!this._locked) {
      text = "Modalità modifica attiva: trascina sulle barre per cambiare fascia.";
    }

    this._elStatus.textContent = text;
    this._elStatus.hidden = !text;
  }

  _pointerToSlotAndLevel(e) {
    const rect = this._elBars.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const { start, count } = this._viewRange();
    const relX = Math.max(0, Math.min(0.99999, (e.clientX - rect.left) / rect.width));
    const slot = start + Math.floor(relX * count);

    let level;
    if (this._brush === "auto") {
      const relY = (e.clientY - rect.top) / rect.height;
      level = relY < 1 / 3 ? "3" : relY < 2 / 3 ? "2" : "1";
    } else {
      level = this._brush;
    }
    return { slot, level };
  }

  _setSlot(slot, level) {
    if (slot < 0 || slot >= 48) return;
    const roomId = this._selectedRoomId;
    const day = this._selectedDay;
    const current = this._getDraftPattern(day, roomId);
    if (current[slot] === level) return;

    const updated = current.slice(0, slot) + level + current.slice(slot + 1);
    this._setDraftPattern(roomId, day, updated);

    const bar = this._elBars.querySelector(`.bar[data-slot="${slot}"]`);
    if (bar) bar.dataset.level = level;
  }

  _onPointerDown(e) {
    if (this._locked) {
      const hit = this._pointerToSlotAndLevel(e);
      if (hit) {
        this._hoverSlot = hit.slot;
        this._updateHoverHighlight();
        this._updateReadout();
      }
      return;
    }

    if (e.button !== 0 && e.pointerType === "mouse") return;
    const hit = this._pointerToSlotAndLevel(e);
    if (!hit) return;

    e.preventDefault();
    this._isDragging = true;
    this._activePointerId = e.pointerId;
    this._lastSlot = hit.slot;
    this._hoverSlot = hit.slot;

    try {
      this._elBars.setPointerCapture(e.pointerId);
    } catch (_) {
      /* ignore */
    }

    this._setSlot(hit.slot, hit.level);
    this._updateHoverHighlight();
    this._updateReadout();
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
  }

  _onPointerMove(e) {
    if (this._locked) {
      if (e.pointerType === "mouse") {
        const hit = this._pointerToSlotAndLevel(e);
        if (hit) {
          this._hoverSlot = hit.slot;
          this._updateHoverHighlight();
          this._updateReadout();
        }
      }
      return;
    }

    const hit = this._pointerToSlotAndLevel(e);
    if (!hit) return;

    this._hoverSlot = hit.slot;
    if (this._isDragging && e.pointerId === this._activePointerId) {
      e.preventDefault();
      if (this._lastSlot === null) this._lastSlot = hit.slot;
      const step = hit.slot >= this._lastSlot ? 1 : -1;
      for (let s = this._lastSlot; s !== hit.slot + step; s += step) {
        this._setSlot(s, hit.level);
      }
      this._lastSlot = hit.slot;
      this._renderRoomSelector();
      this._renderDayButtons();
      this._renderFooter();
    }
    this._updateHoverHighlight();
    this._updateReadout();
  }

  _onPointerUp(e) {
    if (this._locked || !this._isDragging) return;
    this._isDragging = false;
    this._lastSlot = null;
    try {
      if (this._activePointerId !== null) {
        this._elBars.releasePointerCapture(this._activePointerId);
      }
    } catch (_) {
      /* ignore */
    }
    this._activePointerId = null;
    this._updateHeader();
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
  }

  _onPointerCancel(e) {
    if (this._locked) {
      this._hoverSlot = null;
      this._updateHoverHighlight();
      this._updateReadout();
      return;
    }
    this._onPointerUp(e);
  }

  _copySelectedDay(mode) {
    if (this._locked) return;
    const roomId = this._selectedRoomId;
    const sourcePattern = this._getDraftPattern(this._selectedDay, roomId);
    let targets = [];
    if (mode === "weekdays") targets = ["lun", "mar", "mer", "gio", "ven"];
    else if (mode === "weekend") targets = ["sab", "dom"];
    else targets = DAYS.map((d) => d.key);

    for (const dayKey of targets) {
      this._setDraftPattern(roomId, dayKey, sourcePattern);
    }
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
    const label =
      mode === "weekdays" ? "Lun–Ven" : mode === "weekend" ? "Sab–Dom" : "tutti i giorni";
    this._setStatus(`Copiato su ${label} (premi Salva per confermare).`, "warn", 3500);
  }

  _copySelectedRoom() {
    if (this._locked || !this._config.isMultiRoom) return;
    const sourceRoom = this._currentRoom();
    const targetValue = this._elCopyRoomSelect?.value;
    if (!sourceRoom || !targetValue) return;

    const targetRooms =
      targetValue === "__all__"
        ? this._config.rooms.filter((r) => r.id !== sourceRoom.id)
        : this._config.rooms.filter((r) => r.id === targetValue);
    if (targetRooms.length === 0) return;

    const dayKeys = this._copyRoomScope === "week" ? DAYS.map((d) => d.key) : [this._selectedDay];
    let changedCount = 0;

    for (const tr of targetRooms) {
      for (const dk of dayKeys) {
        const srcPattern = this._getDraftPattern(dk, sourceRoom.id);
        const before = this._getDraftPattern(dk, tr.id);
        this._setDraftPattern(tr.id, dk, srcPattern);
        if (srcPattern !== before) changedCount++;
      }
    }

    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();

    const targetLabel =
      targetValue === "__all__" ? "tutte le stanze" : targetRooms[0].name;
    const dayObj = DAYS.find((d) => d.key === this._selectedDay);
    const scopeLabel =
      this._copyRoomScope === "week"
        ? "settimana intera"
        : `solo ${dayObj?.full || this._selectedDay}`;

    if (changedCount > 0) {
      this._setStatus(
        `Copiato ${sourceRoom.name} → ${targetLabel} (${scopeLabel}). Premi Salva per confermare.`,
        "warn",
        4200
      );
    } else {
      this._setStatus(
        `Nessuna differenza: ${targetLabel} ha già lo stesso profilo (${scopeLabel}).`,
        "info",
        3000
      );
    }
  }

  _cancelChanges() {
    this._drafts = {};
    this._dirtyMap = {};
    if (this._config.auto_lock_on_save) {
      this._locked = true;
    }
    this._updateLockUi();
    this._renderRoomSelector();
    this._renderCopyRoomControls();
    this._renderDayButtons();
    this._renderBrushButtons();
    this._renderBars();
    this._updateHeader();
    this._updateReadout();
    this._setStatus("Modifiche annullate.", "info", 2200);
  }

  async _saveAll() {
    if (!this._hass || this._saving) return;

    const dirtyEntries = this._getDirtyEntries();
    const toSave = dirtyEntries.length > 0 ? dirtyEntries : this._getUninitializedEntries();
    if (toSave.length === 0) return;

    const missing = toSave.filter(
      ({ room, dayKey }) => !this._hass.states[room.dayEntities[dayKey]]
    );
    if (missing.length > 0) {
      const names = missing.slice(0, 3).map(({ room, dayKey }) => room.dayEntities[dayKey]);
      this._setStatus(
        `Entità mancanti in HA: ${names.join(", ")}${missing.length > 3 ? ", ..." : ""}`,
        "err",
        6000
      );
      return;
    }

    this._saving = true;
    this._renderFooter();
    const savedRooms = new Set();

    try {
      for (const { room, dayKey } of toSave) {
        const entityId = room.dayEntities[dayKey];
        const value = this._isDayDirty(room.id, dayKey)
          ? this._drafts[room.id][dayKey]
          : room.defaultPattern;
        await this._hass.callService("input_text", "set_value", {
          entity_id: entityId,
          value,
        });
        savedRooms.add(room.id);
        if (this._drafts[room.id]) {
          delete this._drafts[room.id][dayKey];
          if (Object.keys(this._drafts[room.id]).length === 0) delete this._drafts[room.id];
        }
        if (this._dirtyMap[room.id]) {
          this._dirtyMap[room.id].delete(dayKey);
          if (this._dirtyMap[room.id].size === 0) delete this._dirtyMap[room.id];
        }
      }
      if (this._config.auto_lock_on_save) {
        this._locked = true;
      }
      this._setStatus(
        savedRooms.size > 1
          ? `Salvato su Home Assistant (${savedRooms.size} stanze, ${toSave.length} giorni).`
          : `Salvato su Home Assistant (${toSave.length} giorn${toSave.length === 1 ? "o" : "i"}).`,
        "ok",
        3200
      );
    } catch (err) {
      this._setStatus(`Errore di salvataggio: ${err?.message || err}`, "err", 5000);
    } finally {
      this._saving = false;
      this._lastSig = this._computeHassSignature();
      this._refresh(true);
    }
  }
}

if (!customElements.get("bpt-th345-scheduler-card")) {
  customElements.define("bpt-th345-scheduler-card", BptTh345SchedulerCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "bpt-th345-scheduler-card")) {
  window.customCards.push({
    type: "bpt-th345-scheduler-card",
    name: "BPT TH345 Scheduler Card",
    description:
      "Grafico interattivo a 3 fasce (T1/T2/T3) ogni 30 minuti per giorno e singola stanza.",
  });
}