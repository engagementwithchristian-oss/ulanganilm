// Interactive Canvas Animated Video Explainer for Buku ("Penjelasan dengan Video")
window.VideoPlayer = (() => {
  let rafId = null;

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function mount(container, scenes) {
    stop();
    if (!scenes || !scenes.length) {
      container.innerHTML = '<div class="buku-callout">Belum ada animasi untuk bab ini.</div>';
      return;
    }

    let sceneIdx = 0;
    let playing = true;
    let tick = 0;

    container.innerHTML = `
      <div class="video-player-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <span style="font-family:var(--font-pixel);font-size:10px;color:var(--gold);" id="vpTitle"></span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;" id="vpSceneTabs"></div>
        </div>
        <canvas id="vpCanvas" class="video-screen" width="760" height="310"></canvas>
        <div class="video-controls">
          <button class="pixel-btn btn-gold btn-sm" id="vpPlayPause">⏸ Jeda</button>
          <button class="pixel-btn btn-dark btn-sm" id="vpRestart">⏮ Ulang</button>
          <div style="flex:1;min-width:140px;">
            <div class="pixel-bar"><div class="pixel-bar-fill fill-gold" id="vpProgress" style="width:0%"></div></div>
          </div>
          <span style="font-family:var(--font-pixel);font-size:9px;color:#cbd5e1;" id="vpCounter">1 / ${scenes.length}</span>
        </div>
        <div class="video-caption-box" id="vpCaption"></div>
      </div>
    `;

    const canvas = container.querySelector('#vpCanvas');
    const ctx = canvas.getContext('2d');
    const titleEl = container.querySelector('#vpTitle');
    const captionEl = container.querySelector('#vpCaption');
    const progressEl = container.querySelector('#vpProgress');
    const counterEl = container.querySelector('#vpCounter');
    const tabsEl = container.querySelector('#vpSceneTabs');
    const btnPP = container.querySelector('#vpPlayPause');

    function updateMeta() {
      const s = scenes[sceneIdx];
      titleEl.textContent = `🎬 ${s.title}`;
      captionEl.innerHTML = `<strong>Narasi Animasi:</strong> ${s.caption}`;
      counterEl.textContent = `Adegan ${sceneIdx + 1} / ${scenes.length}`;
      tabsEl.innerHTML = scenes.map((sc, i) => `
        <button class="pixel-btn btn-xs ${i === sceneIdx ? 'btn-royal active' : 'btn-dark'}" data-sc="${i}">Babak ${i + 1}</button>
      `).join('');
      tabsEl.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          window.AudioEngine.playSfx('click');
          sceneIdx = Number(b.dataset.sc);
          tick = 0;
          updateMeta();
        });
      });
    }

    btnPP.addEventListener('click', () => {
      playing = !playing;
      btnPP.textContent = playing ? '⏸ Jeda' : '▶ Putar';
      window.AudioEngine.playSfx('click');
    });

    container.querySelector('#vpRestart').addEventListener('click', () => {
      tick = 0;
      playing = true;
      btnPP.textContent = '⏸ Jeda';
      window.AudioEngine.playSfx('beep');
    });

    function drawFrame() {
      const s = scenes[sceneIdx];
      const W = canvas.width;
      const H = canvas.height;
      ctx.fillStyle = '#090e1c';
      ctx.fillRect(0, 0, W, H);

      // Subtle grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      const t = tick * 0.04;
      const m = s.mode;

      if (m === 'lambert_beer' || m === 'photometer_flow' || m === 'spec20_zero') {
        // Light beam through cuvette
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(40, 110, 80, 90);
        ctx.fillStyle = '#111'; ctx.font = 'bold 13px monospace'; ctx.fillText('LAMPU', 58, 160);
        // Polychromatic beam
        ctx.fillStyle = 'rgba(253, 224, 71, 0.7)';
        ctx.fillRect(120, 145, 90, 20);
        // Monochromator prism
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(210, 100); ctx.lineTo(270, 155); ctx.lineTo(210, 210); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.fillText('λ', 225, 160);
        // Selected beam I0
        ctx.fillStyle = '#34d399';
        ctx.fillRect(270, 148, 100, 14);
        ctx.fillStyle = '#a7f3d0'; ctx.fillText('I₀ (100%)', 280, 136);
        // Cuvette
        const conc = (Math.sin(t) + 1) * 0.5;
        ctx.fillStyle = `rgba(16, 185, 129, ${0.25 + conc * 0.65})`;
        ctx.fillRect(370, 95, 70, 125);
        ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 3; ctx.strokeRect(370, 95, 70, 125);
        ctx.fillStyle = '#fff'; ctx.fillText('Kuvet (b)', 374, 85);
        // Photon particles
        for (let i = 0; i < 6; i++) {
          const px = 125 + ((tick * 4 + i * 95) % 440);
          ctx.fillStyle = px > 440 ? '#6ee7b7' : '#fde047';
          ctx.fillRect(px, 152 + Math.sin(t + i) * 3, 8, 6);
        }
        // Transmitted beam I
        const outH = Math.max(4, 14 * (1 - conc * 0.65));
        ctx.fillStyle = '#34d399';
        ctx.fillRect(440, 155 - outH / 2, 120, outH);
        ctx.fillStyle = '#fde68a'; ctx.fillText(`I = ${Math.round((1 - conc * 0.65) * 100)}%T`, 455, 136);
        // Detector
        ctx.fillStyle = '#7c3aed';
        ctx.fillRect(560, 110, 145, 90);
        ctx.fillStyle = '#fff'; ctx.fillText('DETEKTOR', 595, 145);
        const absVal = (-Math.log10(Math.max(0.1, 1 - conc * 0.65))).toFixed(3);
        ctx.fillStyle = '#fde047'; ctx.fillText(`A = ${absVal}`, 595, 175);
      } else if (m.startsWith('pcr_')) {
        const phase = Math.floor((tick % 240) / 80); // 0=Denat 95, 1=Anneal 55, 2=Ext 72
        const temps = ['95°C DENATURATION', '56°C ANNEALING', '72°C EXTENSION'];
        const cols = ['#ef4444', '#38bdf8', '#10b981'];
        ctx.fillStyle = cols[phase];
        ctx.font = 'bold 18px monospace';
        ctx.fillText(`SIKLUS THERMAL CYCLER: ${temps[phase]}`, 185, 42);
        const sep = phase === 0 ? 48 : phase === 1 ? 52 : 34;
        // Top DNA strand
        ctx.fillStyle = '#fde047';
        ctx.fillRect(140, 130 - sep / 2, 480, 12);
        // Bottom DNA strand
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(140, 175 + sep / 2, 480, 12);
        if (phase === 1 || phase === 2) {
          // Primers
          ctx.fillStyle = '#f472b6';
          ctx.fillRect(160, 145 - sep / 2, 70, 10);
          ctx.fillRect(530, 162 + sep / 2, 70, 10);
        }
        if (phase === 2) {
          // Taq Polymerase extending new strands
          const extLen = ((tick % 80) / 80) * 360;
          ctx.fillStyle = '#34d399';
          ctx.fillRect(230, 145 - sep / 2, extLen, 10);
          ctx.fillRect(530 - extLen, 162 + sep / 2, extLen, 10);
          ctx.fillStyle = '#fff'; ctx.fillText('Taq Pol + dNTP', 230 + extLen - 40, 122);
        }
        ctx.fillStyle = '#cbd5e1'; ctx.font = '13px monospace';
        ctx.fillText('Pasangan Basa Komplementer: A—T  |  G—C   (Produk berlipat 2ⁿ tiap siklus)', 120, 275);
      } else if (m.startsWith('hematology_')) {
        // Aperture impedance
        ctx.fillStyle = '#1e293b'; ctx.fillRect(80, 70, 600, 160);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(350, 70, 60, 55); ctx.fillRect(350, 185, 60, 45);
        ctx.fillStyle = '#fde047'; ctx.fillText('ELEKTRODA (+)', 210, 60); ctx.fillText('ELEKTRODA (-)', 450, 60);
        ctx.fillStyle = '#bae6fd'; ctx.fillText('APERTURE', 348, 250);
        for (let i = 0; i < 4; i++) {
          const cx = 100 + ((tick * 3 + i * 145) % 560);
          const isWbc = i === 2;
          ctx.fillStyle = isWbc ? '#e2e8f0' : '#ef4444';
          ctx.beginPath(); ctx.arc(cx, 155, isWbc ? 16 : 10, 0, Math.PI * 2); ctx.fill();
        }
        // Pulse graph
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 80; x < 680; x += 8) {
          const pulse = (Math.abs(((x - tick * 3) % 145)) < 12) ? -32 : 0;
          if (x === 80) ctx.moveTo(x, 285 + pulse);
          else ctx.lineTo(x, 285 + pulse);
        }
        ctx.stroke();
      } else if (m.startsWith('electro_')) {
        // Gel electrophoresis chamber
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(90, 55, 580, 200);
        ctx.fillStyle = '#111'; ctx.fillRect(95, 60, 30, 190); // Black cathode
        ctx.fillStyle = '#dc2626'; ctx.fillRect(635, 60, 30, 190); // Red anode
        ctx.fillStyle = '#fff'; ctx.font = 'bold 12px monospace';
        ctx.fillText('(-) KATODE', 75, 45); ctx.fillText('(+) ANODE', 610, 45);
        // Wells & bands moving right
        const prog = (tick % 180) / 180;
        for (let row = 0; row < 4; row++) {
          const y = 90 + row * 40;
          ctx.fillStyle = '#0f172a'; ctx.fillRect(145, y, 14, 24);
          // Fast small band & slow large band
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(165 + prog * 180, y + 4, 8, 16);
          ctx.fillStyle = '#34d399'; ctx.fillRect(165 + prog * 340, y + 4, 8, 16);
          ctx.fillStyle = '#f472b6'; ctx.fillRect(165 + prog * 420, y + 4, 6, 16);
        }
        ctx.fillStyle = '#fde047'; ctx.fillText('DNA (-) bermigrasi ke Anode Merah (+) • Batas Mini-Sub: Maks 150 VDC / 10 W', 110, 282);
      } else if (m.startsWith('elisa_')) {
        // 96-well color plate simulation
        ctx.fillStyle = '#1e293b'; ctx.fillRect(140, 55, 480, 195);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 13px monospace';
        ctx.fillText('MICROPLATE 96-WELL (Substrat TMB dibaca 450 nm / Ref 630 nm)', 140, 40);
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 8; c++) {
            const x = 175 + c * 54;
            const y = 85 + r * 42;
            const active = ((tick >> 4) % 8) >= c;
            ctx.fillStyle = !active ? '#334155' : (r === 0 ? '#94a3b8' : c > 4 ? '#facc15' : '#fde047');
            ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
          }
        }
        ctx.fillStyle = '#a7f3d0'; ctx.fillText('Cuci PBS Tween-20 0,05% membuang konjugat bebas → sinyal spesifik akurat!', 115, 280);
      } else if (m.startsWith('chrom_')) {
        // Chromatogram peaks
        ctx.fillStyle = '#0f172a'; ctx.fillRect(70, 45, 620, 200);
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(95, 60); ctx.lineTo(95, 225); ctx.lineTo(665, 225); ctx.stroke();
        ctx.fillStyle = '#cbd5e1'; ctx.font = '12px monospace';
        ctx.fillText('Respons Detektor', 20, 140); ctx.fillText('Waktu Retensi (tR)', 320, 248);
        ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 3;
        ctx.beginPath();
        const limit = Math.min(560, (tick * 4) % 600);
        for (let x = 0; x <= limit; x += 4) {
          const p1 = 90 * Math.exp(-Math.pow((x - 160) / 18, 2));
          const p2 = 135 * Math.exp(-Math.pow((x - 310) / 22, 2));
          const p3 = 75 * Math.exp(-Math.pow((x - 450) / 26, 2));
          const py = 222 - p1 - p2 - p3;
          if (x === 0) ctx.moveTo(95 + x, py);
          else ctx.lineTo(95 + x, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.fillText(m === 'chrom_gc' ? 'GC: Gas Pembawa (He) + Oven Kolom Terprogram' : 'HPLC Vanquish: Pompa + Kolom + Detektor UV/Vis', 175, 282);
      } else if (m.startsWith('tissue_') || m === 'microtome_cut') {
        const stages = ['1. Fiksasi\n(Formalin 10%)', '2. Dehidrasi\n(Etanol 70-100%)', '3. Clearing\n(Xylol)', '4. Impregnasi\n(Parafin 58°C)', '5. Mikrotom\n(3–5 µm)'];
        const active = Math.floor((tick % 250) / 50);
        stages.forEach((st, i) => {
          const x = 35 + i * 142;
          ctx.fillStyle = i === active ? '#10b981' : '#1e293b';
          ctx.fillRect(x, 90, 126, 95);
          ctx.strokeStyle = i === active ? '#fde047' : '#475569';
          ctx.lineWidth = 2.5; ctx.strokeRect(x, 90, 126, 95);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 11px monospace';
          st.split('\n').forEach((line, li) => ctx.fillText(line, x + 10, 130 + li * 20));
        });
        ctx.fillStyle = '#a7f3d0'; ctx.font = '13px monospace';
        ctx.fillText('Air tidak campur parafin → harus berurutan hingga irisan pita 3–5 µm mulus!', 95, 250);
      } else if (m.startsWith('ise_')) {
        ctx.fillStyle = '#0c4a6e'; ctx.fillRect(140, 70, 480, 160);
        ctx.fillStyle = '#f472b6'; ctx.fillRect(365, 70, 26, 160); // Selective membrane
        ctx.fillStyle = '#fff'; ctx.font = 'bold 13px monospace';
        ctx.fillText('SAMPEL (Na⁺, K⁺, Cl⁻)', 165, 60);
        ctx.fillText('MEMBRAN', 345, 250);
        ctx.fillText('REFERENCE / VOLTMETER (mV)', 415, 60);
        for (let i = 0; i < 6; i++) {
          const ix = 160 + ((tick * 2 + i * 35) % 200);
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(ix, 100 + i * 20, 8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#bae6fd'; ctx.fillText('Beda potensial (mV) → Konsentrasi mmol/L (Jangan gosok membran PVC!)', 110, 282);
      } else {
        // Generic flow / accuracy-precision
        ctx.fillStyle = '#1e293b'; ctx.fillRect(60, 80, 180, 110);
        ctx.fillStyle = '#065f46'; ctx.fillRect(290, 80, 180, 110);
        ctx.fillStyle = '#6d28d9'; ctx.fillRect(520, 80, 180, 110);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 13px monospace';
        ctx.fillText('1. PRA-ANALITIK', 90, 130); ctx.fillText('2. ANALITIK (QC)', 315, 130); ctx.fillText('3. PASCA-ANALITIK', 540, 130);
        const dotX = 60 + ((tick * 5) % 640);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(dotX, 220, 10, 0, Math.PI * 2); ctx.fill();
      }

      if (playing) {
        tick++;
        const pct = ((tick % 240) / 240) * 100;
        progressEl.style.width = `${pct}%`;
      }
      rafId = requestAnimationFrame(drawFrame);
    }

    updateMeta();
    drawFrame();
  }

  return { mount, stop };
})();
