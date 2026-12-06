// 8-Bit Comic & Visual Story Cutscene Engine (Intro & Outro for Every Level)
window.Cutscenes = (() => {
  let typingTimer = null;
  let animRaf = null;

  function cleanup() {
    if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
    if (animRaf) { cancelAnimationFrame(animRaf); animRaf = null; }
  }

  const REALM_NPCS = {
    snow: { name: 'Ratu Salju Prisma', sprite: 'prism', bg: 'linear-gradient(180deg,#0c2d48,#071426)' },
    sweets: { name: 'Peri Gula Hematologi', sprite: 'clot', bg: 'linear-gradient(180deg,#4a0e36,#1f081a)' },
    flowers: { name: 'Penjaga Taman Histomolekuler', sprite: 'wax', bg: 'linear-gradient(180deg,#064e3b,#061c15)' },
    fourth: { name: 'Bayangan Alkemis Keempat', sprite: 'alchemist', bg: 'linear-gradient(180deg,#3b0764,#110524)' }
  };

  function buildLevelStory(world, lvl, phase, extraContext = {}) {
    const npc = REALM_NPCS[world.realmKey] || REALM_NPCS.snow;
    const isBoss = lvl.type === 'boss';

    if (phase === 'intro') {
      if (isBoss) {
        return [
          {
            panelTitle: `BABAK PEMBUKA • ${world.realm.toUpperCase()}`,
            speaker: world.bossName,
            side: 'right',
            sprite: lvl.enemySprite,
            isBoss: true,
            sceneType: world.realmKey,
            text: `Beraninya kau melangkah ke tahtaku, wahai ATLM muda! Aku adalah ${world.bossName}. Tanpa penguasaan penuh atas ${world.name}, Kunci Emas takkan pernah kuserahkan!`
          },
          {
            panelTitle: 'TEKAD PAHLAWAN NUTCRACKER',
            speaker: 'Clara ATLM',
            side: 'left',
            sprite: 'hero',
            sceneType: world.realmKey,
            text: `Kebenaran di balik setiap sampel takkan bisa disembunyikan! Dengan ilmu dari Kitab Instrumentasi dan ketelitian prosedur, aku siap menghadapi ${world.bossName}!`
          }
        ];
      }

      if (lvl.type === 'simulator') {
        return [
          {
            panelTitle: `MISI MEJA LAB 3D • WORLD ${world.num}`,
            speaker: npc.name,
            side: 'right',
            sprite: npc.sprite,
            sceneType: world.realmKey,
            text: `Di hadapanmu berdiri instrumen ${world.name} yang nyata! Putar alatnya, nyalakan tombolnya, masukkan bahan dengan urutan tepat — satu langkah ceroboh bisa merusak alat atau mengacaukan hasil!`
          },
          {
            panelTitle: 'SIAP BERAKSI',
            speaker: 'Clara ATLM',
            side: 'left',
            sprite: 'hero',
            sceneType: world.realmKey,
            text: `Dimengerti! Aku akan memeriksa kelengkapan bahan, kalibrasi, serta keamanan alat sebelum menekankan tombol jalankan!`
          }
        ];
      }

      if (lvl.type === 'study') {
        return [
          {
            panelTitle: `PERPUSTAKAAN CAHAYA • ${world.name}`,
            speaker: npc.name,
            side: 'right',
            sprite: npc.sprite,
            sceneType: world.realmKey,
            text: `Sebelum melangkah lebih jauh ke jantung ${world.realm}, berhentilah sejenak di Ruang Materi. Rahasia prinsip kerja dan spesifikasi alat tertulis di gulungan ini.`
          },
          {
            panelTitle: 'CATATAN ATLM',
            speaker: 'Clara ATLM',
            side: 'left',
            sprite: 'hero',
            sceneType: world.realmKey,
            text: `Aku tidak hanya menghafal tombol — aku harus memahami mengapa proses ini bekerja dan apa yang bisa mengganggunya!`
          }
        ];
      }

      if (lvl.type === 'procedure') {
        return [
          {
            panelTitle: `TANTANGAN PROSEDUR • ${world.name}`,
            speaker: 'Jam Mekanik Istana',
            side: 'right',
            sprite: npc.sprite,
            sceneType: world.realmKey,
            text: `Roda gigi prosedur teracak oleh sihir gelap! Susun kembali langkah kerja ${world.name} dari awal hingga akhir agar gerbang kembali terbuka.`
          },
          {
            panelTitle: 'FOKUS!',
            speaker: 'Clara ATLM',
            side: 'left',
            sprite: 'hero',
            sceneType: world.realmKey,
            text: `Pra-analitik, analitik, hingga pasca-pakai harus berurutan! Mari kita susun langkah demi langkah.`
          }
        ];
      }

      // Battle or SpeedQuiz
      const foe = lvl.enemyName || npc.name;
      return [
        {
          panelTitle: `PERTEMUAN DI ${world.realm.toUpperCase()}`,
          speaker: foe,
          side: 'right',
          sprite: lvl.enemySprite || npc.sprite,
          sceneType: world.realmKey,
          text: lvl.type === 'speedquiz'
            ? `Waktu terus berdetak seperti jam Nutcracker! Jawab tantangan mutu dan interferensi ${world.name} sebelum pasir waktu habis!`
            : `Halt! Aku ${foe}! Tunjukkan bahwa kau benar-benar paham prinsip ${world.name} sebelum melewati gerbang ini!`
        },
        {
          panelTitle: 'SERANGAN ILMU PENGETAHUAN',
          speaker: 'Clara ATLM',
          side: 'left',
          sprite: 'hero',
          sceneType: world.realmKey,
          text: `Kunci Emas pengetahuanku sudah siap! Setiap jawaban tepat akan mematahkan sihir kaburmu!`
        }
      ];
    }

    // OUTRO STORY
    if (isBoss) {
      return [
        {
          panelTitle: `KEMENANGAN BESAR • WORLD ${world.num} BEBAS!`,
          speaker: world.bossName,
          side: 'right',
          sprite: lvl.enemySprite,
          isBoss: true,
          sceneType: world.realmKey,
          text: `Mustahil... Seluruh prosedur dan prinsip ${world.name} kau kuasai tanpa celah! Terimalah Kunci Emas ini, gerbang menuju alam berikutnya kini terbuka untukmu.`
        },
        {
          panelTitle: 'CAHAYA KEMBALI BERSINAR',
          speaker: 'Clara ATLM',
          side: 'left',
          sprite: 'hero',
          sceneType: world.realmKey,
          text: world.id === 'w7'
            ? `Ketujuh Kunci Emas telah bersatu! Kabut gelap di Fourth Realm sirna — seluruh Negeri Empat Alam Instrumentasi Medik kini pulih!`
            : `Satu Kunci Emas lagi berhasil direbut! Perjalanan menuju dunia berikutnya menanti!`
        }
      ];
    }

    return [
      {
        panelTitle: `MISI BERHASIL • ${lvl.title}`,
        speaker: 'Clara ATLM',
        side: 'left',
        sprite: 'hero',
        sceneType: world.realmKey,
        text: extraContext.outroLine || `Luar biasa! Tantangan ${lvl.modeTag} di ${world.name} berhasil diselesaikan (${extraContext.summary || 'Target tercapai'}). Mari kumpulkan Koin Gula dan lanjut ke tahap berikutnya!`
      }
    ];
  }

  function play(container, frames, equippedCostume, equippedPet, onDone) {
    cleanup();
    let idx = 0;

    function drawComicCanvas(canvas, sceneType, frameIdx) {
      const c = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;
      let t = 0;
      function loop() {
        c.clearRect(0, 0, W, H);
        // Comic sky gradient
        const grad = c.createLinearGradient(0, 0, 0, H);
        if (sceneType === 'snow') { grad.addColorStop(0, '#0c2d48'); grad.addColorStop(1, '#09192f'); }
        else if (sceneType === 'sweets') { grad.addColorStop(0, '#500b38'); grad.addColorStop(1, '#24081d'); }
        else if (sceneType === 'flowers') { grad.addColorStop(0, '#064e3b'); grad.addColorStop(1, '#051f18'); }
        else { grad.addColorStop(0, '#3b0764'); grad.addColorStop(1, '#140624'); }
        c.fillStyle = grad;
        c.fillRect(0, 0, W, H);

        // Halftone / pixel stars & particles
        for (let i = 0; i < 24; i++) {
          const px = ((i * 73 + t * (1 + (i % 3))) % W);
          const py = ((i * 41 + t * 0.6) % (H - 35));
          c.fillStyle = sceneType === 'snow' ? '#bae6fd' : sceneType === 'sweets' ? '#f9a8d4' : sceneType === 'flowers' ? '#6ee7b7' : '#c084fc';
          c.fillRect(Math.floor(px), Math.floor(py), 3, 3);
        }

        // Fairytale castle floor & golden moon
        c.fillStyle = 'rgba(253, 224, 71, 0.22)';
        c.beginPath(); c.arc(W - 75, 48, 28 + Math.sin(t * 0.05) * 2, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(0,0,0,0.45)';
        c.fillRect(0, H - 28, W, 28);
        c.fillStyle = '#d4af37';
        c.fillRect(0, H - 30, W, 3);

        t++;
        animRaf = requestAnimationFrame(loop);
      }
      loop();
    }

    function renderFrame() {
      cleanup();
      const f = frames[idx];
      const spriteHtml = f.sprite === 'hero'
        ? `${window.Sprites.hero(equippedCostume, 96)}${equippedPet !== 'none' ? window.Sprites.pet(equippedPet, 42) : ''}`
        : window.Sprites.enemy(f.sprite, !!f.isBoss, 96);

      container.innerHTML = `
        <div class="comic-stage pixel-panel-gold">
          <div class="comic-header">
            <span class="play-mode-tag">🎬 CERITA &amp; KOMIK PETUALANGAN</span>
            <span style="font-family:var(--font-pixel);font-size:9.5px;color:var(--gold-light);">${f.panelTitle} (${idx + 1}/${frames.length})</span>
          </div>

          <div class="comic-viewport">
            <canvas id="comicBgCanvas" width="680" height="190"></canvas>
            <div class="comic-actors ${f.side === 'left' ? 'align-left' : 'align-right'}">
              <div class="anim-bob comic-sprite-wrap">${spriteHtml}</div>
            </div>
          </div>

          <div class="comic-dialog-box">
            <div class="comic-speaker">${f.speaker}</div>
            <div class="comic-text" id="comicTypeText"></div>
          </div>

          <div class="comic-actions">
            <button class="pixel-btn btn-dark btn-sm" id="comicSkipBtn">⏭ Lewati Cerita</button>
            <button class="pixel-btn btn-gold" id="comicNextBtn">${idx + 1 < frames.length ? 'Lanjut ▶' : '🚀 Mulai / Lanjutkan!'}</button>
          </div>
        </div>
      `;

      drawComicCanvas(container.querySelector('#comicBgCanvas'), f.sceneType, idx);

      const textEl = container.querySelector('#comicTypeText');
      let charPos = 0;
      const fullText = f.text;
      typingTimer = setInterval(() => {
        charPos += 2;
        textEl.textContent = fullText.slice(0, charPos);
        if (charPos % 6 === 0) window.AudioEngine.playSfx('click');
        if (charPos >= fullText.length) {
          clearInterval(typingTimer);
          typingTimer = null;
        }
      }, 22);

      container.querySelector('#comicSkipBtn').onclick = () => {
        cleanup();
        window.AudioEngine.playSfx('click');
        onDone();
      };

      container.querySelector('#comicNextBtn').onclick = () => {
        if (typingTimer) {
          clearInterval(typingTimer);
          typingTimer = null;
          textEl.textContent = fullText;
          return;
        }
        window.AudioEngine.playSfx('click');
        if (idx + 1 < frames.length) {
          idx++;
          renderFrame();
        } else {
          cleanup();
          onDone();
        }
      };
    }

    renderFrame();
  }

  return { buildLevelStory, play, cleanup };
})();
