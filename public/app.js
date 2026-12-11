(() => {
  const STORAGE_KEY = "euskal_gotchi_save_v1";

  const MOODS = {
    pozik:        { label: "POZIK · FELIZ",     short: "Feliz",     emoji: "♥",  fx: ["♥", "★", "OSO ONDO!"], icon: 5 },
    dantzan:      { label: "DANTZAN · JUEGA",   short: "Jugando",   emoji: "♪",  fx: ["♪", "♫", "TXISTU!"],   icon: 2 },
    lotan:        { label: "LOTAN · DORMIDO",   short: "Dormido",   emoji: "💤", fx: ["Z", "z", "Zzz..."],    icon: 1 },
    haserre:      { label: "HASERRE · GRUÑÓN",  short: "Enfadado",  emoji: "💢", fx: ["💢", "!", "PI-PI!"],   icon: 5 },
    gaixo:        { label: "GAIXO · ENFERMO",   short: "Enfermo",   emoji: "🤒", fx: ["💀", "✚", "39.5°C!"],  icon: 3 },
    jaten:        { label: "JATEN · COMIENDO",  short: "Comiendo",  emoji: "🍖", fx: ["🍖", "♥", "NYAM!"],    icon: 0 },
    triste:       { label: "TRISTE · TRISTE",   short: "Triste",    emoji: "💧", fx: ["💧", "💧", "SNIF..."], icon: 5 },
    garbi:        { label: "GARBI · ASEO",      short: "Limpio",    emoji: "🧼", fx: ["✨", "🧼", "GARBI!"],  icon: 4 },
    maiteminduta: { label: "MAITE · ENAMORADO", short: "Enamorado", emoji: "💖", fx: ["💖", "♥", "MAITE!"],   icon: 5 },
    beldurtuta:   { label: "BELDUR · ASUSTADO", short: "Asustado",  emoji: "⚡", fx: ["⚡", "!", "AAAH!"],    icon: 5 },
  };

  const MOOD_ORDER = [
    "pozik", "dantzan", "jaten", "lotan", "gaixo",
    "haserre", "triste", "garbi", "maiteminduta", "beldurtuta",
  ];

  const PETS = [
    {
      id: "01_txapela",
      name: "TXAPELA",
      title: "Txapela eta Makila",
      tag: "Clásico Euskaldun",
      img: "assets/img/furby_01_txapela.png",
      clips: {
        pozik: "assets/vid/01_txapela_pozik.mp4",
        gaixo: "assets/vid/01_txapela_gaixo.mp4",
        lotan: "assets/vid/01_txapela_lotan.mp4",
      },
    },
    {
      id: "02_lauburu",
      name: "LAUBURU",
      title: "Lauburu (Master)",
      tag: "10 emociones reales",
      img: "assets/img/furby_02_lauburu.jpg",
      clips: {
        pozik:        "assets/vid/02_lauburu_pozik.mp4",
        dantzan:      "assets/vid/02_lauburu_dantzan.mp4",
        lotan:        "assets/vid/02_lauburu_lotan.mp4",
        haserre:      "assets/vid/02_lauburu_haserre.mp4",
        gaixo:        "assets/vid/02_lauburu_gaixo.mp4",
        jaten:        "assets/vid/02_lauburu_jaten.mp4",
        triste:       "assets/vid/02_lauburu_triste.mp4",
        garbi:        "assets/vid/02_lauburu_garbi.mp4",
        maiteminduta: "assets/vid/02_lauburu_maiteminduta.mp4",
        beldurtuta:   "assets/vid/02_lauburu_beldurtuta.mp4",
      },
    },
    {
      id: "03_olentzero",
      name: "OLENTZERO",
      title: "Olentzero",
      tag: "Navidad Vasca",
      img: "assets/img/furby_03_olentzero.webp",
      clips: {
        jaten: "assets/vid/03_olentzero_jaten.mp4",
        lotan: "assets/vid/03_olentzero_lotan.mp4",
      },
    },
    {
      id: "04_eguzkilore",
      name: "EGUZKILORE",
      title: "Eguzkilore",
      tag: "Mitología Vasca",
      img: "assets/img/furby_04_eguzkilore.webp",
      clips: {
        pozik: "assets/vid/04_eguzkilore_pozik.mp4",
        gaixo: "assets/vid/04_eguzkilore_gaixo.mp4",
      },
    },
    {
      id: "05_dantzari",
      name: "DANTZARI",
      title: "Euskal Dantzari",
      tag: "Txistu eta Danbolin",
      img: "assets/img/furby_05_dantzari.jpg",
      clips: {
        dantzan: "assets/vid/05_dantzari_dantzan.mp4",
        pozik:   "assets/vid/05_dantzari_pozik.mp4",
        lotan:   "assets/vid/05_dantzari_lotan.mp4",
        garbi:   "assets/vid/05_dantzari_garbi.mp4",
      },
    },
    {
      id: "06_aizkolari",
      name: "AIZKOLARI",
      title: "Aizkolari",
      tag: "Herri Kirolak",
      img: "assets/img/furby_06_aizkolari.jpg",
      clips: {
        haserre: "assets/vid/06_aizkolari_haserre.mp4",
        jaten:   "assets/vid/06_aizkolari_jaten.mp4",
      },
    },
    {
      id: "07_bilbao",
      name: "BILBO",
      title: "Bilbao / Puppy",
      tag: "Guggenheim & Baldosa",
      img: "assets/img/furby_07_bilbao.webp",
      clips: {
        pozik:  "assets/vid/07_bilbao_pozik.mp4",
        triste: "assets/vid/07_bilbao_triste.mp4",
      },
    },
    {
      id: "08_donostia",
      name: "DONOSTIA",
      title: "Donostia / La Concha",
      tag: "Tamborrada & Peine",
      img: "assets/img/furby_08_donostia.jpg",
      clips: {
        dantzan: "assets/vid/08_donostia_dantzan.mp4",
        garbi:   "assets/vid/08_donostia_garbi.mp4",
      },
    },
    {
      id: "09_arrantzale",
      name: "ARRANTZALE",
      title: "Arrantzale",
      tag: "Costa & Trainera",
      img: "assets/img/furby_09_arrantzale.jpg",
      clips: {
        haserre: "assets/vid/09_arrantzale_haserre.mp4",
        gaixo:   "assets/vid/09_arrantzale_gaixo.mp4",
      },
    },
    {
      id: "10_baserri",
      name: "BASERRI",
      title: "Baserri / Ardi Latxa",
      tag: "Pastoreo & Idiazabal",
      img: "assets/img/furby_10_baserri.webp",
      clips: {
        lotan:  "assets/vid/10_baserri_lotan.mp4",
        triste: "assets/vid/10_baserri_triste.mp4",
      },
    },
  ];

  const SNACKS = ["Pintxo de tortilla 🍢", "Queso Idiazabal 🧀", "Talo con txistorra 🫓", "Txokolate beroa ☕"];
  const FALLBACK_MAP = {
    pozik:        ["pozik", "dantzan", "garbi", "jaten", "lotan"],
    dantzan:      ["dantzan", "pozik", "garbi", "jaten", "lotan"],
    jaten:        ["jaten", "pozik", "dantzan", "garbi", "lotan"],
    lotan:        ["lotan", "triste", "gaixo", "pozik"],
    gaixo:        ["gaixo", "triste", "haserre", "lotan"],
    haserre:      ["haserre", "gaixo", "triste", "jaten"],
    triste:       ["triste", "gaixo", "lotan", "haserre"],
    garbi:        ["garbi", "pozik", "dantzan", "jaten"],
    maiteminduta: ["maiteminduta", "pozik", "dantzan", "garbi"],
    beldurtuta:   ["beldurtuta", "haserre", "gaixo", "dantzan"],
  };

  function defaultPetState() {
    return {
      hunger: 84,
      happy: 90,
      energy: 86,
      hygiene: 92,
      health: 100,
      xp: 0,
      sleeping: false,
      sick: false,
    };
  }

  let state = loadState();
  let mode = "play"; // "play" | "studio"
  let studioMood = "pozik";
  let selectedSlot = 5;
  let tempMood = null;
  let tempMoodTimer = null;
  let bubbleTimer = null;
  let soundOn = false;
  let audioCtx = null;

  function loadState() {
    const base = { activePet: "02_lauburu", shell: "ikurrina", pets: {} };
    PETS.forEach((p) => { base.pets[p.id] = defaultPetState(); });
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && raw.pets) {
        if (PETS.some((p) => p.id === raw.activePet)) base.activePet = raw.activePet;
        if (raw.shell) base.shell = raw.shell;
        PETS.forEach((p) => {
          if (raw.pets[p.id]) base.pets[p.id] = { ...defaultPetState(), ...raw.pets[p.id] };
        });
      }
    } catch (_) {}
    return base;
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function currentPet() {
    return PETS.find((p) => p.id === state.activePet) || PETS[1];
  }

  function currentStats() {
    return state.pets[state.activePet];
  }

  function clamp(v) {
    return Math.max(0, Math.min(100, Math.round(v)));
  }

  // Retro 8-bit WebAudio Synthesizer
  function playTone(notes) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      let t = audioCtx.currentTime;
      for (const [freq, dur] of notes) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.035, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + dur);
        t += dur + 0.02;
      }
    } catch (_) {}
  }

  function resolveLiveMood(st) {
    if (tempMood) return tempMood;
    if (st.sleeping) return "lotan";
    if (st.sick || st.health < 45) return "gaixo";
    if (st.hunger < 28) return "haserre";
    if (st.happy < 32) return "triste";
    if (st.energy < 20) return "lotan";
    return "pozik";
  }

  function pickClipUrl(pet, moodKey) {
    if (pet.clips[moodKey]) return pet.clips[moodKey];
    const order = FALLBACK_MAP[moodKey] || [];
    for (const k of order) {
      if (pet.clips[k]) return pet.clips[k];
    }
    const keys = Object.keys(pet.clips);
    return pet.clips[keys[0]];
  }

  function setTempMood(moodKey, durationMs = 4400) {
    tempMood = moodKey;
    if (tempMoodTimer) clearTimeout(tempMoodTimer);
    tempMoodTimer = setTimeout(() => {
      tempMood = null;
      render();
    }, durationMs);
  }

  function showBubble(text, ms = 2500) {
    const el = document.getElementById("speechBubble");
    el.textContent = text;
    el.classList.remove("hidden");
    if (bubbleTimer) clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => el.classList.add("hidden"), ms);
  }

  function logEvent(text) {
    document.getElementById("eventLog").textContent = text;
  }

  // Actions
  function doAction(action) {
    const pet = currentPet();
    const st = currentStats();
    closeMiniGame();

    if (action === "sleep") {
      st.sleeping = !st.sleeping;
      tempMood = null;
      selectedSlot = 1;
      if (st.sleeping) {
        playTone([[523, 0.09], [392, 0.14]]);
        showBubble("Gabon! Zzz...");
        logEvent(`${pet.name} se ha dormido para recuperar energía.`);
      } else {
        playTone([[440, 0.07], [659, 0.1]]);
        showBubble("Egun on!");
        logEvent(`${pet.name} se ha despertado con energía.`);
      }
      saveState();
      render();
      return;
    }

    if (st.sleeping) {
      st.sleeping = false;
    }

    if (action === "feed") {
      const snack = SNACKS[Math.floor(Math.random() * SNACKS.length)];
      st.hunger = clamp(st.hunger + 30);
      st.happy = clamp(st.happy + 10);
      st.hygiene = clamp(st.hygiene - 4);
      st.xp += 10;
      selectedSlot = 0;
      setTempMood("jaten", 4400);
      playTone([[523, 0.06], [659, 0.06], [784, 0.1]]);
      showBubble("Nyam nyam!");
      logEvent(`Le diste ${snack} a ${pet.name}. ¡Qué rico!`);
    } else if (action === "play") {
      selectedSlot = 2;
      openMiniGame();
      return;
    } else if (action === "heal") {
      st.sick = false;
      st.health = 100;
      st.happy = clamp(st.happy + 12);
      st.xp += 15;
      selectedSlot = 3;
      setTempMood("pozik", 4200);
      playTone([[523, 0.07], [659, 0.07], [784, 0.07], [1046, 0.14]]);
      showBubble("¡Curado! Oso ondo!");
      logEvent(`Medicina aplicada: ${pet.name} ya está sano (100 % Salud).`);
    } else if (action === "bath") {
      st.hygiene = 100;
      st.happy = clamp(st.happy + 14);
      st.health = clamp(st.health + 8);
      st.xp += 10;
      selectedSlot = 4;
      setTempMood("garbi", 4400);
      playTone([[587, 0.06], [740, 0.06], [880, 0.11]]);
      showBubble("Garbi-garbi! ✨");
      logEvent(`¡Baño espumoso! ${pet.name} brilla de limpio.`);
    } else if (action === "love") {
      st.happy = clamp(st.happy + 18);
      st.xp += 8;
      selectedSlot = 5;
      setTempMood("maiteminduta", 4400);
      playTone([[659, 0.07], [784, 0.07], [988, 0.14]]);
      showBubble("Maite zaitut! 💖");
      logEvent(`Has mimado a ${pet.name}. ¡Se ha puesto enamorado!`);
    }

    saveState();
    render();
  }

  function doDemo(type) {
    const pet = currentPet();
    const st = currentStats();
    closeMiniGame();
    st.sleeping = false;

    if (type === "sick") {
      st.sick = true;
      st.health = 30;
      tempMood = null;
      selectedSlot = 3;
      playTone([[330, 0.12], [262, 0.18]]);
      showBubble("¡39.5°C! Medicina!");
      logEvent(`¡Alerta! ${pet.name} se ha puesto enfermo (Gaixo). Dale 💊 Medicina para curarlo.`);
    } else if (type === "scare") {
      st.energy = clamp(st.energy - 5);
      selectedSlot = 5;
      setTempMood("beldurtuta", 4500);
      playTone([[880, 0.06], [440, 0.08], [988, 0.12]]);
      showBubble("¡AAAH! Zer da hori?!");
      logEvent(`¡Bú! Has dado un buen susto a ${pet.name} (Beldurtuta).`);
    } else if (type === "hungry") {
      st.hunger = 15;
      tempMood = null;
      selectedSlot = 0;
      playTone([[392, 0.09], [330, 0.12]]);
      showBubble("Gose naiz! PI-PI!");
      logEvent(`${pet.name} tiene mucha hambre y está gruñón (Haserre). Dale un pintxo.`);
    } else if (type === "sad") {
      st.happy = 20;
      tempMood = null;
      selectedSlot = 5;
      playTone([[440, 0.1], [349, 0.16]]);
      showBubble("Snif... triste...");
      logEvent(`${pet.name} se siente triste. Mímalo o juega con él para animarlo.`);
    }
    saveState();
    render();
  }

  // Mini-game inside LCD
  function openMiniGame() {
    document.getElementById("miniGame").classList.remove("hidden");
    document.getElementById("mgResult").textContent = "";
    playTone([[523, 0.06], [659, 0.08]]);
  }

  function closeMiniGame() {
    document.getElementById("miniGame").classList.add("hidden");
  }

  function resolveMiniGame(guess) {
    const pet = currentPet();
    const st = currentStats();
    const actual = Math.random() < 0.5 ? "left" : "right";
    const win = guess === actual;
    const resEl = document.getElementById("mgResult");
    resEl.textContent = win ? "🎉 ¡ACERTASTE! +25 Poza" : "😄 Casi... +12 Poza";
    st.happy = clamp(st.happy + (win ? 25 : 12));
    st.energy = clamp(st.energy - 8);
    st.xp += win ? 20 : 10;
    playTone(win ? [[587, 0.06], [784, 0.06], [1046, 0.14]] : [[440, 0.08], [392, 0.1]]);
    setTimeout(() => {
      closeMiniGame();
      setTempMood("dantzan", 4500);
      showBubble(win ? "Aupa! Dantzan! ♪" : "Oso ondo! ♪");
      logEvent(`${pet.name} jugó a Ezkerra/Eskuina y está bailando feliz (Dantzan).`);
      saveState();
      render();
    }, 950);
  }

  // Render UI
  const videoEl = document.getElementById("petVideo");

  function setBar(barId, valId, value) {
    const bar = document.getElementById(barId);
    const lbl = document.getElementById(valId);
    lbl.textContent = `${value}%`;
    bar.style.width = `${value}%`;
    bar.className = "fill" + (value < 30 ? " danger" : value < 60 ? " warn" : "");
  }

  function render() {
    const pet = currentPet();
    const st = currentStats();
    const activeMood = mode === "studio" ? studioMood : resolveLiveMood(st);
    const meta = MOODS[activeMood] || MOODS.pozik;

    // Shell theme
    const shellEl = document.getElementById("eggShell");
    shellEl.className = `egg shell-${state.shell}`;
    document.querySelectorAll(".swatch").forEach((sw) => {
      sw.classList.toggle("active", sw.dataset.shell === state.shell);
    });

    // LCD screen theme & HUD
    const lcd = document.getElementById("lcdScreen");
    lcd.className = `lcd-screen mood-${activeMood}`;
    document.getElementById("hudName").textContent = pet.name;
    document.getElementById("hudMood").textContent = meta.label;

    const avg = Math.round((st.hunger + st.happy + st.energy + st.hygiene + st.health) / 5);
    const heartsCount = st.sick || activeMood === "gaixo" || activeMood === "triste" || activeMood === "haserre"
      ? 1
      : Math.max(1, Math.min(4, Math.ceil(avg / 25)));
    document.getElementById("hudHearts").textContent = "♥".repeat(heartsCount) + "♡".repeat(4 - heartsCount);
    const level = Math.floor(st.xp / 50) + 1;
    document.getElementById("hudMeta").textContent = `NV ${level} · ${avg}%`;

    // Attention LED
    const needsAttention = mode === "play" && (st.sick || st.hunger < 28 || st.happy < 30 || st.health < 45);
    document.getElementById("alertLed").classList.toggle("on", needsAttention);

    // Live Video
    const clipUrl = pickClipUrl(pet, activeMood);
    if (videoEl.getAttribute("data-src") !== clipUrl) {
      videoEl.setAttribute("data-src", clipUrl);
      videoEl.src = clipUrl;
      videoEl.play().catch(() => {});
    }

    // FX sprites
    document.getElementById("fxLayer").innerHTML =
      `<span class="fx1">${meta.fx[0]}</span><span class="fx2">${meta.fx[1]}</span><span class="fx3">${meta.fx[2]}</span>`;

    // Icon bar
    const hiSlot = mode === "studio" ? meta.icon : selectedSlot;
    document.querySelectorAll(".lcd-icon").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.slot) === hiSlot);
    });

    // Stats panel
    document.getElementById("statPetTitle").textContent = pet.title;
    document.getElementById("studioPetTitle").textContent = pet.title;
    document.getElementById("xpBadge").textContent = `${st.xp} XP · Nv ${level}`;
    document.getElementById("sleepBtnLabel").textContent = st.sleeping ? "Encender Luz" : "Apagar Luz";
    setBar("barHunger", "valHunger", st.hunger);
    setBar("barHappy", "valHappy", st.happy);
    setBar("barEnergy", "valEnergy", st.energy);
    setBar("barHygiene", "valHygiene", st.hygiene);
    setBar("barHealth", "valHealth", st.health);

    // Tabs
    const tabPlay = document.getElementById("tabPlay");
    const tabStudio = document.getElementById("tabStudio");
    tabPlay.classList.toggle("active", mode === "play");
    tabStudio.classList.toggle("active", mode === "studio");
    tabPlay.setAttribute("aria-selected", String(mode === "play"));
    tabStudio.setAttribute("aria-selected", String(mode === "studio"));
    document.getElementById("playPanel").classList.toggle("hidden", mode !== "play");
    document.getElementById("studioPanel").classList.toggle("hidden", mode !== "studio");

    // Studio emotions grid
    const nativeCount = Object.keys(pet.clips).length;
    document.getElementById("studioClipBadge").textContent = `${nativeCount} vídeos propios`;
    const emoGrid = document.getElementById("emotionButtons");
    emoGrid.innerHTML = "";
    MOOD_ORDER.forEach((mk) => {
      const m = MOODS[mk];
      const hasNative = Boolean(pet.clips[mk]);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "emo-btn" + (mode === "studio" && studioMood === mk ? " active" : "");
      b.innerHTML = `<span>${m.emoji} ${m.label}</span>${hasNative ? '<span class="emo-star">★ Propio</span>' : ""}`;
      b.onclick = () => {
        studioMood = mk;
        playTone([[640, 0.06]]);
        render();
      };
      emoGrid.appendChild(b);
    });

    // Roster highlight
    document.querySelectorAll(".pet-card").forEach((c) => {
      c.classList.toggle("active", c.dataset.pet === pet.id);
    });
  }

  // Build 10-Furby Roster once
  const rosterGrid = document.getElementById("rosterGrid");
  PETS.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pet-card";
    b.dataset.pet = p.id;
    const count = Object.keys(p.clips).length;
    b.innerHTML = `
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <div class="pet-card-info">
        <strong>${p.title}</strong>
        <small>${p.tag}</small>
      </div>
      <span class="pet-clip-count">${count}v</span>
    `;
    b.onclick = () => {
      state.activePet = p.id;
      tempMood = null;
      closeMiniGame();
      // In studio mode, jump to first native mood of the newly selected pet
      if (mode === "studio" && !p.clips[studioMood]) {
        studioMood = Object.keys(p.clips)[0];
      }
      playTone([[720, 0.06]]);
      logEvent(`Has cambiado a ${p.title} (${count} vídeos emocionales propios).`);
      saveState();
      render();
    };
    rosterGrid.appendChild(b);
  });

  // Wire controls
  document.getElementById("tabPlay").onclick = () => { mode = "play"; closeMiniGame(); playTone([[580, 0.05]]); render(); };
  document.getElementById("tabStudio").onclick = () => {
    mode = "studio";
    closeMiniGame();
    const pet = currentPet();
    if (!pet.clips[studioMood]) studioMood = Object.keys(pet.clips)[0];
    playTone([[680, 0.05]]);
    render();
  };

  document.querySelectorAll(".act-btn").forEach((btn) => {
    btn.onclick = () => doAction(btn.dataset.action);
  });

  document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.onclick = () => doDemo(btn.dataset.demo);
  });

  document.querySelectorAll(".mg-choice").forEach((btn) => {
    btn.onclick = () => resolveMiniGame(btn.dataset.dir);
  });

  document.querySelectorAll(".lcd-icon").forEach((btn) => {
    btn.onclick = () => {
      const slot = Number(btn.dataset.slot);
      selectedSlot = slot;
      const map = ["feed", "sleep", "play", "heal", "bath", "love"];
      if (mode === "play") doAction(map[slot]);
      else render();
    };
  });

  // Physical A / B / C buttons
  const SLOT_ACTIONS = ["feed", "sleep", "play", "heal", "bath", "love"];
  document.getElementById("btnA").onclick = () => {
    if (mode === "studio") {
      const idx = (MOOD_ORDER.indexOf(studioMood) + 1) % MOOD_ORDER.length;
      studioMood = MOOD_ORDER[idx];
    } else {
      selectedSlot = (selectedSlot + 1) % 6;
    }
    playTone([[540, 0.05]]);
    render();
  };

  document.getElementById("btnB").onclick = () => {
    if (mode === "studio") {
      const idx = (PETS.findIndex((p) => p.id === state.activePet) + 1) % PETS.length;
      state.activePet = PETS[idx].id;
      studioMood = Object.keys(PETS[idx].clips)[0];
      playTone([[740, 0.06]]);
      render();
    } else {
      doAction(SLOT_ACTIONS[selectedSlot]);
    }
  };

  document.getElementById("btnC").onclick = () => {
    if (!document.getElementById("miniGame").classList.contains("hidden")) {
      closeMiniGame();
      playTone([[420, 0.06]]);
      return;
    }
    if (mode === "play") doAction("love");
    else { studioMood = "pozik"; render(); }
  };

  // Petting directly on LCD video stage
  document.getElementById("petStage").addEventListener("click", (e) => {
    if (e.target.closest("#miniGame")) return;
    const stage = document.getElementById("petStage");
    const rect = stage.getBoundingClientRect();
    const h = document.createElement("span");
    h.className = "burst-heart";
    h.textContent = "💖";
    h.style.left = `${e.clientX - rect.left}px`;
    h.style.top = `${e.clientY - rect.top}px`;
    stage.appendChild(h);
    setTimeout(() => h.remove(), 900);
    if (mode === "play") doAction("love");
  });

  // Shell themes
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.onclick = () => {
      state.shell = sw.dataset.shell;
      playTone([[700, 0.05]]);
      saveState();
      render();
    };
  });

  // Sound toggle
  document.getElementById("soundBtn").onclick = (e) => {
    soundOn = !soundOn;
    e.target.textContent = soundOn ? "🔊 Sonido: ON" : "🔇 Sonido: OFF";
    e.target.classList.toggle("active", soundOn);
    if (soundOn) playTone([[660, 0.06], [880, 0.09]]);
  };

  // Reset current pet
  document.getElementById("resetPetBtn").onclick = () => {
    state.pets[state.activePet] = defaultPetState();
    tempMood = null;
    playTone([[523, 0.07], [784, 0.1]]);
    logEvent(`Estadísticas de ${currentPet().name} reiniciadas.`);
    saveState();
    render();
  };

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const k = e.key.toLowerCase();
    if (k === "a") document.getElementById("btnA").click();
    if (k === "b") document.getElementById("btnB").click();
    if (k === "c") document.getElementById("btnC").click();
  });

  // Live Tamagotchi ticking simulation (every 12 seconds)
  setInterval(() => {
    if (mode !== "play") return;
    const st = currentStats();
    if (st.sleeping) {
      st.energy = clamp(st.energy + 6);
      st.hunger = clamp(st.hunger - 1);
      if (st.energy >= 100) {
        st.sleeping = false;
        showBubble("¡Descansado! Egun on!");
      }
    } else {
      st.hunger = clamp(st.hunger - 2);
      st.happy = clamp(st.happy - 1);
      st.energy = clamp(st.energy - 1);
      st.hygiene = clamp(st.hygiene - 1);
      if (st.hunger < 20 || st.hygiene < 25) {
        st.health = clamp(st.health - 4);
        if (st.health < 45) st.sick = true;
      }
    }
    saveState();
    render();
  }, 12000);

  render();
})();
