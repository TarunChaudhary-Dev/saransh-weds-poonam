/**
 * Interactive Wedding Invitation Controller
 * Reads all editable values from window.INVITATION_CONFIG (config.js).
 */
(() => {
  const C = window.INVITATION_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 1. Data Binding from config.js ---------- */
  function getPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ""), obj);
  }

  function applyBindings() {
    $$("[data-bind]").forEach((el) => {
      const val = getPath(C, el.dataset.bind);
      el.textContent = val;
      if (el.classList.contains("inv-surname") || el.classList.contains("inv-rel")) {
        el.style.display = val ? "" : "none";
      }
    });

    if (C.bride?.firstName && C.groom?.firstName) {
      document.title = `${C.bride.firstName} & ${C.groom.firstName} — Wedding Invitation`;
    }

    const mapBtn = $("#venueMapBtn");
    if (mapBtn && C.venue?.mapUrl) mapBtn.href = C.venue.mapUrl;

    const bgAudio = $("#bgAudio");
    if (bgAudio && C.musicSrc) bgAudio.src = C.musicSrc;
  }

  /* ---------- 2. Progressive Image Reveal for Bow & Charm ---------- */
  function wireOptionalOverlayImages() {
    [
      ["#bowImg", "assets/plum_satin_bow.png"],
      ["#charmImg", "assets/jhumka_pearl_charm.png"]
    ].forEach(([sel]) => {
      const img = $(sel);
      if (!img) return;
      const markLoaded = () => {
        if (img.naturalWidth > 0) img.classList.add("loaded");
      };
      if (img.complete) markLoaded();
      img.addEventListener("load", markLoaded);
      img.addEventListener("error", () => img.classList.remove("loaded"));
    });
  }

  /* ---------- 3. Live Elastic Satin Ribbon + Pearl Swag Physics ---------- */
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

  // Reusable pearl bead elements so live dragging runs at smooth 60fps
  let pearlNodes = [];
  function initPearlSwags() {
    const group = $("#pearlDotsGroup");
    if (!group) return;
    group.innerHTML = "";
    pearlNodes = [];
    for (let strand = 0; strand < 4; strand++) {
      const count = strand % 2 === 0 ? 18 : 20;
      const baseR = strand % 2 === 0 ? 2.5 : 2.0;
      const arr = [];
      for (let i = 1; i < count; i++) {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("r", (baseR + (i % 3 === 0 ? 0.55 : 0)).toFixed(2));
        c.setAttribute("fill", "url(#pearlGrad)");
        c.setAttribute("opacity", "0.95");
        group.appendChild(c);
        arr.push({ el: c, t: i / count });
      }
      pearlNodes.push(arr);
    }
    updateRibbonPhysics(0);
  }

  function setBeadsOnQuad(arr, p0, p1, p2) {
    for (let k = 0; k < arr.length; k++) {
      const { el, t } = arr[k];
      const u = 1 - t;
      const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
      const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
      el.setAttribute("cx", x.toFixed(1));
      el.setAttribute("cy", y.toFixed(1));
    }
  }

  /**
   * pullPx (0..130): bends the ENTIRE horizontal satin band into a silk V,
   * droops the pearl swags dynamically, pulls the bow knot & charm down
   * together, and tightens the bow loops inward like a real untied ribbon.
   */
  function updateRibbonPhysics(pullPx) {
    const p = Math.max(0, Math.min(130, pullPx));
    const norm = Math.min(1, p / 90);
    const knotY = 130 + p;                 // center knot Y inside 260px viewBox
    const halfBand = 12;                   // satin thickness 24px
    const sideY = 130 - halfBand + p * 0.14;
    const ctrlY = 130 - halfBand + p * 0.62;
    const ctrlBotY = ctrlY + halfBand * 2;
    const knotTop = knotY - halfBand * (1 - norm * 0.25);
    const knotBot = knotY + halfBand * (1 - norm * 0.25);

    if (satinArmLeft) {
      satinArmLeft.setAttribute(
        "d",
        `M-8,${sideY.toFixed(1)} Q110,${ctrlY.toFixed(1)} 220,${knotTop.toFixed(1)} L220,${knotBot.toFixed(1)} Q110,${ctrlBotY.toFixed(1)} -8,${(sideY + halfBand * 2).toFixed(1)} Z`
      );
      satinArmRight.setAttribute(
        "d",
        `M448,${sideY.toFixed(1)} Q330,${ctrlY.toFixed(1)} 220,${knotTop.toFixed(1)} L220,${knotBot.toFixed(1)} Q330,${ctrlBotY.toFixed(1)} 448,${(sideY + halfBand * 2).toFixed(1)} Z`
      );
      satinHiLeft.setAttribute("d", `M-8,${(sideY + 5).toFixed(1)} Q110,${(ctrlY + 5).toFixed(1)} 220,${(knotTop + 4).toFixed(1)}`);
      satinHiRight.setAttribute("d", `M448,${(sideY + 5).toFixed(1)} Q330,${(ctrlY + 5).toFixed(1)} 220,${(knotTop + 4).toFixed(1)}`);
    }

    // Pearl swags follow the pulled knot & droop softly
    const l1 = [[-8, 132 + p * 0.14], [110, 188 + p * 0.92], [220, knotY + 6]];
    const l2 = [[-8, 142 + p * 0.14], [112, 204 + p * 1.0], [220, knotY + 14]];
    const r1 = [[448, 132 + p * 0.14], [330, 188 + p * 0.92], [220, knotY + 6]];
    const r2 = [[448, 142 + p * 0.14], [328, 204 + p * 1.0], [220, knotY + 14]];

    if (swagThreadL1) swagThreadL1.setAttribute("d", `M${l1[0][0]},${l1[0][1].toFixed(1)} Q${l1[1][0]},${l1[1][1].toFixed(1)} ${l1[2][0]},${l1[2][1].toFixed(1)}`);
    if (swagThreadL2) swagThreadL2.setAttribute("d", `M${l2[0][0]},${l2[0][1].toFixed(1)} Q${l2[1][0]},${l2[1][1].toFixed(1)} ${l2[2][0]},${l2[2][1].toFixed(1)}`);
    if (swagThreadR1) swagThreadR1.setAttribute("d", `M${r1[0][0]},${r1[0][1].toFixed(1)} Q${r1[1][0]},${r1[1][1].toFixed(1)} ${r1[2][0]},${r1[2][1].toFixed(1)}`);
    if (swagThreadR2) swagThreadR2.setAttribute("d", `M${r2[0][0]},${r2[0][1].toFixed(1)} Q${r2[1][0]},${r2[1][1].toFixed(1)} ${r2[2][0]},${r2[2][1].toFixed(1)}`);

    if (pearlNodes.length === 4) {
      setBeadsOnQuad(pearlNodes[0], ...l1);
      setBeadsOnQuad(pearlNodes[1], ...l2);
      setBeadsOnQuad(pearlNodes[2], ...r1);
      setBeadsOnQuad(pearlNodes[3], ...r2);
    }

    // Move the ENTIRE bow + pearl charm down together & cinch bow loops tightly inward!
    if (knotAssembly) {
      knotAssembly.style.setProperty("--knot-y", `${p.toFixed(1)}px`);
      knotAssembly.style.setProperty("--bow-sx", (1 - norm * 0.28).toFixed(3));
      knotAssembly.style.setProperty("--bow-sy", (1 + norm * 0.22).toFixed(3));
    }

    if (pullCueEl && p > 0) {
      pullCueEl.style.opacity = String(Math.max(0, 1 - norm * 1.4));
    }
  }

  /* ---------- 4. Toast Helper ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- 5. Ambient Music (Client MP3 or Web Audio Santoor Melody) ---------- */
  let isPlaying = false;
  let audioMode = null; // "file" | "synth"
  let audioCtx = null;
  let synthTimer = null;
  let noteStep = 0;

  // Gentle Raag Yaman-inspired pentatonic wedding notes (Hz)
  const MELODY = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63, 293.66, 369.99, 440.0, 392.0, 329.63, 293.66, 261.63, 329.63];

  function playSynthNote() {
    if (!audioCtx || !isPlaying) return;
    const now = audioCtx.currentTime;
    const freq = MELODY[noteStep % MELODY.length];
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.9);
    osc2.stop(now + 1.9);
    noteStep++;
  }

  function updateMusicUI() {
    const btn = $("#musicBtn");
    if (btn) {
      btn.classList.toggle("playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
      btn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    }
    const dBtn = $("#drawerMusicBtn");
    if (dBtn) dBtn.textContent = isPlaying ? "Pause Music" : "Play Music";
  }

  async function startMusic(silent = false) {
    if (isPlaying) return;
    const bgAudio = $("#bgAudio");
    try {
      if (bgAudio && C.musicSrc && audioMode !== "synth") {
        await bgAudio.play();
        audioMode = "file";
        isPlaying = true;
        updateMusicUI();
        return;
      }
    } catch {
      // Missing file or autoplay restricted -> fall back to gentle Web Audio synth
    }

    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") await audioCtx.resume();
      audioMode = "synth";
      isPlaying = true;
      updateMusicUI();
      playSynthNote();
      synthTimer = setInterval(playSynthNote, 780);
    } catch {
      if (!silent) showToast("Tap the music note to enable sound");
    }
  }

  function stopMusic() {
    const bgAudio = $("#bgAudio");
    if (bgAudio) bgAudio.pause();
    clearInterval(synthTimer);
    synthTimer = null;
    isPlaying = false;
    updateMusicUI();
  }

  function toggleMusic() {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic(false);
    }
  }

  /* ---------- 6. Opening Curtain Physics ("Pull the pearl") ---------- */
  const overlay = $("#openingOverlay");
  const doorStage = $("#doorStage");
  const organzaVeil = $("#organzaVeil");
  const charmBtn = $("#pearlCharmBtn");
  const skipBtn = $("#skipOpeningBtn");
  let openingStarted = false;
  let openTimers = [];
  let pullAnimRaf = null;
  let currentPull = 0;

  function clearOpenTimers() {
    openTimers.forEach((id) => clearTimeout(id));
    openTimers = [];
    if (pullAnimRaf) {
      cancelAnimationFrame(pullAnimRaf);
      pullAnimRaf = null;
    }
  }

  function animatePullTo(targetPull, durationMs, onDone) {
    if (pullAnimRaf) cancelAnimationFrame(pullAnimRaf);
    const startVal = currentPull;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      currentPull = startVal + (targetPull - startVal) * ease;
      updateRibbonPhysics(currentPull);
      if (t < 1) {
        pullAnimRaf = requestAnimationFrame(step);
      } else {
        pullAnimRaf = null;
        onDone?.();
      }
    };
    pullAnimRaf = requestAnimationFrame(step);
  }

  function triggerOpeningReveal(fromDrag = false) {
    if (openingStarted) return;
    openingStarted = true;
    clearOpenTimers();

    // Unlock ambient audio on first gesture
    startMusic(true);

    // Visibly pull the knot & ribbon downward into a deep V before untying & opening gates!
    const pullMs = fromDrag ? 220 : 520;
    animatePullTo(96, pullMs, () => {
      // Phase 1: ribbon unties & fades out right as the gates start swinging!
      overlay.classList.add("untying");

      // Phase 2: 3D double palace gates swing open immediately!
      openTimers.push(
        setTimeout(() => {
          doorStage.classList.add("open");
        }, 120)
      );

      // Phase 3: sheer embroidered lavender organza veil rises straight up
      openTimers.push(
        setTimeout(() => {
          organzaVeil.classList.add("rise");
        }, 900)
      );

      // Phase 4: hero reveals + petals drift + page unlocks
      openTimers.push(
        setTimeout(() => {
          document.body.classList.remove("locked");
          document.body.classList.add("revealed");
          $("#petalsCanvas")?.classList.add("active");
        }, 1480)
      );

      openTimers.push(
        setTimeout(() => {
          overlay.classList.add("finished");
        }, 2550)
      );
    });
  }

  function replayOpening() {
    closeDrawer();
    clearOpenTimers();
    openingStarted = false;
    currentPull = 0;
    window.scrollTo({ top: 0, behavior: "instant" });

    overlay.classList.remove("finished", "untying");
    doorStage.classList.remove("open");
    organzaVeil.classList.remove("rise");
    if (pullCueEl) pullCueEl.style.opacity = "";
    updateRibbonPhysics(0);

    document.body.classList.remove("revealed");
    document.body.classList.add("locked");
    $("#petalsCanvas")?.classList.remove("active");

    // Reset book & heart animations so they replay fresh
    folioOpenedOnce = false;
    $("#folioBook")?.classList.remove("open");
    heartPlayedOnce = false;
    $("#calSelectedDay")?.classList.remove("shown");
    $("#heartMarker")?.classList.remove("visible", "settled");
  }

  // Unified pointer drag / pull gesture on BOTH the bow knot AND the hanging pearl charm!
  let dragStartY = 0;
  let dragging = false;
  let moved = 0;
  let activeDragTarget = null;

  const onDragStart = (e) => {
    if (openingStarted) return;
    if (pullAnimRaf) {
      cancelAnimationFrame(pullAnimRaf);
      pullAnimRaf = null;
    }
    dragging = true;
    moved = 0;
    dragStartY = e.clientY;
    activeDragTarget = e.currentTarget;
    charmBtn.classList.add("dragging");
    activeDragTarget.setPointerCapture?.(e.pointerId);
  };

  const onDragMove = (e) => {
    if (!dragging || openingStarted) return;
    const rawDy = Math.max(0, e.clientY - dragStartY);
    // Gentle rubbery stretch curve so pulling the ribbon feels tactile & alive
    const resisted = rawDy <= 90 ? rawDy * 0.92 : 82.8 + (rawDy - 90) * 0.4;
    currentPull = Math.min(115, resisted);
    moved = Math.max(moved, rawDy);
    updateRibbonPhysics(currentPull);

    if (currentPull >= 58) {
      dragging = false;
      charmBtn.classList.remove("dragging");
      triggerOpeningReveal(true);
    }
  };

  const onDragEnd = () => {
    if (!dragging) return;
    dragging = false;
    charmBtn.classList.remove("dragging");
    if (moved < 10) {
      // Friendly tap triggers the FULL visible ribbon-pull-down -> gate-open sequence!
      triggerOpeningReveal(false);
    } else if (currentPull < 58) {
      // Smooth elastic snap-back if user lets go early
      animatePullTo(0, 320, () => {
        if (pullCueEl) pullCueEl.style.opacity = "";
      });
    }
  };

  [charmBtn, bowHolder].forEach((el) => {
    if (!el) return;
    el.addEventListener("pointerdown", onDragStart);
    el.addEventListener("pointermove", onDragMove);
    el.addEventListener("pointerup", onDragEnd);
    el.addEventListener("pointercancel", onDragEnd);
  });
  skipBtn.addEventListener("click", () => triggerOpeningReveal(false));

  /* ---------- 7. Hero Scroll Pill ---------- */
  $("#toInvitationBtn")?.addEventListener("click", () => {
    $("#invitation")?.scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- 8. Floating Petals Canvas ---------- */
  function initPetals() {
    const canvas = $("#petalsCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth || 400;
      h = canvas.clientHeight || 720;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 3.5 + Math.random() * 4.2,
      vy: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? "rgba(215, 173, 212, 0.55)" : "rgba(235, 176, 198, 0.62)"
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      if (document.body.classList.contains("revealed")) {
        petals.forEach((p) => {
          p.sway += 0.014;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.sway) * 0.35;
          p.rot += p.vrot;
          if (p.y > h + 16) {
            p.y = -14;
            p.x = Math.random() * w;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ---------- 9. 3D Book Card ("Our invitation") ---------- */
  const folioBook = $("#folioBook");
  let folioOpenedOnce = false;
  folioBook?.addEventListener("click", () => folioBook.classList.toggle("open"));
  folioBook?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      folioBook.classList.toggle("open");
    }
  });

  /* ---------- 10. Dynamic "Save the date" Calendar + Gliding Heart ---------- */
  let heartPlayedOnce = false;
  let targetDayNum = 14;
  let targetYear = 2030;
  let targetMonthIdx = 3; // April

  function buildCalendar() {
    const raw = C.weddingDate || "2030-04-14";
    const [yy, mm, dd] = raw.split("-").map((n) => parseInt(n, 10));
    targetYear = yy;
    targetMonthIdx = mm - 1;
    targetDayNum = dd;

    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    $("#calMonthName").textContent = monthNames[targetMonthIdx] || "April";
    $("#calYear").textContent = String(targetYear);

    const firstWeekday = new Date(targetYear, targetMonthIdx, 1).getDay();
    const totalDays = new Date(targetYear, targetMonthIdx + 1, 0).getDate();

    const grid = $("#calGrid");
    grid.innerHTML = "";
    for (let i = 0; i < firstWeekday; i++) {
      const empty = document.createElement("div");
      empty.className = "cal-day empty";
      grid.appendChild(empty);
    }
    for (let d = 1; d <= totalDays; d++) {
      const cell = document.createElement("div");
      cell.className = "cal-day" + (d === targetDayNum ? " target" : "");
      cell.dataset.day = String(d);
      cell.textContent = String(d);
      grid.appendChild(cell);
    }

    // Wire Google Calendar direct URL
    const gcalLink = $("#gcalLink");
    if (gcalLink) {
      const startCompact = formatICSDate(raw, C.weddingTimeStart || "16:30");
      const endCompact = formatICSDate(raw, C.weddingTimeEnd || "22:30");
      const title = encodeURIComponent(`${C.bride.firstName} & ${C.groom.firstName} — Wedding`);
      const loc = encodeURIComponent(`${C.venue?.name || ""}, ${C.city || ""}`);
      const details = encodeURIComponent(C.invitationMessage || "Wedding celebration");
      gcalLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startCompact}/${endCompact}&details=${details}&location=${loc}`;
    }
  }

  function moveHeartToDay(dayNum) {
    const marker = $("#heartMarker");
    const gridWrap = $(".cal-grid-wrap");
    const cell = $(`.cal-day[data-day="${dayNum}"]`);
    if (!marker || !gridWrap || !cell) return;
    const wrapRect = gridWrap.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const markerW = marker.getBoundingClientRect().width || 36;
    const markerH = marker.getBoundingClientRect().height || 34;
    const x = cellRect.left - wrapRect.left + (cellRect.width - markerW) / 2;
    const y = cellRect.top - wrapRect.top + (cellRect.height - markerH) / 2;
    marker.style.transform = `translate(${x}px, ${y}px)`;
  }

  function playHeartSequence() {
    if (heartPlayedOnce) return;
    heartPlayedOnce = true;
    const marker = $("#heartMarker");
    const selectedDayLabel = $("#calSelectedDay");
    if (!marker) return;

    // Choreographed hop sequence matching reference reel before landing on wedding date
    const totalDays = new Date(targetYear, targetMonthIdx + 1, 0).getDate();
    const hops = [5, 16, 23, 24, 26, Math.min(30, totalDays), 22].filter((d) => d <= totalDays && d !== targetDayNum);
    hops.push(targetDayNum);

    marker.classList.remove("settled");
    moveHeartToDay(hops[0]);
    requestAnimationFrame(() => marker.classList.add("visible"));

    hops.slice(1).forEach((day, idx) => {
      setTimeout(() => {
        moveHeartToDay(day);
        if (idx === hops.length - 2) {
          setTimeout(() => {
            marker.classList.add("settled");
            selectedDayLabel?.classList.add("shown");
          }, 360);
        }
      }, 420 * (idx + 1));
    });
  }

  window.addEventListener("resize", () => {
    if (heartPlayedOnce) moveHeartToDay(targetDayNum);
  });

  /* ---------- 11. Real .ICS Calendar Download Helper ---------- */
  function formatICSDate(dateStr, timeStr = "16:30") {
    const cleanDate = dateStr.replace(/-/g, "");
    const cleanTime = timeStr.replace(/:/g, "") + "00";
    return `${cleanDate}T${cleanTime}`;
  }

  function downloadICS({ title, startISO, endISO, location, description, filename }) {
    const fmt = (iso) => iso.replace(/[-:]/g, "").slice(0, 15);
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(startISO)}`,
      `DTEND:${fmt(endISO)}`,
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Calendar invite (.ics) downloaded");
  }

  $("#addToCalendarBtn")?.addEventListener("click", () => {
    const d = C.weddingDate || "2030-04-14";
    downloadICS({
      title: `${C.bride.firstName} & ${C.groom.firstName} — Wedding`,
      startISO: `${d}T${C.weddingTimeStart || "16:30"}:00`,
      endISO: `${d}T${C.weddingTimeEnd || "22:30"}:00`,
      location: `${C.venue?.name || ""}, ${C.venue?.address || C.city || ""}`,
      description: C.invitationMessage || "We'd love your blessings as we tie the knot!",
      filename: `${C.bride.firstName}-${C.groom.firstName}-Wedding.ics`.toLowerCase()
    });
  });

  /* ---------- 12. Celebrations Timeline & Palette ---------- */
  const EVENT_ICONS = {
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c1-9 7-14 14-14 0 7-5 13-14 14z"/><path d="M5 19l9-9"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.3L20.5 11.5l-6.3 2.2L12 20l-2.2-6.3L3.5 11.5l6.3-2.2z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/></svg>`,
    mandap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11c2-5 14-5 16 0"/><path d="M6 11v9M18 11v9M3 20h18"/><path d="M12 4v2.5"/><path d="M9 11c0 3 6 3 6 0"/></svg>`,
    goblet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8l-1 6a3 3 0 0 1-6 0z"/><path d="M12 13v7M8.5 20h7"/></svg>`
  };

  function renderEvents() {
    const timeline = $("#eventsTimeline");
    if (timeline && Array.isArray(C.events)) {
      timeline.innerHTML = "";
      C.events.forEach((ev) => {
        const card = document.createElement("article");
        card.className = "event-card reveal-up";
        card.innerHTML = `
          <div class="event-icon-circle">${EVENT_ICONS[ev.icon] || EVENT_ICONS.sparkle}</div>
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-datetime">${ev.day} · ${ev.time}</p>
          <p class="event-venue-line">${ev.venue}</p>
          <p class="event-desc">${ev.description}</p>
          <div class="event-meta-row">
            <span class="attire-pill">${ev.attire}</span>
            <button type="button" class="mini-cal-btn" data-ev-cal="${ev.id}">+ Calendar</button>
          </div>
        `;
        timeline.appendChild(card);
      });

      $$("[data-ev-cal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ev = C.events.find((x) => x.id === btn.dataset.evCal);
          if (!ev) return;
          downloadICS({
            title: `${C.bride.firstName} & ${C.groom.firstName} — ${ev.title}`,
            startISO: ev.startISO,
            endISO: ev.endISO,
            location: `${ev.venue}, ${C.venue?.name || ""}, ${C.city || ""}`,
            description: `${ev.description} | Attire: ${ev.attire}`,
            filename: `${ev.id}-${C.bride.firstName}-${C.groom.firstName}.ics`.toLowerCase()
          });
        });
      });
    }
  }

  /* ---------- 14. Scroll Observers & Floating Chrome ---------- */
  function setupObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    $$(".reveal-up").forEach((el) => revealObs.observe(el));

    // Auto-open bifold invitation card when scrolled cleanly into view
    const folioStage = $("#folioStage");
    if (folioStage) {
      const folioObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !folioOpenedOnce && document.body.classList.contains("revealed")) {
              folioOpenedOnce = true;
              setTimeout(() => folioBook?.classList.add("open"), 480);
            }
          });
        },
        { threshold: 0.45 }
      );
      folioObs.observe(folioStage);
    }

    // Trigger animated heart hopping on calendar when Save the Date scrolls into view
    const calWrap = $("#calendarWrap");
    if (calWrap) {
      const calObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !heartPlayedOnce && document.body.classList.contains("revealed")) {
              setTimeout(playHeartSequence, 320);
            }
          });
        },
        { threshold: 0.4 }
      );
      calObs.observe(calWrap);
    }

    // Right floating button: Replay on Hero -> Hamburger Menu on scroll sections
    const rightFab = $("#rightFabBtn");
    const heroSection = $("#hero");
    if (rightFab && heroSection) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          const onHero = entries[0]?.isIntersecting;
          rightFab.classList.toggle("menu-mode", !onHero);
          rightFab.setAttribute("aria-label", onHero ? "Replay opening animation" : "Open navigation menu");
        },
        { threshold: 0.35 }
      );
      heroObs.observe(heroSection);
    }
  }

  /* ---------- 15. Navigation Drawer ---------- */
  const drawer = $("#navDrawer");
  const backdrop = $("#drawerBackdrop");
  function openDrawer() {
    backdrop.hidden = false;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    backdrop.hidden = true;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  $("#rightFabBtn")?.addEventListener("click", () => {
    if ($("#rightFabBtn").classList.contains("menu-mode")) {
      openDrawer();
    } else {
      replayOpening();
    }
  });
  $("#drawerCloseBtn")?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  $$("[data-nav]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      closeDrawer();
      const target = $(a.getAttribute("href"));
      target?.scrollIntoView({ behavior: "smooth" });
    });
  });

  $("#musicBtn")?.addEventListener("click", toggleMusic);
  $("#drawerMusicBtn")?.addEventListener("click", toggleMusic);
  $("#drawerReplayBtn")?.addEventListener("click", replayOpening);
  $("#footerReplayBtn")?.addEventListener("click", replayOpening);

  /* ---------- Boot ---------- */
  applyBindings();
  wireOptionalOverlayImages();
  initPearlSwags();
  renderEvents();
  buildCalendar();
  setupObservers();
  initPetals();
})();
