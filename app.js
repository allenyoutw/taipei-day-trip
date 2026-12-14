/* ==========================================================================
   Allen & Josh Taipei Weekend Picker — Meeting Time, NTU, Ximen & Reply
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.TAIPEI_DATA;
  const FRIEND_NAME = DATA.friendName || "Josh";
  const HOST_NAME = DATA.hostName || "Allen";
  const STORAGE_KEY = "josh_allen_taipei_picks_v3";
  const CANONICAL_BASE_URL = "https://allenyoutw.github.io/taipei-day-trip/";

  // Build flat lookup map of all candidate items
  const ALL_ITEMS = [];
  const ITEM_MAP = new Map();

  DATA.sections.ximen.forEach((sub) => {
    sub.items.forEach((item) => {
      ALL_ITEMS.push(item);
      ITEM_MAP.set(item.id, item);
    });
  });

  (DATA.sections.ntu || []).forEach((sub) => {
    sub.items.forEach((item) => {
      ALL_ITEMS.push(item);
      ITEM_MAP.set(item.id, item);
    });
  });

  DATA.sections.snacks.forEach((item) => {
    ALL_ITEMS.push(item);
    ITEM_MAP.set(item.id, item);
  });

  DATA.sections.guidedBlocks.forEach((block) => {
    block.items.forEach((item) => {
      ALL_ITEMS.push(item);
      ITEM_MAP.set(item.id, item);
    });
  });

  const MEETING_TIME_IDS = new Set((DATA.meetingTimeOptions || []).map((o) => o.id));

  // Application State (Personal to Josh & Allen!)
  const state = {
    meetingTime: "",
    selected: new Set(["gd-npm"]), // Pre-check National Palace Museum
    starred: new Set(["gd-npm"]),
    filter: "all",
    pace: "balanced",
    transport: "mix",
    rain: "indoor",
    dietary: new Set(["none"]),
    notes: "",
    isReplayMode: false
  };

  function getMeetingTimeOption() {
    return (DATA.meetingTimeOptions || []).find((o) => o.id === state.meetingTime) || null;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // UTF-8 safe Base64URL encode/decode for Replay Link
  function encodeStateToParam() {
    const payload = {
      w: state.meetingTime,
      p: state.pace,
      t: state.transport,
      r: state.rain,
      f: Array.from(state.dietary),
      m: state.notes.trim(),
      s: Array.from(state.selected),
      k: Array.from(state.starred).filter((id) => state.selected.has(id))
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeParamToState(param) {
    try {
      let b64 = param.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4 !== 0) b64 += "=";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      const json = new TextDecoder().decode(bytes);
      const obj = JSON.parse(json);
      if (!obj || typeof obj !== "object") return false;

      state.meetingTime =
        typeof obj.w === "string" && MEETING_TIME_IDS.has(obj.w) ? obj.w : "";
      state.pace = typeof obj.p === "string" ? obj.p : "balanced";
      state.transport = typeof obj.t === "string" ? obj.t : "mix";
      state.rain = typeof obj.r === "string" ? obj.r : "indoor";
      state.notes = typeof obj.m === "string" ? obj.m : "";
      state.dietary = new Set(Array.isArray(obj.f) && obj.f.length ? obj.f : ["none"]);
      state.selected = new Set(
        (Array.isArray(obj.s) ? obj.s : []).filter((id) => ITEM_MAP.has(id))
      );
      state.starred = new Set(
        (Array.isArray(obj.k) ? obj.k : []).filter((id) => state.selected.has(id))
      );
      return true;
    } catch (e) {
      return false;
    }
  }

  function buildReplayUrl() {
    const base =
      window.location.protocol === "http:" || window.location.protocol === "https:"
        ? window.location.origin + window.location.pathname
        : CANONICAL_BASE_URL;
    return `${base}?r=${encodeStateToParam()}`;
  }

  function saveToLocalStorage() {
    if (state.isReplayMode) return;
    try {
      const payload = {
        meetingTime: state.meetingTime,
        pace: state.pace,
        transport: state.transport,
        rain: state.rain,
        dietary: Array.from(state.dietary),
        notes: state.notes,
        selected: Array.from(state.selected),
        starred: Array.from(state.starred)
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function loadInitialState() {
    const params = new URLSearchParams(window.location.search);
    const replayParam = params.get("r");
    if (replayParam && decodeParamToState(replayParam)) {
      state.isReplayMode = true;
      return;
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (typeof saved.meetingTime === "string" && MEETING_TIME_IDS.has(saved.meetingTime)) {
        state.meetingTime = saved.meetingTime;
      }
      if (typeof saved.pace === "string") state.pace = saved.pace;
      if (typeof saved.transport === "string") state.transport = saved.transport;
      if (typeof saved.rain === "string") state.rain = saved.rain;
      if (typeof saved.notes === "string") state.notes = saved.notes;
      if (Array.isArray(saved.dietary) && saved.dietary.length) {
        state.dietary = new Set(saved.dietary);
      }
      if (Array.isArray(saved.selected)) {
        state.selected = new Set(saved.selected.filter((id) => ITEM_MAP.has(id)));
      }
      if (Array.isArray(saved.starred)) {
        state.starred = new Set(saved.starred.filter((id) => state.selected.has(id)));
      }
    } catch (e) {
      // Ignore corrupted localStorage
    }
  }

  let toastTimer = null;
  function showToast(enText, zhText) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.innerHTML = `${esc(enText)}<span class="zh">${esc(zhText)}</span>`;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 3200);
  }

  // Render a single Photo Candidate Card
  function renderCardHTML(item) {
    const isSelected = state.selected.has(item.id);
    const isStarred = state.starred.has(item.id);

    const weatherIcon =
      item.weather === "indoor" ? "☔" : item.weather === "semi" ? "🌂" : "☀️";
    const isNoWait = item.waitShort && item.waitShort.toLowerCase().includes("no wait");
    const isFood =
      item.category === "restaurant" ||
      item.category === "snack" ||
      item.category === "dessert";

    const sentencesHtml = item.sentences
      .map(
        (s) => `
      <p class="bi-sent">
        <span class="en">${esc(s.en)}</span>
        <span class="zh">${esc(s.zh)}</span>
      </p>`
      )
      .join("");

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      item.mapQuery
    )}`;

    return `
      <article class="card ${item.anchor ? "is-anchor" : ""} ${isSelected ? "is-selected" : ""}" data-id="${esc(item.id)}" data-weather="${esc(item.weather)}" data-category="${esc(item.category)}">
        <div class="card-media">
          <img src="${esc(item.image)}" alt="${esc(item.name)} (${esc(item.nameZh)})" loading="lazy" decoding="async" />
          <div class="media-badges">
            <span class="media-pill">${weatherIcon} ${esc(item.weatherLabel)} · ${esc(item.weatherLabelZh)}</span>
            ${
              item.anchor
                ? `<span class="media-pill pill-anchor">🏛️ Core Anchor · 核心必排</span>`
                : `<span class="media-pill ${isNoWait ? "pill-nowait" : "pill-wait"}">⏳ ${esc(item.waitShort)} · ${esc(item.waitShortZh)}</span>`
            }
          </div>
        </div>

        <div class="card-body">
          <div class="card-top">
            <div class="badge-row">
              <span class="badge badge-cat">${esc(item.categoryLabel)} · ${esc(item.categoryLabelZh)}</span>
              ${
                item.anchor
                  ? `<span class="badge badge-wait">⏳ ${esc(item.waitShort)} · ${esc(item.waitShortZh)}</span>`
                  : ""
              }
            </div>
          </div>

          <div class="card-title-block">
            <h3>
              ${esc(item.name)}
              <span class="zh">${esc(item.nameZh)}</span>
            </h3>
          </div>

          <div class="card-desc">
            ${sentencesHtml}
          </div>

          <div class="card-meta">
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">🕒</span>
              <div class="meta-text">
                <span class="en">${esc(item.hours.en)}</span>
                <span class="zh">${esc(item.hours.zh)}</span>
              </div>
            </div>
            <div class="meta-item ${isFood ? "meta-wait" : ""}">
              <span class="meta-icon" aria-hidden="true">⏳</span>
              <div class="meta-text">
                <span class="en">${esc(item.wait.en)}</span>
                <span class="zh">${esc(item.wait.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">📍</span>
              <div class="meta-text">
                <span class="en">${esc(item.transport.en)}</span>
                <span class="zh">${esc(item.transport.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">💵</span>
              <div class="meta-text">
                <span class="en">${esc(item.budget.en)}</span>
                <span class="zh">${esc(item.budget.zh)}</span>
              </div>
            </div>
            <div class="meta-item meta-tip">
              <span class="meta-icon" aria-hidden="true">💡</span>
              <div class="meta-text">
                <span class="en">${esc(item.tip.en)}</span>
                <span class="zh">${esc(item.tip.zh)}</span>
              </div>
            </div>
          </div>

          <div class="card-actions">
            <button type="button" class="pick-btn ${isSelected ? "selected" : ""}" data-action="toggle-pick" data-id="${esc(item.id)}" aria-pressed="${isSelected ? "true" : "false"}">
              <span class="pick-check" aria-hidden="true">${isSelected ? "✓" : "+"}</span>
              <span class="pick-btn-text">
                <span class="en-label">${isSelected ? "Added to My Picks" : "Add to My Picks"}</span>
                <span class="zh">${isSelected ? "已加入我的清單" : "勾選加入候選清單"}</span>
              </span>
            </button>

            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-action="toggle-star" data-id="${esc(item.id)}" aria-pressed="${isStarred ? "true" : "false"}" title="Mark as Top Must-Do">
              <span>${isStarred ? "★" : "☆"}</span>
              <span>
                Must-Do
                <span class="zh">${isStarred ? "必去首選" : "標記必去"}</span>
              </span>
            </button>

            <a class="map-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" title="View on Google Maps">
              <span>🗺️ Map<span class="zh" style="font-size:9.5px;margin-top:0;">地圖</span></span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderWhenSection() {
    const optionsEl = document.getElementById("when-options");
    const cardEl = document.getElementById("when-section");
    const statusEl = document.getElementById("when-status-pill");
    const snapEl = document.getElementById("snapshot-meeting-time");
    const lockedTimeEl = document.getElementById("locked-time-pill");

    const picked = getMeetingTimeOption();

    if (optionsEl) {
      optionsEl.innerHTML = (DATA.meetingTimeOptions || [])
        .map((opt) => {
          const isActive = state.meetingTime === opt.id;
          return `
            <button type="button" class="when-option ${isActive ? "active" : ""}" data-when-id="${esc(opt.id)}" role="radio" aria-checked="${isActive ? "true" : "false"}">
              <span class="when-letter">${esc(opt.letter)}</span>
              <span class="when-opt-body">
                <span class="when-opt-title">${esc(opt.en)}</span>
                <span class="when-opt-sub">${esc(opt.subEn)}</span>
                <span class="zh">${esc(opt.zh)}</span>
              </span>
              <span class="when-check" aria-hidden="true">${isActive ? "✓" : ""}</span>
            </button>
          `;
        })
        .join("");
    }

    if (cardEl) {
      cardEl.classList.toggle("needs-pick", !picked);
    }

    if (statusEl) {
      if (picked) {
        statusEl.classList.add("picked");
        statusEl.textContent = `✓ ${picked.letter}. ${picked.en}`;
      } else {
        statusEl.classList.remove("picked");
        statusEl.textContent = "⏳ Pick one option · 請先選一個時段";
      }
    }

    if (snapEl) {
      if (picked) {
        snapEl.innerHTML = `${esc(picked.letter)}. ${esc(picked.en)}<span class="zh">${esc(picked.zh)}</span>`;
      } else {
        snapEl.innerHTML = `Pick a time slot right below!<span class="zh">先在下方挑一個你方便和 ${esc(HOST_NAME)} 碰面的時間！</span>`;
      }
    }

    if (lockedTimeEl) {
      if (picked) {
        lockedTimeEl.innerHTML = `🗓️ Time: ${esc(picked.letter)}. ${esc(picked.en)}<span class="zh">相約時段：${esc(picked.zh)}</span>`;
      } else {
        lockedTimeEl.innerHTML = `🗓️ Time: Pick at top<span class="zh">相約時段：請先在最上方選擇</span>`;
      }
    }
  }

  function renderXimenSection() {
    const container = document.getElementById("ximen-container");
    if (!container) return;
    container.innerHTML = DATA.sections.ximen
      .map((sub) => {
        const noteHtml = sub.note
          .map(
            (n) => `
          <p class="bi-sent">
            <span class="en">${esc(n.en)}</span>
            <span class="zh">${esc(n.zh)}</span>
          </p>`
          )
          .join("");

        return `
          <div class="subsection-block" data-block-wrap="${esc(sub.id)}">
            <div class="block-header">
              <div class="block-title-wrap">
                <div class="block-time ximen">
                  ${esc(sub.badge)}
                  <span class="zh" style="color:rgba(255,253,248,0.85);font-size:10.5px;">${esc(sub.badgeZh)}</span>
                </div>
                <div>
                  <h3 class="block-title">
                    ${esc(sub.title)}
                    <span class="zh">${esc(sub.titleZh)}</span>
                  </h3>
                  <div class="block-note">${noteHtml}</div>
                </div>
              </div>
            </div>
            <div class="cards-grid">
              ${sub.items.map(renderCardHTML).join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderNtuSection() {
    const container = document.getElementById("ntu-container");
    if (!container) return;
    container.innerHTML = (DATA.sections.ntu || [])
      .map((sub) => {
        const noteHtml = sub.note
          .map(
            (n) => `
          <p class="bi-sent">
            <span class="en">${esc(n.en)}</span>
            <span class="zh">${esc(n.zh)}</span>
          </p>`
          )
          .join("");

        return `
          <div class="subsection-block" data-block-wrap="${esc(sub.id)}">
            <div class="block-header">
              <div class="block-title-wrap">
                <div class="block-time ntu">
                  ${esc(sub.badge)}
                  <span class="zh" style="color:rgba(255,253,248,0.85);font-size:10.5px;">${esc(sub.badgeZh)}</span>
                </div>
                <div>
                  <h3 class="block-title">
                    ${esc(sub.title)}
                    <span class="zh">${esc(sub.titleZh)}</span>
                  </h3>
                  <div class="block-note">${noteHtml}</div>
                </div>
              </div>
            </div>
            <div class="cards-grid">
              ${sub.items.map(renderCardHTML).join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderSnacksSection() {
    const container = document.getElementById("snacks-container");
    if (!container) return;
    container.innerHTML = `
      <div class="subsection-block" data-block-wrap="tw-snacks-12">
        <div class="cards-grid">
          ${DATA.sections.snacks.map(renderCardHTML).join("")}
        </div>
      </div>
    `;
  }

  function renderGuidedSection() {
    const container = document.getElementById("guided-container");
    if (!container) return;
    container.innerHTML = DATA.sections.guidedBlocks
      .map((block) => {
        const noteHtml = block.note
          .map(
            (n) => `
          <p class="bi-sent">
            <span class="en">${esc(n.en)}</span>
            <span class="zh">${esc(n.zh)}</span>
          </p>`
          )
          .join("");

        return `
          <div class="subsection-block" data-block-wrap="${esc(block.id)}">
            <div class="block-header">
              <div class="block-title-wrap">
                <div class="block-time">${esc(block.time)}</div>
                <div>
                  <h3 class="block-title">
                    ${esc(block.title)}
                    <span class="zh">${esc(block.titleZh)}</span>
                  </h3>
                  <div class="block-note">${noteHtml}</div>
                </div>
              </div>
            </div>
            <div class="cards-grid">
              ${block.items.map(renderCardHTML).join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderPreferencePills() {
    const renderGroup = (containerId, options, type) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = options
        .map((opt) => {
          const isActive =
            type === "dietary" ? state.dietary.has(opt.id) : state[type] === opt.id;
          return `
            <button type="button" class="opt-pill ${isActive ? "active" : ""}" data-pref-type="${type}" data-pref-val="${esc(opt.id)}" aria-pressed="${isActive ? "true" : "false"}">
              ${esc(opt.en)}
              <span class="zh">${esc(opt.zh)}</span>
            </button>
          `;
        })
        .join("");
    };

    renderGroup("pace-options", DATA.preferenceOptions.pace, "pace");
    renderGroup("transport-options", DATA.preferenceOptions.transport, "transport");
    renderGroup("dietary-options", DATA.preferenceOptions.dietary, "dietary");
    renderGroup("rain-options", DATA.preferenceOptions.rain, "rain");
  }

  function syncCardUI(id) {
    const card = document.querySelector(`.card[data-id="${id}"]`);
    if (!card) return;
    const isSelected = state.selected.has(id);
    const isStarred = state.starred.has(id);

    card.classList.toggle("is-selected", isSelected);

    const pickBtn = card.querySelector('[data-action="toggle-pick"]');
    if (pickBtn) {
      pickBtn.classList.toggle("selected", isSelected);
      pickBtn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      pickBtn.querySelector(".pick-check").textContent = isSelected ? "✓" : "+";
      pickBtn.querySelector(".en-label").textContent = isSelected
        ? "Added to My Picks"
        : "Add to My Picks";
      pickBtn.querySelector(".zh").textContent = isSelected
        ? "已加入我的清單"
        : "勾選加入候選清單";
    }

    const starBtn = card.querySelector('[data-action="toggle-star"]');
    if (starBtn) {
      starBtn.classList.toggle("starred", isStarred);
      starBtn.setAttribute("aria-pressed", isStarred ? "true" : "false");
      starBtn.firstElementChild.textContent = isStarred ? "★" : "☆";
      starBtn.querySelector(".zh").textContent = isStarred ? "必去首選" : "標記必去";
    }
  }

  function applyFilter() {
    const f = state.filter;
    document.querySelectorAll("#filter-chips .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === f);
    });

    document.querySelectorAll(".card").forEach((card) => {
      const id = card.dataset.id;
      const weather = card.dataset.weather;
      const cat = card.dataset.category;
      let visible = true;

      if (f === "indoor") {
        visible = weather === "indoor";
      } else if (f === "snack") {
        visible = cat === "snack" || cat === "dessert";
      } else if (f === "restaurant") {
        visible = cat === "restaurant";
      } else if (f === "sight") {
        visible = cat === "sight" || cat === "nightlife";
      } else if (f === "selected") {
        visible = state.selected.has(id);
      }

      card.classList.toggle("is-hidden", !visible);
    });

    document.querySelectorAll(".subsection-block").forEach((wrap) => {
      const visibleCards = wrap.querySelectorAll(".card:not(.is-hidden)").length;
      wrap.style.display = visibleCards === 0 ? "none" : "";
    });
  }

  // Build friendly Reply Message from Josh to Allen
  function buildReplyText(includeLink = true) {
    const findLabel = (arr, id) => {
      const match = arr.find((o) => o.id === id);
      return match ? `${match.en} (${match.zh})` : id;
    };

    const dietaryList = Array.from(state.dietary).map((id) =>
      findLabel(DATA.preferenceOptions.dietary, id)
    );

    const meetingOpt = getMeetingTimeOption();
    const meetingStr = meetingOpt
      ? `${meetingOpt.letter}. ${meetingOpt.en} (${meetingOpt.zh})`
      : "(Not picked yet — let's coordinate!)";

    const lines = [];
    lines.push(`HEY ${HOST_NAME.toUpperCase()} — HERE ARE ${FRIEND_NAME.toUpperCase()}'S TAIPEI HANGOUT PICKS!`);
    lines.push("====================================================");
    lines.push(`Time to Meet ${HOST_NAME}: ${meetingStr}`);
    lines.push(`From: ${FRIEND_NAME} · Staying Near: MRT Ximen Station (捷運西門站)`);
    lines.push(`Preferred Pace: ${findLabel(DATA.preferenceOptions.pace, state.pace)}`);
    lines.push(
      `Getting Around: ${findLabel(DATA.preferenceOptions.transport, state.transport)}`
    );
    lines.push(`If It Rains: ${findLabel(DATA.preferenceOptions.rain, state.rain)}`);
    lines.push(`Food & Dietary: ${dietaryList.join(" · ")}`);
    if (state.notes.trim()) {
      lines.push(`Note for ${HOST_NAME}: ${state.notes.trim()}`);
    }
    lines.push("");

    // Around NTU & Gongguan
    lines.push("--- AROUND NTU & GONGGUAN (台大＆公館懷舊吃逛) ---");
    let ntuCount = 0;
    (DATA.sections.ntu || []).forEach((sub) => {
      const pickedInSub = sub.items.filter((i) => state.selected.has(i.id));
      if (pickedInSub.length > 0) {
        lines.push(`[${sub.title}]`);
        pickedInSub.forEach((item) => {
          ntuCount++;
          const star = state.starred.has(item.id) ? "★ MUST-DO: " : "• ";
          lines.push(`  ${star}${item.name} (${item.nameZh})`);
        });
      }
    });
    if (ntuCount === 0) {
      lines.push("  (No NTU / Gongguan spots checked yet)");
    }

    lines.push("");

    // Hanging Out Together Around Taipei
    lines.push("--- TAIPEI HANGOUT IDEAS (一起吃喝晃晃行程) ---");
    let guidedCount = 0;
    DATA.sections.guidedBlocks.forEach((block) => {
      const pickedInBlock = block.items.filter((i) => state.selected.has(i.id));
      if (pickedInBlock.length > 0) {
        lines.push(`[${block.time}] ${block.title}`);
        pickedInBlock.forEach((item) => {
          guidedCount++;
          const star = state.starred.has(item.id) ? "★ MUST-DO: " : "• ";
          lines.push(`  ${star}${item.name} (${item.nameZh}) [Wait: ${item.waitShort}]`);
        });
      }
    });
    if (guidedCount === 0) {
      lines.push("  (No general itinerary items checked yet — totally up for whatever!)");
    }

    lines.push("");

    // 12 Taiwanese Street Snacks
    lines.push("--- TAIWANESE STREET-SNACK BUCKET LIST (想吃的台灣小吃) ---");
    const pickedSnacks = DATA.sections.snacks.filter((i) => state.selected.has(i.id));
    if (pickedSnacks.length > 0) {
      pickedSnacks.forEach((item) => {
        const star = state.starred.has(item.id) ? "★ MUST-TRY: " : "• ";
        lines.push(`  ${star}${item.name} (${item.nameZh}) — ${item.hours.en}`);
      });
    } else {
      lines.push("  (No street snacks checked yet)");
    }

    lines.push("");

    // Ximending Solo Picks
    lines.push("--- AROUND MY HOTEL IN XIMENDING (西門町周邊吃逛) ---");
    let ximenCount = 0;
    DATA.sections.ximen.forEach((sub) => {
      const pickedInSub = sub.items.filter((i) => state.selected.has(i.id));
      if (pickedInSub.length > 0) {
        lines.push(`[${sub.title}]`);
        pickedInSub.forEach((item) => {
          ximenCount++;
          const star = state.starred.has(item.id) ? "★ TOP PICK: " : "• ";
          lines.push(`  ${star}${item.name} (${item.nameZh})`);
        });
      }
    });
    if (ximenCount === 0) {
      lines.push("  (No Ximending picks checked yet)");
    }

    if (includeLink) {
      lines.push("");
      lines.push(`--- OPEN ${FRIEND_NAME.toUpperCase()}'S PICKS ON THE WEB PAGE ---`);
      lines.push(buildReplayUrl());
    }

    return lines.join("\n");
  }

  function updateSummaryUI() {
    const total = state.selected.size;
    const starCount = Array.from(state.starred).filter((id) =>
      state.selected.has(id)
    ).length;
    const meetingOpt = getMeetingTimeOption();

    const dockCount = document.getElementById("dock-count");
    const dockLabel = document.getElementById("dock-label");
    const dockSub = document.getElementById("dock-sub");
    const previewBadge = document.getElementById("preview-count-badge");
    const previewPre = document.getElementById("reply-preview");

    if (dockCount) dockCount.textContent = String(total);
    if (dockLabel) {
      const timeTag = meetingOpt ? `${meetingOpt.en} · ` : "";
      dockLabel.textContent =
        total === 1
          ? `${timeTag}1 spot picked${starCount ? ` (${starCount} ★)` : ""}`
          : `${timeTag}${total} spots picked${starCount ? ` (${starCount} ★)` : ""}`;
    }
    if (dockSub) {
      const timeZh = meetingOpt ? `已選「${meetingOpt.letter}. ${meetingOpt.en}」· ` : "記得先在最上方選相約時間 · ";
      dockSub.textContent = `${timeZh}已勾選 ${total} 個地方${
        starCount ? `（含 ${starCount} 個必去星號）` : ""
      }`;
    }
    if (previewBadge) {
      previewBadge.textContent = `${total} selected · 已選 ${total} 項`;
    }
    if (previewPre) {
      previewPre.textContent = buildReplyText(true);
    }

    saveToLocalStorage();
  }

  function syncFormInputsFromState() {
    const notesEl = document.getElementById("pref-notes");
    if (notesEl) notesEl.value = state.notes;
    renderPreferencePills();
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function populateHostModal() {
    const body = document.getElementById("host-modal-body");
    if (!body) return;

    const pickedNtu = ALL_ITEMS.filter(
      (i) => i.group === "ntu" && state.selected.has(i.id)
    );
    const pickedGuided = ALL_ITEMS.filter(
      (i) => i.group === "guided" && state.selected.has(i.id)
    );
    const pickedSnacks = ALL_ITEMS.filter(
      (i) => i.group === "snacks" && state.selected.has(i.id)
    );
    const pickedXimen = ALL_ITEMS.filter(
      (i) => i.group === "ximen" && state.selected.has(i.id)
    );

    const findOpt = (arr, id) => {
      const o = arr.find((x) => x.id === id);
      return o ? `${o.en} / ${o.zh}` : id;
    };

    const meetingOpt = getMeetingTimeOption();
    const meetingText = meetingOpt
      ? `${meetingOpt.letter}. ${meetingOpt.en} (${meetingOpt.zh})`
      : "Not picked yet / 尚未選擇";

    let html = `
      <div class="modal-item">
        <strong>🗓️ Time to Meet ${esc(HOST_NAME)}: ${esc(meetingText)}</strong>
        <span class="zh">
          Pace: ${esc(findOpt(DATA.preferenceOptions.pace, state.pace))}<br/>
          Transport: ${esc(findOpt(DATA.preferenceOptions.transport, state.transport))}<br/>
          Rain Plan: ${esc(findOpt(DATA.preferenceOptions.rain, state.rain))}<br/>
          Dietary: ${esc(
            Array.from(state.dietary)
              .map((id) => findOpt(DATA.preferenceOptions.dietary, id))
              .join(" · ")
          )}
          ${state.notes ? `<br/>${esc(FRIEND_NAME)}'s Note: ${esc(state.notes)}` : ""}
        </span>
      </div>
    `;

    html += `<div style="font-weight:700;margin-top:6px;color:#235D4B;">Around NTU &amp; Gongguan (${pickedNtu.length}) · 台大＆公館懷舊吃逛</div>`;
    if (pickedNtu.length === 0) {
      html += `<div class="modal-item">No NTU/Gongguan spots checked.<span class="zh">尚未勾選台大公館項目。</span></div>`;
    } else {
      pickedNtu.forEach((item) => {
        const star = state.starred.has(item.id) ? "★ " : "";
        html += `
          <div class="modal-item">
            <strong>${star}${esc(item.name)}</strong>
            <span class="zh">${esc(item.nameZh)} · 🕒 ${esc(item.hours.zh)} · ⏳ ${esc(item.waitShortZh)}</span>
          </div>
        `;
      });
    }

    html += `<div style="font-weight:700;margin-top:6px;color:var(--jade-dark);">Taipei Hangout Ideas (${pickedGuided.length}) · 一起吃喝晃晃行程</div>`;
    if (pickedGuided.length === 0) {
      html += `<div class="modal-item">No general hangout spots selected.<span class="zh">尚未勾選時段行程項目。</span></div>`;
    } else {
      pickedGuided.forEach((item) => {
        const star = state.starred.has(item.id) ? "★ " : "";
        html += `
          <div class="modal-item">
            <strong>${star}[${esc(item.blockLabel)}] ${esc(item.name)}</strong>
            <span class="zh">${esc(item.nameZh)} · 🕒 ${esc(item.hours.zh)} · ⏳ ${esc(item.waitShortZh)}</span>
          </div>
        `;
      });
    }

    html += `<div style="font-weight:700;margin-top:6px;color:#9A5B13;">Taiwanese Street Snacks (${pickedSnacks.length}) · 想吃的台灣特色小吃</div>`;
    if (pickedSnacks.length === 0) {
      html += `<div class="modal-item">No snacks checked.<span class="zh">尚未勾選台灣特色小吃。</span></div>`;
    } else {
      pickedSnacks.forEach((item) => {
        const star = state.starred.has(item.id) ? "★ " : "";
        html += `
          <div class="modal-item">
            <strong>${star}${esc(item.name)}</strong>
            <span class="zh">${esc(item.nameZh)} · 🕒 ${esc(item.hours.zh)} · ⏳ ${esc(item.waitShortZh)}</span>
          </div>
        `;
      });
    }

    html += `<div style="font-weight:700;margin-top:6px;color:var(--vermilion);">Around Ximending (${pickedXimen.length}) · 西門町周邊吃逛</div>`;
    if (pickedXimen.length === 0) {
      html += `<div class="modal-item">No Ximending items selected.<span class="zh">尚未勾選西門町項目。</span></div>`;
    } else {
      pickedXimen.forEach((item) => {
        const star = state.starred.has(item.id) ? "★ " : "";
        html += `
          <div class="modal-item">
            <strong>${star}${esc(item.name)}</strong>
            <span class="zh">${esc(item.nameZh)} · 🕒 ${esc(item.hours.zh)} · ⏳ ${esc(item.waitShortZh)}</span>
          </div>
        `;
      });
    }

    body.innerHTML = html;
  }

  function showReplayBannerIfNeeded() {
    if (!state.isReplayMode) return;
    const banner = document.getElementById("replay-banner");
    const title = document.getElementById("replay-title");
    const sub = document.getElementById("replay-subtitle");
    if (!banner) return;

    const meetingOpt = getMeetingTimeOption();
    const timeTag = meetingOpt ? ` · ${meetingOpt.en}` : "";

    if (title) {
      title.innerHTML = `📬 Viewing ${esc(FRIEND_NAME)}'s Taipei Picks (${state.selected.size} selected${esc(timeTag)})<span class="zh">正在檢視 ${esc(FRIEND_NAME)} 傳來的台北週末選項（共 ${state.selected.size} 項${meetingOpt ? ` · ${esc(meetingOpt.letter)}. ${esc(meetingOpt.en)}` : ""}）</span>`;
    }
    if (sub) {
      sub.innerHTML = `All of ${esc(FRIEND_NAME)}'s time slot, chosen spots, Must-Do stars, and food preferences are highlighted below. Click "Open Clean Summary" for a quick checklist!<span class="zh" style="color:rgba(255,253,248,0.82);margin-top:2px;">下方已標亮 ${esc(FRIEND_NAME)} 選好的相約時段、景點、台大美食、小吃與飲食偏好；點右側「開啟整理好的清單」可一次看懂！</span>`;
    }
    banner.classList.add("active");
    populateHostModal();
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (!id || !ITEM_MAP.has(id)) return;

      if (action === "toggle-pick") {
        if (state.selected.has(id)) {
          state.selected.delete(id);
          state.starred.delete(id);
        } else {
          state.selected.add(id);
        }
        syncCardUI(id);
        if (state.filter === "selected") applyFilter();
        updateSummaryUI();
      } else if (action === "toggle-star") {
        if (!state.selected.has(id)) state.selected.add(id);
        if (state.starred.has(id)) {
          state.starred.delete(id);
        } else {
          state.starred.add(id);
        }
        syncCardUI(id);
        updateSummaryUI();
      }
    });

    // Step 1: Meeting time radio options
    document.addEventListener("click", (e) => {
      const whenBtn = e.target.closest(".when-option");
      if (!whenBtn) return;
      const whenId = whenBtn.dataset.whenId;
      if (!whenId || !MEETING_TIME_IDS.has(whenId)) return;
      state.meetingTime = whenId;
      renderWhenSection();
      updateSummaryUI();
      const opt = getMeetingTimeOption();
      if (opt) {
        showToast(
          `Got it! Meetup time set to "${opt.letter}. ${opt.en}".`,
          `已選擇相約時間：「${opt.letter}. ${opt.en}」`
        );
      }
    });

    const filterWrap = document.getElementById("filter-chips");
    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        state.filter = chip.dataset.filter || "all";
        applyFilter();
      });
    }

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.preset;
        const preset = DATA.presets[key];
        if (!preset) return;
        state.isReplayMode = false;
        state.selected = new Set(preset.ids);
        state.starred =
          key === "ntu"
            ? new Set(["ntu-campus", "ntu-lanjia"])
            : new Set(["gd-npm"]);
        ALL_ITEMS.forEach((item) => syncCardUI(item.id));
        if (state.filter === "selected") applyFilter();
        updateSummaryUI();
        showToast(
          `Loaded "${preset.name}" (${preset.ids.length} picks) — tweak anything you like, ${FRIEND_NAME}!`,
          `已套用「${preset.nameZh}」（共 ${preset.ids.length} 項），歡迎自由微調增減！`
        );
      });
    });

    const resetBtn = document.getElementById("reset-picks-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.isReplayMode = false;
        state.selected.clear();
        state.starred.clear();
        ALL_ITEMS.forEach((item) => syncCardUI(item.id));
        state.filter = "all";
        applyFilter();
        updateSummaryUI();
        showToast(
          "Cleared all picks — start fresh anytime!",
          "已清空所有勾選，可以從頭自由挑選！"
        );
      });
    }

    document.addEventListener("click", (e) => {
      const pill = e.target.closest(".opt-pill");
      if (!pill) return;
      const type = pill.dataset.prefType;
      const val = pill.dataset.prefVal;
      if (!type || !val) return;

      if (type === "dietary") {
        if (val === "none") {
          state.dietary = new Set(["none"]);
        } else {
          state.dietary.delete("none");
          if (state.dietary.has(val)) {
            state.dietary.delete(val);
            if (state.dietary.size === 0) state.dietary.add("none");
          } else {
            state.dietary.add(val);
          }
        }
      } else {
        state[type] = val;
      }

      renderPreferencePills();
      updateSummaryUI();
    });

    const notesEl = document.getElementById("pref-notes");
    if (notesEl) {
      notesEl.addEventListener("input", () => {
        state.notes = notesEl.value;
        updateSummaryUI();
      });
    }

    const zhToggle = document.getElementById("zh-toggle-btn");
    const zhLabel = document.getElementById("zh-toggle-label");
    if (zhToggle) {
      zhToggle.addEventListener("click", () => {
        const subtle = document.body.classList.toggle("zh-subtle");
        zhToggle.setAttribute("aria-pressed", subtle ? "true" : "false");
        if (zhLabel) {
          zhLabel.textContent = subtle ? "Chinese: Subtle" : "Chinese: Clear";
        }
      });
    }

    const jumpBtn = document.getElementById("jump-reply-btn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const target = document.getElementById("reply-section");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }

    const emailBtn = document.getElementById("send-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const meetingOpt = getMeetingTimeOption();
        const subject = meetingOpt
          ? `${FRIEND_NAME}'s Taipei Hangout Picks (${meetingOpt.en})`
          : `${FRIEND_NAME}'s Taipei Hangout Picks!`;
        const body = buildReplyText(true);
        const mailto = `mailto:${encodeURIComponent(
          DATA.hostEmail
        )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        showToast(
          `Opening your email app addressed to ${DATA.hostEmail}!`,
          `正在開啟信箱寄給 ${DATA.hostEmail}（若無預設信箱，也可點旁邊複製貼到 WhatsApp）！`
        );
      });
    }

    const copyReplyBtn = document.getElementById("copy-reply-btn");
    if (copyReplyBtn) {
      copyReplyBtn.addEventListener("click", async () => {
        const ok = await copyToClipboard(buildReplyText(true));
        if (ok) {
          showToast(
            `Copied! Paste it into WhatsApp to send ${HOST_NAME}.`,
            `完整內容與連結已複製！直接貼到 WhatsApp 傳給 ${HOST_NAME} 就好。`
          );
        } else {
          showToast(
            "Please select and copy the preview box above.",
            "請直接選取上方的預覽文字框複製傳給 Allen。"
          );
        }
      });
    }

    const modal = document.getElementById("host-modal");
    const openModalBtn = document.getElementById("open-host-modal-btn");
    const closeModalBtn = document.getElementById("close-host-modal-btn");
    const dismissReplayBtn = document.getElementById("dismiss-replay-btn");

    if (openModalBtn && modal) {
      openModalBtn.addEventListener("click", () => {
        populateHostModal();
        modal.classList.add("open");
        const modalBody = document.getElementById("host-modal-body");
        if (modalBody) modalBody.scrollTop = 0;
      });
    }
    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener("click", () => {
        modal.classList.remove("open");
      });
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
          modal.classList.remove("open");
        }
      });
    }
    if (dismissReplayBtn) {
      dismissReplayBtn.addEventListener("click", () => {
        state.isReplayMode = false;
        const banner = document.getElementById("replay-banner");
        if (banner) banner.classList.remove("active");
        saveToLocalStorage();
        showToast(
          "Editing mode unlocked — your changes will auto-save.",
          "已切換為編輯模式，調整後的勾選會自動儲存。"
        );
      });
    }
  }

  function updateTotalCountBadges() {
    const n = String(ALL_ITEMS.length);
    const el1 = document.getElementById("toolbar-total-count");
    const el2 = document.getElementById("toolbar-total-count-zh");
    const el3 = document.getElementById("filter-all-count");
    if (el1) el1.textContent = n;
    if (el2) el2.textContent = n;
    if (el3) el3.textContent = n;
  }

  // Boot
  loadInitialState();
  updateTotalCountBadges();
  renderWhenSection();
  renderXimenSection();
  renderNtuSection();
  renderSnacksSection();
  renderGuidedSection();
  syncFormInputsFromState();
  applyFilter();
  updateSummaryUI();
  showReplayBannerIfNeeded();
  bindEvents();
})();
