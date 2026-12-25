/**
 * Saransh & Poonam — 3D Cinematic Story Invitation Controller (v6)
 * Features:
 * - Elastic V-bend gold ribbon pull + 3D swinging emerald palace gates
 * - Rising sheer zari organza curtain -> 3D Peacock Mirror Portal
 * - Live Wedding Countdown Timer
 * - Scroll-reactive parallax depth across chapters
 * - Dynamic marigold petals, sangeet golden sparks, lotus embers
 * - Live SVG stroke-drawn Mughal Arch on Phera chapter
 * - Dynamic Save-the-Date calendar with gliding gold heart + .ics export
 * - Chapter progress rail & slide-over menu drawer
 * - Zero audio, zero palette, zero RSVP per client request
 */
(() => {
  const C = window.INVITATION_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 1. Data Binding ---------- */
  const getPath = (o, p) => p.split(".").reduce((a, k) => (a && a[k] !== undefined ? a[k] : ""), o);

  function applyBindings() {
    $$("[data-bind]").forEach((el) => {
      const val = getPath(C, el.dataset.bind);
      if (val !== undefined) el.textContent = val;
    });
    if (C.bride?.firstName && C.groom?.firstName) {
      document.title = `${C.bride.firstName} & ${C.groom.firstName} — Royal 3D Wedding Invitation`;
    }
    const mapBtn = $("#venueMapBtn");
    if (mapBtn && C.venue?.mapUrl) mapBtn.href = C.venue.mapUrl;

    // Auto-wire Google Flow (Veo) silent looping MP4 videos (plays smoothly on mobile!)
    if (C.videos) {
      Object.entries(C.videos).forEach(([key, src]) => {
        if (!src) return;
        const vid = $(`#vid-${key}`);
        if (!vid) return;
        vid.muted = true;
        vid.defaultMuted = true;
        vid.playsInline = true;
        vid.src = src;
        const isDoors = key === "doorsGanesha";
        const showVid = () => {
          vid.classList.add("has-video");
          if (!isDoors) {
            vid.play?.().catch(() => {});
          } else {
            try { vid.pause(); vid.currentTime = 0; } catch {}
          }
        };
        vid.addEventListener("loadeddata", showVid, { once: true });
        vid.addEventListener("canplay", showVid, { once: true });
        vid.addEventListener("error", () => vid.classList.remove("has-video"), { once: true });
        vid.load();
      });
    }

    // Bind event chapters dynamically
    const ev = C.events || {};
    if (ev.mehandi) {
      $("#ev-mehandi-title").textContent = ev.mehandi.title;
      $("#ev-mehandi-date").textContent = `${ev.mehandi.day} · ${ev.mehandi.time}`;
      $("#ev-mehandi-venue").textContent = ev.mehandi.venue;
      $("#ev-mehandi-desc").textContent = ev.mehandi.description;
    }
    if (ev.haldi) {
      $("#ev-haldi-title").textContent = ev.haldi.title;
      $("#ev-haldi-date").textContent = `${ev.haldi.day} · ${ev.haldi.time}`;
      $("#ev-haldi-venue").textContent = ev.haldi.venue;
      $("#ev-haldi-desc").textContent = ev.haldi.description;
    }
    if (ev.carnival && $("#ev-carnival-title")) {
      $("#ev-carnival-title").textContent = ev.carnival.title;
      $("#ev-carnival-sub").textContent = ev.carnival.subtitle || "Celebration";
      $("#ev-carnival-date").textContent = `${ev.carnival.day} · ${ev.carnival.time}`;
      $("#ev-carnival-venue").textContent = ev.carnival.venue;
      $("#ev-carnival-desc").textContent = ev.carnival.description;
    }
    if (ev.sangeet) {
      $("#ev-sangeet-title").textContent = ev.sangeet.title;
      $("#ev-sangeet-date").textContent = ev.sangeet.day;
      $("#ev-sangeet-time").textContent = ev.sangeet.time;
      $("#ev-sangeet-venue").textContent = ev.sangeet.venue;
      $("#ev-sangeet-desc").textContent = ev.sangeet.description;
    }
    if (ev.varmala) {
      $("#ev-varmala-title").textContent = ev.varmala.title;
      $("#ev-varmala-date").textContent = `${ev.varmala.day} · ${ev.varmala.time}`;
      $("#ev-varmala-venue").textContent = ev.varmala.venue;
    }
    if (ev.phera) {
      $("#ev-phera-title").textContent = ev.phera.title;
      $("#ev-phera-desc").textContent = ev.phera.description;
      $("#ev-phera-date").textContent = ev.phera.day;
      $("#ev-phera-time").textContent = ev.phera.time;
      $("#ev-phera-venue").textContent = ev.phera.venue;
      $("#ev-phera-closing").textContent = ev.phera.closing || "";
    }
  }

  /* ---------- 2. Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- 3. Live Elastic Antique-Gold Satin Ribbon Physics ---------- */
  const satinArmLeft = $("#satinArmLeft");
  const satinArmRight = $("#satinArmRight");
  const satinHiLeft = $("#satinHiLeft");
  const satinHiRight = $("#satinHiRight");
  const swagThreadL1 = $("#swagThreadL1");
  const swagThreadL2 = $("#swagThreadL2");
  const swagThreadR1 = $("#swagThreadR1");
  const swagThreadR2 = $("#swagThreadR2");
  const knotAssembly = $("#knotAssembly");
  const bowHolder = $("#bowHolder");
  const pullCueEl = $("#pullCue");

  let pearlNodes = [];
  function initPearlSwags() {
    const group = $("#pearlDotsGroup");
    if (!group) return;
    group.innerHTML = "";
    pearlNodes = [];
    for (let s = 0; s < 4; s++) {
      const count = s % 2 === 0 ? 18 : 20;
      const baseR = s % 2 === 0 ? 2.5 : 2.0;
      const arr = [];
      for (let i = 1; i < count; i++) {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("r", (baseR + (i % 3 === 0 ? 0.55 : 0)).toFixed(2));
        c.setAttribute("fill", "url(#pearlGrad)");
        group.appendChild(c);
        arr.push({ el: c, t: i / count });
      }
      pearlNodes.push(arr);
    }
    updateRibbonPhysics(0);
  }

  function setBeads(arr, p0, p1, p2) {
    arr.forEach(({ el, t }) => {
      const u = 1 - t;
      el.setAttribute("cx", (u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0]).toFixed(1));
      el.setAttribute("cy", (u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]).toFixed(1));
    });
  }

  function updateRibbonPhysics(pullPx) {
    const p = Math.max(0, Math.min(130, pullPx));
    const norm = Math.min(1, p / 90);
    const knotY = 130 + p;
    const h = 12;
    const sideY = 130 - h + p * 0.14;
    const ctrlY = 130 - h + p * 0.62;
    const kt = knotY - h * (1 - norm * 0.25);
    const kb = knotY + h * (1 - norm * 0.25);

    if (satinArmLeft) {
      satinArmLeft.setAttribute("d", `M-8,${sideY.toFixed(1)} Q110,${ctrlY.toFixed(1)} 220,${kt.toFixed(1)} L220,${kb.toFixed(1)} Q110,${(ctrlY + h * 2).toFixed(1)} -8,${(sideY + h * 2).toFixed(1)} Z`);
      satinArmRight.setAttribute("d", `M448,${sideY.toFixed(1)} Q330,${ctrlY.toFixed(1)} 220,${kt.toFixed(1)} L220,${kb.toFixed(1)} Q330,${(ctrlY + h * 2).toFixed(1)} 448,${(sideY + h * 2).toFixed(1)} Z`);
      satinHiLeft.setAttribute("d", `M-8,${(sideY + 5).toFixed(1)} Q110,${(ctrlY + 5).toFixed(1)} 220,${(kt + 4).toFixed(1)}`);
      satinHiRight.setAttribute("d", `M448,${(sideY + 5).toFixed(1)} Q330,${(ctrlY + 5).toFixed(1)} 220,${(kt + 4).toFixed(1)}`);
    }

    const l1 = [[-8, 132 + p * 0.14], [110, 188 + p * 0.92], [220, knotY + 6]];
    const l2 = [[-8, 142 + p * 0.14], [112, 204 + p * 1.0], [220, knotY + 14]];
    const r1 = [[448, 132 + p * 0.14], [330, 188 + p * 0.92], [220, knotY + 6]];
    const r2 = [[448, 142 + p * 0.14], [328, 204 + p * 1.0], [220, knotY + 14]];

    swagThreadL1?.setAttribute("d", `M${l1[0][0]},${l1[0][1].toFixed(1)} Q${l1[1][0]},${l1[1][1].toFixed(1)} ${l1[2][0]},${l1[2][1].toFixed(1)}`);
    swagThreadL2?.setAttribute("d", `M${l2[0][0]},${l2[0][1].toFixed(1)} Q${l2[1][0]},${l2[1][1].toFixed(1)} ${l2[2][0]},${l2[2][1].toFixed(1)}`);
    swagThreadR1?.setAttribute("d", `M${r1[0][0]},${r1[0][1].toFixed(1)} Q${r1[1][0]},${r1[1][1].toFixed(1)} ${r1[2][0]},${r1[2][1].toFixed(1)}`);
    swagThreadR2?.setAttribute("d", `M${r2[0][0]},${r2[0][1].toFixed(1)} Q${r2[1][0]},${r2[1][1].toFixed(1)} ${r2[2][0]},${r2[2][1].toFixed(1)}`);

    if (pearlNodes.length === 4) {
      setBeads(pearlNodes[0], ...l1);
      setBeads(pearlNodes[1], ...l2);
      setBeads(pearlNodes[2], ...r1);
      setBeads(pearlNodes[3], ...r2);
    }

    if (knotAssembly) {
      knotAssembly.style.setProperty("--knot-y", `${p.toFixed(1)}px`);
      knotAssembly.style.setProperty("--bow-sx", (1 - norm * 0.28).toFixed(3));
      knotAssembly.style.setProperty("--bow-sy", (1 + norm * 0.22).toFixed(3));
    }
    if (pullCueEl && p > 0) {
      pullCueEl.style.opacity = String(Math.max(0, 1 - norm * 1.4));
    }
  }

  /* ---------- 4. Opening Sequence ---------- */
  const overlay = $("#openingOverlay");
  const doorStage = $("#doorStage");
  const organzaVeil = $("#organzaVeil");
  const charmBtn = $("#pearlCharmBtn");
  const skipBtn = $("#skipOpeningBtn");
  let openingStarted = false;
  let openTimers = [];
  let pullRaf = null;
  let currentPull = 0;

  function clearOpen() {
    openTimers.forEach(clearTimeout);
    openTimers = [];
    if (pullRaf) cancelAnimationFrame(pullRaf);
    pullRaf = null;
  }

  function animatePullTo(target, ms, done) {
    if (pullRaf) cancelAnimationFrame(pullRaf);
    const start = currentPull;
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      currentPull = start + (target - start) * (1 - Math.pow(1 - k, 3));
      updateRibbonPhysics(currentPull);
      if (k < 1) pullRaf = requestAnimationFrame(tick);
      else { pullRaf = null; done?.(); }
    };
    pullRaf = requestAnimationFrame(tick);
  }

  const jhoolaStage = $("#ganeshaJhoolaStage");
  const doorsVid = $("#vid-doorsGanesha");
  let revealFinished = false;

  function finishOpeningToPortal(delayVeilMs = 0) {
    if (revealFinished) return;
    revealFinished = true;
    openTimers.push(setTimeout(() => jhoolaStage?.classList.remove("show"), delayVeilMs));
    openTimers.push(setTimeout(() => organzaVeil.classList.add("rise"), delayVeilMs + 260));
    openTimers.push(setTimeout(() => {
      document.body.classList.remove("locked");
      document.body.classList.add("revealed");
    }, delayVeilMs + 760));
    openTimers.push(setTimeout(() => overlay.classList.add("finished"), delayVeilMs + 1700));
  }

  function skipOpeningFast() {
    if (openingStarted) return;
    openingStarted = true;
    revealFinished = true;
    clearOpen();
    overlay.classList.add("untying");
    doorStage.classList.add("open");
    jhoolaStage?.classList.remove("show");
    organzaVeil.classList.add("rise");
    document.body.classList.remove("locked");
    document.body.classList.add("revealed");
    openTimers.push(setTimeout(() => overlay.classList.add("finished"), 420));
  }

  function triggerOpening(fromDrag = false) {
    if (openingStarted) return;
    openingStarted = true;
    revealFinished = false;
    clearOpen();
    animatePullTo(96, fromDrag ? 200 : 460, () => {
      overlay.classList.add("untying");
      jhoolaStage?.classList.add("show");

      const hasDoorsVid = doorsVid && doorsVid.classList.contains("has-video");
      if (hasDoorsVid) {
        try {
          doorsVid.pause();
          doorsVid.currentTime = 0;
          doorsVid.playbackRate = 0.78;
        } catch {}
        doorStage.classList.add("video-reveal");
        doorsVid.play?.().catch(() => {
          doorStage.classList.remove("video-reveal");
          doorStage.classList.add("open");
        });
        doorsVid.addEventListener("ended", () => finishOpeningToPortal(950), { once: true });
        // Safety fallback (~5.1s playback + 0.95s Ganesha blessing hold)
        openTimers.push(setTimeout(() => finishOpeningToPortal(0), 6200));
      } else {
        // Fallback: CSS 3D swinging gates + SVG Ganesha jhoola
        openTimers.push(setTimeout(() => doorStage.classList.add("open"), 120));
        finishOpeningToPortal(2650);
      }
    });
  }

  function replayOpening() {
    closeDrawer();
    clearOpen();
    openingStarted = false;
    revealFinished = false;
    currentPull = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
    overlay.classList.remove("finished", "untying");
    jhoolaStage?.classList.remove("show");
    doorStage.classList.remove("open", "video-reveal");
    if (doorsVid) {
      try { doorsVid.pause(); doorsVid.currentTime = 0; } catch {}
    }
    organzaVeil.classList.remove("rise");
    if (pullCueEl) pullCueEl.style.opacity = "";
    updateRibbonPhysics(0);
    document.body.classList.remove("revealed");
    document.body.classList.add("locked");
    heartPlayedOnce = false;
    $("#calSelectedDay")?.classList.remove("shown");
    $("#heartMarker")?.classList.remove("visible");
    $("#mughalArchWrap")?.classList.remove("drawn");
  }

  let dragStartY = 0, dragging = false, moved = 0;
  const startDrag = (e) => {
    if (openingStarted) return;
    dragging = true; moved = 0; dragStartY = e.clientY;
    charmBtn.classList.add("dragging");
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const moveDrag = (e) => {
    if (!dragging || openingStarted) return;
    const dy = Math.max(0, e.clientY - dragStartY);
    currentPull = Math.min(115, dy <= 90 ? dy * 0.92 : 82.8 + (dy - 90) * 0.4);
    moved = Math.max(moved, dy);
    updateRibbonPhysics(currentPull);
    if (currentPull >= 58) {
      dragging = false; charmBtn.classList.remove("dragging");
      triggerOpening(true);
    }
  };
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; charmBtn.classList.remove("dragging");
    if (moved < 10) triggerOpening(false);
    else if (currentPull < 58) animatePullTo(0, 320, () => { if (pullCueEl) pullCueEl.style.opacity = ""; });
  };
  [charmBtn, bowHolder].forEach((el) => {
    if (!el) return;
    el.addEventListener("pointerdown", startDrag);
    el.addEventListener("pointermove", moveDrag);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  });
  skipBtn?.addEventListener("click", skipOpeningFast);

  /* ---------- 5. Ambient Thematic Particles (Marigold / Sparks / Embers) ---------- */
  function spawnParticles() {
    const mari = $("#marigoldLayer");
    if (mari) {
      for (let i = 0; i < 16; i++) {
        const el = document.createElement("span");
        el.className = "mari-petal";
        el.style.left = `${Math.random() * 100}%`;
        el.style.animationDuration = `${6 + Math.random() * 5}s`;
        el.style.animationDelay = `${Math.random() * 6}s`;
        el.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
        mari.appendChild(el);
      }
    }
    ["#confettiLayer", "#emberLayer"].forEach((sel, idx) => {
      const box = $(sel);
      if (!box) return;
      const count = idx === 0 ? 18 : 14;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "gold-spark";
        el.style.left = `${Math.random() * 100}%`;
        el.style.width = el.style.height = `${2.5 + Math.random() * 3.5}px`;
        el.style.animationDuration = `${5.5 + Math.random() * 5.5}s`;
        el.style.animationDelay = `${Math.random() * 6}s`;
        box.appendChild(el);
      }
    });
  }

  /* ---------- 6. Live Wedding Countdown Clock ---------- */
  function startCountdown() {
    const dateStr = C.weddingDate || "2030-04-14";
    const timeStr = C.weddingTimeStart || "17:30";
    const target = new Date(`${dateStr}T${timeStr}:00`).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hrs = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      $("#cdDays").textContent = String(days).padStart(3, "0");
      $("#cdHours").textContent = pad(hrs);
      $("#cdMins").textContent = pad(mins);
      $("#cdSecs").textContent = pad(secs);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- 7. Subtle Scroll Parallax on 3D Chapters ---------- */
  function setupParallax() {
    const items = $$(".parallax-bg");
    if (!items.length) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      items.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        const speed = parseFloat(el.dataset.speed || "0.14");
        const offset = (rect.top - vh * 0.5) * speed * -0.5;
        el.style.setProperty("--py", `${Math.max(-36, Math.min(36, offset)).toFixed(1)}px`);
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 8. Save the Date Calendar + Gliding Gold Heart ---------- */
  let heartPlayedOnce = false;
  let targetDayNum = 14, targetYear = 2030, targetMonthIdx = 3;

  function formatICSDate(dateStr, timeStr = "17:30") {
    return `${dateStr.replace(/-/g, "")}T${timeStr.replace(/:/g, "")}00`;
  }

  function buildCalendar() {
    const raw = C.weddingDate || "2030-04-14";
    const [yy, mm, dd] = raw.split("-").map((n) => parseInt(n, 10));
    targetYear = yy; targetMonthIdx = mm - 1; targetDayNum = dd;

    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    $("#calMonthName").textContent = months[targetMonthIdx] || "April";
    $("#calYear").textContent = String(targetYear);

    const first = new Date(targetYear, targetMonthIdx, 1).getDay();
    const total = new Date(targetYear, targetMonthIdx + 1, 0).getDate();
    const grid = $("#calGrid");
    grid.innerHTML = "";
    for (let i = 0; i < first; i++) grid.appendChild(Object.assign(document.createElement("div"), { className: "cal-day empty" }));
    for (let d = 1; d <= total; d++) {
      const c = document.createElement("div");
      c.className = "cal-day" + (d === targetDayNum ? " target" : "");
      c.dataset.day = String(d);
      c.textContent = String(d);
      grid.appendChild(c);
    }

    const gcal = $("#gcalLink");
    if (gcal) {
      const s = formatICSDate(raw, C.weddingTimeStart);
      const e = formatICSDate(raw, C.weddingTimeEnd);
      gcal.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${C.bride.firstName} & ${C.groom.firstName} — Wedding`)}&dates=${s}/${e}&details=${encodeURIComponent(C.invitationMessage || "")}&location=${encodeURIComponent(`${C.venue?.name || ""}, ${C.city || ""}`)}`;
    }
  }

  function moveHeart(dayNum) {
    const m = $("#heartMarker"), wrap = $(".cal-grid-wrap"), cell = $(`.cal-day[data-day="${dayNum}"]`);
    if (!m || !wrap || !cell) return;
    const wr = wrap.getBoundingClientRect(), cr = cell.getBoundingClientRect(), mr = m.getBoundingClientRect();
    const x = cr.left - wr.left + (cr.width - (mr.width || 36)) / 2;
    const y = cr.top - wr.top + (cr.height - (mr.height || 34)) / 2;
    m.style.transform = `translate(${x}px, ${y}px)`;
  }

  function playHeart() {
    if (heartPlayedOnce) return;
    heartPlayedOnce = true;
    const m = $("#heartMarker");
    const total = new Date(targetYear, targetMonthIdx + 1, 0).getDate();
    const hops = [5, 16, 23, 24, 26, Math.min(30, total), 22].filter((d) => d <= total && d !== targetDayNum);
    hops.push(targetDayNum);
    moveHeart(hops[0]);
    requestAnimationFrame(() => m?.classList.add("visible"));
    hops.slice(1).forEach((day, idx) => {
      setTimeout(() => {
        moveHeart(day);
        if (idx === hops.length - 2) setTimeout(() => $("#calSelectedDay")?.classList.add("shown"), 360);
      }, 400 * (idx + 1));
    });
  }

  function downloadICS({ title, startISO, endISO, location, description, filename }) {
    const fmt = (iso) => iso.replace(/[-:]/g, "").slice(0, 15);
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN",
      "BEGIN:VEVENT", `DTSTART:${fmt(startISO)}`, `DTEND:${fmt(endISO)}`,
      `SUMMARY:${title}`, `LOCATION:${location}`, `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Calendar invite (.ics) downloaded");
  }

  $("#addToCalendarBtn")?.addEventListener("click", () => {
    const d = C.weddingDate || "2030-04-14";
    downloadICS({
      title: `${C.bride.firstName} & ${C.groom.firstName} — Wedding`,
      startISO: `${d}T${C.weddingTimeStart || "17:30"}:00`,
      endISO: `${d}T${C.weddingTimeEnd || "23:00"}:00`,
      location: `${C.venue?.name || ""}, ${C.city || ""}`,
      description: C.invitationMessage || "",
      filename: `${C.bride.firstName}-${C.groom.firstName}-wedding.ics`.toLowerCase()
    });
  });

  $$("[data-ev-cal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ev = C.events?.[btn.dataset.evCal];
      if (!ev) return;
      downloadICS({
        title: `${C.bride.firstName} & ${C.groom.firstName} — ${ev.title}`,
        startISO: ev.startISO,
        endISO: ev.endISO,
        location: `${ev.venue}, ${C.venue?.name || ""}, ${C.city || ""}`,
        description: ev.description || "",
        filename: `${ev.id}-${C.bride.firstName}-${C.groom.firstName}.ics`.toLowerCase()
      });
    });
  });

  /* ---------- 9. Observers: Reveals, Mughal Arch Draw, Heart, Rail ---------- */
  function setupObservers() {
    const rObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in-view"); rObs.unobserve(e.target); }
      });
    }, { threshold: 0.16 });
    $$(".reveal-up, .reveal-pop").forEach((el) => rObs.observe(el));

    // Live SVG Mughal arch stroke-draw on Phera chapter
    const arch = $("#mughalArchWrap");
    if (arch) {
      new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting) arch.classList.add("drawn");
      }, { threshold: 0.25 }).observe(arch);
    }

    // Gliding gold heart on Save the Date
    const cal = $("#calendarWrap");
    if (cal) {
      new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting && !heartPlayedOnce && document.body.classList.contains("revealed")) {
          setTimeout(playHeart, 280);
        }
      }, { threshold: 0.4 }).observe(cal);
    }

    // Right edge chapter progress rail & FAB mode
    const railDots = $$(".rail-dot");
    const sections = railDots.map((d) => $(d.dataset.target)).filter(Boolean);
    const sObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = `#${e.target.id}`;
          railDots.forEach((d) => d.classList.toggle("active", d.dataset.target === id));
        }
      });
    }, { threshold: 0.48 });
    sections.forEach((s) => sObs.observe(s));

    const rightFab = $("#rightFabBtn");
    const portal = $("#portal");
    if (rightFab && portal) {
      new IntersectionObserver((entries) => {
        const onTop = entries[0]?.isIntersecting;
        rightFab.classList.toggle("menu-mode", !onTop);
        rightFab.setAttribute("aria-label", onTop ? "Replay opening gates" : "Open chapters menu");
      }, { threshold: 0.4 }).observe(portal);
    }
  }

  /* ---------- 10. Navigation ---------- */
  $$("[data-scroll], .rail-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = btn.dataset.scroll || btn.dataset.target;
      $(sel)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const drawer = $("#navDrawer"), backdrop = $("#drawerBackdrop");
  const openDrawer = () => { backdrop.hidden = false; drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); };
  const closeDrawer = () => { backdrop.hidden = true; drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); };

  $("#rightFabBtn")?.addEventListener("click", () => {
    if ($("#rightFabBtn").classList.contains("menu-mode")) openDrawer();
    else replayOpening();
  });
  $("#drawerCloseBtn")?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  $$("[data-nav]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault(); closeDrawer();
      $(a.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
    });
  });
  $("#drawerReplayBtn")?.addEventListener("click", replayOpening);
  $("#footerReplayBtn")?.addEventListener("click", replayOpening);

  window.addEventListener("resize", () => { if (heartPlayedOnce) moveHeart(targetDayNum); });

  /* ---------- Boot ---------- */
  applyBindings();
  initPearlSwags();
  spawnParticles();
  buildCalendar();
  startCountdown();
  setupParallax();
  setupObservers();
})();
