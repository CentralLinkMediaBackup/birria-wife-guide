const steps = [
  {
    id: 0,
    section: "STEP 1 — TOAST THE CHILES · 2:00 PM",
    title: "Toast & soak the chiles",
    time: "2:00 PM", stove: "Med (middle of dial)",
    images: [
      { src: "images/image-1.jpg", caption: "Guajillo and ancho chiles — this is what you're looking for" },
      { src: "images/image-2.jpg", caption: "Chiles laid flat in a dry pan, being toasted" },
      { src: "images/image-3.jpg", caption: "Chiles soaking in hot water in a bowl" }
    ],
    items: [
      { text: "Grab 3–4 guajillo chiles and 2–3 ancho chiles", timer: null },
      { text: "Remove the stems and seeds from ALL the guajillo AND ancho chiles — tear them open and shake the seeds out", timer: null },
      { text: "Heat a DRY pan to Med (put the dial exactly on the word 'Med'). No oil, nothing — just the pan", timer: null },
      { text: "Place the chiles flat in the pan — toast 30 seconds each side until fragrant. You'll smell them — that's good! Timer ↓", timer: { min: 1, label: "Chile toasting — 1 min" } },
      { text: "Do NOT walk away — burned = bitter and the whole sauce is ruined", timer: null },
      { text: "Once toasted, transfer all chiles to a bowl and cover completely with HOT water from the tap", timer: null },
      { text: "Let them soak 15–20 min until soft and flexible. Timer ↓", timer: { min: 20, label: "Chile soaking — 20 min" } }
    ],
    tip: "Toasting activates the smoky flavor. Burned = bitter — watch them carefully.",
    warn: null, callHusband: false
  },
  {
    id: 1,
    section: "STEP 2 — BLEND THE SAUCE · 2:25 PM",
    title: "Blend the chile sauce",
    time: "2:25 PM", stove: null,
    images: [
      { src: "images/image-4.jpg", caption: "All the blender ingredients laid out" },
      { src: "images/image-5.jpg", caption: "Which blender button to press" },
      { src: "images/image-6.jpg", caption: "The finished smooth sauce" }
    ],
    items: [
      { text: "Drain the soaked chiles using the white bowl with holes from Dollar Tree — do half first, then the other half so they drain correctly", timer: null },
      { text: "Add to blender: all the drained chiles", timer: null },
      { text: "Add: 3 roma tomatoes (whole, raw, no cutting needed)", timer: null },
      { text: "Add: 1 white onion quartered (cut in 4 chunks)", timer: null },
      { text: "Add: 1 cup beef broth", timer: null },
      { text: "Add: 1 tsp cumin — smallest spoon, fill completely to the top", timer: null },
      { text: "Add: 1 tsp oregano — same smallest spoon, fill completely to the top", timer: null },
      { text: "Add: ½ tsp smoked paprika — same smallest spoon, fill halfway or fill and scrape the top flat with your finger", timer: null },
      { text: "Press the 3rd button on blender and hold — it only blends while pressing. Press once every 2 seconds slowly", timer: null },
      { text: "Once it becomes liquid, press the smoothie button and let it blend 1 full minute. Timer ↓", timer: { min: 1, label: "Full blend — 1 min" } },
      { text: "If still chunky: open the BLACK flap on top (don't remove the whole lid!) pour in ½ cup more beef broth, then blend again", timer: null }
    ],
    tip: "Blend until COMPLETELY smooth — no chunks at all. The smoother the better.",
    warn: null, callHusband: false
  },
  {
    id: 2,
    section: "STEP 3 — SEAR THE BEEF · 2:30 PM",
    title: "Cut & season the beef",
    time: "2:30 PM", stove: null,
    images: [
      { src: "images/image-7.jpg", caption: "Chuck roast being cut in half" },
      { src: "images/image-8.jpg", caption: "Beef being seasoned on all sides" }
    ],
    items: [
      { text: "Take the chuck roast and cut it in half as evenly as you can — 2 equal pieces", timer: null },
      { text: "Season ALL sides of BOTH pieces with salt and pepper — top, bottom, and the sides too", timer: null },
      { text: "Salt tip: you should still clearly see the meat color. Don't cover it completely — just a good even layer", timer: null },
      { text: "The salt is what builds the crust so don't be shy, but don't go crazy either", timer: null }
    ],
    tip: "Make sure to get the sides of the meat — not just the top and bottom!",
    warn: null, callHusband: false
  },
  {
    id: 3,
    section: null,
    title: "Sear the beef — piece by piece",
    time: "2:35 PM", stove: "Between 6 and 8",
    images: [
      { src: "images/image-9.jpg", caption: "Oil in the hot pot, ready to sear" },
      { src: "images/image-10.jpg", caption: "Piece 1 searing — first side forming a golden crust" },
      { src: "images/image-11.jpg", caption: "Flipping with the spatula and tongs" },
      { src: "images/image-12.jpg", caption: "Both seared pieces resting on a plate" }
    ],
    items: [
      { text: "Use the stove on the RIGHT CORNER — careful with the one that has plastic near it", timer: null },
      { text: "⚠️ If you accidentally turn on the plastic one: turn it OFF immediately, do NOT touch or clean it — the plastic will harden after an hour", timer: null },
      { text: "Heat the pot to between 6 and 8 on the dial. Add oil — enough to coat the whole bottom, not too much", timer: null },
      { text: "Place PIECE 1 in the pot away from you gently. Start timer ↓", timer: { min: 4, label: "Piece 1 — first side (4 min)" } },
      { text: "When 2 minutes are left: use the spatula to lift the edges so oil gets underneath", timer: null },
      { text: "When timer is done: flip using spatula AND tongs. Start timer for second side ↓", timer: { min: 4, label: "Piece 1 — second side (4 min)" } },
      { text: "Remove piece 1 to a plate. CLEAN the pan fully with water, dry it completely", timer: null },
      { text: "Add oil again. Place PIECE 2 in pot away from you. Start timer ↓", timer: { min: 4, label: "Piece 2 — first side (4 min)" } },
      { text: "When 2 minutes are left: lift the edges again with the spatula", timer: null },
      { text: "Flip piece 2. Start timer for second side ↓", timer: { min: 4, label: "Piece 2 — second side (4 min)" } },
      { text: "Remove piece 2 to plate alongside piece 1. No need to cover them", timer: null }
    ],
    tip: "Don't skip the sear — it gives the broth a deep rich flavor. One piece at a time, never both at once.",
    warn: "⚠️ Hot oil — lay the meat away from you gently when placing in the pot.",
    callHusband: false
  },
  {
    id: 4,
    section: "STEP 4 — BRAISE · 2:45 PM",
    title: "Cut beef into 4 & call your husband",
    time: "2:45 PM", stove: null,
    images: [
      { src: "images/image-13.jpg", caption: "Beef cut into 4 equal pieces" }
    ],
    items: [
      { text: "Take both seared pieces and cut each one in half — you should now have 4 pieces total, all roughly the same size", timer: null },
      { text: "Get out the BIGGEST pot you have", timer: null },
      { text: "Before you turn on ANY heat — CALL YOUR HUSBAND right now 📞 He needs to see if all 4 fit in the big pot", timer: null },
      { text: "Wait for his call back before moving on!", timer: null }
    ],
    tip: null,
    warn: null, callHusband: true
  },
  {
    id: 5,
    section: null,
    title: "Start the braise",
    time: "2:50 PM", stove: "Med first, then between Lo and 2",
    images: [
      { src: "images/image-14.jpg", caption: "Chile sauce being poured over the beef in the pot" },
      { src: "images/image-15.jpg", caption: "Beef fully submerged in broth and chile sauce" }
    ],
    items: [
      { text: "Pour the chile sauce over the beef in the pot", timer: null },
      { text: "Add remaining beef broth until the beef is MOSTLY covered — it should be swimming in liquid", timer: null },
      { text: "Turn stove to Med and bring to a simmer — you want slow bubbles, about 1 bubble every 2 seconds (NOT a crazy fast boil)", timer: null },
      { text: "Once you see that slow bubble rhythm, drop the dial to between Lo and 2", timer: null },
      { text: "Cover the pot with a lid. Start the 2.5 hour braise timer now ↓", timer: { min: 150, label: "Braise — 2.5 hours (150 min)" } }
    ],
    tip: "Low and slow is everything here. High heat = tough beef. Keep it at a slow simmer the whole time.",
    warn: null, callHusband: false
  },
  {
    id: 6,
    section: null,
    title: "Check every 30 min while braising",
    time: "Every 30 min", stove: "Between Lo and 2 — keep it here",
    images: [
      { src: "images/image-16.jpg", caption: "Lifting the lid to check the liquid level covering the meat" }
    ],
    items: [
      { text: "Set a 30 min reminder — every time it goes off, lift the lid and stir slowly for 30 seconds. Timer ↓", timer: { min: 30, label: "30 min check reminder" } },
      { text: "Check the liquid level: it should ALWAYS fully cover the meat", timer: null },
      { text: "If liquid looks low or super thick: add ⅓ cup of beef broth (fill the ½ cup measuring cup halfway)", timer: null },
      { text: "If ⅓ cup isn't enough and still too thick or meat isn't covered: CALL YOUR HUSBAND immediately 📞", timer: null },
      { text: "If it looks fine and liquid covers everything: put the lid back and wait for the next 30 min check", timer: null },
      { text: "Repeat this check 4–5 times during the 2.5 hours", timer: null }
    ],
    tip: "The liquid should stay liquid at all times and fully cover the meat. Don't let it dry out.",
    warn: null, callHusband: false
  },
  {
    id: 7,
    section: "STEP 5 — DONE! · 5:15 PM",
    title: "You're done! Keep it warm 🎉",
    time: "5:15 PM", stove: "Lo (very first notch on dial)",
    images: [
      { src: "images/image-17.jpg", caption: "The finished birria braise" }
    ],
    loveNote: true,
    items: [
      { text: "Turn the dial all the way to Lo — the very first notch, as low as it goes (the dial literally says 'Lo')", timer: null },
      { text: "Leave the lid on to keep everything warm", timer: null },
      { text: "Your husband handles everything from here when he gets home — shredding, tacos, all of it!", timer: null }
    ],
    tip: null,
    warn: null, callHusband: false
  }
];

const CALL_HUSBAND_TEXT = "CALL YOUR HUSBAND before turning on the stove — he needs to check the pot size. Call no matter what, he doesn't care that he's at work.";

const stepDone = new Set();
const subChecked = {};
const timers = {};
const expandedSteps = new Set();
let audioCtx = null;

steps.forEach(s => { subChecked[s.id] = new Set(); });
// Current step (first not-done) starts expanded.
expandedSteps.add(steps[0].id);

function fmt(s) {
  const m = Math.floor(s / 60), sec = s % 60;
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

function unlockAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { audioCtx = null; }
  } else if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}
document.addEventListener('click', unlockAudio, { once: false, capture: true });

function playBeep() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  for (let i = 0; i < 3; i++) {
    const start = now + i * 0.35;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.35, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    osc.start(start);
    osc.stop(start + 0.25);
  }
}

function checkAutoComplete(stepId) {
  const step = steps.find(s => s.id === stepId);
  if (!step || step.loveNote) return;
  const checkableIdxs = step.items.map((_, j) => j);
  const allChecked = checkableIdxs.every(j => subChecked[stepId].has(j));
  const wasDone = stepDone.has(stepId);
  if (allChecked && !wasDone) {
    stepDone.add(stepId);
    expandedSteps.delete(stepId);
    updateProgress();
    advanceToNextStep(stepId);
  } else if (!allChecked && wasDone) {
    stepDone.delete(stepId);
    updateProgress();
    render();
  }
}

function advanceToNextStep(fromStepId) {
  const idx = steps.findIndex(s => s.id === fromStepId);
  const next = steps[idx + 1];
  if (next) expandedSteps.add(next.id);
  render();
  if (next) {
    requestAnimationFrame(() => {
      const el = document.getElementById('card-' + next.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function updateProgress() {
  // The final loveNote step has no checkable items, so it never enters
  // stepDone — completion is measured against the trackable steps only.
  const trackableSteps = steps.filter(s => !s.loveNote);
  const doneCount = trackableSteps.filter(s => stepDone.has(s.id)).length;
  const pct = Math.round((doneCount / trackableSteps.length) * 100);
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-pct').textContent = pct + '% done';
  document.getElementById('finish-card').style.display = doneCount === trackableSteps.length ? 'block' : 'none';
  updateActiveTimerBar();
}

function updateActiveTimerBar() {
  const bar = document.getElementById('active-timer-bar');
  bar.innerHTML = '';
  Object.keys(timers).forEach(key => {
    const t = timers[key];
    if (t.running) {
      const chip = document.createElement('div');
      chip.className = 'at-chip';
      chip.textContent = t.label + ': ' + fmt(t.remaining);
      bar.appendChild(chip);
    }
  });
}

function timerBtnLabel(t) {
  const isDone = t.remaining <= 0 && t.started;
  if (t.running) return { text: '⏸ Pause', cls: 't-pause' };
  if (isDone) return { text: '▶ Again', cls: 't-start' };
  if (t.started) return { text: '▶ Resume', cls: 't-start' };
  return { text: '▶ Start', cls: 't-start' };
}

// Looks up the timer's DOM nodes fresh every call — never cache these refs.
// render() rebuilds #steps-container (e.g. on any unrelated checkbox click),
// which detaches previously-captured nodes; a stale reference would freeze
// a running timer's on-screen digits even though it keeps counting internally.
function syncTimerDOM(key) {
  const t = timers[key];
  if (!t) return;
  const disp = document.getElementById('tdisp-' + key);
  const btn = document.getElementById('tbtn-' + key);
  const isDone = t.remaining <= 0 && t.started;
  if (disp) {
    disp.textContent = isDone ? 'Done! ✓' : fmt(t.remaining);
    disp.className = 't-digits' + (isDone ? ' done-color' : '');
  }
  if (btn) {
    const label = timerBtnLabel(t);
    btn.textContent = label.text;
    btn.className = 't-btn ' + label.cls;
  }
}

function toggleTimer(key) {
  unlockAudio();
  const t = timers[key];
  if (!t) return;
  if (t.running) {
    clearInterval(t.iv); t.running = false;
  } else {
    if (t.remaining <= 0) t.remaining = t.totalSecs;
    t.running = true; t.started = true;
    t.iv = setInterval(() => {
      t.remaining--;
      if (t.remaining <= 0) {
        clearInterval(t.iv); t.running = false;
        playBeep();
      }
      syncTimerDOM(key);
      updateActiveTimerBar();
    }, 1000);
  }
  syncTimerDOM(key);
  updateActiveTimerBar();
}

function resetTimer(key) {
  const t = timers[key];
  if (!t) return;
  clearInterval(t.iv); t.running = false; t.remaining = t.totalSecs; t.started = false;
  syncTimerDOM(key);
  updateActiveTimerBar();
}

function toggleExpand(stepId) {
  if (expandedSteps.has(stepId)) expandedSteps.delete(stepId);
  else expandedSteps.add(stepId);
  render();
}

function scrollGalleryTo(stepId, idx) {
  const gal = document.getElementById('gallery-' + stepId);
  if (!gal) return;
  gal.scrollTo({ left: gal.clientWidth * idx, behavior: 'smooth' });
}

function onGalleryScroll(stepId, count) {
  const gal = document.getElementById('gallery-' + stepId);
  if (!gal) return;
  const idx = Math.round(gal.scrollLeft / gal.clientWidth);
  for (let i = 0; i < count; i++) {
    const dot = document.getElementById('dot-' + stepId + '-' + i);
    if (dot) dot.className = 'gallery-dot' + (i === idx ? ' active' : '');
  }
}

function render() {
  const container = document.getElementById('steps-container');
  container.innerHTML = '';
  let currentStepIdx = steps.findIndex(s => !stepDone.has(s.id));

  steps.forEach((step, idx) => {
    if (!subChecked[step.id]) subChecked[step.id] = new Set();

    step.items.forEach((item, j) => {
      if (item.timer) {
        const key = 'step' + step.id + '-item' + j;
        if (!timers[key]) timers[key] = { remaining: item.timer.min * 60, totalSecs: item.timer.min * 60, running: false, started: false, iv: null, label: item.timer.label };
      }
    });

    if (step.section) {
      const div = document.createElement('div');
      div.className = 'section-div';
      div.innerHTML = '<span class="section-div-text">' + step.section + '</span><div class="section-div-line"></div>';
      container.appendChild(div);
    }

    const isDone = stepDone.has(step.id);
    const isCurrent = idx === currentStepIdx;
    const isExpanded = expandedSteps.has(step.id);

    const card = document.createElement('div');
    card.id = 'card-' + step.id;
    card.className = 'step-card' + (isDone ? ' completed' : isCurrent ? ' current' : '') + (isExpanded ? ' expanded' : '');

    // TOGGLE HEADER
    const toggle = document.createElement('button');
    toggle.className = 'card-toggle';
    toggle.type = 'button';
    toggle.onclick = () => toggleExpand(step.id);
    const checkedCount = subChecked[step.id].size;
    const totalCount = step.items.length;
    toggle.innerHTML =
      '<div class="step-num ' + (isDone ? 'done' : '') + '">' + (isDone ? '✓' : idx + 1) + '</div>' +
      '<div class="card-toggle-title">' +
        '<div class="card-title">' + step.title + '</div>' +
        '<div class="card-subtitle">' + (step.time || '') + '</div>' +
      '</div>' +
      '<span class="card-pill' + (isDone ? ' done' : '') + '">' + checkedCount + '/' + totalCount + '</span>' +
      '<span class="chevron">▾</span>';
    card.appendChild(toggle);

    // COLLAPSIBLE BODY
    const collapse = document.createElement('div');
    collapse.className = 'card-collapse';

    // GALLERY
    if (step.images && step.images.length) {
      const galWrap = document.createElement('div');
      const gal = document.createElement('div');
      gal.className = 'gallery';
      gal.id = 'gallery-' + step.id;
      gal.onscroll = () => onGalleryScroll(step.id, step.images.length);
      step.images.forEach(img => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';
        slide.innerHTML = '<img src="' + img.src + '" alt="' + img.caption + '" loading="lazy">' +
          '<div class="gallery-caption">' + img.caption + '</div>';
        gal.appendChild(slide);
      });
      galWrap.appendChild(gal);
      if (step.images.length > 1) {
        const dots = document.createElement('div');
        dots.className = 'gallery-dots';
        step.images.forEach((_, i) => {
          const dot = document.createElement('span');
          dot.id = 'dot-' + step.id + '-' + i;
          dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
          dot.onclick = () => scrollGalleryTo(step.id, i);
          dots.appendChild(dot);
        });
        galWrap.appendChild(dots);
      }
      collapse.appendChild(galWrap);
    }

    const body = document.createElement('div');
    body.className = 'card-body';

    if (step.stove) {
      const badges = document.createElement('div');
      badges.className = 'badges';
      badges.innerHTML = '<span class="sb sb-stove">🔥 Stove: ' + step.stove + '</span>';
      if (step.warn) badges.innerHTML += '<span class="sb sb-warn">⚠ Hot — be careful</span>';
      body.appendChild(badges);
    }

    if (step.warn) {
      const wb = document.createElement('div');
      wb.className = 'warn-box';
      wb.textContent = step.warn;
      body.appendChild(wb);
    }

    if (step.callHusband) {
      const cb = document.createElement('div');
      cb.className = 'call-box';
      cb.innerHTML = '<div class="call-box-icon">📞</div><div class="call-box-text">' + CALL_HUSBAND_TEXT + '</div>';
      body.appendChild(cb);
    }

    if (step.loveNote) {
      const ln = document.createElement('div');
      ln.className = 'love-note-card';
      ln.innerHTML = '<span class="love-note-card-icon">💕</span><span class="love-note-card-text">You are an amazing cook and I love you baby ❤️</span>';
      body.appendChild(ln);
    }

    const sl = document.createElement('div');
    sl.className = 'sub-list';

    step.items.forEach((item, j) => {
      const isOn = subChecked[step.id].has(j);
      const row = document.createElement('div');
      row.className = 'sub-item';
      if (!step.loveNote) {
        row.onclick = (e) => {
          if (e.target.closest('.timer-box')) return;
          isOn ? subChecked[step.id].delete(j) : subChecked[step.id].add(j);
          checkAutoComplete(step.id);
          if (!stepDone.has(step.id)) render();
        };
      }
      row.innerHTML = step.loveNote
        ? '<span class="sub-text">' + item.text + '</span>'
        : '<div class="sub-chk ' + (isOn ? 'on' : '') + '">' + (isOn ? '✓' : '') + '</div><span class="sub-text ' + (isOn ? 'done' : '') + '">' + item.text + '</span>';
      sl.appendChild(row);

      if (item.timer) {
        const key = 'step' + step.id + '-item' + j;
        const t = timers[key];
        const isDone = t.remaining <= 0 && t.started;
        const label = timerBtnLabel(t);
        const tbox = document.createElement('div');
        tbox.className = 'timer-box';
        tbox.innerHTML =
          '<span class="t-digits ' + (isDone ? 'done-color' : '') + '" id="tdisp-' + key + '">' + (isDone ? 'Done! ✓' : fmt(t.remaining)) + '</span>' +
          '<button class="t-btn ' + label.cls + '" id="tbtn-' + key + '" onclick="event.stopPropagation();toggleTimer(\'' + key + '\')">' + label.text + '</button>' +
          '<button class="t-btn t-reset" onclick="event.stopPropagation();resetTimer(\'' + key + '\')">↺ Reset</button>' +
          '<span class="t-label">' + item.timer.label + '</span>';
        sl.appendChild(tbox);
      }
    });

    body.appendChild(sl);

    if (step.tip) {
      const tip = document.createElement('div');
      tip.className = 'tip-box';
      tip.textContent = '💡 ' + step.tip;
      body.appendChild(tip);
    }

    collapse.appendChild(body);
    card.appendChild(collapse);
    container.appendChild(card);
  });

  updateProgress();
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });
}

function renderTips() {
  const list = document.getElementById('tips-list');
  if (!list) return;
  list.innerHTML = '';
  steps.filter(s => s.tip).forEach(s => {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.innerHTML = '<div class="tip-card-step">' + s.title + '</div>' + s.tip;
    list.appendChild(card);
  });
}

initTabs();
render();
renderTips();
