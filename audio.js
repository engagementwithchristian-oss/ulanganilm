// 8-Bit Chiptune Web Audio Synthesizer + Distinct Multi-Layered SFX for All Costumes, Pets, Enemies & Events
window.AudioEngine = (() => {
  let ctx = null;
  let enabled = true;
  let bgmTimer = null;
  let stepIndex = 0;
  let currentPack = 'musicbox';

  const PACKS = {
    musicbox: {
      name: 'Kotak Musik Natal (Default)',
      wave: 'triangle',
      tempoMs: 260,
      melody: [659.25, 0, 523.25, 659.25, 783.99, 0, 739.99, 659.25, 587.33, 0, 493.88, 587.33, 659.25, 0, 523.25, 440.0],
      bass: [261.63, 0, 196.0, 0, 220.0, 0, 164.81, 0],
      clickFreq: 880
    },
    march: {
      name: 'Pawai Prajurit Nutcracker',
      wave: 'square',
      tempoMs: 210,
      melody: [523.25, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 0, 587.33, 659.25, 698.46, 587.33, 523.25, 392.0, 523.25, 0],
      bass: [130.81, 196.0, 130.81, 196.0, 146.83, 196.0, 130.81, 196.0],
      clickFreq: 660
    },
    snow: {
      name: 'Dansa Salju Kristal',
      wave: 'sine',
      tempoMs: 280,
      melody: [783.99, 880.0, 987.77, 1046.5, 987.77, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 0],
      bass: [261.63, 329.63, 392.0, 329.63, 220.0, 261.63, 329.63, 261.63],
      clickFreq: 1046.5
    },
    flowers: {
      name: 'Waltz Taman Bunga',
      wave: 'triangle',
      tempoMs: 240,
      melody: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 659.25, 698.46, 880.0, 783.99, 659.25, 587.33, 523.25, 493.88, 440.0],
      bass: [174.61, 261.63, 220.0, 261.63, 196.0, 293.66, 164.81, 246.94],
      clickFreq: 784
    },
    fourth: {
      name: 'Simfoni Dunia Keempat',
      wave: 'sawtooth',
      tempoMs: 200,
      melody: [329.63, 0, 392.0, 440.0, 466.16, 440.0, 392.0, 311.13, 329.63, 0, 493.88, 523.25, 466.16, 392.0, 329.63, 0],
      bass: [110.0, 110.0, 146.83, 130.81, 123.47, 110.0, 98.0, 110.0],
      clickFreq: 520
    },
    retro8: {
      name: 'Chiptune 8-Bit Legendaris',
      wave: 'square',
      tempoMs: 185,
      melody: [587.33, 739.99, 880.0, 1174.66, 880.0, 739.99, 659.25, 783.99, 987.77, 880.0, 739.99, 659.25, 587.33, 440.0, 587.33, 0],
      bass: [146.83, 220.0, 196.0, 293.66, 164.81, 246.94, 146.83, 220.0],
      clickFreq: 988
    }
  };

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function tone(freq, dur = 0.12, type = 'square', vol = 0.06, delay = 0, slideTo = null) {
    if (!enabled || !freq) return;
    ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noiseBurst(dur = 0.18, vol = 0.08, delay = 0, filterFreq = 900, filterType = 'bandpass') {
    if (!enabled) return;
    ensureCtx();
    if (!ctx) return;
    const sampleRate = ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime + delay);
    const gain = ctx.createGain();
    const now = ctx.currentTime + delay;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  function startBgm() {
    stopBgm();
    if (!enabled) return;
    const pack = PACKS[currentPack] || PACKS.musicbox;
    bgmTimer = setInterval(() => {
      if (!enabled || document.hidden) return;
      const m = pack.melody[stepIndex % pack.melody.length];
      const b = pack.bass[stepIndex % pack.bass.length];
      if (m) tone(m, (pack.tempoMs / 1000) * 0.85, pack.wave, 0.02);
      if (b) tone(b, (pack.tempoMs / 1000) * 0.9, 'triangle', 0.014);
      stepIndex++;
    }, pack.tempoMs);
  }

  function stopBgm() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  }

  function setEnabled(val) {
    enabled = !!val;
    if (enabled) { ensureCtx(); startBgm(); } else { stopBgm(); }
  }

  function setPack(packId) {
    if (PACKS[packId]) { currentPack = packId; if (enabled) startBgm(); }
  }

  function playSfx(kind) {
    if (!enabled) return;
    const pack = PACKS[currentPack] || PACKS.musicbox;
    switch (kind) {
      // ===== UI & GENERAL =====
      case 'click': tone(pack.clickFreq, 0.055, 'square', 0.04); break;
      case 'target':
        tone(880, 0.05, 'triangle', 0.05, 0);
        tone(1320, 0.07, 'sine', 0.05, 0.045);
        break;
      case 'equip':
        [523.25, 659.25, 1046.5].forEach((f, i) => tone(f, 0.09, 'triangle', 0.055, i * 0.045));
        break;
      case 'coin':
      case 'correct_quiz':
        tone(987.77, 0.07, 'square', 0.055, 0);
        tone(1318.51, 0.16, 'square', 0.055, 0.07);
        break;
      case 'wrong_quiz':
        tone(260, 0.14, 'sawtooth', 0.07, 0, 175);
        tone(175, 0.22, 'square', 0.065, 0.11, 110);
        break;
      case 'battle_start':
        [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.12, 'square', 0.055, i * 0.06));
        noiseBurst(0.18, 0.07, 0.18, 1200, 'bandpass');
        break;

      // ===== CASTING SOUNDS (PER ROLE / COSTUME / PET / ENEMY) =====
      case 'cast':
        tone(440, 0.14, 'sine', 0.055, 0, 880);
        tone(659.25, 0.18, 'triangle', 0.055, 0.08, 1174.66);
        break;
      case 'cast_mana':
        [392, 523.25, 659.25, 987.77].forEach((f, i) => tone(f, 0.16, 'sine', 0.055, i * 0.055, f * 1.15));
        noiseBurst(0.22, 0.04, 0.05, 2400, 'highpass');
        break;
      case 'cast_defend':
        tone(220, 0.16, 'triangle', 0.075, 0, 440);
        tone(440, 0.22, 'sine', 0.06, 0.07, 660);
        break;
      case 'cast_atlm':
        tone(493.88, 0.12, 'triangle', 0.06, 0, 987.77);
        tone(739.99, 0.16, 'sine', 0.055, 0.07, 1479.98);
        break;
      case 'cast_clara':
        [659.25, 880, 1046.5].forEach((f, i) => tone(f, 0.14, 'triangle', 0.055, i * 0.065));
        break;
      case 'cast_soldier':
        noiseBurst(0.14, 0.07, 0, 900, 'bandpass');
        tone(293.66, 0.15, 'square', 0.07, 0.02, 587.33);
        break;
      case 'cast_sugar':
        [784, 988, 1318.5, 1568].forEach((f, i) => tone(f, 0.1, 'sine', 0.05, i * 0.05));
        break;
      case 'cast_snow':
        tone(1174.66, 0.22, 'sine', 0.055, 0, 1760);
        noiseBurst(0.24, 0.05, 0.03, 3400, 'highpass');
        break;
      case 'cast_blossom':
        [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, 0.14, 'triangle', 0.05, i * 0.055));
        break;
      case 'cast_alch':
        tone(246.94, 0.18, 'sawtooth', 0.06, 0, 493.88);
        tone(370, 0.2, 'square', 0.045, 0.08, 740);
        break;
      case 'cast_royal':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.14, 'square', 0.055, i * 0.05));
        break;
      case 'cast_pet_mouse':
        [580, 720, 580, 860, 1040].forEach((f, i) => tone(f, 0.05, 'square', 0.055, i * 0.045));
        break;
      case 'cast_pet_owl':
        tone(620, 0.16, 'sine', 0.065, 0, 510);
        tone(510, 0.22, 'sine', 0.06, 0.14, 780);
        break;
      case 'cast_pet_lantern':
        [659.25, 987.77, 1318.5].forEach((f, i) => tone(f, 0.2, 'triangle', 0.06, i * 0.07));
        break;
      case 'enemy_cast':
        tone(220, 0.18, 'sawtooth', 0.065, 0, 130);
        tone(165, 0.24, 'square', 0.055, 0.08, 280);
        noiseBurst(0.18, 0.05, 0.04, 650, 'lowpass');
        break;
      case 'enemy_boss_cast':
        tone(110, 0.28, 'sawtooth', 0.09, 0, 75);
        tone(146.83, 0.28, 'square', 0.075, 0.06, 220);
        noiseBurst(0.32, 0.09, 0.05, 500, 'lowpass');
        break;

      // ===== COSTUME SKILL 1, 2, 3 (ALL 24 UNIQUE!) =====
      // 1. ATLM
      case 'atlm_s1':
        noiseBurst(0.13, 0.085, 0, 1650, 'bandpass');
        tone(540, 0.1, 'sawtooth', 0.075, 0, 1140);
        tone(260, 0.15, 'triangle', 0.08, 0.05, 90);
        break;
      case 'atlm_s2':
        tone(660, 0.18, 'sine', 0.07, 0, 330);
        tone(440, 0.22, 'triangle', 0.065, 0.08, 880);
        noiseBurst(0.18, 0.065, 0.04, 1500, 'bandpass');
        break;
      case 'atlm_s3':
        noiseBurst(0.28, 0.11, 0, 2300, 'bandpass');
        tone(1320, 0.13, 'square', 0.075, 0, 440);
        tone(880, 0.16, 'sawtooth', 0.07, 0.08, 220);
        tone(1560, 0.2, 'triangle', 0.07, 0.15, 620);
        break;

      // 2. Clara
      case 'clara_s1':
        [784, 987.77, 1174.66, 1567.98].forEach((f, i) => tone(f, 0.12, 'triangle', 0.06, i * 0.045));
        break;
      case 'clara_s2':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.14, 'sine', 0.065, i * 0.045));
        noiseBurst(0.16, 0.05, 0.06, 2600, 'highpass');
        break;
      case 'clara_s3':
        tone(1046.5, 0.34, 'triangle', 0.08, 0);
        tone(1567.98, 0.34, 'sine', 0.06, 0.02);
        tone(783.99, 0.36, 'triangle', 0.075, 0.14);
        noiseBurst(0.2, 0.07, 0.14, 1800, 'bandpass');
        break;

      // 3. Soldier
      case 'soldier_s1':
        noiseBurst(0.16, 0.11, 0, 950, 'bandpass');
        tone(380, 0.12, 'square', 0.085, 0, 125);
        tone(760, 0.08, 'sawtooth', 0.05, 0.03, 280);
        break;
      case 'soldier_s2':
        noiseBurst(0.22, 0.12, 0, 520, 'lowpass');
        tone(196, 0.24, 'square', 0.09, 0, 75);
        tone(523.25, 0.18, 'triangle', 0.07, 0.08, 659.25);
        break;
      case 'soldier_s3':
        noiseBurst(0.4, 0.15, 0, 380, 'lowpass');
        tone(175, 0.32, 'sawtooth', 0.11, 0, 45);
        tone(420, 0.2, 'square', 0.075, 0.09, 110);
        break;

      // 4. Sugar Plum
      case 'sugar_s1':
        [987.77, 1318.51, 1760].forEach((f, i) => tone(f, 0.11, 'sine', 0.06, i * 0.04));
        noiseBurst(0.09, 0.045, 0.05, 3200, 'highpass');
        break;
      case 'sugar_s2':
        [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => tone(f, 0.16, 'triangle', 0.06, i * 0.05));
        break;
      case 'sugar_s3':
        [1046.5, 1396.91, 1760, 2093].forEach((f, i) => tone(f, 0.15, 'sine', 0.065, i * 0.045));
        noiseBurst(0.22, 0.08, 0.08, 2800, 'highpass');
        break;

      // 5. Snow Queen
      case 'snow_s1':
        tone(1480, 0.13, 'sine', 0.07, 0, 680);
        noiseBurst(0.15, 0.075, 0.03, 3400, 'highpass');
        break;
      case 'snow_s2':
        noiseBurst(0.28, 0.085, 0, 2600, 'bandpass');
        [880, 1174.66, 1567.98].forEach((f, i) => tone(f, 0.18, 'sine', 0.06, i * 0.06));
        break;
      case 'snow_s3':
        noiseBurst(0.32, 0.11, 0, 1600, 'highpass');
        tone(1760, 0.16, 'triangle', 0.075, 0, 340);
        tone(987.77, 0.24, 'sine', 0.08, 0.1, 220);
        break;

      // 6. Blossom
      case 'blossom_s1':
        [659.25, 830.61, 1108.73].forEach((f, i) => tone(f, 0.1, 'triangle', 0.06, i * 0.035));
        noiseBurst(0.12, 0.055, 0.02, 2100, 'bandpass');
        break;
      case 'blossom_s2':
        noiseBurst(0.26, 0.08, 0, 1350, 'bandpass');
        [440, 523.25, 622.25, 739.99].forEach((f, i) => tone(f, 0.15, 'sine', 0.06, i * 0.05, f * 0.85));
        break;
      case 'blossom_s3':
        [392, 523.25, 659.25, 987.77, 1318.5].forEach((f, i) => tone(f, 0.16, 'triangle', 0.065, i * 0.045));
        noiseBurst(0.2, 0.075, 0.06, 950, 'bandpass');
        break;

      // 7. Alchemist
      case 'alch_s1':
        tone(480, 0.14, 'sawtooth', 0.07, 0, 190);
        tone(920, 0.11, 'square', 0.05, 0.04, 380);
        break;
      case 'alch_s2':
        noiseBurst(0.3, 0.11, 0, 620, 'lowpass');
        [293.66, 369.99, 554.37, 739.99].forEach((f, i) => tone(f, 0.15, 'sawtooth', 0.065, i * 0.045));
        break;
      case 'alch_s3':
        noiseBurst(0.3, 0.12, 0, 1950, 'bandpass');
        tone(220, 0.24, 'sawtooth', 0.085, 0, 660);
        tone(880, 0.22, 'square', 0.07, 0.1, 165);
        break;

      // 8. Royal Master
      case 'royal_s1':
        noiseBurst(0.15, 0.095, 0, 1800, 'bandpass');
        tone(587.33, 0.1, 'square', 0.08, 0, 1174.66);
        tone(880, 0.16, 'triangle', 0.075, 0.05, 293.66);
        break;
      case 'royal_s2':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.14, 'square', 0.065, i * 0.04));
        noiseBurst(0.22, 0.08, 0.06, 1600, 'bandpass');
        break;
      case 'royal_s3':
        noiseBurst(0.34, 0.13, 0, 700, 'lowpass');
        tone(659.25, 0.16, 'square', 0.085, 0, 164.81);
        tone(1318.5, 0.24, 'triangle', 0.08, 0.12, 329.63);
        break;

      // ===== UNIQUE ULTIMATE FANFARES + IMPACT =====
      case 'ult_atlm':
      case 'ult_clara':
      case 'ult_soldier':
      case 'ult_sugarplum':
      case 'ult_snowqueen':
      case 'ult_blossom':
      case 'ult_alchemist':
      case 'ult_royalmaster':
      case 'skill4': {
        const ultChords = {
          ult_atlm: [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760],
          ult_clara: [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093],
          ult_soldier: [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5],
          ult_sugarplum: [659.25, 783.99, 987.77, 1318.5, 1567.98, 1975.5, 2349.3],
          ult_snowqueen: [783.99, 987.77, 1174.66, 1567.98, 1760, 2093, 2637],
          ult_blossom: [440, 554.37, 659.25, 880, 1108.73, 1318.5, 1661.2],
          ult_alchemist: [293.66, 369.99, 440, 587.33, 739.99, 880, 1174.66],
          ult_royalmaster: [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093]
        };
        const wave = kind === 'ult_soldier' || kind === 'ult_alchemist' ? 'sawtooth'
          : kind === 'ult_snowqueen' || kind === 'ult_sugarplum' ? 'sine'
          : kind === 'ult_clara' || kind === 'ult_blossom' ? 'triangle' : 'square';
        const seq = ultChords[kind] || ultChords.ult_atlm;
        seq.forEach((f, i) => tone(f, 0.24, wave, 0.068, i * 0.08));
        noiseBurst(0.45, 0.11, 0.16, 900, 'bandpass');
        tone(145, 0.65, 'sawtooth', 0.1, 0.35, 45);
        // Phase 2 surge at ~1.1s
        seq.slice().reverse().forEach((f, i) => tone(f * 1.12, 0.18, 'triangle', 0.055, 1.05 + i * 0.06));
        // Climax explosion at ~2.1s
        noiseBurst(0.6, 0.17, 2.05, 580, 'lowpass');
        tone(1760, 0.45, 'triangle', 0.08, 2.08, 440);
        tone(220, 0.5, 'square', 0.09, 2.08, 55);
        break;
      }

      // ===== SKILL 5 PETS (DISTINCT PER PET) =====
      case 'skill5':
      case 'pet_mouse':
        [660, 880, 660, 1174, 1568].forEach((f, i) => tone(f, 0.09, 'square', 0.065, i * 0.04));
        noiseBurst(0.22, 0.09, 0.08, 2600, 'bandpass');
        break;
      case 'pet_owl':
        [784, 988, 1175, 1568, 1975].forEach((f, i) => tone(f, 0.16, 'sine', 0.068, i * 0.05));
        tone(2349, 0.24, 'triangle', 0.055, 0.26, 1568);
        noiseBurst(0.18, 0.05, 0.1, 3200, 'highpass');
        break;
      case 'pet_lantern':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.2, 'triangle', 0.068, i * 0.055));
        noiseBurst(0.24, 0.07, 0.1, 1100, 'lowpass');
        break;

      // ===== ENEMY ATTACKS & BUFFS =====
      case 'enemy_beam':
        noiseBurst(0.24, 0.1, 0, 1800, 'bandpass');
        tone(680, 0.22, 'sawtooth', 0.08, 0, 180);
        tone(340, 0.22, 'square', 0.07, 0.07, 90);
        break;
      case 'enemy_heavy':
      case 'enemy_slash':
        noiseBurst(0.28, 0.13, 0, 650, 'lowpass');
        tone(240, 0.18, 'sawtooth', 0.095, 0, 75);
        tone(130, 0.24, 'square', 0.09, 0.08, 50);
        break;
      case 'enemy_thunder':
        noiseBurst(0.28, 0.12, 0, 2600, 'bandpass');
        tone(980, 0.14, 'square', 0.08, 0, 190);
        tone(720, 0.18, 'sawtooth', 0.075, 0.08, 120);
        break;
      case 'enemy_poison':
        noiseBurst(0.24, 0.08, 0, 1400, 'bandpass');
        tone(380, 0.18, 'sine', 0.07, 0, 190);
        tone(290, 0.22, 'sawtooth', 0.06, 0.09, 140);
        break;
      case 'enemy_status':
        [493.88, 415.3, 349.23].forEach((f, i) => tone(f, 0.16, 'triangle', 0.065, i * 0.06, f * 0.72));
        noiseBurst(0.2, 0.06, 0.04, 1900, 'highpass');
        break;
      case 'enemy_fire':
        noiseBurst(0.34, 0.12, 0, 480, 'lowpass');
        tone(310, 0.24, 'sawtooth', 0.085, 0, 105);
        break;
      case 'enemy_buff':
        [196, 246.94, 293.66, 392, 493.88].forEach((f, i) => tone(f, 0.14, 'sawtooth', 0.065, i * 0.055));
        break;

      // ===== COMPANIONS & SUPPORT ACTIONS =====
      case 'companion':
      case 'comp_knight':
        noiseBurst(0.16, 0.09, 0.02, 1100, 'bandpass');
        [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.11, 'square', 0.06, i * 0.04));
        break;
      case 'comp_mage':
        [587.33, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.14, 'sine', 0.06, i * 0.045));
        break;
      case 'comp_auto':
        noiseBurst(0.14, 0.08, 0, 2400, 'bandpass');
        tone(1100, 0.12, 'sawtooth', 0.07, 0, 440);
        tone(1480, 0.12, 'square', 0.06, 0.06, 620);
        break;
      case 'defend':
        tone(330, 0.1, 'triangle', 0.08, 0, 560);
        tone(660, 0.22, 'sine', 0.075, 0.05);
        tone(990, 0.18, 'triangle', 0.045, 0.08);
        break;
      case 'mana':
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone(f, 0.15, 'sine', 0.065, i * 0.045));
        noiseBurst(0.16, 0.04, 0.06, 2800, 'highpass');
        break;
      case 'heal':
      case 'potion':
        [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => tone(f, 0.15, 'triangle', 0.065, i * 0.055));
        break;
      case 'potion_rage':
        [293.66, 392, 523.25, 698.46].forEach((f, i) => tone(f, 0.13, 'sawtooth', 0.065, i * 0.05));
        noiseBurst(0.2, 0.07, 0.05, 800, 'lowpass');
        break;

      // ===== COMBAT FEEDBACK, TICKS & EVENTS =====
      case 'shield_block':
        tone(880, 0.08, 'triangle', 0.07, 0, 1320);
        tone(1320, 0.12, 'sine', 0.05, 0.04);
        break;
      case 'stun_hit':
        noiseBurst(0.16, 0.08, 0, 2600, 'bandpass');
        tone(740, 0.12, 'square', 0.065, 0, 320);
        break;
      case 'tick_dot':
        tone(220, 0.1, 'sawtooth', 0.05, 0, 140);
        break;
      case 'tick_regen':
        tone(659.25, 0.1, 'sine', 0.045, 0, 880);
        break;
      case 'event':
        noiseBurst(0.24, 0.07, 0, 500, 'lowpass');
        tone(293.66, 0.16, 'sawtooth', 0.075, 0);
        tone(440.0, 0.16, 'sawtooth', 0.075, 0.12);
        tone(587.33, 0.28, 'square', 0.08, 0.24);
        break;
      case 'evolve':
        noiseBurst(0.36, 0.1, 0.1, 450, 'lowpass');
        [220, 277.18, 329.63, 440, 554.37, 659.25].forEach((f, i) => tone(f, 0.18, 'sawtooth', 0.075, i * 0.065));
        break;
      case 'flee':
        noiseBurst(0.22, 0.08, 0, 2000, 'bandpass');
        tone(880, 0.3, 'triangle', 0.07, 0, 160);
        break;
      case 'crit':
        noiseBurst(0.2, 0.11, 0, 1600, 'bandpass');
        tone(1046.5, 0.12, 'square', 0.08, 0, 1567.98);
        tone(1567.98, 0.2, 'sawtooth', 0.07, 0.08);
        break;
      case 'hurt':
        tone(220, 0.09, 'sawtooth', 0.075, 0, 110);
        tone(140, 0.16, 'sawtooth', 0.075, 0.08, 75);
        break;
      case 'enemy_hurt':
        noiseBurst(0.1, 0.07, 0, 1200, 'bandpass');
        tone(310, 0.09, 'square', 0.06, 0, 160);
        break;
      case 'break':
        tone(190, 0.14, 'sawtooth', 0.08, 0);
        tone(130, 0.14, 'sawtooth', 0.08, 0.14);
        tone(95, 0.28, 'square', 0.08, 0.28);
        break;
      case 'beep': tone(1200, 0.07, 'sine', 0.05, 0); break;
      case 'win':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => tone(f, 0.17, 'square', 0.06, idx * 0.1));
        break;
      case 'boss':
        [146.83, 138.59, 130.81, 110.0].forEach((f, idx) => tone(f, 0.18, 'sawtooth', 0.065, idx * 0.12));
        break;
    }
  }

  return {
    PACKS,
    setEnabled,
    isEnabled: () => enabled,
    setPack,
    getPack: () => currentPack,
    startBgm,
    stopBgm,
    playSfx,
    unlock: () => { ensureCtx(); if (enabled && !bgmTimer) startBgm(); }
  };
})();
