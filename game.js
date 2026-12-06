// Main Game Controller: State, Background Realm Canvas, 7 Worlds Map, Tactical RPG Battle, Unexpected Events, AI Companion, Online Co-op, Procedure, Materi, Buku & Shop
(() => {
  const SAVE_KEY = 'nutcracker_lab_quest_v1';

  const DEFAULT_SAVE = {
    playerName: 'Clara ATLM',
    coins: 90,
    keys: 0,
    completed: {}, // { 'w1-l1': 3 }
    unlockedCostumes: ['atlm'],
    equippedCostume: 'atlm',
    unlockedAudio: ['musicbox'],
    equippedAudio: 'musicbox',
    unlockedPets: ['none'],
    equippedPet: 'none',
    unlockedCompanions: ['none'],
    equippedCompanion: 'none',
    inventory: {
      hp_potion: 2,
      mp_potion: 1,
      shield_elixir: 0,
      antidote_kit: 1,
      rage_reagent: 0
    },
    endedOnce: false
  };

  let save = loadSave();
  let currentRealm = 'snow';
  let activeWorldId = 'w1';
  let activeBukuBabId = 'bab1';
  let activeBukuTab = 'materi';
  let activeShopTab = 'costumes';
  let activeTimer = null;
  let coopPollTimer = null;

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        inventory: { ...DEFAULT_SAVE.inventory, ...(parsed.inventory || {}) },
        unlockedCompanions: parsed.unlockedCompanions || ['none']
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  function persist() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    updateHud();
  }

  function toast(msg, type = 'info') {
    const c = document.getElementById('toastContainer');
    const div = document.createElement('div');
    div.className = `toast-item ${type}`;
    div.textContent = msg;
    c.appendChild(div);
    setTimeout(() => div.remove(), 3400);
  }

  // ===== REALM PIXEL CANVAS BACKDROP =====
  const bgCanvas = document.getElementById('bgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let particles = [];

  function initParticles() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      size: 2 + Math.floor(Math.random() * 4),
      speedY: 0.4 + Math.random() * 1.1,
      speedX: (Math.random() - 0.5) * 0.6,
      alpha: 0.35 + Math.random() * 0.6
    }));
  }

  function setRealmTheme(realmKey) {
    currentRealm = realmKey || 'snow';
    document.body.className = `realm-${currentRealm}`;
  }

  function animateBg() {
    const W = bgCanvas.width;
    const H = bgCanvas.height;
    bgCtx.clearRect(0, 0, W, H);

    bgCtx.fillStyle = currentRealm === 'snow' ? 'rgba(14,116,144,0.18)'
      : currentRealm === 'sweets' ? 'rgba(190,24,93,0.18)'
      : currentRealm === 'flowers' ? 'rgba(4,120,87,0.18)'
      : 'rgba(88,28,135,0.22)';
    for (let i = 0; i < 9; i++) {
      const bx = i * (W / 8);
      const bh = 70 + ((i * 53) % 90);
      bgCtx.fillRect(bx, H - bh, W / 8 + 2, bh);
      if (i % 2 === 0) {
        bgCtx.fillRect(bx + 18, H - bh - 35, 22, 35);
      }
    }

    particles.forEach(p => {
      p.y += currentRealm === 'flowers' ? p.speedY * 0.65 : p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.015) * 0.35;
      if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
      if (p.x > W + 10) p.x = -10;
      if (p.x < -10) p.x = W + 10;

      if (currentRealm === 'snow') bgCtx.fillStyle = `rgba(224,242,254,${p.alpha})`;
      else if (currentRealm === 'sweets') bgCtx.fillStyle = p.size > 3 ? `rgba(249,168,212,${p.alpha})` : `rgba(253,230,138,${p.alpha})`;
      else if (currentRealm === 'flowers') bgCtx.fillStyle = p.size > 3 ? `rgba(110,231,183,${p.alpha})` : `rgba(253,224,71,${p.alpha})`;
      else bgCtx.fillStyle = p.size > 3 ? `rgba(192,132,252,${p.alpha})` : `rgba(244,63,94,${p.alpha})`;

      bgCtx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
    });

    requestAnimationFrame(animateBg);
  }

  // ===== NAVIGATION & HUD =====
  function stopTimers() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (coopPollTimer) {
      clearInterval(coopPollTimer);
      coopPollTimer = null;
    }
    window.VideoPlayer.stop();
    window.Simulators.stop3D();
    window.Cutscenes.cleanup();
    if (window.ArenaVFX) window.ArenaVFX.stop();
  }

  function showScreen(name) {
    stopTimers();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add('active');

    const hud = document.getElementById('topHud');
    if (name === 'title') hud.classList.add('hidden');
    else hud.classList.remove('hidden');

    if (name === 'hub') renderHub();
    if (name === 'worlds') renderWorlds();
    if (name === 'levels') renderLevels(activeWorldId);
    if (name === 'buku') renderBuku();
    if (name === 'shop') renderShop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHud() {
    const costume = window.SHOP_DATA.costumes.find(c => c.id === save.equippedCostume) || window.SHOP_DATA.costumes[0];
    document.getElementById('hudPlayerName').textContent = save.playerName || 'Clara ATLM';
    document.getElementById('hudAvatar').innerHTML = window.Sprites.hero(save.equippedCostume, 38);
    document.getElementById('hudCostumeName').textContent = costume.name;
    document.getElementById('hudCoins').textContent = save.coins;
    document.getElementById('hudKeys').textContent = save.keys;
    const totalStars = Object.values(save.completed).reduce((a, b) => a + b, 0);
    document.getElementById('hudStars').textContent = totalStars;
  }

  function isWorldUnlocked(worldIdx) {
    if (worldIdx === 0) return true;
    const prevWorld = window.WORLDS[worldIdx - 1];
    const prevBoss = prevWorld.levels[prevWorld.levels.length - 1];
    return !!save.completed[prevBoss.id];
  }

  function isLevelUnlocked(world, levelIdx) {
    if (levelIdx === 0) return true;
    const prevLevel = world.levels[levelIdx - 1];
    return !!save.completed[prevLevel.id];
  }

  // ===== TITLE & HUB =====
  function renderTitlePreview() {
    const el = document.getElementById('titleHeroPreview');
    el.innerHTML = `
      <div class="anim-bob">${window.Sprites.hero(save.equippedCostume, 92)}</div>
      ${save.equippedPet !== 'none' ? `<div class="anim-bob">${window.Sprites.pet(save.equippedPet, 48)}</div>` : ''}
      ${save.equippedCompanion !== 'none' ? `<div class="anim-bob">${window.Sprites.companion(save.equippedCompanion, 68)}</div>` : ''}
    `;
  }

  function renderHub() {
    setRealmTheme('snow');
    updateHud();
    const spriteStage = document.getElementById('hubHeroSprite');
    spriteStage.innerHTML = `
      <div class="anim-bob">${window.Sprites.hero(save.equippedCostume, 96)}</div>
      ${save.equippedPet !== 'none' ? `<div class="anim-bob">${window.Sprites.pet(save.equippedPet, 52)}</div>` : ''}
      ${save.equippedCompanion !== 'none' ? `<div class="anim-bob">${window.Sprites.companion(save.equippedCompanion, 70)}</div>` : ''}
    `;

    const doneWorlds = window.WORLDS.filter(w => save.completed[w.levels[w.levels.length - 1].id]).length;
    const totalLevels = window.WORLDS.reduce((acc, w) => acc + w.levels.length, 0);
    const doneLevels = Object.keys(save.completed).length;

    document.getElementById('hubWorldProgress').textContent = `${doneWorlds} / ${window.WORLDS.length} Selesai`;
    document.getElementById('hubWorldBar').style.width = `${(doneWorlds / window.WORLDS.length) * 100}%`;
    document.getElementById('hubLevelProgress').textContent = `${doneLevels} / ${totalLevels} Level`;
    document.getElementById('hubLevelBar').style.width = `${(doneLevels / totalLevels) * 100}%`;

    const endBtn = document.getElementById('btnShowEndingPreview');
    endBtn.style.display = save.endedOnce ? 'inline-flex' : 'none';
  }

  // ===== 7 WORLDS MAP =====
  function renderWorlds() {
    setRealmTheme('snow');
    const grid = document.getElementById('worldsGrid');
    grid.innerHTML = window.WORLDS.map((w, idx) => {
      const unlocked = isWorldUnlocked(idx);
      const clearedLevels = w.levels.filter(l => save.completed[l.id]).length;
      const bossCleared = !!save.completed[w.levels[w.levels.length - 1].id];
      const pct = Math.round((clearedLevels / w.levels.length) * 100);

      return `
        <div class="pixel-panel world-card ${unlocked ? '' : 'locked'}">
          <div class="world-card-top">
            <div>
              <span class="world-num">WORLD ${w.num}</span>
              <span class="realm-pill ${w.realmClass}" style="margin-left:6px;">${w.realm}</span>
            </div>
            <div class="world-boss-preview">${window.Sprites.enemy(w.sprite, true, 54)}</div>
          </div>
          <h3>${w.name}</h3>
          <p>${w.desc}</p>
          <div class="world-meta-row">
            <span>Progres: ${clearedLevels}/${w.levels.length} Level</span>
            <span>${bossCleared ? '👑 BOS KALAH' : `👹 Bos: ${w.bossName}`}</span>
          </div>
          <div class="pixel-bar"><div class="pixel-bar-fill fill-gold" style="width:${pct}%"></div></div>
          <button class="pixel-btn ${unlocked ? 'btn-gold' : 'btn-dark'}" ${unlocked ? '' : 'disabled'} data-open-world="${w.id}">
            ${unlocked ? (bossCleared ? '✨ Jelajahi Ulang' : '⚔️ Masuk Dunia') : `🔒 Kalahkan Bos World ${w.num - 1}`}
          </button>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-world]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioEngine.playSfx('click');
        activeWorldId = btn.dataset.openWorld;
        showScreen('levels');
      });
    });
  }

  // ===== WORLD LEVELS PATH =====
  function renderLevels(worldId) {
    const world = window.WORLDS.find(w => w.id === worldId);
    if (!world) return;
    setRealmTheme(world.realmKey);

    document.getElementById('worldRealmBadge').className = `realm-pill ${world.realmClass}`;
    document.getElementById('worldRealmBadge').textContent = `World ${world.num} • ${world.realm}`;
    document.getElementById('worldDetailTitle').textContent = world.name;
    document.getElementById('worldDetailDesc').textContent = world.desc;

    document.getElementById('btnQuickStudyWorld').onclick = () => {
      window.AudioEngine.playSfx('click');
      activeBukuBabId = world.babId;
      activeBukuTab = 'materi';
      showScreen('buku');
    };

    const path = document.getElementById('levelsPath');
    path.innerHTML = world.levels.map((lvl, idx) => {
      const unlocked = isLevelUnlocked(world, idx);
      const stars = save.completed[lvl.id] || 0;
      const starStr = stars ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';
      const nodeCls = lvl.type === 'boss' ? 'boss-node' : lvl.type === 'study' ? 'study-node' : '';
      const isBattle = lvl.type === 'battle' || lvl.type === 'boss';
      return `
        <div class="pixel-panel level-node ${nodeCls} ${unlocked ? '' : 'locked'}">
          <div class="level-node-head">
            <span class="level-type-badge">${lvl.modeTag}</span>
            <span class="level-stars">${starStr}</span>
          </div>
          <h4>${lvl.title}</h4>
          <p><strong>Tujuan:</strong> ${lvl.targetDesc}</p>
          <div class="level-target-line">🎁 Hadiah: 🪙 ${lvl.rewardCoins} Koin ${lvl.type === 'boss' ? '+ 🗝️ Kunci Emas' : ''}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="pixel-btn ${lvl.type === 'boss' ? 'btn-crimson' : lvl.type === 'study' ? 'btn-emerald' : 'btn-gold'}" style="flex:1;" ${unlocked ? '' : 'disabled'} data-play-lvl="${lvl.id}">
              ${unlocked ? (stars ? '▶ Main Ulang' : '▶ Mulai Solo') : '🔒 Terkunci'}
            </button>
            ${isBattle && unlocked ? `<button class="pixel-btn btn-cyan btn-sm" data-coop-lvl="${lvl.id}" title="Main Berdua Online (2v2)">🤝 Co-op</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    path.querySelectorAll('[data-play-lvl]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioEngine.playSfx('click');
        const lvl = world.levels.find(l => l.id === btn.dataset.playLvl);
        startLevel(world, lvl);
      });
    });

    path.querySelectorAll('[data-coop-lvl]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioEngine.playSfx('click');
        const lvl = world.levels.find(l => l.id === btn.dataset.coopLvl);
        openCoopLobbyModal(world.id, lvl.id);
      });
    });
  }

  // ===== WORLD LOCATION BANNER HELPER (FOR ALL LEVELS) =====
  function renderWorldLocationBanner(world, subtitleText) {
    return `
      <div class="world-stage-banner">
        <canvas class="world-banner-canvas" width="840" height="115"></canvas>
        <div class="world-stage-overlay">
          <div>
            <span class="realm-pill ${world.realmClass}">WORLD ${world.num} • ${world.realm.toUpperCase()}</span>
            <h3 style="font-family:var(--font-pixel);font-size:12px;color:var(--gold-light);margin:6px 0 3px;">📍 ${world.name}</h3>
            <div style="font-size:12.5px;color:#e2e8f0;">${subtitleText}</div>
          </div>
          <div class="anim-bob">${window.Sprites.hero(save.equippedCostume, 64)}</div>
        </div>
      </div>
    `;
  }

  // ===== ACTIVE LEVEL PLAY ENGINE =====
  function startLevel(world, lvl, coopInfo = null) {
    showScreen('play');
    setRealmTheme(world.realmKey);
    document.getElementById('playModeTag').textContent = coopInfo ? `${lvl.modeTag} • CO-OP 2v2` : lvl.modeTag;
    document.getElementById('playLevelTitle').textContent = lvl.title;
    document.getElementById('playTargetText').textContent = lvl.targetDesc;
    document.getElementById('playScoreText').textContent = '0';

    const stage = document.getElementById('playStageContainer');
    if (coopInfo) {
      if (lvl.type === 'boss') window.AudioEngine.playSfx('boss');
      runBattleMode(stage, world, lvl, coopInfo);
      return;
    }

    const introFrames = window.Cutscenes.buildLevelStory(world, lvl, 'intro');
    window.Cutscenes.play(stage, introFrames, save.equippedCostume, save.equippedPet, () => {
      if (lvl.type === 'battle' || lvl.type === 'boss') {
        if (lvl.type === 'boss') window.AudioEngine.playSfx('boss');
        runBattleMode(stage, world, lvl, null);
      } else if (lvl.type === 'procedure') {
        runProcedureMode(stage, world, lvl);
      } else if (lvl.type === 'study') {
        runStudyMode(stage, world, lvl);
      } else if (lvl.type === 'simulator') {
        runSimulatorMode(stage, world, lvl);
      } else if (lvl.type === 'speedquiz') {
        runSpeedQuizMode(stage, world, lvl);
      }
    });
  }

  function completeLevel(world, lvl, stars, scoreSummary, bonusCoins = 0) {
    stopTimers();
    const prevStars = save.completed[lvl.id] || 0;
    const firstClear = prevStars === 0;
    save.completed[lvl.id] = Math.max(prevStars, stars);

    const baseCoins = firstClear ? lvl.rewardCoins : Math.round(lvl.rewardCoins * 0.4);
    const earnedCoins = baseCoins + bonusCoins;
    save.coins += earnedCoins;
    let keyNote = '';
    if (firstClear && lvl.type === 'boss') {
      save.keys += 1;
      keyNote = '<p style="color:#7dd3fc;font-weight:800;">🗝️ +1 Kunci Emas Empat Alam diperoleh!</p>';
    }
    const isFinalBoss = world.id === 'w7' && lvl.type === 'boss';
    if (isFinalBoss) save.endedOnce = true;

    persist();
    window.AudioEngine.playSfx('win');

    const stage = document.getElementById('playStageContainer');
    const outroFrames = window.Cutscenes.buildLevelStory(world, lvl, 'outro', { summary: scoreSummary });

    window.Cutscenes.play(stage, outroFrames, save.equippedCostume, save.equippedPet, () => {
      openModal(`
        <div style="font-size:44px;margin-bottom:8px;">${lvl.type === 'boss' ? '👑🏆' : '✨🎉'}</div>
        <h2 style="font-family:var(--font-pixel);font-size:15px;color:var(--gold);margin:0 0 8px;">
          ${lvl.type === 'boss' ? 'BOS DIKALAHKAN!' : 'LEVEL SELESAI!'}
        </h2>
        <div style="font-size:28px;margin-bottom:8px;">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <p style="font-size:14.5px;color:#e2e8f0;">${scoreSummary}</p>
        <p style="color:var(--gold-light);font-weight:800;">🪙 +${earnedCoins} Koin Gula ${firstClear ? '(Hadiah Pertama!)' : '(Bonus Ulang)'}${bonusCoins > 0 ? ` (+${bonusCoins} Bonus Event!)` : ''}</p>
        ${keyNote}
        <div class="mt-16" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
          ${isFinalBoss ? `<button class="pixel-btn btn-gold" id="modalEndingBtn">🏰 Rayakan THE END!</button>` : ''}
          <button class="pixel-btn btn-emerald" id="modalBackLevels">🗺️ Lanjut Peta Level</button>
          <button class="pixel-btn btn-royal" id="modalGoShop">🛍️ Belanja di Shop</button>
        </div>
      `);

      if (isFinalBoss) {
        document.getElementById('modalEndingBtn').onclick = () => {
          closeModal();
          showEndingModal();
        };
      }
      document.getElementById('modalBackLevels').onclick = () => {
        closeModal();
        showScreen('levels');
      };
      document.getElementById('modalGoShop').onclick = () => {
        closeModal();
        showScreen('shop');
      };
    });
  }

  function failLevel(world, lvl, reason) {
    stopTimers();
    window.AudioEngine.playSfx('break');
    openModal(`
      <div style="font-size:44px;margin-bottom:8px;">💔🥀</div>
      <h2 style="font-family:var(--font-pixel);font-size:15px;color:#f87171;margin:0 0 10px;">TARGET BELUM TERCAPAI</h2>
      <p style="font-size:14.5px;color:#e2e8f0;">${reason}</p>
      <p style="font-size:13px;color:#93c5fd;">Tips: Kamu bisa membeli Potion &amp; Bala Bantuan AI di 🛍️ Shop atau membaca materi di 📖 Buku!</p>
      <div class="mt-16" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
        <button class="pixel-btn btn-gold" id="modalRetryBtn">🔄 Coba Lagi</button>
        <button class="pixel-btn btn-royal" id="modalFailShopBtn">🛍️ Ke Shop</button>
        <button class="pixel-btn btn-emerald" id="modalStudyBtn">📖 Buka Buku</button>
        <button class="pixel-btn btn-dark" id="modalLeaveBtn">← Kembali</button>
      </div>
    `);
    document.getElementById('modalRetryBtn').onclick = () => { closeModal(); startLevel(world, lvl); };
    document.getElementById('modalFailShopBtn').onclick = () => { closeModal(); showScreen('shop'); };
    document.getElementById('modalStudyBtn').onclick = () => { closeModal(); activeBukuBabId = world.babId; showScreen('buku'); };
    document.getElementById('modalLeaveBtn').onclick = () => { closeModal(); showScreen('levels'); };
  }

  // ===== MODE 1: TACTICAL RPG BATTLE & BOSS BATTLE (SOLO / AI COMPANION / ONLINE CO-OP) =====
  function buildBattleQuestionBank(world, lvl) {
    const bank = [...(lvl.questions || [])];
    const extras = [];
    world.levels.forEach(l => {
      if (l.id !== lvl.id && Array.isArray(l.questions)) {
        l.questions.forEach(q => extras.push(q));
      }
      if (l.id !== lvl.id && l.checkQuestion) {
        extras.push(l.checkQuestion);
      }
    });
    // Shuffle extras
    for (let i = extras.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [extras[i], extras[j]] = [extras[j], extras[i]];
    }
    return [...bank, ...extras];
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatStatusBadges(effects = {}, evolved = false) {
    const badges = [];
    if (evolved) badges.push(`<span class="status-badge evolved">🧬 EVOLUSI</span>`);
    if (effects.stun > 0) badges.push(`<span class="status-badge stun">⚡ STUN (${effects.stun})</span>`);
    if (effects.bleed > 0) badges.push(`<span class="status-badge debuff">🩸 BLEED (${effects.bleed})</span>`);
    if (effects.poison > 0) badges.push(`<span class="status-badge debuff">☠️ RACUN (${effects.poison})</span>`);
    if (effects.burn > 0) badges.push(`<span class="status-badge debuff">🔥 BURN (${effects.burn})</span>`);
    if (effects.weak > 0) badges.push(`<span class="status-badge debuff">📉 WEAK (${effects.weak})</span>`);
    if (effects.armorBreak > 0) badges.push(`<span class="status-badge debuff">💥 RAPUH (${effects.armorBreak})</span>`);
    if (effects.atkUp > 0) badges.push(`<span class="status-badge buff">⚔️ ATK+ (${effects.atkUp})</span>`);
    if (effects.defUp > 0) badges.push(`<span class="status-badge buff">🛡️ DEF+ (${effects.defUp})</span>`);
    if (effects.regen > 0) badges.push(`<span class="status-badge buff">💚 REGEN (${effects.regen})</span>`);
    if (effects.manaBoost > 0) badges.push(`<span class="status-badge buff">🔮 MANA+ (${effects.manaBoost})</span>`);
    return badges.join('');
  }

  function runBattleMode(stage, world, lvl, coopInfo = null) {
    const isCoop = !!coopInfo;
    const myRole = isCoop ? coopInfo.role : 'host'; // 'host' (p1) or 'guest' (p2)
    const myUnitId = isCoop ? (myRole === 'host' ? 'p1' : 'p2') : 'p1';
    const qBank = buildBattleQuestionBank(world, lvl);

    function createInitialState() {
      const p1 = {
        id: 'p1', kind: 'hero',
        name: isCoop ? (coopInfo.hostName || 'Pemain 1') : (save.playerName || 'Clara ATLM'),
        hp: 120, maxHp: 120, mana: 2, maxMana: 6, shield: 0,
        costume: isCoop ? (coopInfo.hostCostume || save.equippedCostume) : save.equippedCostume,
        pet: isCoop ? (coopInfo.hostPet || save.equippedPet) : save.equippedPet,
        effects: {}
      };
      const allies = [p1];

      if (isCoop) {
        allies.push({
          id: 'p2', kind: 'hero',
          name: coopInfo.guestName || 'Rekan Co-op',
          hp: 120, maxHp: 120, mana: 2, maxMana: 6, shield: 0,
          costume: coopInfo.guestCostume || 'clara',
          pet: coopInfo.guestPet || 'none',
          effects: {}
        });
      } else if (save.equippedCompanion && save.equippedCompanion !== 'none') {
        const compInfo = window.SHOP_DATA.companions.find(c => c.id === save.equippedCompanion);
        allies.push({
          id: 'ai', kind: 'companion',
          compId: save.equippedCompanion,
          name: compInfo ? compInfo.name : 'Rekan AI',
          hp: 100, maxHp: 100, mana: 0, maxMana: 0, shield: 0,
          effects: {}
        });
      }

      const baseHp = lvl.enemyHp || 100;
      const e1 = {
        id: 'e1', kind: 'enemy',
        name: lvl.enemyName,
        sprite: lvl.enemySprite,
        isBoss: lvl.type === 'boss',
        hp: isCoop ? Math.round(baseHp * 1.25) : baseHp,
        maxHp: isCoop ? Math.round(baseHp * 1.25) : baseHp,
        shield: 0,
        evolved: false,
        fled: false,
        effects: {}
      };
      const enemies = [e1];

      if (isCoop) {
        const minionHp = Math.round(baseHp * 0.85);
        enemies.push({
          id: 'e2', kind: 'enemy',
          name: `Bayangan ${world.name.split(' ')[0]}`,
          sprite: world.sprite,
          isBoss: false,
          hp: minionHp,
          maxHp: minionHp,
          shield: 0,
          evolved: false,
          fled: false,
          effects: {}
        });
      }

      const initialOrder = buildOrder(allies, enemies);
      return {
        round: 1,
        turnOrder: initialOrder,
        turnIdx: 0,
        phase: 'quiz', // 'quiz' | 'choose_action' | 'chase' | 'enemy_anim' | 'done'
        qIdx: 0,
        correctCount: 0,
        totalAnswered: 0,
        score: 0,
        bonusCoins: 0,
        targetEnemyId: 'e1',
        allies,
        enemies,
        eventBanner: null,
        eventCooldown: 0,
        evolvedUsed: false,
        fleeUsed: false,
        lastExplain: null,
        lastSfx: null,
        lastVfx: null,
        log: `⚔️ Ronde 1 dimulai di ${world.name}! Jawab soal dengan tepat untuk mengisi Mana & mengeluarkan Skill!`,
        seq: 1
      };
    }

    function buildOrder(allies, enemies) {
      const living = [
        ...allies.filter(a => a.hp > 0).map(a => a.id),
        ...enemies.filter(e => e.hp > 0).map(e => e.id)
      ];
      if (isCoop || allies.length > 1) {
        return shuffleArray(living);
      }
      return living; // Solo 1v1: Hero then Enemy
    }

    let state = isCoop && coopInfo.initialState ? structuredClone(coopInfo.initialState) : createInitialState();
    let localSeqRendered = 0;
    let suppressNextReplay = false;
    let battleFinished = false;
    let enemyTurnScheduled = false;
    let isAnimating = false;

    function spawnBattlePopup(unitId, text, color = '#fde047') {
      const host = stage.querySelector(getUnitSelector(unitId));
      if (!host) return;
      const d = document.createElement('div');
      d.className = 'floating-dmg';
      d.style.color = color;
      d.textContent = text;
      host.appendChild(d);
      setTimeout(() => d.remove(), 1150);
    }

    function updateLiveUnitPlates() {
      [...state.allies, ...state.enemies].forEach(u => {
        const host = stage.querySelector(getUnitSelector(u.id));
        if (!host) return;
        const hpPct = Math.max(0, Math.round((u.hp / u.maxHp) * 100));
        const nameRow = host.querySelector('.combatant-name span:last-child');
        if (nameRow) nameRow.textContent = `${u.hp}/${u.maxHp}`;
        const hpFill = host.querySelector('.pixel-bar-fill.fill-emerald, .pixel-bar-fill.fill-crimson');
        if (hpFill) hpFill.style.width = `${hpPct}%`;
        if (u.kind === 'hero') {
          const mpPct = u.maxMana > 0 ? Math.round((u.mana / u.maxMana) * 100) : 0;
          const manaRow = host.querySelector('.mana-row');
          if (manaRow) {
            const spans = manaRow.querySelectorAll('span');
            if (spans[0]) spans[0].textContent = `🔮 Mana: ${u.mana}/${u.maxMana}`;
            if (spans[1]) spans[1].textContent = u.shield > 0 ? `🛡️ ${u.shield}` : '';
          }
          const mpFill = host.querySelector('.pixel-bar-fill.fill-mana');
          if (mpFill) mpFill.style.width = `${mpPct}%`;
        } else {
          const shieldSpan = host.querySelector('.mana-row span:last-child');
          if (shieldSpan) shieldSpan.textContent = u.shield > 0 ? `🛡️ ${u.shield}` : '';
        }
        const statusRow = host.querySelector('.status-row');
        if (statusRow) statusRow.innerHTML = formatStatusBadges(u.effects, u.evolved);
        host.classList.toggle('ko-unit', u.hp <= 0);
      });
      const logEl = stage.querySelector('#battleLog');
      if (logEl) logEl.textContent = state.log;
      const scoreEl = document.getElementById('playScoreText');
      if (scoreEl) scoreEl.textContent = state.score;
    }

    function runChoreography({
      actorId, targetIds = [], isEnemy = false, castTitle, castColor = '#f6c945',
      castSfx = 'cast', castKind = 'default', actionAnim = '', bannerClass = '',
      actorAnimSel = null, vfxFromSel = null,
      vfxKind, impactSfx, isUlt = false, ultCostume = 'atlm',
      ultTitle = '', ultSpriteHtml = '', popups = [], onApply, onComplete
    }) {
      isAnimating = true;
      stage.querySelectorAll('.skill-btn, .quiz-opt-btn, [data-use-item]').forEach(b => (b.disabled = true));

      const arenaVisual = stage.querySelector('#battleArenaVisual');
      const actorSel = getUnitSelector(actorId);
      const originSel = vfxFromSel || actorSel;
      const primaryTargetSel = targetIds.length ? getUnitSelector(targetIds[0]) : actorSel;
      const actorSprite = stage.querySelector(actorAnimSel || `#sprite-${actorId}`);
      const actorUnit = getUnit(actorId);

      if (arenaVisual && castTitle) {
        const old = arenaVisual.querySelector('.cast-banner');
        if (old) old.remove();
        const banner = document.createElement('div');
        banner.className = `cast-banner ${bannerClass || (isEnemy ? 'enemy' : '')}`.trim();
        banner.textContent = castTitle;
        arenaVisual.appendChild(banner);
        setTimeout(() => banner.remove(), isUlt ? 2900 : 1250);
      }

      const castClass = isEnemy ? (actorUnit?.isBoss ? 'anim-enemy-boss-cast' : 'anim-enemy-cast')
        : isUlt ? 'anim-ult-ascend'
        : 'anim-cast';
      if (actorSprite) actorSprite.classList.add(castClass);
      window.AudioEngine.playSfx(castSfx);
      window.ArenaVFX.playCastEffect(arenaVisual, originSel, castColor, castKind);

      setTimeout(() => {
        if (actorSprite) actorSprite.classList.remove(castClass);

        const doImpact = () => {
          if (onApply) onApply();
          updateLiveUnitPlates();
          const curArena = stage.querySelector('#battleArenaVisual');
          const curActorSprite = stage.querySelector(actorAnimSel || `#sprite-${actorId}`);
          const moveCls = actionAnim || (isEnemy ? 'anim-attack-left' : 'anim-attack-right');
          if (curActorSprite) {
            curActorSprite.classList.add(moveCls);
            setTimeout(() => curActorSprite.classList.remove(moveCls), 540);
          }
          if (impactSfx && !isUlt) window.AudioEngine.playSfx(impactSfx);
          if (vfxKind) {
            window.ArenaVFX.playEffect(curArena, vfxKind, isEnemy ? primaryTargetSel : originSel, isEnemy ? originSel : primaryTargetSel);
          }
          targetIds.forEach(tid => {
            const tSprite = stage.querySelector(`#sprite-${tid}`);
            if (tSprite && tid !== actorId) {
              tSprite.classList.add('anim-hurt');
              setTimeout(() => tSprite.classList.remove('anim-hurt'), 450);
            }
          });
          popups.forEach((p, idx) => {
            setTimeout(() => spawnBattlePopup(p.unitId, p.text, p.color || '#fde047'), idx * 120);
          });

          setTimeout(() => {
            isAnimating = false;
            suppressNextReplay = true;
            if (onComplete) onComplete();
          }, 820);
        };

        if (isUlt) {
          if (impactSfx) window.AudioEngine.playSfx(impactSfx);
          window.ArenaVFX.playUltimateVideo(ultCostume, getUnit(actorId)?.name || 'Clara ATLM', ultTitle, ultSpriteHtml, doImpact);
        } else {
          doImpact();
        }
      }, 480);
    }

    function getUnit(id) {
      return state.allies.find(a => a.id === id) || state.enemies.find(e => e.id === id);
    }

    function getUnitSelector(id) {
      if (id === 'p1') return '#allySide-p1';
      if (id === 'p2') return '#allySide-p2';
      if (id === 'ai') return '#allySide-ai';
      return `#enemySide-${id}`;
    }

    function getFirstLivingEnemy() {
      const chosen = state.enemies.find(e => e.id === state.targetEnemyId && e.hp > 0);
      return chosen || state.enemies.find(e => e.hp > 0);
    }

    function getFirstLivingAlly() {
      return state.allies.find(a => a.hp > 0);
    }

    async function syncCoopState() {
      if (!isCoop) return;
      state.seq = (state.seq || 0) + 1;
      try {
        await fetch('/api/coop/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: coopInfo.code, state })
        });
      } catch (err) {
        console.warn('Co-op sync error', err);
      }
    }

    function applyStartOfTurnTicks(unit) {
      const notes = [];
      const eff = unit.effects || {};
      if (eff.bleed > 0) {
        const dmg = unit.kind === 'enemy' ? 12 : 9;
        unit.hp = Math.max(0, unit.hp - dmg);
        eff.bleed--;
        notes.push(`🩸 ${unit.name} berdarah (-${dmg} HP)`);
      }
      if (eff.poison > 0) {
        const dmg = 8;
        unit.hp = Math.max(0, unit.hp - dmg);
        eff.poison--;
        notes.push(`☠️ ${unit.name} keracunan (-${dmg} HP)`);
      }
      if (eff.burn > 0) {
        const dmg = 10;
        unit.hp = Math.max(0, unit.hp - dmg);
        if (unit.kind === 'hero') unit.mana = Math.max(0, unit.mana - 1);
        eff.burn--;
        notes.push(`🔥 ${unit.name} terbakar (-${dmg} HP)`);
      }
      if (eff.regen > 0 && unit.hp > 0) {
        const heal = 12;
        unit.hp = Math.min(unit.maxHp, unit.hp + heal);
        eff.regen--;
        notes.push(`💚 ${unit.name} Regen (+${heal} HP)`);
      }
      if (eff.manaBoost > 0 && unit.kind === 'hero') {
        unit.mana = Math.min(unit.maxMana, unit.mana + 1);
        eff.manaBoost--;
        notes.push(`🔮 ${unit.name} +1 Mana`);
      }
      ['atkUp', 'defUp', 'weak', 'armorBreak'].forEach(k => {
        if (eff[k] > 0) eff[k]--;
      });
      unit.effects = eff;
      return notes;
    }

    function dealDamage(attacker, target, baseDmg, ignoreDef = false) {
      let dmg = baseDmg;
      if (attacker?.effects?.atkUp > 0) dmg *= 1.4;
      if (attacker?.effects?.weak > 0) dmg *= 0.7;
      if (attacker?.evolved) dmg *= 1.25;
      if (target?.effects?.armorBreak > 0) dmg *= 1.35;
      if (!ignoreDef && target?.effects?.defUp > 0) dmg *= 0.55;
      dmg = Math.max(4, Math.round(dmg));

      let shieldAbsorbed = 0;
      if (target.shield > 0) {
        shieldAbsorbed = Math.min(target.shield, dmg);
        target.shield -= shieldAbsorbed;
        dmg -= shieldAbsorbed;
      }
      target.hp = Math.max(0, target.hp - dmg);
      return { dmg, shieldAbsorbed };
    }

    function checkBattleOutcome() {
      if (battleFinished) return true;
      const allEnemiesDown = state.enemies.every(e => e.hp <= 0);
      const allHeroesDown = state.allies.filter(a => a.kind === 'hero').every(a => a.hp <= 0);

      if (allEnemiesDown) {
        battleFinished = true;
        state.phase = 'done';
        const accPct = state.totalAnswered > 0 ? Math.round((state.correctCount / state.totalAnswered) * 100) : 100;
        const stars = accPct >= 85 ? 3 : accPct >= 65 ? 2 : 1;
        setTimeout(() => {
          completeLevel(
            world,
            lvl,
            stars,
            `${isCoop ? 'Kemenangan Co-op 2v2! ' : ''}Skor: ${state.score} | Jawaban Benar: ${state.correctCount}/${state.totalAnswered} (${accPct}%) | Ronde: ${state.round}`,
            state.bonusCoins
          );
        }, 700);
        return true;
      }

      if (allHeroesDown) {
        battleFinished = true;
        state.phase = 'done';
        setTimeout(() => {
          failLevel(world, lvl, `HP timmu habis di Ronde ${state.round}! Manfaatkan Defend, Potion, & Rekan AI dari Shop untuk membalikkan keadaan.`);
        }, 700);
        return true;
      }
      return false;
    }

    function maybeTriggerUnexpectedEvent() {
      if (isCoop) return false; // Keep Co-op turns crisp and deterministic
      if (state.round < 2 || state.eventCooldown > 0) return false;
      const e1 = getFirstLivingEnemy();
      if (!e1 || e1.hp <= 0) return false;

      const roll = Math.random();
      // 1. Enemy Evolution!
      if (!state.evolvedUsed && e1.hp <= e1.maxHp * 0.72 && e1.hp >= 18 && roll < 0.42) {
        state.evolvedUsed = true;
        state.eventCooldown = 2;
        e1.evolved = true;
        e1.maxHp += 35;
        e1.hp += 35;
        e1.effects.atkUp = 3;
        e1.name = `${e1.name} (EVOLUSI)`;
        state.bonusCoins += 25;
        state.eventBanner = {
          title: '🧬 EVENT TAK TERDUGA: MUSUH BERKEMBANG!',
          text: `${e1.name} menyerap energi gelap lab! HP +35, ATK naik drastis (+25 Bonus Koin jika kamu menang)!`
        };
        state.lastSfx = 'evolve';
        state.lastVfx = { kind: 'evolve', from: '#allySide-p1', to: `#enemySide-${e1.id}` };
        state.seq = (state.seq || 1) + 1;
        return true;
      }

      // 2. Enemy Flees — Chase Event!
      if (!state.fleeUsed && e1.hp <= e1.maxHp * 0.65 && e1.hp >= 15 && roll >= 0.42 && roll < 0.76) {
        state.fleeUsed = true;
        state.eventCooldown = 2;
        e1.fled = true;
        state.phase = 'chase';
        state.eventBanner = {
          title: '💨 EVENT TAK TERDUGA: MUSUH MELARIKAN DIRI!',
          text: `${e1.name} melempar bom asap dan kabur ke lorong ${world.name}! Kejar dan tangkap sebelum lolos!`
        };
        state.lastSfx = 'flee';
        state.lastVfx = { kind: 'flee', from: '#allySide-p1', to: `#enemySide-${e1.id}` };
        state.seq = (state.seq || 1) + 1;
        return true;
      }

      // 3. Lab Anomaly / Supply Drop!
      if (roll >= 0.76) {
        state.eventCooldown = 2;
        const p1 = state.allies[0];
        if (Math.random() < 0.55) {
          p1.mana = Math.min(p1.maxMana, p1.mana + 2);
          p1.hp = Math.min(p1.maxHp, p1.hp + 15);
          state.eventBanner = {
            title: '⚡ EVENT TAK TERDUGA: RESONANSI KALIBRASI EMAS!',
            text: `Gelombang energi murni instrumen ${world.name} memulihkan +15 HP dan mengisi +2 Mana!`
          };
          state.lastSfx = 'mana';
          state.lastVfx = { kind: 'mana', from: '#allySide-p1', to: '#allySide-p1' };
        } else {
          save.inventory.hp_potion = Math.min(9, (save.inventory.hp_potion || 0) + 1);
          persist();
          state.eventBanner = {
            title: '🎁 EVENT TAK TERDUGA: PETI LOGISTIK DARURAT!',
            text: `Peri istana menjatuhkan 1x 🧪 Ramuan Kurva Sehat (HP Potion) langsung ke tasmu!`
          };
          state.lastSfx = 'coin';
          state.lastVfx = { kind: 'heal', from: '#allySide-p1', to: '#allySide-p1' };
        }
        state.seq = (state.seq || 1) + 1;
        return true;
      }

      return false;
    }

    function advanceTurn() {
      if (checkBattleOutcome()) {
        syncCoopState();
        renderArena();
        return;
      }

      if (state.eventCooldown > 0) state.eventCooldown--;

      let nextIdx = state.turnIdx + 1;
      let loops = 0;
      while (loops < state.turnOrder.length + 2) {
        if (nextIdx >= state.turnOrder.length) {
          state.round++;
          state.turnOrder = buildOrder(state.allies, state.enemies);
          nextIdx = 0;
        }
        const candidate = getUnit(state.turnOrder[nextIdx]);
        if (candidate && candidate.hp > 0) break;
        nextIdx++;
        loops++;
      }

      state.turnIdx = nextIdx;
      const activeUnit = getUnit(state.turnOrder[state.turnIdx]);
      if (!activeUnit) return;

      const tickNotes = applyStartOfTurnTicks(activeUnit);
      if (tickNotes.length) {
        const hasDmgTick = tickNotes.some(n => n.includes('-'));
        window.AudioEngine.playSfx(hasDmgTick ? 'tick_dot' : 'tick_regen');
      }
      if (checkBattleOutcome()) {
        state.log = tickNotes.join(' | ') || state.log;
        syncCoopState();
        renderArena();
        return;
      }

      if (activeUnit.effects.stun > 0) {
        activeUnit.effects.stun--;
        state.log = `⚡ ${activeUnit.name} terkena STUN dan melewati giliran! ${tickNotes.join(' ')}`;
        state.lastSfx = 'stun_hit';
        state.lastVfx = { kind: 'enemy_thunder', from: getUnitSelector(activeUnit.id), to: getUnitSelector(activeUnit.id) };
        state.seq = (state.seq || 1) + 1;
        state.turnIdx = nextIdx;
        syncCoopState();
        renderArena();
        setTimeout(() => advanceTurn(), 1100);
        return;
      }

      if (tickNotes.length) {
        state.log = `${tickNotes.join(' | ')} — Giliran ${activeUnit.name}!`;
      }

      if (activeUnit.kind === 'hero') {
        state.phase = 'quiz';
        if (activeUnit.id === 'p1' && !isCoop) {
          maybeTriggerUnexpectedEvent();
        }
      } else {
        state.phase = 'enemy_anim';
      }

      syncCoopState();
      renderArena();
    }

    function executeEnemyTurn(enemy) {
      const livingAllies = state.allies.filter(a => a.hp > 0);
      if (!livingAllies.length) return;
      const target = livingAllies[Math.floor(Math.random() * livingAllies.length)];
      const eKit = window.WORLD_ENEMY_SKILLS[world.id] || window.WORLD_ENEMY_SKILLS.w1;
      const roll = Math.random();
      const eCastSfx = enemy.isBoss ? 'enemy_boss_cast' : 'enemy_cast';
      const eCastKind = enemy.isBoss ? 'boss' : 'enemy';
      const eBannerCls = enemy.isBoss ? 'enemy boss' : 'enemy';

      if (roll < 0.25) {
        const sk = eKit.buff;
        const popups = [];
        runChoreography({
          actorId: enemy.id,
          targetIds: [enemy.id],
          isEnemy: true,
          castTitle: `${enemy.isBoss ? '👑 BOS' : '😈'} ${enemy.name} merapalkan: ${sk.name}!`,
          castColor: sk.color,
          castSfx: eCastSfx,
          castKind: eCastKind,
          bannerClass: eBannerCls,
          actionAnim: 'anim-gather',
          vfxKind: sk.vfx,
          impactSfx: sk.sfx,
          popups,
          onApply: () => {
            if (Math.random() < 0.5) {
              enemy.effects.atkUp = 2;
              enemy.shield += 14;
              popups.push({ unitId: enemy.id, text: '⚔️ ATK+ & 🛡️+14!', color: '#c084fc' });
              state.log = `😈 ${enemy.name} merapalkan ${sk.name}! Mendapat ATK+ (2 ronde) & +14 Perisai!`;
            } else {
              enemy.effects.defUp = 2;
              enemy.effects.regen = 2;
              popups.push({ unitId: enemy.id, text: '🛡️ DEF+ & 💚 REGEN!', color: '#34d399' });
              state.log = `🛡️ ${enemy.name} mengaktifkan ${sk.name}! Mendapat DEF+ & Regen (2 ronde)!`;
            }
            state.lastSfx = sk.sfx;
            state.lastVfx = { kind: sk.vfx, from: getUnitSelector(enemy.id), to: getUnitSelector(enemy.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
      } else if (roll < 0.62) {
        const sk = eKit.status;
        const popups = [];
        runChoreography({
          actorId: enemy.id,
          targetIds: [target.id],
          isEnemy: true,
          castTitle: `${enemy.isBoss ? '👑 BOS' : '😈'} ${enemy.name} merapalkan: ${sk.name}!`,
          castColor: sk.color,
          castSfx: eCastSfx,
          castKind: eCastKind,
          bannerClass: eBannerCls,
          actionAnim: 'anim-attack-left',
          vfxKind: sk.vfx,
          impactSfx: sk.sfx,
          popups,
          onApply: () => {
            const base = enemy.isBoss ? 22 : 16;
            const { dmg, shieldAbsorbed } = dealDamage(enemy, target, base);
            const deb = sk.debuff || 'bleed';
            target.effects[deb] = deb === 'stun' ? 1 : 2;
            const labelMap = {
              bleed: '🩸 BLEED!',
              poison: '☠️ RACUN!',
              burn: '🔥 BURN!',
              weak: '📉 WEAK!',
              stun: '⚡ STUN!'
            };
            if (shieldAbsorbed > 0) setTimeout(() => window.AudioEngine.playSfx('shield_block'), 90);
            popups.push({ unitId: target.id, text: `-${dmg} HP!`, color: '#f87171' });
            popups.push({ unitId: target.id, text: labelMap[deb] || 'DEBUFF!', color: '#fde047' });
            state.log = `💥 ${enemy.name} menggunakan ${sk.name} ke ${target.name} (-${dmg} HP${shieldAbsorbed ? `, ${shieldAbsorbed} ditahan perisai` : ''}) + ${labelMap[deb]}!`;
            state.lastSfx = sk.sfx;
            state.lastVfx = { kind: sk.vfx, from: getUnitSelector(target.id), to: getUnitSelector(enemy.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
      } else {
        const sk = eKit.heavy;
        const popups = [];
        runChoreography({
          actorId: enemy.id,
          targetIds: [target.id],
          isEnemy: true,
          castTitle: `${enemy.isBoss ? '👑 BOS' : '😈'} ${enemy.name} merapalkan: ${sk.name}!`,
          castColor: sk.color,
          castSfx: eCastSfx,
          castKind: eCastKind,
          bannerClass: eBannerCls,
          actionAnim: 'anim-attack-left',
          vfxKind: sk.vfx,
          impactSfx: sk.sfx,
          popups,
          onApply: () => {
            const base = enemy.isBoss ? 28 : 21;
            const { dmg, shieldAbsorbed } = dealDamage(enemy, target, base);
            if (shieldAbsorbed > 0) setTimeout(() => window.AudioEngine.playSfx('shield_block'), 90);
            popups.push({ unitId: target.id, text: `-${dmg} HP!`, color: '#f87171' });
            state.log = `💢 ${enemy.name} menghantam ${target.name} dengan ${sk.name} (-${dmg} HP${shieldAbsorbed ? `, ${shieldAbsorbed} ditahan perisai` : ''})!`;
            state.lastSfx = sk.sfx;
            state.lastVfx = { kind: sk.vfx, from: getUnitSelector(target.id), to: getUnitSelector(enemy.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
      }
    }

    function executeCompanionTurn(comp) {
      const target = getFirstLivingEnemy();
      const hero = state.allies[0];
      if (!target) return;
      const popups = [];
      const compSfx = comp.compId === 'nutcracker_knight' ? 'comp_knight'
        : comp.compId === 'sugar_mage' ? 'comp_mage' : 'comp_auto';

      runChoreography({
        actorId: comp.id,
        targetIds: [target.id],
        isEnemy: false,
        castTitle: `🤖 ${comp.name} bersiap beraksi!`,
        castColor: '#34d399',
        castSfx: 'cast',
        actionAnim: 'anim-slash-lunge',
        vfxKind: 'companion',
        impactSfx: compSfx,
        popups,
        onApply: () => {
          if (comp.compId === 'nutcracker_knight') {
            const { dmg } = dealDamage(comp, target, 26);
            hero.shield += 12;
            let extra = '+12 Perisai untukmu';
            if (Math.random() < 0.4) {
              target.effects.stun = 1;
              extra += ' & Musuh STUN!';
              popups.push({ unitId: target.id, text: '⚡ STUN!', color: '#fde047' });
            } else {
              target.effects.armorBreak = 2;
              extra += ' & Rapuh!';
            }
            popups.push({ unitId: target.id, text: `-${dmg}!`, color: '#fde047' });
            popups.push({ unitId: hero.id, text: '🛡️ +12!', color: '#7dd3fc' });
            state.log = `🛡️ ${comp.name} menerjang ${target.name} (-${dmg} HP)! ${extra}`;
          } else if (comp.compId === 'sugar_mage') {
            const { dmg } = dealDamage(comp, target, 20);
            hero.hp = Math.min(hero.maxHp, hero.hp + 18);
            hero.mana = Math.min(hero.maxMana, hero.mana + 1);
            popups.push({ unitId: target.id, text: `-${dmg}!`, color: '#fde047' });
            popups.push({ unitId: hero.id, text: '+18 HP & +1 MP!', color: '#34d399' });
            state.log = `✨ ${comp.name} menembak ${target.name} (-${dmg} HP), memulihkan +18 HP & +1 Mana untukmu!`;
          } else {
            const isCrit = Math.random() < 0.45;
            const { dmg } = dealDamage(comp, target, isCrit ? 40 : 28);
            target.effects.bleed = 2;
            popups.push({ unitId: target.id, text: `-${dmg}${isCrit ? ' CRIT!' : '!'}`, color: '#fde047' });
            popups.push({ unitId: target.id, text: '🩸 BLEED!', color: '#fb7185' });
            state.log = `🤖 ${comp.name} menembakkan Laser Presisi${isCrit ? ' (CRIT!)' : ''} ke ${target.name} (-${dmg} HP) + 🩸 Bleed!`;
          }
          state.score += 40;
          state.lastSfx = compSfx;
          state.lastVfx = { kind: 'companion', from: '#allySide-ai', to: getUnitSelector(target.id) };
          state.lastUlt = null;
        },
        onComplete: () => advanceTurn()
      });
    }

    function useBattleItem(itemId, unit) {
      if (isAnimating || (save.inventory[itemId] || 0) <= 0) return;
      save.inventory[itemId]--;
      persist();
      const itemMeta = window.SHOP_DATA.items.find(i => i.id === itemId);
      let sfx = 'potion';
      let vfx = 'potion';
      let popupTxt = '+ITEM!';
      let popupCol = '#34d399';

      if (itemId === 'hp_potion') {
        unit.hp = Math.min(unit.maxHp, unit.hp + 45);
        delete unit.effects.bleed;
        state.log = `🧪 ${unit.name} meminum ${itemMeta.name}: +45 HP & Bleed sembuh!`;
        popupTxt = '+45 HP!';
      } else if (itemId === 'mp_potion') {
        unit.mana = Math.min(unit.maxMana, unit.mana + 3);
        state.log = `🔮 ${unit.name} memakai ${itemMeta.name}: +3 Mana instan!`;
        sfx = 'mana'; vfx = 'mana'; popupTxt = '+3 MANA!'; popupCol = '#7dd3fc';
      } else if (itemId === 'shield_elixir') {
        unit.shield += 20;
        unit.effects.defUp = 2;
        state.log = `🛡️ ${unit.name} memakai ${itemMeta.name}: +20 Perisai & DEF Up (2 ronde)!`;
        sfx = 'defend'; vfx = 'defend'; popupTxt = '🛡️ +20 & DEF+!'; popupCol = '#38bdf8';
      } else if (itemId === 'antidote_kit') {
        delete unit.effects.bleed; delete unit.effects.poison; delete unit.effects.burn;
        delete unit.effects.weak; delete unit.effects.stun;
        unit.hp = Math.min(unit.maxHp, unit.hp + 20);
        state.log = `✨ ${unit.name} memakai ${itemMeta.name}: Semua efek negatif hilang & +20 HP!`;
        sfx = 'heal'; vfx = 'heal'; popupTxt = '✨ BERSIH +20 HP!';
      } else if (itemId === 'rage_reagent') {
        unit.effects.atkUp = 2;
        state.log = `🔥 ${unit.name} memakai ${itemMeta.name}: ATK Up +40% (2 ronde)!`;
        sfx = 'potion_rage'; vfx = 'mana'; popupTxt = '⚔️ ATK+!'; popupCol = '#f97316';
      }

      state.lastSfx = sfx;
      state.lastVfx = { kind: vfx, from: getUnitSelector(unit.id), to: getUnitSelector(unit.id) };
      state.lastUlt = null;
      syncCoopState();
      suppressNextReplay = true;
      renderArena();
      const heroSpr = stage.querySelector(`#sprite-${unit.id}`);
      if (heroSpr) {
        heroSpr.classList.add('anim-gather');
        setTimeout(() => heroSpr.classList.remove('anim-gather'), 600);
      }
      window.AudioEngine.playSfx(sfx);
      window.ArenaVFX.playEffect(stage.querySelector('#battleArenaVisual'), vfx, getUnitSelector(unit.id), getUnitSelector(unit.id));
      spawnBattlePopup(unit.id, popupTxt, popupCol);
    }

    function executePlayerAction(actionId, unit) {
      if (isAnimating) return;
      const target = getFirstLivingEnemy();
      if (!target) return;
      const kit = window.COSTUME_SKILLS[unit.costume] || window.COSTUME_SKILLS.atlm;
      const popups = [];

      if (actionId === 'gather') {
        runChoreography({
          actorId: unit.id, targetIds: [unit.id], isEnemy: false,
          castTitle: `⚡ ${unit.name} mengumpulkan Energi Mana...`,
          castColor: '#a855f7', castSfx: 'cast_mana', castKind: 'mana',
          actionAnim: 'anim-gather', bannerClass: 'gather',
          vfxKind: 'mana', impactSfx: 'mana', popups,
          onApply: () => {
            unit.mana = Math.min(unit.maxMana, unit.mana + 2);
            unit.hp = Math.min(unit.maxHp, unit.hp + 8);
            unit.effects.manaBoost = 1;
            state.score += 50;
            popups.push({ unitId: unit.id, text: '+2 MANA! +8 HP!', color: '#c084fc' });
            state.log = `⚡ ${unit.name} memusatkan konsentrasi (Gather Mana): +2 Mana, +8 HP, & Mana+!`;
            state.lastSfx = 'mana';
            state.lastVfx = { kind: 'mana', from: getUnitSelector(unit.id), to: getUnitSelector(unit.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
        return;
      }

      if (actionId === 'defend') {
        runChoreography({
          actorId: unit.id, targetIds: [unit.id], isEnemy: false,
          castTitle: `🛡️ ${unit.name} membentuk Perisai Kalibrasi...`,
          castColor: '#38bdf8', castSfx: 'cast_defend', castKind: 'defend',
          actionAnim: 'anim-defend', bannerClass: 'defend',
          vfxKind: 'defend', impactSfx: 'defend', popups,
          onApply: () => {
            unit.mana = Math.min(unit.maxMana, unit.mana + 1);
            unit.shield += 18;
            unit.effects.defUp = 2;
            state.score += 50;
            popups.push({ unitId: unit.id, text: '🛡️ +18 & DEF+!', color: '#7dd3fc' });
            state.log = `🛡️ ${unit.name} memasang Perisai Kalibrasi (Defend): +1 Mana, +18 Shield, & DEF+ (2 ronde)!`;
            state.lastSfx = 'defend';
            state.lastVfx = { kind: 'defend', from: getUnitSelector(unit.id), to: getUnitSelector(unit.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
        return;
      }

      if (actionId === 'skill5') {
        if (!unit.pet || unit.pet === 'none' || unit.mana < 1) return;
        const pSk = window.PET_SKILLS[unit.pet];
        if (!pSk) return;
        const petInfo = window.SHOP_DATA.pets.find(p => p.id === unit.pet);
        runChoreography({
          actorId: unit.id, targetIds: [target.id], isEnemy: false,
          castTitle: `🐾 ${petInfo?.name || 'Hewan Pendamping'} merapalkan: ${pSk.name}!`,
          castColor: pSk.castColor || '#34d399',
          castSfx: pSk.castSfx || 'cast',
          actionAnim: pSk.anim || 'anim-pet-mouse',
          bannerClass: 'pet',
          actorAnimSel: `#pet-sprite-${unit.id}`,
          vfxFromSel: `#pet-sprite-${unit.id}`,
          vfxKind: pSk.vfx, impactSfx: pSk.sfx, popups,
          onApply: () => {
            unit.mana -= 1;
            const { dmg } = dealDamage(unit, target, pSk.dmg);
            popups.push({ unitId: target.id, text: `-${dmg} HP!`, color: '#fde047' });
            if (pSk.bleed) {
              target.effects.bleed = pSk.bleed;
              popups.push({ unitId: target.id, text: '🩸 BLEED!', color: '#fb7185' });
            }
            if (pSk.burn) {
              target.effects.burn = pSk.burn;
              popups.push({ unitId: target.id, text: '🔥 BURN!', color: '#f97316' });
            }
            if (pSk.gainMana) {
              unit.mana = Math.min(unit.maxMana, unit.mana + pSk.gainMana);
              popups.push({ unitId: unit.id, text: `+${pSk.gainMana} MANA!`, color: '#7dd3fc' });
            }
            if (pSk.cleanse) {
              delete unit.effects.bleed; delete unit.effects.poison; delete unit.effects.weak; delete unit.effects.burn;
              popups.push({ unitId: unit.id, text: '✨ BERSIH!', color: '#6ee7b7' });
            }
            if (pSk.defUp) {
              unit.effects.defUp = pSk.defUp;
              popups.push({ unitId: unit.id, text: '🛡️ DEF+!', color: '#7dd3fc' });
            }
            if (pSk.teamHeal || pSk.teamShield) {
              state.allies.filter(a => a.hp > 0).forEach(a => {
                if (pSk.teamHeal) a.hp = Math.min(a.maxHp, a.hp + pSk.teamHeal);
                if (pSk.teamShield) a.shield += pSk.teamShield;
              });
              popups.push({ unitId: unit.id, text: `+${pSk.teamHeal || 0} HP +${pSk.teamShield || 0}🛡️`, color: '#34d399' });
            }
            state.score += 150;
            state.log = `🐾 [Skill 5 — ${pSk.name}] mengenai ${target.name} (-${dmg} HP)! ${pSk.desc}`;
            state.lastSfx = pSk.sfx;
            state.lastVfx = { kind: pSk.vfx, from: `#pet-sprite-${unit.id}`, to: getUnitSelector(target.id) };
            state.lastUlt = null;
          },
          onComplete: () => advanceTurn()
        });
        return;
      }

      // Costume Skills 1, 2, 3, 4!
      const slotKey = actionId === 'skill1' ? 's1' : actionId === 'skill2' ? 's2' : actionId === 'skill3' ? 's3' : 's4';
      const sk = kit[slotKey];
      if (!sk || unit.mana < sk.cost) return;
      const isUlt = slotKey === 's4';
      const livingEnemies = state.enemies.filter(e => e.hp > 0);
      const hitTargetIds = isUlt ? livingEnemies.map(e => e.id) : [target.id];

      runChoreography({
        actorId: unit.id,
        targetIds: hitTargetIds,
        isEnemy: false,
        castTitle: `${isUlt ? '🌟 ULTIMATE' : '✨'} ${unit.name} merapalkan: ${sk.name}!`,
        castColor: kit.theme,
        castSfx: kit.castSfx || 'cast',
        actionAnim: sk.anim || 'anim-attack-right',
        bannerClass: isUlt ? 'ult' : '',
        vfxKind: sk.vfx,
        impactSfx: sk.sfx,
        isUlt,
        ultCostume: unit.costume,
        ultTitle: sk.name,
        ultSpriteHtml: window.Sprites.hero(unit.costume, 118),
        popups,
        onApply: () => {
          unit.mana -= sk.cost;
          let totalDmg = 0;

          if (isUlt) {
            livingEnemies.forEach(e => {
              const base = e.id === target.id ? sk.dmg : (sk.aoeDmg || Math.round(sk.dmg * 0.7));
              const { dmg } = dealDamage(unit, e, base, true);
              totalDmg += dmg;
              popups.push({ unitId: e.id, text: `-${dmg} ULT!`, color: '#fde047' });
              if (sk.stunChance && Math.random() < sk.stunChance) { e.effects.stun = 1; popups.push({ unitId: e.id, text: '⚡ STUN!', color: '#7dd3fc' }); }
              if (sk.poison) e.effects.poison = sk.poison;
              if (sk.burn) e.effects.burn = sk.burn;
              if (sk.armorBreak) e.effects.armorBreak = sk.armorBreak;
            });
          } else {
            const isCrit = sk.crit ? Math.random() < sk.crit : false;
            const base = isCrit ? Math.round(sk.dmg * 1.4) : sk.dmg;
            const { dmg } = dealDamage(unit, target, base);
            totalDmg = dmg;
            if (isCrit) setTimeout(() => window.AudioEngine.playSfx('crit'), 100);
            else setTimeout(() => window.AudioEngine.playSfx('enemy_hurt'), 100);
            popups.push({ unitId: target.id, text: `-${dmg}${isCrit ? ' CRIT!' : '!'}`, color: isCrit ? '#fde047' : '#fb7185' });
            if (isCrit && sk.manaOnCrit) {
              unit.mana = Math.min(unit.maxMana, unit.mana + sk.manaOnCrit);
              popups.push({ unitId: unit.id, text: `+${sk.manaOnCrit} MANA!`, color: '#7dd3fc' });
            }
            if (sk.bleed) { target.effects.bleed = sk.bleed; popups.push({ unitId: target.id, text: '🩸 BLEED!', color: '#fb7185' }); }
            if (sk.poison) { target.effects.poison = sk.poison; popups.push({ unitId: target.id, text: '☠️ RACUN!', color: '#34d399' }); }
            if (sk.burn) { target.effects.burn = sk.burn; popups.push({ unitId: target.id, text: '🔥 BURN!', color: '#f97316' }); }
            if (sk.weak) { target.effects.weak = sk.weak; popups.push({ unitId: target.id, text: '📉 WEAK!', color: '#fde047' }); }
            if (sk.stun) { target.effects.stun = sk.stun; popups.push({ unitId: target.id, text: '⚡ STUN!', color: '#7dd3fc' }); }
            if (sk.armorBreak) { target.effects.armorBreak = sk.armorBreak; popups.push({ unitId: target.id, text: '💥 RAPUH!', color: '#f97316' }); }
          }

          if (sk.heal) {
            unit.hp = Math.min(unit.maxHp, unit.hp + sk.heal);
            popups.push({ unitId: unit.id, text: `+${sk.heal} HP!`, color: '#34d399' });
          }
          if (sk.teamHeal) {
            state.allies.filter(a => a.hp > 0).forEach(a => { a.hp = Math.min(a.maxHp, a.hp + sk.teamHeal); });
            popups.push({ unitId: unit.id, text: `+${sk.teamHeal} HP TIM!`, color: '#34d399' });
          }
          if (sk.shield) {
            unit.shield += sk.shield;
            popups.push({ unitId: unit.id, text: `🛡️ +${sk.shield}!`, color: '#7dd3fc' });
          }
          if (sk.gainMana) unit.mana = Math.min(unit.maxMana, unit.mana + sk.gainMana);
          if (sk.atkUp) unit.effects.atkUp = sk.atkUp;
          if (sk.defUp) unit.effects.defUp = sk.defUp;
          if (sk.regen) unit.effects.regen = sk.regen;
          if (sk.manaBoost) unit.effects.manaBoost = sk.manaBoost;
          if (sk.cleanse) {
            state.allies.filter(a => a.hp > 0).forEach(a => {
              delete a.effects.bleed; delete a.effects.poison; delete a.effects.burn; delete a.effects.weak; delete a.effects.stun;
            });
          }

          state.score += isUlt ? 280 : (100 + sk.cost * 30);
          state.log = `${isUlt ? '🌟 [ULTIMATE]' : `⚔️ [Skill ${slotKey.slice(1)}]`} ${sk.name} mengenai ${target.name} (-${totalDmg} DMG)!`;
          state.lastSfx = sk.sfx;
          state.lastVfx = { kind: sk.vfx, from: getUnitSelector(unit.id), to: getUnitSelector(target.id) };
          state.lastUlt = isUlt ? { costume: unit.costume, caster: unit.name, title: sk.name } : null;
        },
        onComplete: () => advanceTurn()
      });
    }

    function renderArena() {
      const activeId = state.turnOrder[state.turnIdx];
      const activeUnit = getUnit(activeId);
      const isMyTurn = activeUnit && activeUnit.id === myUnitId;
      const currentQ = qBank[state.qIdx % qBank.length];
      document.getElementById('playScoreText').textContent = state.score;

      const ownedPotions = window.SHOP_DATA.items.filter(it => (save.inventory[it.id] || 0) > 0);
      const petMeta = window.SHOP_DATA.pets.find(p => p.id === (activeUnit?.pet || save.equippedPet)) || window.SHOP_DATA.pets[0];

      stage.innerHTML = `
        <div class="battle-arena">
          ${isCoop ? `
            <div class="pixel-panel" style="padding:8px 12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border-color:#38bdf8;">
              <span style="font-family:var(--font-pixel);font-size:9.5px;color:#7dd3fc;">🤝 CO-OP ONLINE • ROOM: <strong style="color:#fde047;">${coopInfo.code}</strong></span>
              <span style="font-size:12.5px;color:#e2e8f0;">Kamu: <strong>${myRole === 'host' ? state.allies[0].name : state.allies[1].name}</strong> • ${isMyTurn ? '<strong style="color:#34d399;">GILIRANMU!</strong>' : `Menunggu <strong>${activeUnit?.name || '...'}</strong>`}</span>
            </div>
          ` : ''}

          <div class="turn-order-bar">
            <span style="font-family:var(--font-pixel);font-size:9px;color:var(--gold);margin-right:4px;">RONDE ${state.round} • GILIRAN:</span>
            ${state.turnOrder.map((uid, idx) => {
              const u = getUnit(uid);
              if (!u || u.hp <= 0) return '';
              const cls = u.kind === 'enemy' ? 'enemy' : 'ally';
              return `<span class="turn-chip ${cls} ${idx === state.turnIdx ? 'active' : ''}">${idx === state.turnIdx ? '▶ ' : ''}${u.name}</span>`;
            }).join('')}
          </div>

          <div class="arena-visual" id="battleArenaVisual">
            <canvas class="arena-bg-canvas" id="arenaBgCanvas" width="880" height="310"></canvas>
            <canvas class="arena-fx-canvas" id="arenaFxCanvas" width="880" height="310"></canvas>

            <div class="arena-side-group">
              ${state.allies.map(a => {
                const isActive = a.id === activeId;
                const hpPct = Math.round((a.hp / a.maxHp) * 100);
                const mpPct = a.maxMana > 0 ? Math.round((a.mana / a.maxMana) * 100) : 0;
                const spriteHtml = a.kind === 'companion'
                  ? window.Sprites.companion(a.compId, 86)
                  : `${window.Sprites.hero(a.costume, 100)}${a.pet && a.pet !== 'none' ? `<div class="pet-sprite-wrap anim-bob" id="pet-sprite-${a.id}">${window.Sprites.pet(a.pet, 42)}</div>` : ''}`;
                return `
                  <div class="combatant ${isActive ? 'active-turn' : ''} ${a.hp <= 0 ? 'ko-unit' : ''}" id="allySide-${a.id}">
                    <div class="combatant-plate">
                      <div class="combatant-name"><span>${a.name}</span><span>${a.hp}/${a.maxHp}</span></div>
                      <div class="pixel-bar"><div class="pixel-bar-fill fill-emerald" style="width:${hpPct}%"></div></div>
                      ${a.kind === 'hero' ? `
                        <div class="mana-row"><span>🔮 Mana: ${a.mana}/${a.maxMana}</span><span>${a.shield > 0 ? `🛡️ ${a.shield}` : ''}</span></div>
                        <div class="pixel-bar" style="height:9px;"><div class="pixel-bar-fill fill-mana" style="width:${mpPct}%"></div></div>
                      ` : `<div class="mana-row"><span>🤖 Rekan AI</span><span>${a.shield > 0 ? `🛡️ ${a.shield}` : ''}</span></div>`}
                      <div class="status-row">${formatStatusBadges(a.effects)}</div>
                    </div>
                    <div class="sprite-box anim-bob" id="sprite-${a.id}">${spriteHtml}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="arena-side-group">
              ${state.enemies.map(e => {
                const isActive = e.id === activeId;
                const isSelected = e.id === (getFirstLivingEnemy()?.id);
                const hpPct = Math.round((e.hp / e.maxHp) * 100);
                const sz = e.isBoss ? 116 : 98;
                return `
                  <div class="combatant ${isActive ? 'active-turn' : ''} ${e.hp <= 0 ? 'ko-unit' : ''} ${state.enemies.length > 1 && e.hp > 0 ? 'target-selectable' : ''} ${state.enemies.length > 1 && isSelected ? 'target-selected' : ''}" id="enemySide-${e.id}" data-pick-target="${e.id}">
                    <div class="combatant-plate">
                      <div class="combatant-name"><span>${e.name}</span><span>${e.hp}/${e.maxHp}</span></div>
                      <div class="pixel-bar"><div class="pixel-bar-fill fill-crimson" style="width:${hpPct}%"></div></div>
                      <div class="mana-row"><span>${e.fled ? '💨 Kabur!' : e.isBoss ? '👑 BOS' : '⚔️ Musuh'}</span><span>${e.shield > 0 ? `🛡️ ${e.shield}` : ''}</span></div>
                      <div class="status-row">${formatStatusBadges(e.effects, e.evolved)}</div>
                    </div>
                    <div class="sprite-box anim-bob" id="sprite-${e.id}" style="${e.fled ? 'opacity:0.25;transform:translateX(35px);' : ''}">
                      ${window.Sprites.enemy(e.sprite, e.isBoss, sz, e.evolved)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          ${state.eventBanner ? `
            <div class="event-banner">
              <div style="font-family:var(--font-pixel);font-size:11px;color:#fde047;margin-bottom:4px;">${state.eventBanner.title}</div>
              <div style="font-size:13.5px;color:#f8fafc;">${state.eventBanner.text}</div>
            </div>
          ` : ''}

          <div class="battle-log-strip" id="battleLog">${state.log}</div>

          ${renderBottomControls(activeUnit, isMyTurn, currentQ, ownedPotions, petMeta)}
        </div>
      `;

      // Mount world backdrop & VFX canvas
      const arenaVisual = stage.querySelector('#battleArenaVisual');
      window.ArenaVFX.mountWorldBackdrop(stage.querySelector('#arenaBgCanvas'), world.id, world.realmKey);
      window.ArenaVFX.mountFxCanvas(stage.querySelector('#arenaFxCanvas'));

      // Replay VFX/SFX on new remote sequence (skip duplicate replay if local choreography already played it)
      if (state.seq !== localSeqRendered) {
        localSeqRendered = state.seq;
        if (suppressNextReplay) {
          suppressNextReplay = false;
        } else {
          if (state.lastSfx) window.AudioEngine.playSfx(state.lastSfx);
          if (state.lastUlt) {
            window.ArenaVFX.playUltimateVideo(
              state.lastUlt.costume,
              state.lastUlt.caster,
              state.lastUlt.title,
              window.Sprites.hero(state.lastUlt.costume, 110),
              () => {
                if (state.lastVfx) window.ArenaVFX.playEffect(stage.querySelector('#battleArenaVisual'), state.lastVfx.kind, state.lastVfx.from, state.lastVfx.to);
              }
            );
          } else if (state.lastVfx) {
            setTimeout(() => {
              window.ArenaVFX.playEffect(arenaVisual, state.lastVfx.kind, state.lastVfx.from, state.lastVfx.to);
            }, 50);
          }
        }
      }

      // Target picking when 2 enemies exist
      stage.querySelectorAll('[data-pick-target]').forEach(el => {
        el.onclick = () => {
          const eid = el.dataset.pickTarget;
          const eObj = state.enemies.find(x => x.id === eid);
          if (!eObj || eObj.hp <= 0 || !isMyTurn) return;
          state.targetEnemyId = eid;
          window.AudioEngine.playSfx('target');
          renderArena();
        };
      });

      bindControls(activeUnit, isMyTurn, currentQ);

      // Schedule AI / Enemy turns automatically (Host drives Enemy turns in Co-op)
      if (state.phase === 'enemy_anim' && !enemyTurnScheduled && (!isCoop || myRole === 'host')) {
        enemyTurnScheduled = true;
        setTimeout(() => {
          enemyTurnScheduled = false;
          if (battleFinished) return;
          if (activeUnit.kind === 'companion') executeCompanionTurn(activeUnit);
          else if (activeUnit.kind === 'enemy') executeEnemyTurn(activeUnit);
        }, 950);
      }
    }

    function renderBottomControls(activeUnit, isMyTurn, currentQ, ownedPotions, petMeta) {
      if (state.phase === 'done') return '';

      if (state.phase === 'chase') {
        return `
          <div class="chase-panel">
            <h3 style="font-family:var(--font-pixel);font-size:12px;color:#fde047;margin:0 0 8px;">🏃 MISI KEJAR MUSUH!</h3>
            <p style="font-size:14px;color:#fef2f2;margin:0 0 12px;">Musuh berusaha melarikan diri! Klik tombol tangkap sebelum waktu habis untuk menghantamnya dengan <strong>45 Backstab DMG + STUN</strong>!</p>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <button class="pixel-btn btn-gold btn-lg pulse-glow" id="btnCatchEnemy">⚡ TANGKAP &amp; SERANG BALIK!</button>
              <span class="timer-pill" id="chaseTimerPill">⏱ 8 dtk</span>
            </div>
          </div>
        `;
      }

      if (!isMyTurn || state.phase === 'enemy_anim') {
        return `
          <div class="pixel-panel" style="text-align:center;padding:18px;">
            <p style="font-family:var(--font-pixel);font-size:11px;color:var(--gold);margin:0;">
              ⏳ ${activeUnit?.kind === 'enemy' ? `${activeUnit.name} sedang bersiap menyerang...` : activeUnit?.kind === 'companion' ? `🤖 ${activeUnit.name} sedang membantu menyerang...` : `Menunggu giliran ${activeUnit?.name}...`}
            </p>
          </div>
        `;
      }

      const potionHtml = `
        <div class="potion-bar">
          <span style="font-family:var(--font-pixel);font-size:9px;color:#34d399;">🎒 TAS ITEM:</span>
          ${ownedPotions.length ? ownedPotions.map(it => `
            <button class="pixel-btn btn-emerald btn-xs" data-use-item="${it.id}" title="${it.desc}">
              ${it.icon} ${it.name.split(' ')[0]} (x${save.inventory[it.id]})
            </button>
          `).join('') : '<span style="font-size:12.5px;color:#94a3b8;">Tas kosong — beli Potion di 🛍️ Shop!</span>'}
        </div>
      `;

      if (state.phase === 'choose_action') {
        const kit = window.COSTUME_SKILLS[activeUnit.costume] || window.COSTUME_SKILLS.atlm;
        const hasPet = activeUnit.pet && activeUnit.pet !== 'none';
        const pSk = hasPet ? window.PET_SKILLS[activeUnit.pet] : null;
        return `
          ${potionHtml}
          <div class="action-command-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <h3 style="font-family:var(--font-pixel);font-size:11.5px;color:#34d399;margin:0;">✅ JAWABAN BENAR! PILIH AKSI GILIRANMU:</h3>
              <span style="font-size:12.5px;color:#7dd3fc;">Mana Tersedia: <strong>🔮 ${activeUnit.mana}/${activeUnit.maxMana}</strong></span>
            </div>
            ${state.lastExplain ? `<div class="quiz-explain" style="margin-top:8px;margin-bottom:8px;"><strong>📖 Penjelasan:</strong> ${state.lastExplain}</div>` : ''}
            <div class="skill-grid">
              <button class="skill-btn" data-act="gather">
                <div class="skill-btn-head"><span>⚡ Gather Mana</span><span class="mana-cost-tag gain">+2 Mana</span></div>
                <div class="skill-btn-desc">Kumpulkan +2 Mana, pulihkan +8 HP, &amp; dapat efek Mana+.</div>
              </button>
              <button class="skill-btn" data-act="defend">
                <div class="skill-btn-head"><span>🛡️ Bertahan (Defend)</span><span class="mana-cost-tag gain">+1 Mana</span></div>
                <div class="skill-btn-desc">+1 Mana, +18 Perisai, &amp; DEF+ (kurangi 45% DMG musuh 2 ronde).</div>
              </button>
              <button class="skill-btn" data-act="skill1" style="border-color:${kit.theme};">
                <div class="skill-btn-head"><span>⚔️ Skill 1: ${kit.s1.name}</span><span class="mana-cost-tag">0 Mana</span></div>
                <div class="skill-btn-desc">${kit.s1.desc}</div>
              </button>
              <button class="skill-btn" data-act="skill2" ${activeUnit.mana < kit.s2.cost ? 'disabled' : ''} style="border-color:${kit.theme};">
                <div class="skill-btn-head"><span>💥 Skill 2: ${kit.s2.name}</span><span class="mana-cost-tag">${kit.s2.cost} Mana</span></div>
                <div class="skill-btn-desc">${kit.s2.desc}</div>
              </button>
              <button class="skill-btn" data-act="skill3" ${activeUnit.mana < kit.s3.cost ? 'disabled' : ''} style="border-color:${kit.theme};">
                <div class="skill-btn-head"><span>⚡ Skill 3: ${kit.s3.name}</span><span class="mana-cost-tag">${kit.s3.cost} Mana</span></div>
                <div class="skill-btn-desc">${kit.s3.desc}</div>
              </button>
              <button class="skill-btn" data-act="skill4" ${activeUnit.mana < kit.s4.cost ? 'disabled' : ''} style="border-color:#f6c945;background:linear-gradient(135deg,#2e1065,#1e293b);">
                <div class="skill-btn-head"><span>🌟 Skill 4: ${kit.s4.name}</span><span class="mana-cost-tag">${kit.s4.cost} Mana</span></div>
                <div class="skill-btn-desc">${kit.s4.desc}</div>
              </button>
              ${hasPet && pSk ? `
                <button class="skill-btn" data-act="skill5" ${activeUnit.mana < pSk.cost ? 'disabled' : ''} style="border-color:#34d399;">
                  <div class="skill-btn-head"><span>🐾 Skill 5: ${pSk.name}</span><span class="mana-cost-tag">${pSk.cost} Mana</span></div>
                  <div class="skill-btn-desc">${pSk.desc}</div>
                </button>
              ` : `
                <button class="skill-btn locked-pet" disabled>
                  <div class="skill-btn-head"><span>🔒 Skill 5: Terkunci</span><span class="mana-cost-tag">Butuh Pet</span></div>
                  <div class="skill-btn-desc">Pasang Hewan Peliharaan di 🛍️ Shop untuk membuka Skill 5 unik!</div>
                </button>
              `}
            </div>
          </div>
        `;
      }

      // Default phase: 'quiz'
      return `
        ${potionHtml}
        <div class="pixel-panel quiz-box">
          <div class="quiz-header-row">
            <span class="play-mode-tag">${lvl.type === 'boss' ? 'SERANGAN BOS' : 'PERTARUNGAN TAKTIS'} • SOAL #${state.totalAnswered + 1}</span>
            <span style="font-size:13px;color:#93c5fd;">Benar: ${state.correctCount} / ${state.totalAnswered}</span>
          </div>
          <div class="quiz-question">${currentQ.q}</div>
          <div class="quiz-options">
            ${currentQ.opts.map((opt, idx) => `<button class="pixel-btn quiz-opt-btn" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join('')}
          </div>
          <div id="quizFeedbackArea"></div>
        </div>
      `;
    }

    function bindControls(activeUnit, isMyTurn, currentQ) {
      if (state.phase === 'chase') {
        let chaseTime = 8;
        if (activeTimer) clearInterval(activeTimer);
        activeTimer = setInterval(() => {
          chaseTime--;
          const pill = stage.querySelector('#chaseTimerPill');
          if (pill) pill.textContent = `⏱ ${chaseTime} dtk`;
          if (chaseTime <= 0) {
            clearInterval(activeTimer);
            activeTimer = null;
            const e1 = getFirstLivingEnemy();
            if (e1) {
              e1.fled = false;
              e1.hp = Math.min(e1.maxHp, e1.hp + 20);
            }
            state.phase = 'quiz';
            state.eventBanner = null;
            state.log = `💨 Terlambat! Musuh berhasil mengatur napas (+20 HP) sebelum kembali bertarung!`;
            renderArena();
          }
        }, 1000);

        const catchBtn = stage.querySelector('#btnCatchEnemy');
        if (catchBtn) {
          catchBtn.onclick = () => {
            if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
            const e1 = getFirstLivingEnemy();
            if (e1) {
              e1.fled = false;
              e1.hp = Math.max(0, e1.hp - 45);
              e1.effects.stun = 1;
            }
            state.bonusCoins += 20;
            state.score += 120;
            state.phase = 'quiz';
            state.eventBanner = null;
            state.log = `⚡ TERTANGKAP! Kamu menyergap musuh yang kabur (-45 HP, STUN 1 ronde, +20 Bonus Koin)!`;
            state.lastSfx = 'crit';
            state.lastVfx = { kind: 'atlm_s3', from: '#allySide-p1', to: `#enemySide-${e1?.id || 'e1'}` };
            state.seq = (state.seq || 1) + 1;
            if (!checkBattleOutcome()) renderArena();
          };
        }
        return;
      }

      if (!isMyTurn) return;

      stage.querySelectorAll('[data-use-item]').forEach(btn => {
        btn.onclick = () => useBattleItem(btn.dataset.useItem, activeUnit);
      });

      if (state.phase === 'choose_action') {
        stage.querySelectorAll('[data-act]').forEach(btn => {
          btn.onclick = () => executePlayerAction(btn.dataset.act, activeUnit);
        });
        return;
      }

      const optBtns = stage.querySelectorAll('.quiz-opt-btn');
      optBtns.forEach(btn => {
        btn.onclick = () => {
          const picked = Number(btn.dataset.opt);
          optBtns.forEach(b => (b.disabled = true));
          const isOk = picked === currentQ.ans;
          btn.classList.add(isOk ? 'correct' : 'wrong');
          if (!isOk) optBtns[currentQ.ans].classList.add('correct');

          state.totalAnswered++;
          state.qIdx++;
          state.eventBanner = null;

          if (isOk) {
            state.correctCount++;
            state.lastExplain = currentQ.explain;
            state.phase = 'choose_action';
            window.AudioEngine.playSfx('correct_quiz');
            syncCoopState();
            renderArena();
          } else {
            window.AudioEngine.playSfx('wrong_quiz');
            const qBox = stage.querySelector('.quiz-box');
            if (qBox) {
              qBox.classList.add('anim-hurt');
              setTimeout(() => qBox.classList.remove('anim-hurt'), 450);
            }
            state.log = `❌ Jawaban kurang tepat! Kesempatan menyerang terlewat — bersiaplah menghadapi balasan musuh!`;
            stage.querySelector('#quizFeedbackArea').innerHTML = `
              <div class="quiz-explain">
                <strong>❌ Kurang Tepat.</strong> ${currentQ.explain}
                <div class="mt-12"><button class="pixel-btn btn-gold btn-sm" id="btnAfterWrong">Lanjut Giliran →</button></div>
              </div>
            `;
            stage.querySelector('#btnAfterWrong').onclick = () => {
              window.AudioEngine.playSfx('click');
              advanceTurn();
            };
          }
        };
      });
    }

    // Start Co-op polling & authoritative Host sync
    if (isCoop) {
      if (myRole === 'host') {
        syncCoopState();
      } else {
        state.seq = 0; // Accept Host's authoritative Round 1 turnOrder immediately
      }
      const pollOnce = async () => {
        if (battleFinished) return;
        try {
          const res = await fetch(`/api/coop/state?code=${encodeURIComponent(coopInfo.code)}`);
          if (!res.ok) return;
          const room = await res.json();
          if (room.state && Array.isArray(room.state.turnOrder) && (room.state.seq || 0) > (state.seq || 0)) {
            state = room.state;
            renderArena();
            checkBattleOutcome();
          }
        } catch {
          // ignore transient poll glitch
        }
      };
      if (myRole === 'guest') setTimeout(pollOnce, 250);
      coopPollTimer = setInterval(pollOnce, 1100);
    }

    if (lvl.type !== 'boss') window.AudioEngine.playSfx('battle_start');
    renderArena();
  }

  // ===== MODE 2: SUSUN PROSEDUR =====
  function runProcedureMode(stage, world, lvl) {
    const correctSteps = lvl.steps;
    let pool = correctSteps.map((txt, idx) => ({ txt, idx }));
    pool.sort(() => Math.random() - 0.5);
    let chosen = [];

    function render() {
      stage.innerHTML = `
        ${renderWorldLocationBanner(world, 'Susun urutan langkah kerja sesuai SOP agar gerbang mekanik terbuka!')}
        <div class="pixel-panel">
          <h3 style="font-family:var(--font-pixel);font-size:12px;color:var(--gold);margin:0 0 8px;">🧩 ${lvl.prompt}</h3>
          <p style="font-size:13.5px;color:#cbd5e1;margin:0 0 14px;">Klik langkah dari kolom kiri secara berurutan (Langkah 1 → ${correctSteps.length}) untuk memindahkannya ke urutan kanan.</p>
          <div class="proc-grid">
            <div>
              <h4 style="font-family:var(--font-pixel);font-size:10px;color:var(--realm-accent);margin:0 0 8px;">PILIHAN LANGKAH (ACAK)</h4>
              ${pool.map((item, i) => `
                <div class="proc-step-item" data-pick="${i}">
                  <span>${item.txt}</span>
                  <span style="color:var(--gold);font-weight:800;">+ Pilih</span>
                </div>
              `).join('') || '<p style="color:#94a3b8;font-size:13px;">Semua langkah sudah dipindahkan ke kanan!</p>'}
            </div>
            <div>
              <h4 style="font-family:var(--font-pixel);font-size:10px;color:#34d399;margin:0 0 8px;">URUTAN KERJAMU</h4>
              ${chosen.map((item, i) => `
                <div class="proc-step-item selected" data-unpick="${i}">
                  <span class="proc-slot-num">#${i + 1}</span>
                  <span style="flex:1;">${item.txt}</span>
                  <span style="color:#fca5a5;font-size:12px;">✕ Batal</span>
                </div>
              `).join('') || '<p style="color:#94a3b8;font-size:13px;">Klik langkah di sebelah kiri...</p>'}
            </div>
          </div>
          <div class="mt-16" style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="pixel-btn btn-gold" id="btnCheckProc" ${chosen.length < correctSteps.length ? 'disabled' : ''}>✔ Periksa Urutan</button>
            <button class="pixel-btn btn-dark" id="btnResetProc">↺ Acak Ulang</button>
          </div>
        </div>
      `;

      window.ArenaVFX.mountWorldBackdrop(stage.querySelector('.world-banner-canvas'), world.id, world.realmKey);

      stage.querySelectorAll('[data-pick]').forEach(el => {
        el.onclick = () => {
          window.AudioEngine.playSfx('click');
          const i = Number(el.dataset.pick);
          chosen.push(pool.splice(i, 1)[0]);
          render();
        };
      });

      stage.querySelectorAll('[data-unpick]').forEach(el => {
        el.onclick = () => {
          window.AudioEngine.playSfx('click');
          const i = Number(el.dataset.unpick);
          pool.push(chosen.splice(i, 1)[0]);
          render();
        };
      });

      stage.querySelector('#btnResetProc').onclick = () => {
        window.AudioEngine.playSfx('click');
        pool = correctSteps.map((txt, idx) => ({ txt, idx })).sort(() => Math.random() - 0.5);
        chosen = [];
        render();
      };

      stage.querySelector('#btnCheckProc').onclick = () => {
        let right = 0;
        chosen.forEach((item, i) => { if (item.idx === i) right++; });
        const pct = Math.round((right / correctSteps.length) * 100);
        document.getElementById('playScoreText').textContent = pct;
        if (right >= correctSteps.length - 1) {
          const stars = right === correctSteps.length ? 3 : 2;
          completeLevel(world, lvl, stars, `Urutan tepat ${right}/${correctSteps.length} (${pct}%)!`);
        } else {
          failLevel(world, lvl, `Baru ${right}/${correctSteps.length} langkah berada di posisi yang benar. Tinjau kembali alur prosedurnya!`);
        }
      };
    }

    render();
  }

  // ===== MODE 3: LEVEL MATERI (BELAJAR INTERAKTIF) =====
  function runStudyMode(stage, world, lvl) {
    const bab = window.BUKU_CHAPTERS.find(b => b.id === lvl.babId);
    let answered = false;

    stage.innerHTML = `
      ${renderWorldLocationBanner(world, 'Ruang Baca & Observatorium Alat Laboratorium Medik')}
      <div class="pixel-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h3 style="font-family:var(--font-pixel);font-size:12px;color:#34d399;margin:0;">📖 RUANG BELAJAR ISTANA</h3>
          <button class="pixel-btn btn-emerald btn-sm" id="btnOpenFullBab">📚 Lihat Bab Lengkap &amp; Video</button>
        </div>
        <div class="buku-callout">
          <strong>Intisari Wajib Dikuasai:</strong>
          <ul style="margin:6px 0 0 18px;padding:0;">
            ${lvl.studyNotes.map(n => `<li style="margin-bottom:6px;">${n}</li>`).join('')}
          </ul>
        </div>
        ${bab ? `
          <div class="diagram-canvas-box mt-12">
            ${window.Sprites.instrumentDiagram(bab.id)}
            <p style="font-size:12.5px;color:#93c5fd;margin:6px 0 0;">Diagram skematis instrumen — klik "Lihat Bab Lengkap & Video" untuk inspeksi interaktif setiap bagian.</p>
          </div>
        ` : ''}

        <div class="pixel-panel mt-16" style="background:rgba(15,23,42,0.85);">
          <h4 style="font-family:var(--font-pixel);font-size:10.5px;color:var(--gold);margin:0 0 10px;">✨ CEK PEMAHAMAN UNTUK MENYELESAIKAN LEVEL</h4>
          <div class="quiz-question" style="font-size:15.5px;">${lvl.checkQuestion.q}</div>
          <div class="quiz-options">
            ${lvl.checkQuestion.opts.map((opt, idx) => `<button class="pixel-btn quiz-opt-btn" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join('')}
          </div>
          <div id="studyFeedback"></div>
        </div>
      </div>
    `;

    window.ArenaVFX.mountWorldBackdrop(stage.querySelector('.world-banner-canvas'), world.id, world.realmKey);

    stage.querySelector('#btnOpenFullBab').onclick = () => {
      window.AudioEngine.playSfx('click');
      activeBukuBabId = lvl.babId;
      activeBukuTab = 'materi';
      showScreen('buku');
    };

    const opts = stage.querySelectorAll('.quiz-opt-btn');
    opts.forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        const idx = Number(btn.dataset.opt);
        const ok = idx === lvl.checkQuestion.ans;
        opts.forEach(b => (b.disabled = true));
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) opts[lvl.checkQuestion.ans].classList.add('correct');
        answered = true;
        window.AudioEngine.playSfx(ok ? 'coin' : 'hurt');
        document.getElementById('playScoreText').textContent = ok ? '100' : '60';
        stage.querySelector('#studyFeedback').innerHTML = `
          <div class="quiz-explain">
            <strong>${ok ? '✅ Bagus sekali!' : '💡 Catatan Belajar:'}</strong> ${lvl.checkQuestion.explain}
            <div class="mt-12">
              <button class="pixel-btn btn-gold btn-sm" id="btnFinishStudy">✔ Selesaikan Level Materi</button>
            </div>
          </div>
        `;
        stage.querySelector('#btnFinishStudy').onclick = () => {
          completeLevel(world, lvl, ok ? 3 : 2, ok ? 'Materi dikuasai sempurna!' : 'Materi dipelajari dengan catatan perbaikan.');
        };
      };
    });
  }

  // ===== MODE 4: SIMULATOR ALAT DALAM GAME =====
  function runSimulatorMode(stage, world, lvl) {
    let integrity = 3;
    stage.innerHTML = `
      ${renderWorldLocationBanner(world, 'Meja Praktikum 3D — Operasikan Instrumen Sesuai SOP!')}
      <div class="pixel-panel mb-12" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong style="color:var(--gold-light);">🎯 Misi Uji Laboratorium:</strong> Selesaikan pengoperasian alat dengan hasil SEMPURNA sebelum Integritas Alat habis!
        </div>
        <div id="simIntegrityBadge" style="font-family:var(--font-pixel);font-size:11px;color:#34d399;">Integritas: ❤️❤️❤️ (3/3)</div>
      </div>
      <div id="playSimHost"></div>
    `;

    window.ArenaVFX.mountWorldBackdrop(stage.querySelector('.world-banner-canvas'), world.id, world.realmKey);

    window.Simulators.renderSimulator(stage.querySelector('#playSimHost'), lvl.simId, (res) => {
      if (res.status === 'ok') {
        document.getElementById('playScoreText').textContent = integrity * 100;
        setTimeout(() => {
          completeLevel(world, lvl, integrity, `Instrumen beroperasi SEMPURNA dengan sisa integritas ${integrity}/3!`);
        }, 650);
      } else {
        integrity--;
        const badge = stage.querySelector('#simIntegrityBadge');
        badge.textContent = `Integritas: ${'❤️'.repeat(Math.max(0, integrity))}${'🖤'.repeat(3 - Math.max(0, integrity))} (${Math.max(0, integrity)}/3)`;
        badge.style.color = integrity <= 1 ? '#f87171' : '#fde047';
        if (integrity <= 0) {
          setTimeout(() => {
            failLevel(world, lvl, `Integritas alat habis! (${res.headline}: ${res.msg})`);
          }, 700);
        }
      }
    });
  }

  // ===== MODE 5: QUIZ CEPAT (TIMED) =====
  function runSpeedQuizMode(stage, world, lvl) {
    let qIdx = 0;
    let correct = 0;
    let score = 0;
    const qs = lvl.questions;
    const maxTime = lvl.timePerQ || 20;

    function renderQ() {
      if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
      if (qIdx >= qs.length) {
        if (correct >= Math.ceil(qs.length * 0.7)) {
          const stars = correct === qs.length ? 3 : correct >= qs.length - 1 ? 2 : 1;
          completeLevel(world, lvl, stars, `Quiz Cepat selesai! Benar: ${correct}/${qs.length} | Skor: ${score}`);
        } else {
          failLevel(world, lvl, `Baru benar ${correct}/${qs.length}. Target minimal ${Math.ceil(qs.length * 0.7)} benar!`);
        }
        return;
      }

      let timeLeft = maxTime;
      const q = qs[qIdx];

      stage.innerHTML = `
        ${renderWorldLocationBanner(world, 'Tantangan Berkejaran dengan Waktu Istana Nutcracker!')}
        <div class="pixel-panel quiz-box">
          <div class="quiz-header-row">
            <span class="play-mode-tag">⚡ QUIZ CEPAT ${qIdx + 1}/${qs.length}</span>
            <span class="timer-pill" id="sqTimer">⏱ ${timeLeft} dtk</span>
          </div>
          <div class="quiz-question">${q.q}</div>
          <div class="quiz-options">
            ${q.opts.map((opt, idx) => `<button class="pixel-btn quiz-opt-btn" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join('')}
          </div>
          <div id="sqFeedback"></div>
        </div>
      `;

      window.ArenaVFX.mountWorldBackdrop(stage.querySelector('.world-banner-canvas'), world.id, world.realmKey);

      const opts = stage.querySelectorAll('.quiz-opt-btn');

      function lockAnswer(pickedIdx, timedOut = false) {
        if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
        opts.forEach(b => (b.disabled = true));
        const ok = !timedOut && pickedIdx === q.ans;
        if (!timedOut && pickedIdx >= 0) opts[pickedIdx].classList.add(ok ? 'correct' : 'wrong');
        opts[q.ans].classList.add('correct');

        if (ok) {
          correct++;
          const bonus = 80 + timeLeft * 5;
          score += bonus;
          window.AudioEngine.playSfx('coin');
        } else {
          window.AudioEngine.playSfx('hurt');
        }
        document.getElementById('playScoreText').textContent = score;
        stage.querySelector('#sqFeedback').innerHTML = `
          <div class="quiz-explain">
            <strong>${timedOut ? '⏱ Waktu Habis!' : ok ? '✅ Tepat & Cepat!' : '❌ Kurang Tepat.'}</strong> ${q.explain}
            <div class="mt-12"><button class="pixel-btn btn-gold btn-sm" id="btnNextSq">Soal Berikutnya →</button></div>
          </div>
        `;
        stage.querySelector('#btnNextSq').onclick = () => {
          window.AudioEngine.playSfx('click');
          qIdx++;
          renderQ();
        };
      }

      opts.forEach(btn => {
        btn.onclick = () => lockAnswer(Number(btn.dataset.opt), false);
      });

      activeTimer = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector('#sqTimer');
        if (tEl) tEl.textContent = `⏱ ${timeLeft} dtk`;
        if (timeLeft <= 0) lockAnswer(-1, true);
      }, 1000);
    }

    renderQ();
  }

  // ===== BUKU ENSIKLOPEDIA INTERAKTIF =====
  function renderBuku() {
    window.VideoPlayer.stop();
    const search = (document.getElementById('bukuSearchInput').value || '').trim().toLowerCase();
    const listEl = document.getElementById('bukuChapterList');

    const filtered = window.BUKU_CHAPTERS.filter(ch => {
      if (!search) return true;
      const hay = (ch.bab + ' ' + ch.title + ' ' + ch.sections.map(s => s.title + ' ' + s.html).join(' ')).toLowerCase();
      return hay.includes(search);
    });

    if (!filtered.some(c => c.id === activeBukuBabId) && filtered.length) {
      activeBukuBabId = filtered[0].id;
    }

    listEl.innerHTML = filtered.map(ch => `
      <button class="buku-chapter-btn ${ch.id === activeBukuBabId ? 'active' : ''}" data-bab="${ch.id}">
        <div style="font-size:10px;color:var(--gold);">${ch.bab}</div>
        <div>${ch.title}</div>
      </button>
    `).join('') || '<p style="font-size:13px;color:#94a3b8;">Tidak ditemukan materi yang cocok.</p>';

    listEl.querySelectorAll('.buku-chapter-btn').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.playSfx('click');
        activeBukuBabId = btn.dataset.bab;
        renderBuku();
      };
    });

    const bab = window.BUKU_CHAPTERS.find(c => c.id === activeBukuBabId) || window.BUKU_CHAPTERS[0];
    document.getElementById('bukuBabBadge').className = `realm-pill ${bab.realmClass}`;
    document.getElementById('bukuBabBadge').textContent = `${bab.bab} • ${bab.realm}`;
    document.getElementById('bukuBabTitle').textContent = bab.title;

    document.querySelectorAll('#bukuTabs button').forEach(b => {
      b.classList.toggle('active', b.dataset.bukutab === activeBukuTab);
      b.onclick = () => {
        window.AudioEngine.playSfx('click');
        activeBukuTab = b.dataset.bukutab;
        renderBuku();
      };
    });

    const area = document.getElementById('bukuContentArea');
    if (activeBukuTab === 'materi') {
      area.innerHTML = bab.sections.map(sec => `
        <div class="buku-section">
          <h3>${sec.title}</h3>
          ${sec.html}
        </div>
      `).join('');
    } else if (activeBukuTab === 'gambar') {
      let activeSpot = bab.hotspots[0]?.id || null;
      function drawDiagramTab() {
        const spot = bab.hotspots.find(h => h.id === activeSpot) || bab.hotspots[0];
        area.innerHTML = `
          <div class="diagram-layout">
            <div class="diagram-canvas-box">
              ${window.Sprites.instrumentDiagram(bab.id, activeSpot)}
              <p style="font-size:12.5px;color:#93c5fd;margin:8px 0 0;">Pilih bagian di sebelah kanan untuk menyorot komponen pada diagram alat!</p>
            </div>
            <div>
              <h4 style="font-family:var(--font-pixel);font-size:10.5px;color:var(--gold);margin:0 0 8px;">🔍 BAGIAN &amp; FUNGSI ALAT</h4>
              ${bab.hotspots.map(h => `
                <button class="hotspot-btn ${h.id === activeSpot ? 'active' : ''}" data-spot="${h.id}">
                  ▸ ${h.label}
                </button>
              `).join('')}
              ${spot ? `<div class="buku-callout mt-12"><strong>${spot.label}:</strong><br/>${spot.desc}</div>` : ''}
            </div>
          </div>
        `;
        area.querySelectorAll('.hotspot-btn').forEach(b => {
          b.onclick = () => {
            window.AudioEngine.playSfx('click');
            activeSpot = b.dataset.spot;
            drawDiagramTab();
          };
        });
      }
      drawDiagramTab();
    } else if (activeBukuTab === 'video') {
      window.VideoPlayer.mount(area, bab.videoScenes);
    } else if (activeBukuTab === 'simulasi') {
      window.Simulators.renderSimulator(area, bab.simId, null);
    }
  }

  // ===== SHOP KOSTUMISASI, POTION & BALA BANTUAN AI =====
  function renderShop() {
    setRealmTheme('sweets');
    const costume = window.SHOP_DATA.costumes.find(c => c.id === save.equippedCostume);
    const audio = window.SHOP_DATA.audio.find(a => a.id === save.equippedAudio);
    const pet = window.SHOP_DATA.pets.find(p => p.id === save.equippedPet);
    const comp = window.SHOP_DATA.companions.find(c => c.id === save.equippedCompanion);

    document.getElementById('shopHeroPreview').innerHTML = `
      ${window.Sprites.hero(save.equippedCostume, 64)}
      ${save.equippedPet !== 'none' ? window.Sprites.pet(save.equippedPet, 34) : ''}
      ${save.equippedCompanion !== 'none' ? window.Sprites.companion(save.equippedCompanion, 48) : ''}
    `;
    document.getElementById('shopEqCostume').textContent = costume?.name || '-';
    document.getElementById('shopEqAudio').textContent = audio?.name || '-';
    document.getElementById('shopEqPet').textContent = pet?.name || '-';
    document.getElementById('shopEqComp').textContent = comp?.name || '-';

    document.querySelectorAll('[data-shoptab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.shoptab === activeShopTab);
      btn.onclick = () => {
        window.AudioEngine.playSfx('click');
        activeShopTab = btn.dataset.shoptab;
        renderShop();
      };
    });

    const grid = document.getElementById('shopGrid');
    const items = window.SHOP_DATA[activeShopTab] || [];

    grid.innerHTML = items.map(item => {
      if (activeShopTab === 'items') {
        const count = save.inventory[item.id] || 0;
        const full = count >= (item.maxStack || 9);
        return `
          <div class="pixel-panel shop-card">
            <div class="shop-item-preview"><div style="font-size:44px;">${item.icon}</div></div>
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            <div style="font-size:12px;color:#34d399;font-weight:800;">Dimiliki di Tas: ${count} / ${item.maxStack || 9}</div>
            <button class="pixel-btn btn-crimson btn-sm" ${full ? 'disabled' : ''} data-buy-item="${item.id}">
              ${full ? '✔ Tas Penuh' : `🪙 Beli 1 (${item.price})`}
            </button>
          </div>
        `;
      }

      const owned = activeShopTab === 'costumes' ? save.unlockedCostumes.includes(item.id)
        : activeShopTab === 'audio' ? save.unlockedAudio.includes(item.id)
        : activeShopTab === 'pets' ? save.unlockedPets.includes(item.id)
        : save.unlockedCompanions.includes(item.id);
      const equipped = activeShopTab === 'costumes' ? save.equippedCostume === item.id
        : activeShopTab === 'audio' ? save.equippedAudio === item.id
        : activeShopTab === 'pets' ? save.equippedPet === item.id
        : save.equippedCompanion === item.id;

      let preview = '';
      let extraInfo = '';
      if (activeShopTab === 'costumes') {
        preview = window.Sprites.hero(item.id, 78);
        const ck = window.COSTUME_SKILLS[item.id];
        if (ck) {
          extraInfo = `
            <div class="costume-skills-preview">
              <div><strong>⚔️ S1:</strong> ${ck.s1.name}</div>
              <div><strong>💥 S2:</strong> ${ck.s2.name} (${ck.s2.cost} MP)</div>
              <div><strong>⚡ S3:</strong> ${ck.s3.name} (${ck.s3.cost} MP)</div>
              <div><strong>🌟 ULT:</strong> ${ck.s4.name} (${ck.s4.cost} MP)</div>
            </div>
          `;
        }
      }
      else if (activeShopTab === 'audio') preview = `<div style="font-size:38px;">🎵</div>`;
      else if (activeShopTab === 'pets') {
        preview = item.id === 'none' ? `<div style="font-size:28px;">🚫</div>` : window.Sprites.pet(item.id, 62);
        const pk = window.PET_SKILLS[item.id];
        if (pk) {
          extraInfo = `
            <div class="costume-skills-preview">
              <div><strong>🐾 Skill 5:</strong> ${pk.name} (${pk.cost} MP)</div>
              <div>${pk.desc}</div>
            </div>
          `;
        }
      }
      else preview = item.id === 'none' ? `<div style="font-size:28px;">🚫</div>` : window.Sprites.companion(item.id, 72);

      return `
        <div class="pixel-panel shop-card ${equipped ? 'equipped' : ''}">
          <div class="shop-item-preview">${preview}</div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          ${extraInfo}
          ${equipped
            ? `<button class="pixel-btn btn-emerald btn-sm" disabled>✔ Sedang Dipakai</button>`
            : owned
              ? `<button class="pixel-btn btn-gold btn-sm" data-equip="${item.id}">✨ Pakai Sekarang</button>`
              : `<button class="pixel-btn btn-royal btn-sm" data-buy="${item.id}">🪙 Beli (${item.price})</button>`
          }
          ${activeShopTab === 'audio' ? `<button class="pixel-btn btn-dark btn-xs" data-preview-audio="${item.id}">▶ Dengar Contoh</button>` : ''}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-buy-item]').forEach(btn => {
      btn.onclick = () => {
        const item = items.find(i => i.id === btn.dataset.buyItem);
        if (!item) return;
        if (save.coins < item.price) {
          window.AudioEngine.playSfx('hurt');
          toast(`Koin Gula kurang! Butuh 🪙 ${item.price} Koin.`, 'error');
          return;
        }
        save.coins -= item.price;
        save.inventory[item.id] = Math.min(item.maxStack || 9, (save.inventory[item.id] || 0) + 1);
        window.AudioEngine.playSfx('potion');
        toast(`Berhasil membeli 1x ${item.name}!`, 'success');
        persist();
        renderShop();
      };
    });

    grid.querySelectorAll('[data-buy]').forEach(btn => {
      btn.onclick = () => {
        const item = items.find(i => i.id === btn.dataset.buy);
        if (!item) return;
        if (save.coins < item.price) {
          window.AudioEngine.playSfx('hurt');
          toast(`Koin Gula kurang! Butuh 🪙 ${item.price} Koin.`, 'error');
          return;
        }
        save.coins -= item.price;
        if (activeShopTab === 'costumes') {
          save.unlockedCostumes.push(item.id);
          save.equippedCostume = item.id;
        } else if (activeShopTab === 'audio') {
          save.unlockedAudio.push(item.id);
          save.equippedAudio = item.id;
          window.AudioEngine.setPack(item.id);
        } else if (activeShopTab === 'pets') {
          save.unlockedPets.push(item.id);
          save.equippedPet = item.id;
        } else {
          save.unlockedCompanions.push(item.id);
          save.equippedCompanion = item.id;
        }
        window.AudioEngine.playSfx('coin');
        toast(`Berhasil membuka & memakai ${item.name}!`, 'success');
        persist();
        renderShop();
      };
    });

    grid.querySelectorAll('[data-equip]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.equip;
        if (activeShopTab === 'costumes') save.equippedCostume = id;
        else if (activeShopTab === 'audio') {
          save.equippedAudio = id;
          window.AudioEngine.setPack(id);
        } else if (activeShopTab === 'pets') save.equippedPet = id;
        else save.equippedCompanion = id;
        window.AudioEngine.playSfx('equip');
        toast('Kostumisasi diperbarui!', 'success');
        persist();
        renderShop();
      };
    });

    grid.querySelectorAll('[data-preview-audio]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.unlock();
        window.AudioEngine.setPack(btn.dataset.previewAudio);
        window.AudioEngine.playSfx('beep');
        toast('Memutar pratinjau musik 8-bit!', 'info');
      };
    });
  }

  // ===== ONLINE CO-OP LOBBY (2 PEMAIN vs 2 MUSUH, 4 TURN RANDOM/RONDE) =====
  function openCoopLobbyModal(preWorldId = 'w1', preLevelId = 'w1-l1') {
    stopTimers();
    const battleOptions = [];
    window.WORLDS.forEach(w => {
      w.levels.filter(l => l.type === 'battle' || l.type === 'boss').forEach(l => {
        battleOptions.push({ worldId: w.id, levelId: l.id, label: `W${w.num}: ${l.title}` });
      });
    });

    const isFileProto = location.protocol === 'file:';

    openModal(`
      <div style="font-size:38px;margin-bottom:6px;">🤝⚔️</div>
      <h2 style="font-family:var(--font-pixel);font-size:14px;color:#7dd3fc;margin:0 0 8px;">MODE CO-OP ONLINE (2 vs 2)</h2>
      <p style="font-size:13.5px;color:#cbd5e1;margin:0 0 10px;">
        Main berdua melawan <strong>2 Musuh</strong> sekaligus! Setiap ronde memiliki <strong>4 giliran acak</strong> (misal: Aku → Musuh → Musuh → Teman).
      </p>
      ${isFileProto ? `
        <div class="buku-callout warn" style="text-align:left;">
          <strong>Catatan Server Co-op:</strong> Kamu membuka halaman lewat <code>file://</code>. Untuk Co-op Online antar tab/perangkat, jalankan <code>server.ps1</code> lalu buka <code>http://localhost:8765/</code>!
        </div>
      ` : ''}
      <div style="text-align:left;margin-bottom:10px;">
        <label style="font-size:12px;font-weight:800;color:var(--gold-light);">Nama Pemainmu:</label>
        <input type="text" id="coopNameInput" class="pixel-input" value="${save.playerName || 'Clara ATLM'}" maxlength="16" />
      </div>
      <div class="coop-lobby-grid">
        <div class="pixel-panel" style="background:rgba(15,23,42,0.85);">
          <h4 style="font-family:var(--font-pixel);font-size:10px;color:var(--gold);margin:0 0 8px;">👑 BUAT ROOM (HOST)</h4>
          <select id="coopLevelSelect" class="sim-select" style="margin-bottom:10px;">
            ${battleOptions.map(o => `<option value="${o.worldId}|${o.levelId}" ${o.levelId === preLevelId ? 'selected' : ''}>${o.label}</option>`).join('')}
          </select>
          <button class="pixel-btn btn-gold btn-sm" id="btnCreateCoopRoom" style="width:100%;">🚀 Buat Room Co-op</button>
        </div>

        <div class="pixel-panel" style="background:rgba(15,23,42,0.85);">
          <h4 style="font-family:var(--font-pixel);font-size:10px;color:#34d399;margin:0 0 8px;">🔗 GABUNG ROOM (TEMAN)</h4>
          <input type="text" id="coopCodeInput" class="pixel-input" placeholder="Masukkan Kode (mis: AB12C)" maxlength="8" style="text-transform:uppercase;" />
          <button class="pixel-btn btn-emerald btn-sm" id="btnJoinCoopRoom" style="width:100%;">🎮 Gabung Sekarang</button>
        </div>
      </div>
      <div id="coopLobbyStatus" class="mt-12"></div>
      <div class="mt-12">
        <button class="pixel-btn btn-dark btn-sm" id="btnCloseCoopModal">Tutup</button>
      </div>
    `);

    document.getElementById('btnCloseCoopModal').onclick = () => {
      stopTimers();
      closeModal();
    };

    document.getElementById('btnCreateCoopRoom').onclick = async () => {
      const pName = (document.getElementById('coopNameInput').value || 'Clara ATLM').trim();
      save.playerName = pName;
      persist();
      const [wId, lId] = document.getElementById('coopLevelSelect').value.split('|');
      const statusEl = document.getElementById('coopLobbyStatus');
      statusEl.innerHTML = `<p style="color:#7dd3fc;">Membuat room di server...</p>`;

      try {
        const res = await fetch('/api/coop/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            playerName: pName,
            worldId: wId,
            levelId: lId,
            state: { hostCostume: save.equippedCostume, hostPet: save.equippedPet }
          })
        });
        if (!res.ok) throw new Error('Gagal membuat room');
        const room = await res.json();
        window.AudioEngine.playSfx('coin');
        statusEl.innerHTML = `
          <div class="pixel-panel" style="border-color:#38bdf8;">
            <div style="font-size:13px;color:#e2e8f0;">Bagikan kode ini ke temanmu untuk bergabung:</div>
            <div class="coop-room-code">${room.code}</div>
            <div id="coopWaitMsg" style="font-size:13px;color:#fde047;">⏳ Menunggu Pemain 2 bergabung...</div>
          </div>
        `;

        coopPollTimer = setInterval(async () => {
          try {
            const pRes = await fetch(`/api/coop/state?code=${encodeURIComponent(room.code)}`);
            if (!pRes.ok) return;
            const latest = await pRes.json();
            if (latest.guestName) {
              clearInterval(coopPollTimer);
              coopPollTimer = null;
              const world = window.WORLDS.find(w => w.id === wId);
              const lvl = world.levels.find(l => l.id === lId);
              closeModal();
              toast(`${latest.guestName} bergabung! Memulai pertarungan 2v2!`, 'success');
              startLevel(world, lvl, {
                code: room.code,
                role: 'host',
                hostName: pName,
                guestName: latest.guestName,
                hostCostume: save.equippedCostume,
                hostPet: save.equippedPet,
                guestCostume: latest.guestCostume || latest.state?.guestCostume || 'clara',
                guestPet: latest.guestPet || latest.state?.guestPet || 'none'
              });
            }
          } catch {
            // ignore poll blip
          }
        }, 1100);
      } catch {
        statusEl.innerHTML = `<div class="buku-callout warn">Server Co-op belum aktif! Jalankan <code>server.ps1</code> dan buka lewat <code>http://localhost:8765/</code>.</div>`;
      }
    };

    document.getElementById('btnJoinCoopRoom').onclick = async () => {
      const pName = (document.getElementById('coopNameInput').value || 'Rekan ATLM').trim();
      save.playerName = pName;
      persist();
      const code = (document.getElementById('coopCodeInput').value || '').trim().toUpperCase();
      const statusEl = document.getElementById('coopLobbyStatus');
      if (!code) {
        statusEl.innerHTML = `<p style="color:#f87171;">Masukkan kode room terlebih dahulu!</p>`;
        return;
      }
      try {
        const res = await fetch('/api/coop/join', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, playerName: pName, guestCostume: save.equippedCostume, guestPet: save.equippedPet })
        });
        if (!res.ok) {
          statusEl.innerHTML = `<p style="color:#f87171;">Room <strong>${code}</strong> tidak ditemukan!</p>`;
          return;
        }
        const room = await res.json();
        const world = window.WORLDS.find(w => w.id === room.worldId);
        const lvl = world.levels.find(l => l.id === room.levelId);
        window.AudioEngine.playSfx('win');
        closeModal();
        toast(`Berhasil bergabung ke room ${code}!`, 'success');
        startLevel(world, lvl, {
          code: room.code,
          role: 'guest',
          hostName: room.hostName,
          guestName: pName,
          hostCostume: room.state?.hostCostume || 'atlm',
          hostPet: room.state?.hostPet || 'none',
          guestCostume: save.equippedCostume,
          guestPet: save.equippedPet
        });
      } catch {
        statusEl.innerHTML = `<div class="buku-callout warn">Tidak dapat terhubung ke server Co-op! Pastikan game dibuka via <code>http://localhost:8765/</code>.</div>`;
      }
    };
  }

  // ===== MODALS & THE END =====
  function openModal(html) {
    document.getElementById('modalBox').innerHTML = html;
    document.getElementById('modalOverlay').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
  }

  function showEndingModal() {
    setRealmTheme('flowers');
    window.AudioEngine.playSfx('win');
    const totalStars = Object.values(save.completed).reduce((a, b) => a + b, 0);
    openModal(`
      <div style="font-size:48px;margin-bottom:8px;">👑🎆🏰</div>
      <h2 style="font-family:var(--font-pixel);font-size:16px;color:var(--gold);line-height:1.5;margin:0 0 10px;">
        THE END — PENOBATAN MASTER ATLM EMPAT ALAM!
      </h2>
      <div style="display:flex;justify-content:center;margin:10px 0;">
        ${window.Sprites.hero(save.equippedCostume, 96)}
      </div>
      <p style="font-size:14.5px;line-height:1.65;color:#e2e8f0;">
        Selamat! Kamu telah menaklukkan seluruh <strong>7 Dunia Instrumentasi Laboratorium Medik</strong> dari <em>Land of Snow</em> hingga <em>The Fourth Realm</em>: Fotometer/Spektrofotometer, ISE, Hematology Analyzer, Mikrotom &amp; Tissue Processor, PCR, Elektroforesis, serta ELISA &amp; Kromatografi (HPLC/GC)!
      </p>
      <div class="buku-callout">
        <strong>Sertifikat Kelulusan Petualang ATLM:</strong><br/>
        ⭐ Total Bintang: <strong>${totalStars}</strong> | 🗝️ Kunci Emas: <strong>${save.keys}</strong> | 🪙 Koin Gula: <strong>${save.coins}</strong>
      </div>
      <div class="mt-16" style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <button class="pixel-btn btn-gold" id="endCloseBtn">🏠 Kembali ke Istana</button>
        <button class="pixel-btn btn-royal" id="endShopBtn">🛍️ Belanja Hadiah di Shop</button>
      </div>
    `);
    document.getElementById('endCloseBtn').onclick = () => { closeModal(); showScreen('hub'); };
    document.getElementById('endShopBtn').onclick = () => { closeModal(); showScreen('shop'); };
  }

  // ===== INITIALIZE EVENT LISTENERS =====
  function init() {
    initParticles();
    window.addEventListener('resize', initParticles);
    requestAnimationFrame(animateBg);

    window.AudioEngine.setPack(save.equippedAudio);
    renderTitlePreview();
    updateHud();

    document.getElementById('btnStartGame').onclick = () => {
      window.AudioEngine.unlock();
      window.AudioEngine.playSfx('win');
      showScreen('hub');
    };

    document.getElementById('btnOpenBukuFromTitle').onclick = () => {
      window.AudioEngine.unlock();
      window.AudioEngine.playSfx('click');
      showScreen('buku');
    };

    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => {
        window.AudioEngine.unlock();
        window.AudioEngine.playSfx('click');
        showScreen(el.dataset.nav);
      });
    });

    document.getElementById('btnOpenCoopHud').onclick = () => {
      window.AudioEngine.unlock();
      window.AudioEngine.playSfx('click');
      openCoopLobbyModal(activeWorldId, `${activeWorldId}-l1`);
    };

    document.getElementById('btnToggleAudio').onclick = () => {
      const next = !window.AudioEngine.isEnabled();
      window.AudioEngine.setEnabled(next);
      document.getElementById('btnToggleAudio').textContent = next ? '🔊' : '🔇';
      toast(next ? 'Musik & SFX 8-Bit Aktif' : 'Audio Dimatikan', 'info');
    };

    document.getElementById('btnBackToWorlds').onclick = () => {
      window.AudioEngine.playSfx('click');
      showScreen('worlds');
    };

    document.getElementById('btnExitLevel').onclick = () => {
      window.AudioEngine.playSfx('click');
      showScreen('levels');
    };

    document.getElementById('bukuSearchInput').addEventListener('input', renderBuku);

    document.getElementById('btnShowEndingPreview').onclick = showEndingModal;

    document.getElementById('btnResetProgress').onclick = () => {
      openModal(`
        <h3 style="font-family:var(--font-pixel);font-size:13px;color:#f87171;">⚠️ RESET PROGRES?</h3>
        <p style="font-size:14px;color:#e2e8f0;">Semua bintang, kunci, dan item shop yang sudah dibuka akan kembali ke awal.</p>
        <div class="mt-16" style="display:flex;justify-content:center;gap:10px;">
          <button class="pixel-btn btn-danger" id="confirmResetYes">Ya, Reset</button>
          <button class="pixel-btn btn-dark" id="confirmResetNo">Batal</button>
        </div>
      `);
      document.getElementById('confirmResetNo').onclick = closeModal;
      document.getElementById('confirmResetYes').onclick = () => {
        save = structuredClone(DEFAULT_SAVE);
        window.AudioEngine.setPack(save.equippedAudio);
        persist();
        closeModal();
        renderHub();
        toast('Progres berhasil direset.', 'info');
      };
    };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
