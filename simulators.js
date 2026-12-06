// Interactive 3D Orbitable Lab Instruments & Real Workbench Materials
// Users drag to rotate 3D models, click 3D parts/buttons, load Bahan A/B/C, adjust knobs/sliders, and observe real or broken results!
window.Simulators = (() => {
  let activeRaf = null;

  function stop3D() {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
  }

  // ===== LIGHTWEIGHT 3D SOFTWARE ENGINE (ZERO EXTERNAL DEPS) =====
  function create3DScene(canvas, getBoxesFn, onHitClick) {
    const ctx = canvas.getContext('2d');
    let yaw = -0.55;
    let pitch = 0.42;
    let zoom = 1.05;
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let hoverTarget = null;
    let hitZones = [];
    let tick = 0;

    function project(x, y, z) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const ry = y * cp - rz * sp;
      const rz2 = y * sp + rz * cp;
      const dist = 520;
      const scale = (dist / (dist + rz2)) * zoom;
      return {
        sx: canvas.width / 2 + rx * scale,
        sy: canvas.height / 2 + ry * scale,
        depth: rz2,
        scale
      };
    }

    function shadeColor(hex, factor) {
      const clean = hex.replace('#', '');
      const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
      let r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
      let g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
      let b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
      return `rgb(${r},${g},${b})`;
    }

    function drawBox(b) {
      const hx = b.w / 2, hy = b.h / 2, hz = b.d / 2;
      const cx = b.x, cy = b.y, cz = b.z;
      const verts = [
        [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz]
      ].map(v => project(v[0], v[1], v[2]));

      const faces = [
        { idx: [0, 1, 2, 3], shade: 1.0 },   // front
        { idx: [5, 4, 7, 6], shade: 0.72 },  // back
        { idx: [4, 0, 3, 7], shade: 0.84 },  // left
        { idx: [1, 5, 6, 2], shade: 0.88 },  // right
        { idx: [4, 5, 1, 0], shade: 1.16 },  // top
        { idx: [3, 2, 6, 7], shade: 0.62 }   // bottom
      ];

      const outFaces = [];
      faces.forEach(f => {
        const pts = f.idx.map(i => verts[i]);
        // Backface cull using 2D cross product
        const ax = pts[1].sx - pts[0].sx, ay = pts[1].sy - pts[0].sy;
        const bx = pts[2].sx - pts[0].sx, by = pts[2].sy - pts[0].sy;
        if (ax * by - ay * bx < 0) return;
        const avgD = pts.reduce((s, p) => s + p.depth, 0) / 4;
        outFaces.push({ pts, avgD, shade: f.shade, box: b });
      });
      return outFaces;
    }

    function renderFrame() {
      tick++;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Lab room grid backdrop
      const grad = ctx.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * 0.7);
      grad.addColorStop(0, '#172542');
      grad.addColorStop(1, '#070b15');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const { boxes, particles, statusText } = getBoxesFn(tick);
      let allFaces = [];
      boxes.forEach(b => {
        allFaces = allFaces.concat(drawBox(b));
      });
      allFaces.sort((a, b) => b.avgD - a.avgD);

      hitZones = [];
      allFaces.forEach(f => {
        const isHovered = hoverTarget && f.box.hitId && hoverTarget === f.box.hitId;
        ctx.beginPath();
        f.pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
        ctx.closePath();
        ctx.fillStyle = shadeColor(f.box.color, isHovered ? f.shade * 1.25 : f.shade);
        if (f.box.alpha !== undefined) ctx.globalAlpha = f.box.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = isHovered ? '#fde047' : (f.box.stroke || 'rgba(15,23,42,0.7)');
        ctx.lineWidth = isHovered ? 2.4 : 1;
        ctx.stroke();

        if (f.box.hitId) {
          const xs = f.pts.map(p => p.sx), ys = f.pts.map(p => p.sy);
          hitZones.push({
            id: f.box.hitId,
            label: f.box.label || f.box.hitId,
            minX: Math.min(...xs), maxX: Math.max(...xs),
            minY: Math.min(...ys), maxY: Math.max(...ys),
            depth: f.avgD
          });
        }
      });

      // Draw 3D floating labels for key interactive parts
      boxes.forEach(b => {
        if (!b.tag) return;
        const p = project(b.x, b.y - b.h / 2 - 12, b.z);
        ctx.font = 'bold 10px monospace';
        const tw = ctx.measureText(b.tag).width + 10;
        ctx.fillStyle = hoverTarget === b.hitId ? 'rgba(246,201,69,0.92)' : 'rgba(9,13,24,0.82)';
        ctx.fillRect(p.sx - tw / 2, p.sy - 9, tw, 16);
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 1;
        ctx.strokeRect(p.sx - tw / 2, p.sy - 9, tw, 16);
        ctx.fillStyle = hoverTarget === b.hitId ? '#111' : '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText(b.tag, p.sx, p.sy + 3);
      });

      // Particles (smoke, sparks, bubbles, laser beam)
      if (particles) {
        particles.forEach(pt => {
          const p = project(pt.x, pt.y, pt.z);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, pt.r * p.scale, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // HUD overlay inside 3D canvas
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(10, 10, 290, 24);
      ctx.fillStyle = '#93c5fd';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('🖱️ Seret untuk putar 3D • Klik komponen', 18, 26);

      if (hoverTarget) {
        const hz = hitZones.find(h => h.id === hoverTarget);
        if (hz) {
          ctx.fillStyle = 'rgba(246,201,69,0.95)';
          ctx.fillRect(10, H - 34, Math.min(W - 20, hz.label.length * 8 + 26), 24);
          ctx.fillStyle = '#111';
          ctx.font = 'bold 11.5px monospace';
          ctx.fillText(`👆 Klik 3D: ${hz.label}`, 18, H - 18);
        }
      } else if (statusText) {
        ctx.fillStyle = 'rgba(9,14,26,0.82)';
        ctx.fillRect(10, H - 34, W - 20, 24);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(statusText, 18, H - 18);
      }

      activeRaf = requestAnimationFrame(renderFrame);
    }

    function getCanvasPos(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * canvas.width,
        y: ((e.clientY - r.top) / r.height) * canvas.height
      };
    }

    canvas.addEventListener('pointerdown', e => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', e => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
        yaw += dx * 0.012;
        pitch = Math.max(-0.9, Math.min(1.15, pitch + dy * 0.01));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        const pos = getCanvasPos(e);
        const matches = hitZones.filter(h => pos.x >= h.minX && pos.x <= h.maxX && pos.y >= h.minY && pos.y <= h.maxY);
        matches.sort((a, b) => a.depth - b.depth);
        hoverTarget = matches[0]?.id || null;
        canvas.style.cursor = hoverTarget ? 'pointer' : 'grab';
      }
    });

    canvas.addEventListener('pointerup', e => {
      if (!moved) {
        const pos = getCanvasPos(e);
        const matches = hitZones.filter(h => pos.x >= h.minX && pos.x <= h.maxX && pos.y >= h.minY && pos.y <= h.maxY);
        matches.sort((a, b) => a.depth - b.depth);
        if (matches[0] && onHitClick) onHitClick(matches[0].id);
      }
      dragging = false;
    });

    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      zoom = Math.max(0.68, Math.min(1.55, zoom - e.deltaY * 0.0008));
    }, { passive: false });

    renderFrame();
    return {
      setView: (y, p, z = 1.05) => { yaw = y; pitch = p; zoom = z; },
      zoomBy: (dz) => { zoom = Math.max(0.68, Math.min(1.55, zoom + dz)); }
    };
  }

  // ===== 8 INTERACTIVE 3D INSTRUMENTS WITH REAL MATERIALS & CONTROLS =====
  function getInstrumentDef(simId) {
    // 1. FOTOMETER & SPEKTROFOTOMETER
    if (simId === 'fotometer') {
      return {
        name: 'Spektrofotometer & Fotometer 3D (Spectronic 20)',
        goal: 'Nyalakan alat → Warm-Up → Pilih Lampu & Kuvet sesuai λ (UV 340nm pakai Quartz + H₂; Visible 500nm pakai Kaca + Tungsten) → Atur 0%T & Blanko 100%T → Masukkan Sampel → Baca & Rawat Selang!',
        initState: () => ({
          power: false, warmed: false, preWashed: false, lidOpen: false,
          lamp: 'tungsten', wl: 500, zeroed: false, blanked: false,
          cuvette: null, sampleLoaded: null, dirtyCuvette: false,
          postCleaned: false, tubeReleased: false,
          broken: false, reading: null, log: ['[MEJA LAB] Alat mati. Nyalakan sakelar Power pada bodi 3D atau panel!']
        }),
        materials: [
          { id: 'aquadest', label: '💧 Aquadest (Cuci Awal)', action: (s) => {
            if (!s.power) return warn(s, 'Nyalakan alat terlebih dahulu!');
            s.preWashed = true; return ok(s, 'Selang aspirator dicuci aquadest 10× hingga bersih.');
          }},
          { id: 'cuv_glass', label: '🧪 Kuvet Kaca (Visible)', action: (s) => {
            s.cuvette = 'glass'; s.dirtyCuvette = false; return ok(s, 'Kuvet Kaca dipasang bersih di tangan.');
          }},
          { id: 'cuv_quartz', label: '💎 Kuvet Quartz (UV)', action: (s) => {
            s.cuvette = 'quartz'; s.dirtyCuvette = false; return ok(s, 'Kuvet Quartz dipasang bersih (tembus UV).');
          }},
          { id: 'blanko', label: '🥛 Larutan Blanko', action: (s) => {
            if (!s.power) return warn(s, 'Nyalakan alat dahulu!');
            if (!s.lidOpen) return warn(s, 'Buka dulu tutup ruang sampel (klik tutup pada model 3D)!', );
            if (!s.cuvette) return warn(s, 'Pilih jenis kuvet dulu (Kaca atau Quartz)!');
            s.sampleLoaded = 'blanko'; return ok(s, 'Kuvet berisi Blanko masuk ke ruang sampel! Tutup lid lalu tekan [Set 100%T].');
          }},
          { id: 'samp_uv', label: '🧬 Sampel Protein UV (340nm)', action: (s) => {
            if (!s.power) return warn(s, 'Nyalakan alat dahulu!');
            if (!s.lidOpen) return warn(s, 'Buka tutup ruang sampel pada model 3D!');
            if (!s.cuvette) return warn(s, 'Pilih kuvet dulu (Quartz untuk UV)!');
            s.sampleLoaded = 'uv_protein'; return ok(s, 'Sampel Protein UV dimasukkan! Tutup lid lalu tekan [BACA SAMPEL].');
          }},
          { id: 'samp_vis', label: '🩸 Sampel Glukosa Merah (500nm)', action: (s) => {
            if (!s.power) return warn(s, 'Nyalakan alat dahulu!');
            if (!s.lidOpen) return warn(s, 'Buka tutup ruang sampel pada model 3D!');
            if (!s.cuvette) return warn(s, 'Pilih kuvet dulu!');
            s.sampleLoaded = 'vis_glucose'; return ok(s, 'Sampel Glukosa Merah dimasukkan! Tutup lid lalu tekan [BACA SAMPEL].');
          }},
          { id: 'touch_dirty', label: '🖐️ Pegang Sisi Optik Kuvet (Kotor)', action: (s) => {
            s.dirtyCuvette = true; return warn(s, 'Ada sidik jari & gelembung pada kuvet! Hasil pembacaan nanti bisa terganggu!');
          }},
          { id: 'disinf', label: '🧴 Disinfektan 10% + Bilas + Lepas Selang', action: (s) => {
            if (!s.power) return warn(s, 'Nyalakan alat untuk membilas pompa peristaltik.');
            s.postCleaned = true; s.tubeReleased = true; return ok(s, 'Jalur dibilas disinfektan 10%, aquadest, dan selang peristaltik dikembalikan ke posisi aman!');
          }}
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ Power: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm ${s.warmed ? 'btn-emerald' : 'btn-dark'}" data-act="warmup">🔥 Warm-Up 15 mnt</button>
            <button class="pixel-btn btn-sm btn-cyan" data-act="lid">${s.lidOpen ? '📂 Tutup Lid' : '📁 Buka Lid'}</button>
            <button class="pixel-btn btn-sm btn-royal" data-act="lamp">💡 Lampu: ${s.lamp === 'h2' ? 'H₂ (UV)' : 'Tungsten (Vis)'}</button>
          </div>
          <div class="ctrl-row mt-8">
            <label style="font-size:12px;color:#fde68a;font-weight:800;">🎚️ Panjang Gelombang (λ): <span id="wlRead">${s.wl} nm</span></label>
            <input type="range" min="240" max="700" step="10" value="${s.wl}" id="ctrlWl" style="width:100%;" />
          </div>
          <div class="ctrl-row mt-8">
            <button class="pixel-btn btn-sm btn-dark" data-act="zero">0️⃣ Set 0%T (Kosong)</button>
            <button class="pixel-btn btn-sm btn-dark" data-act="set100">💯 Set 100%T (Blanko)</button>
            <button class="pixel-btn btn-sm btn-gold" data-act="read">▶ BACA SAMPEL</button>
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; log(s, s.power ? 'Power ON. Lampu menyala.' : 'Power OFF.'); refresh(); };
          root.querySelector('[data-act="warmup"]').onclick = () => {
            if (!s.power) return warnRefresh(s, 'Nyalakan Power dulu!', refresh);
            s.warmed = true; ok(s, 'Warm-up 15 menit selesai. Emisi lampu stabil.'); refresh();
          };
          root.querySelector('[data-act="lid"]').onclick = () => { s.lidOpen = !s.lidOpen; log(s, s.lidOpen ? 'Tutup ruang kuvet dibuka.' : 'Tutup ruang kuvet ditutup rapat.'); refresh(); };
          root.querySelector('[data-act="lamp"]').onclick = () => { s.lamp = s.lamp === 'tungsten' ? 'h2' : 'tungsten'; log(s, `Lampu diganti ke ${s.lamp === 'h2' ? 'Gas H₂ (UV)' : 'Tungsten (Visible)'}.`); refresh(); };
          root.querySelector('#ctrlWl').oninput = (e) => { s.wl = Number(e.target.value); s.blanked = false; root.querySelector('#wlRead').textContent = `${s.wl} nm`; };
          root.querySelector('[data-act="zero"]').onclick = () => {
            if (!s.power || s.lidOpen || s.sampleLoaded) return warnRefresh(s, 'Untuk 0%T: Power harus ON, ruang sampel KOSONG, dan tutup TERTUTUP!', refresh);
            s.zeroed = true; ok(s, 'Zero 0%T berhasil dikalibrasi!'); refresh();
          };
          root.querySelector('[data-act="set100"]').onclick = () => {
            if (!s.power || s.lidOpen || s.sampleLoaded !== 'blanko') return warnRefresh(s, 'Untuk 100%T: Masukkan Larutan Blanko & tutup lid!', refresh);
            s.blanked = true; ok(s, `100%T (Blanko) pada ${s.wl} nm terkalibrasi!`); refresh();
          };
          root.querySelector('[data-act="read"]').onclick = () => evaluateFinal();
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power') { s.power = !s.power; log(s, s.power ? 'Power ON!' : 'Power OFF.'); }
          if (hitId === 'lid') { s.lidOpen = !s.lidOpen; log(s, s.lidOpen ? 'Tutup ruang kuvet dibuka!' : 'Tutup ruang kuvet ditutup!'); }
          if (hitId === 'lamp') { s.lamp = s.lamp === 'tungsten' ? 'h2' : 'tungsten'; log(s, `Sumber lampu diganti: ${s.lamp}`); }
          if (hitId === 'read') { evaluateFinal(); return; }
          if (hitId === 'pump') { s.postCleaned = true; s.tubeReleased = true; ok(s, 'Selang peristaltik dibilas & dikembalikan!'); }
          refresh();
        },
        evaluate(s) {
          if (!s.power) return { status: 'imperfect', headline: '⚠️ ALAT BELUM DINYALAKAN', msg: 'Tekan tombol Power ON terlebih dahulu!' };
          if (s.lidOpen) return { status: 'imperfect', headline: '⚠️ TUTUP SAMPEL MASIH TERBUKA!', msg: 'Cahaya ruangan masuk ke detektor! Tutup lid ruang kuvet sebelum membaca.' };
          if (!s.sampleLoaded || s.sampleLoaded === 'blanko') return { status: 'imperfect', headline: '⚠️ BELUM ADA SAMPEL UJI', msg: 'Masukkan Sampel Protein UV atau Sampel Glukosa Merah ke ruang kuvet!' };
          if (!s.preWashed && !s.postCleaned) {
            s.broken = true;
            return { status: 'broken', headline: '💥 ALAT RUSAK / SELANG ASPIRATOR MAMPET!', msg: 'Kamu mengabaikan pencucian awal aquadest dan perawatan selang peristaltik! Sisa reagen mengering & menyumbat jalur.' };
          }
          if (s.sampleLoaded === 'uv_protein') {
            if (s.wl >= 400) return { status: 'imperfect', headline: '⚠️ PANJANG GELOMBANG SALAH!', msg: `Protein UV butuh λ < 400 nm (340 nm), bukan ${s.wl} nm!` };
            if (s.cuvette !== 'quartz') return { status: 'imperfect', headline: '⚠️ SERAPAN UV TERTUTUP KUVET KACA!', msg: 'Kuvet kaca biasa menyerap sinar UV! Ganti ke Kuvet Quartz.' };
            if (s.lamp !== 'h2') return { status: 'imperfect', headline: '⚠️ LAMPU SALAH UNTUK UV!', msg: 'Gunakan Lampu Gas H₂/Merkuri untuk daerah UV, bukan Tungsten.' };
          } else if (s.sampleLoaded === 'vis_glucose') {
            if (s.wl < 450 || s.wl > 550) return { status: 'imperfect', headline: '⚠️ λ TIDAK SESUAI WARNA MERAH!', msg: 'Larutan merah menyerap warna hijau (~500 nm, filter hijau 450–549 nm).' };
            if (s.lamp !== 'tungsten') return { status: 'imperfect', headline: '⚠️ GUNAKAN LAMPU TUNGSTEN!', msg: 'Area sinar tampak (Visible) menggunakan lampu Tungsten.' };
          }
          if (!s.warmed || !s.zeroed || !s.blanked || s.dirtyCuvette) {
            return { status: 'imperfect', headline: '⚠️ HASIL KURANG SEMPURNA (DRIFT/NOISE)!', msg: 'Pastikan Warm-up 15 mnt, Set 0%T, Set Blanko 100%T, dan kuvet bebas sidik jari/gelembung!' };
          }
          if (!s.postCleaned) {
            return { status: 'imperfect', headline: '⚠️ PEMBACAAN BAIK, TAPI LUPA CUCI PASCA-PAKAI!', msg: 'Hasil terbaca valid, namun klik bahan Disinfektan 10% + Bilas + Lepas Selang agar alat tidak rusak!' };
          }
          return { status: 'ok', headline: '✅ PENGUKURAN SPEKTROFOTOMETER SEMPURNA!', msg: `λ = ${s.wl} nm | A = 0,485 (%T = 32,7%) | Kuvet ${s.cuvette}, Blanko terkoreksi, & selang peristaltik terawat!` };
        },
        render3D(s, tick) {
          const boxes = [
            // Workbench
            { x: 0, y: 70, z: 0, w: 300, h: 14, d: 200, color: '#1e293b' },
            // Main body
            { x: -10, y: 20, z: 0, w: 210, h: 86, d: 130, color: '#334155', stroke: '#64748b' },
            // Top slanted panel
            { x: -45, y: -28, z: 25, w: 110, h: 18, d: 65, color: '#0f172a', stroke: '#38bdf8', tag: 'Display %T/A' },
            // Power switch
            { x: 75, y: 15, z: 68, w: 22, h: 18, d: 10, color: s.power ? '#10b981' : '#ef4444', hitId: 'power', label: 'Sakelar Power ON/OFF', tag: s.power ? 'ON' : 'OFF' },
            // Lamp housing
            { x: -85, y: 10, z: -20, w: 45, h: 45, d: 45, color: s.power ? (s.lamp === 'h2' ? '#a855f7' : '#f59e0b') : '#475569', hitId: 'lamp', label: 'Ganti Lampu (Tungsten / H₂)', tag: s.lamp === 'h2' ? 'Lampu H₂' : 'Tungsten' },
            // Sample compartment
            { x: 15, y: 0, z: -15, w: 56, h: 52, d: 56, color: '#0f172a', stroke: '#94a3b8' },
            // Lid
            { x: 15, y: s.lidOpen ? -48 : -26, z: s.lidOpen ? -48 : -15, w: 60, h: 10, d: 60, color: '#475569', hitId: 'lid', label: 'Buka/Tutup Ruang Sampel', tag: 'Lid Kuvet' },
            // Read button on chassis
            { x: 25, y: 15, z: 68, w: 38, h: 18, d: 10, color: '#f6c945', hitId: 'read', label: 'BACA SAMPEL', tag: 'BACA' },
            // Peristaltic pump side unit
            { x: 120, y: 34, z: 10, w: 44, h: 56, d: 50, color: s.tubeReleased ? '#0ea5e9' : '#64748b', hitId: 'pump', label: 'Pompa Peristaltik & Selang', tag: 'Pompa' }
          ];
          if (s.cuvette) {
            boxes.push({
              x: 15, y: -2, z: -15, w: 18, h: 38, d: 18,
              color: s.sampleLoaded === 'vis_glucose' ? '#ef4444' : s.sampleLoaded === 'uv_protein' ? '#38bdf8' : s.sampleLoaded === 'blanko' ? '#e2e8f0' : '#94a3b8',
              alpha: 0.85, tag: s.cuvette === 'quartz' ? 'Quartz' : 'Kaca'
            });
          }
          const particles = [];
          if (s.power && !s.lidOpen) {
            for (let i = 0; i < 5; i++) {
              particles.push({ x: -60 + ((tick * 3 + i * 25) % 100), y: 10, z: -15, r: 3.5, color: s.lamp === 'h2' ? '#c084fc' : '#fde047' });
            }
          }
          if (s.broken) {
            for (let i = 0; i < 8; i++) {
              particles.push({ x: 110 + Math.sin(tick * 0.1 + i) * 14, y: -((tick * 2 + i * 18) % 90), z: 10, r: 6, color: i % 2 ? '#ef4444' : '#94a3b8' });
            }
          }
          return { boxes, particles, statusText: `Power:${s.power ? 'ON' : 'OFF'} | λ:${s.wl}nm | Kuvet:${s.cuvette || '-'} | Sampel:${s.sampleLoaded || 'Kosong'}` };
        }
      };
    }

    // 2. ISE ANALYZER
    if (simId === 'ise') {
      return {
        name: 'Ion Selective Electrode (ISE) Analyzer 3D',
        goal: 'Pasang SnapPak → Nyalakan & Conditioning → Kalibrasi → Jalankan QC ISEtrol → Pilih Mode & Aspirasi Sampel tanpa gelembung & JANGAN menggosok membran PVC!',
        initState: () => ({
          power: false, snappak: false, conditioned: false, calibrated: false, qced: false,
          mode: 'serum', sampleLoaded: null, bubble: false, broken: false,
          log: ['[MEJA LAB] ISE Analyzer siap. Periksa ISE SnapPak & nyalakan alat.']
        }),
        materials: [
          { id: 'snappak', label: '📦 Pasang ISE SnapPak', action: (s) => { s.snappak = true; return ok(s, 'ISE SnapPak terpasang pada slot reagen.'); } },
          { id: 'cond_sol', label: '🧴 Conditioning Solution', action: (s) => {
            if (!s.power || !s.snappak) return warn(s, 'Nyalakan alat & pasang SnapPak dahulu!');
            s.conditioned = true; return ok(s, 'Membran selektif ter-conditioning stabil.');
          }},
          { id: 'isetrol', label: '🧪 Bahan Kontrol ISEtrol', action: (s) => {
            if (!s.calibrated) return warn(s, 'Lakukan Kalibrasi dahulu sebelum QC!');
            s.qced = true; return ok(s, 'QC ISEtrol PASS! (Na⁺/K⁺/Cl⁻/Ca²⁺ dalam rentang).');
          }},
          { id: 'serum_ok', label: '🩸 Serum Jernih (Tanpa Gelembung)', action: (s) => { s.sampleLoaded = 'serum'; s.bubble = false; return ok(s, 'Serum jernih siap diaspirasi ke Sample Port.'); } },
          { id: 'serum_bubble', label: '🫧 Serum Ada Gelembung Udara', action: (s) => { s.sampleLoaded = 'serum'; s.bubble = true; return warn(s, 'Ada gelembung udara di ujung sampel!'); } },
          { id: 'rub_pvc', label: '🧻 Gosok Membran PVC dgn Tisu', action: (s) => {
            s.broken = true;
            return { type: 'err', msg: '💥 MEMBRAN PVC RUSAK TERGORES! Jangan pernah menggosok/memoles membran PVC!' };
          }}
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ Power: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm ${s.calibrated ? 'btn-emerald' : 'btn-royal'}" data-act="cal">⚖️ Kalibrasi</button>
            <button class="pixel-btn btn-sm btn-cyan" data-act="mode">Mode: ${s.mode.toUpperCase()}</button>
            <button class="pixel-btn btn-sm btn-gold" data-act="run">▶ ASPIRASI &amp; UKUR</button>
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; log(s, s.power ? 'ISE Power ON.' : 'ISE Power OFF.'); refresh(); };
          root.querySelector('[data-act="cal"]').onclick = () => {
            if (!s.power || !s.snappak || !s.conditioned) return warnRefresh(s, 'Pastikan Power ON, SnapPak terpasang, & Conditioning selesai!', refresh);
            s.calibrated = true; ok(s, 'Kalibrasi 2-titik berhasil (Slope normal)!'); refresh();
          };
          root.querySelector('[data-act="mode"]').onclick = () => {
            const modes = ['serum', 'whole_blood', 'urine'];
            s.mode = modes[(modes.indexOf(s.mode) + 1) % modes.length];
            log(s, `Mode pemeriksaan diubah ke: ${s.mode.toUpperCase()}`);
            refresh();
          };
          root.querySelector('[data-act="run"]').onclick = () => evaluateFinal();
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power') s.power = !s.power;
          if (hitId === 'snappak') { s.snappak = true; ok(s, 'ISE SnapPak dimasukkan!'); }
          if (hitId === 'membrane') { log(s, 'Membran PVC selektif ion — JANGAN digosok! Gunakan Conditioning Solution.'); }
          if (hitId === 'port') evaluateFinal();
          refresh();
        },
        evaluate(s) {
          if (s.broken) return { status: 'broken', headline: '💥 MEMBRAN PVC RUSAK PARAH!', msg: 'Permukaan membran PVC tergores karena digosok! Reset/ganti elektroda.' };
          if (!s.power || !s.snappak) return { status: 'imperfect', headline: '⚠️ ALAT / REAGEN BELUM SIAP', msg: 'Nyalakan alat dan pasang ISE SnapPak terlebih dahulu.' };
          if (!s.conditioned || !s.calibrated || !s.qced) return { status: 'imperfect', headline: '⚠️ HASIL TIDAK VALID (BELUM CAL/QC)', msg: 'Urutan wajib: Conditioning → Kalibrasi → QC ISEtrol sebelum mengukur sampel pasien!' };
          if (!s.sampleLoaded) return { status: 'imperfect', headline: '⚠️ BELUM ADA SAMPEL', msg: 'Pilih sampel di meja kerja lalu klik Aspirasi & Ukur!' };
          if (s.bubble) return { status: 'imperfect', headline: '⚠️ PEMBACAAN DRIFT (GELEMBUNG)!', msg: 'Gelembung udara memutus kontak cairan dengan membran & reference electrode!' };
          if (s.mode !== 'serum') return { status: 'imperfect', headline: '⚠️ MODE SAMPEL SALAH!', msg: 'Sampel adalah Serum; ubah Mode ke SERUM (S)!' };
          return { status: 'ok', headline: '✅ HASIL ISE AKURAT!', msg: 'Na⁺: 141 mmol/L | K⁺: 4,3 mmol/L | Cl⁻: 103 mmol/L | Ca²⁺: 1,24 mmol/L (QC PASS).' };
        },
        render3D(s, tick) {
          const boxes = [
            { x: 0, y: 72, z: 0, w: 290, h: 14, d: 190, color: '#0f172a' },
            { x: 0, y: 12, z: 0, w: 180, h: 105, d: 120, color: '#1e3a5f', stroke: '#38bdf8' },
            { x: -35, y: -15, z: 62, w: 80, h: 36, d: 8, color: s.power ? '#064e3b' : '#111827', tag: s.power ? 'LCD mV' : 'OFF' },
            { x: 55, y: 20, z: 62, w: 28, h: 28, d: 12, color: '#f6c945', hitId: 'port', label: 'Sample Port (Aspirasi)', tag: 'Port' },
            { x: -65, y: 30, z: 62, w: 20, h: 18, d: 8, color: s.power ? '#10b981' : '#ef4444', hitId: 'power', label: 'Tombol Power' },
            { x: 75, y: 15, z: -15, w: 46, h: 72, d: 52, color: s.snappak ? '#10b981' : '#475569', hitId: 'snappak', label: 'Slot ISE SnapPak', tag: s.snappak ? 'SnapPak' : 'Kosong' },
            { x: 0, y: -42, z: -10, w: 72, h: 14, d: 44, color: s.broken ? '#ef4444' : '#f472b6', hitId: 'membrane', label: 'Blok Elektroda & Membran PVC', tag: 'Membran' }
          ];
          const particles = s.broken ? Array.from({ length: 8 }, (_, i) => ({ x: Math.sin(tick * 0.1 + i) * 18, y: -45 - ((tick * 2 + i * 15) % 60), z: 0, r: 5, color: '#ef4444' })) : [];
          return { boxes, particles, statusText: `Power:${s.power ? 'ON' : 'OFF'} | SnapPak:${s.snappak ? 'OK' : 'Kosong'} | Cal:${s.calibrated ? 'OK' : '-'} | QC:${s.qced ? 'PASS' : '-'}` };
        }
      };
    }

    // 3. HEMATOLOGY ANALYZER
    if (simId === 'hematology') {
      return {
        name: 'Hematology Analyzer 3D (Horiba)',
        goal: 'Cek UPS & Limbah → Nyalakan tombol ON belakang → Washing Awal → QC 3 Level → Homogenisasi lembut darah EDTA → Aspirasi → Shut Down Harian!',
        initState: () => ({
          ups: false, power: false, washed: false, qc3: false,
          sampleType: null, mixedGentle: false, shutdownDone: false,
          broken: false, runDone: false,
          log: ['[MEJA LAB] Hematology Analyzer mati. Pastikan UPS & selang limbah lalu nyalakan ON di panel belakang!']
        }),
        materials: [
          { id: 'qc_ctrl', label: '🧪 Kontrol 3 Level (L/N/H)', action: (s) => {
            if (!s.power || !s.washed) return warn(s, 'Nyalakan alat & lakukan Washing Awal dulu!');
            s.qc3 = true; return ok(s, 'QC Low, Normal, & High semuanya masuk rentang target!');
          }},
          { id: 'edta_ok', label: '🩸 Darah EDTA Segar', action: (s) => { s.sampleType = 'edta'; s.mixedGentle = false; return ok(s, 'Tabung darah EDTA segar di tangan. Jangan lupa homogenisasi lembut!'); } },
          { id: 'mix_gentle', label: '🔄 Bolak-Balik Lembut 8×', action: (s) => {
            if (!s.sampleType) return warn(s, 'Ambil tabung darah dahulu!');
            s.mixedGentle = true; return ok(s, 'Darah terhomogenisasi lembut tanpa busa/hemolisis!');
          }},
          { id: 'mix_hard', label: '⚡ Kocok Keras Berbusa', action: (s) => {
            if (!s.sampleType) return warn(s, 'Ambil tabung darah dahulu!');
            s.sampleType = 'hemolysis'; s.mixedGentle = false; return warn(s, 'Eritrosit pecah (Hemolisis) & berbusa!');
          }},
          { id: 'clot_blood', label: '🧱 Darah Ada Bekuan Fibrin', action: (s) => {
            s.sampleType = 'clot'; return warn(s, 'Awas! Sampel ini mengandung bekuan fibrin!');
          }}
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.ups ? 'btn-emerald' : 'btn-dark'}" data-act="ups">🔌 UPS &amp; Limbah</button>
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ ON Belakang: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm ${s.washed ? 'btn-emerald' : 'btn-cyan'}" data-act="wash">🚿 Washing Awal</button>
            <button class="pixel-btn btn-sm btn-gold" data-act="aspirate">💉 ASPIRASI PROBE</button>
            <button class="pixel-btn btn-sm ${s.shutdownDone ? 'btn-emerald' : 'btn-royal'}" data-act="shutdown">🌙 Shut Down Harian</button>
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="ups"]').onclick = () => { s.ups = true; ok(s, 'UPS & selang limbah terpasang aman.'); refresh(); };
          root.querySelector('[data-act="power"]').onclick = () => {
            if (!s.ups) return warnRefresh(s, 'Pasang UPS & cek selang limbah dulu!', refresh);
            s.power = !s.power; log(s, s.power ? 'Tombol ON belakang ditekan. Inisialisasi...' : 'Power OFF.'); refresh();
          };
          root.querySelector('[data-act="wash"]').onclick = () => {
            if (!s.power) return warnRefresh(s, 'Nyalakan alat dulu!', refresh);
            s.washed = true; ok(s, 'Washing awal selesai. Background count bersih!'); refresh();
          };
          root.querySelector('[data-act="aspirate"]').onclick = () => {
            if (!s.power || !s.washed) return warnRefresh(s, 'Selesaikan Startup & Washing awal dulu!', refresh);
            if (s.sampleType === 'clot') {
              s.broken = true;
              evaluateFinal();
              return;
            }
            s.runDone = true;
            log(s, 'Sampel diaspirasi lewat probe menuju aperture & fotometer Hb! Lanjutkan Shut Down Harian atau langsung cek hasil.');
            refresh();
          };
          root.querySelector('[data-act="shutdown"]').onclick = () => {
            if (!s.runDone) return warnRefresh(s, 'Aspirasi sampel pasien terlebih dahulu sebelum Shut Down harian!', refresh);
            s.shutdownDone = true;
            evaluateFinal();
          };
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power_back') { if (!s.ups) s.ups = true; s.power = !s.power; }
          if (hitId === 'probe') {
            if (s.sampleType === 'clot') { s.broken = true; evaluateFinal(); return; }
            if (s.power && s.washed) { s.runDone = true; ok(s, 'Aspirasi Probe berjalan!'); }
          }
          if (hitId === 'screen') evaluateFinal();
          refresh();
        },
        evaluate(s) {
          if (s.broken || s.sampleType === 'clot') return { status: 'broken', headline: '💥 APERTURE TERSUMBAT (CLOGGING)!', msg: 'Bekuan darah terhisap ke celah aperture impedansi! Alat macet & alarm berbunyi!' };
          if (!s.power || !s.washed || !s.qc3) return { status: 'imperfect', headline: '⚠️ PROSEDUR / QC 3 LEVEL BELUM LENGKAP', msg: 'Pastikan Washing awal & QC 3 Level (Low, Normal, High) lulus sebelum lapor hasil!' };
          if (!s.runDone) return { status: 'imperfect', headline: '⚠️ BELUM ADA SAMPEL DIASPIRASI', msg: 'Masukkan darah EDTA & klik Aspirasi Probe!' };
          if (s.sampleType === 'hemolysis' || !s.mixedGentle) return { status: 'imperfect', headline: '⚠️ HEMOLISIS / KURANG HOMOGEN!', msg: 'Darah hemolisis atau tidak dihomogenisasi lembut membuat RBC/MCV/HCT tidak akurat!' };
          if (!s.shutdownDone) return { status: 'imperfect', headline: '⚠️ LUPA SHUT DOWN HARIAN!', msg: 'Hasil terbaca baik, tapi jalankan Shut Down Harian agar sisa sel tak mengendap di jalur!' };
          return { status: 'ok', headline: '✅ CBC SEMPURNA & ALAT TERAWAT!', msg: 'Hb 14,3 g/dL | WBC 7.200/µL | RBC 4,85 jt/µL | PLT 270.000/µL | Shut down bersih!' };
        },
        render3D(s, tick) {
          const boxes = [
            { x: 0, y: 74, z: 0, w: 300, h: 14, d: 200, color: '#1e1b2e' },
            { x: 0, y: 10, z: 0, w: 190, h: 112, d: 135, color: '#e2e8f0', stroke: '#94a3b8' },
            { x: -35, y: -15, z: 70, w: 92, h: 52, d: 8, color: s.power ? '#064e3b' : '#0f172a', hitId: 'screen', label: 'Display & Evaluasi Hasil', tag: s.power ? 'HORIBA ON' : 'OFF' },
            { x: 52, y: 18, z: 72, w: 10, h: 46, d: 10, color: '#94a3b8', hitId: 'probe', label: 'Probe Aspirasi EDTA', tag: 'Probe' },
            { x: -55, y: 20, z: -70, w: 26, h: 22, d: 8, color: s.power ? '#10b981' : '#ef4444', hitId: 'power_back', label: 'Tombol ON Belakang', tag: 'ON/OFF' },
            { x: 112, y: 26, z: 0, w: 34, h: 75, d: 80, color: '#0284c7', tag: 'Diluent/Lyse' }
          ];
          const particles = s.broken ? Array.from({ length: 8 }, (_, i) => ({ x: 52, y: -10 - ((tick * 2 + i * 14) % 70), z: 72, r: 5, color: '#ef4444' })) : [];
          return { boxes, particles, statusText: `UPS:${s.ups ? 'OK' : '-'} | Wash:${s.washed ? 'OK' : '-'} | QC3:${s.qc3 ? 'PASS' : '-'} | Sampel:${s.sampleType || '-'}` };
        }
      };
    }

    // 4. TISSUE PROCESSOR & MIKROTOM
    if (simId === 'histologi') {
      return {
        name: 'Tissue Processor & Mikrotom 3D',
        goal: 'Proses Jaringan: Fiksasi Formalin 10% → Dehidrasi Etanol Bertingkat → Clearing Xylol → Impregnasi Parafin 58°C → Dinginkan Blok → Pasang Pelindung Pisau → Atur 4 µm → Putar Hand Wheel!',
        initState: () => ({
          stepsDone: [], blockCold: false, bladeGuard: false, blockMounted: false,
          thickness: 4, cutDone: false, broken: false,
          log: ['[MEJA HISTO] Masukkan kaset jaringan ke tahap processing secara berurutan, lalu potong di Mikrotom!']
        }),
        materials: [
          { id: 'formalin', label: '1. Formalin 10% (Fiksasi)', action: (s) => addHistStep(s, 'formalin', 'Fiksasi Formalin 10% selesai.') },
          { id: 'etanol_grad', label: '2. Etanol 70→80→90→96→100%', action: (s) => addHistStep(s, 'etanol', 'Dehidrasi etanol bertingkat selesai.') },
          { id: 'xylol', label: '3. Xylol (Clearing)', action: (s) => addHistStep(s, 'xylol', 'Clearing xylol selesai, jaringan transparan.') },
          { id: 'paraffin', label: '4. Parafin 58°C (Impregnasi)', action: (s) => addHistStep(s, 'paraffin', 'Impregnasi bak parafin 58°C & Embedding selesai!') },
          { id: 'cool_block', label: '❄️ Dinginkan Blok Parafin', action: (s) => { s.blockCold = true; return ok(s, 'Blok parafin dingin & cukup keras untuk dipotong!'); } }
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.bladeGuard ? 'btn-emerald' : 'btn-crimson'}" data-act="guard">🛡️ Pelindung Pisau: ${s.bladeGuard ? 'TERPASANG' : 'TERBUKA'}</button>
            <button class="pixel-btn btn-sm ${s.blockMounted ? 'btn-emerald' : 'btn-cyan'}" data-act="mount">🧱 Pasang Blok ke Holder</button>
            <button class="pixel-btn btn-sm btn-gold" data-act="cut">⚙️ Putar Hand Wheel (Potong)</button>
          </div>
          <div class="ctrl-row mt-8">
            <label style="font-size:12px;color:#fde68a;font-weight:800;">🎚️ Skala Mikrometer: <span id="thickVal">${s.thickness} µm</span></label>
            <input type="range" min="1" max="30" step="1" value="${s.thickness}" id="ctrlThick" style="width:100%;" />
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="guard"]').onclick = () => { s.bladeGuard = !s.bladeGuard; log(s, s.bladeGuard ? 'Pelindung pisau dipasang aman.' : 'Pelindung pisau dibuka untuk memotong.'); refresh(); };
          root.querySelector('[data-act="mount"]').onclick = () => {
            if (!s.bladeGuard) { s.broken = true; evaluateFinal(); return; }
            s.blockMounted = true; ok(s, 'Blok terpasang aman pada Block Holder!'); refresh();
          };
          root.querySelector('#ctrlThick').oninput = (e) => { s.thickness = Number(e.target.value); root.querySelector('#thickVal').textContent = `${s.thickness} µm`; };
          root.querySelector('[data-act="cut"]').onclick = () => { s.cutDone = true; evaluateFinal(); };
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'guard') s.bladeGuard = !s.bladeGuard;
          if (hitId === 'wheel') { s.cutDone = true; evaluateFinal(); return; }
          refresh();
        },
        evaluate(s) {
          if (s.broken) return { status: 'broken', headline: '💥 KECELAKAAN & BLADE GOMPAL!', msg: 'Memasang blok tanpa menutup Pelindung Pisau melukai operator dan merusak mata pisau!' };
          const expected = ['formalin', 'etanol', 'xylol', 'paraffin'];
          if (JSON.stringify(s.stepsDone) !== JSON.stringify(expected)) {
            return { status: 'broken', headline: '💥 JARINGAN RUSAK (URUTAN PROCESSING SALAH)!', msg: 'Urutan wajib: Formalin 10% → Etanol bertingkat → Xylol → Parafin 58°C. Air tidak campur parafin!' };
          }
          if (!s.blockMounted || !s.blockCold) return { status: 'imperfect', headline: '⚠️ BLOK BELUM SIAP / MASIH HANGAT!', msg: 'Dinginkan blok parafin dan pasang pada Block Holder!' };
          if (s.thickness < 3 || s.thickness > 5) return { status: 'imperfect', headline: '⚠️ KETEBALAN MIKROTOM SALAH!', msg: `Skala ${s.thickness} µm di luar standar rutin 3–5 µm! Irisan robek atau terlalu tebal untuk mikroskop.` };
          return { status: 'ok', headline: '✅ PITA IRISAN 4 µm SEMPURNA!', msg: 'Processing 5 tahap & pemotongan mikrotom mulus! Pita jaringan siap direntangkan di water bath.' };
        },
        render3D(s, tick) {
          const boxes = [
            { x: 0, y: 74, z: 0, w: 300, h: 14, d: 200, color: '#06281e' },
            // Tissue Processor Carousel (left)
            { x: -75, y: 20, z: 0, w: 110, h: 86, d: 100, color: '#047857', tag: 'Tissue Processor' },
            { x: -75, y: -28, z: 0, w: 80, h: 16, d: 80, color: '#f59e0b', tag: `Tahap: ${s.stepsDone.length}/4` },
            // Microtome (right)
            { x: 65, y: 28, z: 0, w: 115, h: 72, d: 95, color: '#cbd5e1', stroke: '#475569', tag: 'Mikrotom' },
            { x: 128, y: 15, z: 0, w: 18, h: 52, d: 52, color: '#f6c945', hitId: 'wheel', label: 'Putar Hand Wheel (Potong)', tag: 'Hand Wheel' },
            { x: 40, y: 2, z: 32, w: 50, h: 14, d: 12, color: s.bladeGuard ? '#10b981' : '#ef4444', hitId: 'guard', label: 'Pelindung Pisau', tag: s.bladeGuard ? 'Aman' : 'Bahaya!' }
          ];
          if (s.blockMounted) {
            boxes.push({ x: 45, y: -14, z: 12, w: 26, h: 24, d: 24, color: s.blockCold ? '#bae6fd' : '#fde047', tag: 'Blok Parafin' });
          }
          return { boxes, particles: [], statusText: `Processing:[${s.stepsDone.join('→') || 'Kosong'}] | Blok:${s.blockCold ? 'Dingin' : 'Hangat'} | Tebal:${s.thickness}µm` };
        }
      };
    }

    // 5. ALAT PCR (THERMAL CYCLER)
    if (simId === 'pcr') {
      return {
        name: 'Thermal Cycler 3D (Alat PCR)',
        goal: 'Aktifkan Area Bersih & Tip Berfilter → Pipet seluruh 5 komponen reaksi ke tabung → Tutup & aktifkan Heated Lid → Set suhu Denaturasi ~95°C, Annealing ~56°C, Extension ~72°C → Jalankan!',
        initState: () => ({
          power: false, cleanArea: true, lidClosed: false, heatedLid: false,
          reagents: new Set(), tDenat: 95, tAnneal: 56, tExt: 72, broken: false,
          log: ['[MEJA PCR] Siapkan 5 komponen reaksi PCR dan program Thermal Cycler!']
        }),
        materials: [
          { id: 'template', label: '🧬 DNA Template', action: (s) => addReagent(s, 'template', 'DNA Template dipipet ke tabung PCR.') },
          { id: 'primer', label: '📌 Primer Spesifik', action: (s) => addReagent(s, 'primer', 'Primer ditambahkan (menentukan batas target).') },
          { id: 'taq', label: '⚙️ Taq DNA Polymerase', action: (s) => addReagent(s, 'taq', 'Enzim Taq Polymerase ditambahkan.') },
          { id: 'dntp', label: '🧱 dNTP Mix', action: (s) => addReagent(s, 'dntp', 'Bahan baku dNTP ditambahkan.') },
          { id: 'mg', label: '🧪 Buffer & Mg²⁺', action: (s) => addReagent(s, 'mg', 'Buffer & kofaktor Mg²⁺ ditambahkan.') }
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ Power: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm ${s.cleanArea ? 'btn-emerald' : 'btn-danger'}" data-act="area">${s.cleanArea ? '🧤 Area Bersih + Tip Filter' : '☣️ Area Kotor + Tip Sama'}</button>
            <button class="pixel-btn btn-sm btn-cyan" data-act="lid">${s.lidClosed ? '🔒 Tutup Terkunci' : '📂 Tutup Terbuka'}</button>
            <button class="pixel-btn btn-sm ${s.heatedLid ? 'btn-emerald' : 'btn-dark'}" data-act="hlid">🔥 Heated Lid: ${s.heatedLid ? 'ON' : 'OFF'}</button>
          </div>
          <div class="ctrl-row mt-8" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <div><label style="font-size:11px;color:#fca5a5;">Denat: <span id="vD">${s.tDenat}°C</span></label><input type="range" min="50" max="100" value="${s.tDenat}" id="sD" style="width:100%"/></div>
            <div><label style="font-size:11px;color:#7dd3fc;">Anneal: <span id="vA">${s.tAnneal}°C</span></label><input type="range" min="40" max="95" value="${s.tAnneal}" id="sA" style="width:100%"/></div>
            <div><label style="font-size:11px;color:#6ee7b7;">Ext: <span id="vE">${s.tExt}°C</span></label><input type="range" min="25" max="85" value="${s.tExt}" id="sE" style="width:100%"/></div>
          </div>
          <div class="ctrl-row mt-8"><button class="pixel-btn btn-gold" data-act="run">▶ JALANKAN 35 SIKLUS PCR</button></div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; refresh(); };
          root.querySelector('[data-act="area"]').onclick = () => { s.cleanArea = !s.cleanArea; refresh(); };
          root.querySelector('[data-act="lid"]').onclick = () => { s.lidClosed = !s.lidClosed; refresh(); };
          root.querySelector('[data-act="hlid"]').onclick = () => { s.heatedLid = !s.heatedLid; refresh(); };
          root.querySelector('#sD').oninput = e => { s.tDenat = Number(e.target.value); root.querySelector('#vD').textContent = s.tDenat + '°C'; };
          root.querySelector('#sA').oninput = e => { s.tAnneal = Number(e.target.value); root.querySelector('#vA').textContent = s.tAnneal + '°C'; };
          root.querySelector('#sE').oninput = e => { s.tExt = Number(e.target.value); root.querySelector('#vE').textContent = s.tExt + '°C'; };
          root.querySelector('[data-act="run"]').onclick = () => evaluateFinal();
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power') s.power = !s.power;
          if (hitId === 'lid') s.lidClosed = !s.lidClosed;
          if (hitId === 'run') { evaluateFinal(); return; }
          refresh();
        },
        evaluate(s) {
          if (!s.power) return { status: 'imperfect', headline: '⚠️ THERMAL CYCLER MATI', msg: 'Nyalakan Power Thermal Cycler terlebih dahulu!' };
          if (!s.cleanArea) return { status: 'imperfect', headline: '☣️ KONTAMINASI POSITIF PALSU!', msg: 'Area tidak terpisah & lupa ganti tip berfilter mencemari reaksi dengan amplikon!' };
          if (s.reagents.size < 5) return { status: 'imperfect', headline: '⚠️ KOMPONEN REAKSI KURANG!', msg: `Baru ${s.reagents.size}/5 komponen dimasukkan! Wajib ada DNA template, Primer, Taq Pol, dNTP, dan Buffer+Mg²⁺.` };
          if (!s.lidClosed || !s.heatedLid) return { status: 'broken', headline: '💥 KONDENSASI & REAKSI MENGUAP!', msg: 'Tutup & aktifkan Heated Lid saat pemanasan 95°C agar cairan tidak menguap di tutup tabung!' };
          if (s.tDenat < 94 || s.tDenat > 98 || s.tAnneal < 50 || s.tAnneal > 65 || s.tExt < 68 || s.tExt > 75) {
            return { status: 'imperfect', headline: '⚠️ SUHU SIKLUS PCR TIDAK OPTIMAL!', msg: 'Gunakan Denaturasi 94–98°C, Annealing 50–65°C, dan Extension ~72°C!' };
          }
          return { status: 'ok', headline: '✅ AMPLIFIKASI PCR BERHASIL (Ct = 21,8)!', msg: '35 siklus berjalan sempurna tanpa kontaminasi!' };
        },
        render3D(s, tick) {
          const boxes = [
            { x: 0, y: 74, z: 0, w: 290, h: 14, d: 190, color: '#06281e' },
            { x: 0, y: 24, z: 0, w: 185, h: 82, d: 145, color: '#1e293b', stroke: '#10b981' },
            { x: 0, y: -18, z: -15, w: 135, h: 14, d: 90, color: '#64748b', tag: `Heating Block (${s.reagents.size}/5)` },
            { x: 0, y: s.lidClosed ? -30 : -68, z: s.lidClosed ? -15 : -68, w: 145, h: 16, d: 100, color: s.heatedLid ? '#d97706' : '#475569', hitId: 'lid', label: 'Heated Lid (Klik Buka/Tutup)', tag: s.heatedLid ? 'Heated Lid ON' : 'Lid' },
            { x: -35, y: 12, z: 74, w: 92, h: 38, d: 8, color: s.power ? '#065f46' : '#0f172a', tag: s.power ? `${s.tDenat}/${s.tAnneal}/${s.tExt}°C` : 'OFF' },
            { x: 52, y: 18, z: 74, w: 34, h: 24, d: 8, color: '#f6c945', hitId: 'run', label: 'Jalankan PCR', tag: 'RUN' },
            { x: -75, y: 42, z: 74, w: 18, h: 16, d: 8, color: s.power ? '#10b981' : '#ef4444', hitId: 'power', label: 'Power Switch' }
          ];
          return { boxes, particles: [], statusText: `Komponen:${s.reagents.size}/5 | Lid:${s.lidClosed ? 'Tutup' : 'Buka'} | Heated:${s.heatedLid ? 'ON' : 'OFF'} | Program:${s.tDenat}/${s.tAnneal}/${s.tExt}°C` };
        }
      };
    }

    // 6. ELEKTROFORESIS (POWERPAC BASIC + MINI-SUB CELL GT)
    if (simId === 'elektroforesis') {
      return {
        name: 'PowerPac™ Basic & Mini-Sub® Cell GT 3D',
        goal: 'Tuang agarosa dingin 55°C (1%) → Isi Buffer 1× → Pasang sumur di Katode Hitam (-) → Muat DNA & Ladder → Tutup Safety Lid → Set tegangan ≤ 150 VDC → RUN → Tekan STOP sebelum buka tutup!',
        initState: () => ({
          power: false, gelPoured: false, gelTempHot: false, agarPct: 1.0,
          bufferType: null, wellSide: 'cathode', dnaLoaded: false, lidClosed: false,
          voltage: 100, running: false, stoppedSafely: false, broken: false,
          log: ['[MEJA ELEKTROFORESIS] Cetak gel di Mini-Sub Cell GT (maks 150 VDC / 10 W), hubungkan ke PowerPac Basic!']
        }),
        materials: [
          { id: 'agar55', label: '🧪 Tuang Agarosa 1% (55°C)', action: (s) => { s.gelPoured = true; s.gelTempHot = false; return ok(s, 'Gel agarosa 1% didinginkan 55°C, dituang & memadat mulus di UVTP tray!'); } },
          { id: 'agar98', label: '🔥 Tuang Agarosa Mendidih (98°C)', action: (s) => { s.gelPoured = true; s.gelTempHot = true; s.broken = true; return { type: 'err', msg: '💥 UVTP TRAY MELENGKUNG RUSAK terkena agarosa 98°C!' }; } },
          { id: 'buf1x', label: '💧 Isi Buffer Elektroforesis 1×', action: (s) => { s.bufferType = '1x'; return ok(s, 'Buffer 1× diisi 280 mL (menutupi gel ~4 mm).'); } },
          { id: 'water', label: '🚰 Isi Air Suling Murni', action: (s) => { s.bufferType = 'water'; return warn(s, 'Air murni diisi (konduktivitas sangat rendah!).'); } },
          { id: 'dna_load', label: '🧬 Muat DNA + Loading Dye + Ladder', action: (s) => {
            if (!s.gelPoured) return warn(s, 'Cetak gel agarosa dulu!');
            s.dnaLoaded = true; return ok(s, 'DNA Ladder & Sampel dimasukkan ke sumur gel!');
          }}
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ PowerPac: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm btn-royal" data-act="pol">🔌 Sumur di: ${s.wellSide === 'cathode' ? 'Katode Hitam (-)' : 'Anode Merah (+)'}</button>
            <button class="pixel-btn btn-sm btn-cyan" data-act="lid">${s.lidClosed ? '🔒 Safety Lid Tutup' : '📂 Safety Lid Buka'}</button>
          </div>
          <div class="ctrl-row mt-8">
            <label style="font-size:12px;color:#fde68a;font-weight:800;">⚡ Tegangan PowerPac Basic (10–300 V, Awas batas Mini-Sub 150 V!): <span id="vVal">${s.voltage} V</span></label>
            <input type="range" min="10" max="300" step="10" value="${s.voltage}" id="ctrlVolt" style="width:100%;" />
          </div>
          <div class="ctrl-row mt-8">
            <button class="pixel-btn btn-sm btn-gold" data-act="run">▶ RUN ELEKTROFORESIS</button>
            <button class="pixel-btn btn-sm btn-danger" data-act="stop">⏹ STOP &amp; SELESAIKAN</button>
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; refresh(); };
          root.querySelector('[data-act="pol"]').onclick = () => { s.wellSide = s.wellSide === 'cathode' ? 'anode' : 'cathode'; refresh(); };
          root.querySelector('[data-act="lid"]').onclick = () => {
            if (s.running) { s.broken = true; s.log.unshift('<span class="sim-log-err">⚡ BAHAYA! Membuka lid saat arus menyala! Tekan STOP dulu!</span>'); evaluateFinal(); return; }
            s.lidClosed = !s.lidClosed; refresh();
          };
          root.querySelector('#ctrlVolt').oninput = e => { s.voltage = Number(e.target.value); root.querySelector('#vVal').textContent = s.voltage + ' V'; };
          root.querySelector('[data-act="run"]').onclick = () => {
            if (!s.power || !s.lidClosed) return warnRefresh(s, 'Nyalakan PowerPac & tutup Safety Lid!', refresh);
            if (s.voltage > 150) { s.broken = true; evaluateFinal(); return; }
            s.running = true; ok(s, `Berjalan pada ${s.voltage} V! DNA bermigrasi. Tekan [STOP & SELESAIKAN] jika selesai.`); refresh();
          };
          root.querySelector('[data-act="stop"]').onclick = () => {
            if (!s.running) return warnRefresh(s, 'Tekan RUN terlebih dahulu sebelum STOP!', refresh);
            s.running = false; s.stoppedSafely = true; evaluateFinal();
          };
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power') s.power = !s.power;
          if (hitId === 'lid') {
            if (s.running) { s.broken = true; evaluateFinal(); return; }
            s.lidClosed = !s.lidClosed;
          }
          refresh();
        },
        evaluate(s) {
          if (s.broken) {
            if (s.gelTempHot) return { status: 'broken', headline: '💥 TRAY MELENGKUNG RUSAK!', msg: 'Agarosa mendidih 98°C merusak UVTP tray!' };
            if (s.voltage > 150) return { status: 'broken', headline: '💥 CHAMBER OVERHEAT (>150 VDC)!', msg: `${s.voltage} V melampaui batas Mini-Sub Cell GT (maks 150 VDC / 10 W)! Gel meleleh!` };
            return { status: 'broken', headline: '⚡ BAHAYA LISTRIK!', msg: 'Membuka penutup chamber sebelum menekan STOP sangat berbahaya!' };
          }
          if (!s.gelPoured || !s.dnaLoaded) return { status: 'imperfect', headline: '⚠️ GEL / SAMPEL BELUM SIAP', msg: 'Tuang agarosa 55°C & muat DNA ke sumur!' };
          if (s.bufferType !== '1x') return { status: 'imperfect', headline: '⚠️ BUFFER TIDAK TEPAT!', msg: 'Chamber harus terisi Buffer 1× (bukan air murni) agar arus mengalir stabil.' };
          if (s.wellSide !== 'cathode') return { status: 'imperfect', headline: '⚠️ POLARITAS TERBALIK! DNA KELUAR GEL!', msg: 'Sumur harus di sisi KATODE HITAM (-) agar DNA bermuatan negatif berjalan ke Anode Merah (+)!' };
          return { status: 'ok', headline: '✅ PITA DNA TERPISAH TAJAM & AMAN!', msg: `Migrasi mulus pada ${s.voltage} V (di bawah batas 150 V), tombol STOP ditekan sebelum membuka lid!` };
        },
        render3D(s, tick) {
          const boxes = [
            { x: 0, y: 74, z: 0, w: 310, h: 14, d: 200, color: '#110b24' },
            // PowerPac Basic (left)
            { x: -88, y: 22, z: 10, w: 96, h: 86, d: 95, color: '#312e81', stroke: '#c084fc', tag: 'PowerPac Basic' },
            { x: -88, y: 2, z: 60, w: 68, h: 28, d: 6, color: s.power ? '#090d16' : '#1e293b', tag: s.power ? `${s.voltage}V` : 'OFF' },
            { x: -115, y: 44, z: 60, w: 18, h: 16, d: 8, color: s.power ? '#10b981' : '#ef4444', hitId: 'power', label: 'Sakelar PowerPac' },
            // Mini-Sub Cell GT (right)
            { x: 58, y: 36, z: 0, w: 142, h: 58, d: 98, color: '#0c4a6e', alpha: 0.78, stroke: '#38bdf8', tag: 'Mini-Sub Cell GT' },
            { x: 58, y: s.lidClosed ? 3 : -35, z: 0, w: 146, h: 10, d: 102, color: '#38bdf8', alpha: 0.45, hitId: 'lid', label: 'Safety Lid Chamber' }
          ];
          if (s.gelPoured) {
            boxes.push({ x: 58, y: 40, z: 0, w: 92, h: 14, d: 66, color: s.gelTempHot ? '#f87171' : '#a5f3fc', alpha: 0.75, tag: 'Gel' });
          }
          const particles = s.broken ? Array.from({ length: 8 }, (_, i) => ({ x: 58, y: 10 - ((tick * 2 + i * 16) % 70), z: 0, r: 5, color: '#ef4444' })) : [];
          return { boxes, particles, statusText: `Power:${s.power ? s.voltage + 'V' : 'OFF'} | Gel:${s.gelPoured ? 'Ada' : '-'} | Polaritas:${s.wellSide} | Running:${s.running ? 'YA' : 'TIDAK'}` };
        }
      };
    }

    // 7. ELISA & DIATEK DR-200Bc
    if (simId === 'elisa') {
      return {
        name: 'ELISA Microplate & Diatek DR-200Bc 3D',
        goal: 'Coating (Carbonate pH 9,6) → Sampel → Cuci (PBS Tween-20 0,05%) → Konjugat HRP → Cuci lagi → Substrat TMB → Bersihkan bawah plate → Pilih Filter 450/630 nm → Read Plate!',
        initState: () => ({
          power: false, coated: false, sampled: false, washed1: false, conj: false, washed2: false,
          substrate: false, plateClean: true, filter: '450+630', trayIn: false, broken: false,
          log: ['[MEJA ELISA] Siapkan Microplate 96-well & baca hasilnya pada Diatek DR-200Bc!']
        }),
        materials: [
          { id: 'coat', label: '1. Coating (Na₂CO₃ 0,05M pH 9,6)', action: (s) => { s.coated = true; return ok(s, 'Sumur terlapisi capture antibody dengan Carbonate Buffer pH 9,6.'); } },
          { id: 'samp', label: '2. Sampel & Kontrol + Inkubasi', action: (s) => { s.sampled = true; return ok(s, 'Sampel, blanko & kontrol dimasukkan & diinkubasi.'); } },
          { id: 'wash', label: '3. Cuci PBS Tween-20 0,05%', action: (s) => {
            if (!s.conj) { s.washed1 = true; return ok(s, 'Pencucian I (PBS Tween-20 0,05%) selesai.'); }
            s.washed2 = true; return ok(s, 'Pencucian II selesai — konjugat bebas terbuang!');
          }},
          { id: 'conj', label: '4. Konjugat Enzim (HRP)', action: (s) => { s.conj = true; return ok(s, 'Konjugat enzim HRP ditambahkan & diinkubasi.'); } },
          { id: 'tmb', label: '5. Substrat TMB (Warna)', action: (s) => { s.substrate = true; return ok(s, 'Substrat TMB bereaksi menghasilkan warna!'); } },
          { id: 'dirty_plate', label: '🫧 Biarkan Bawah Plate Basah/Gelembung', action: (s) => { s.plateClean = false; return warn(s, 'Ada gelembung & embun di bawah plate!'); } }
        ],
        controlsHtml: (s) => `
          <div class="ctrl-row">
            <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ Power DR-200Bc: ${s.power ? 'ON' : 'OFF'}</button>
            <button class="pixel-btn btn-sm btn-royal" data-act="filter">🔍 Filter: ${s.filter} nm</button>
            <button class="pixel-btn btn-sm btn-cyan" data-act="tray">${s.trayIn ? '⏏ Keluarkan Plate' : '📥 Masukkan Plate ke Tray'}</button>
            <button class="pixel-btn btn-sm btn-gold" data-act="read">▶ BACA PLATE (8-KANAL)</button>
          </div>
        `,
        bindControls(root, s, refresh, evaluateFinal) {
          root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; refresh(); };
          root.querySelector('[data-act="filter"]').onclick = () => {
            const fs = ['450+630', '405', '492'];
            s.filter = fs[(fs.indexOf(s.filter) + 1) % fs.length];
            refresh();
          };
          root.querySelector('[data-act="tray"]').onclick = () => { s.trayIn = !s.trayIn; refresh(); };
          root.querySelector('[data-act="read"]').onclick = () => evaluateFinal();
        },
        onHit3D(hitId, s, refresh, evaluateFinal) {
          if (hitId === 'power') s.power = !s.power;
          if (hitId === 'tray') s.trayIn = !s.trayIn;
          if (hitId === 'screen') evaluateFinal();
          refresh();
        },
        evaluate(s) {
          if (!s.power) return { status: 'imperfect', headline: '⚠️ DR-200Bc BELUM MENYALA', msg: 'Nyalakan Power Diatek DR-200Bc!' };
          if (!s.trayIn) return { status: 'imperfect', headline: '⚠️ PLATE BELUM DIMASUKKAN KE TRAY', msg: 'Masukkan 96-well microplate ke Plate Carrier!' };
          if (!s.coated || !s.sampled || !s.conj || !s.substrate) return { status: 'imperfect', headline: '⚠️ TAHAPAN ELISA BELUM LENGKAP!', msg: 'Pastikan Coating → Sampel → Cuci → Konjugat → Cuci → Substrat TMB sudah dijalankan!' };
          if (!s.washed2) return { status: 'imperfect', headline: '⚠️ FALSE POSITIVE (LATAR TINGGI)!', msg: 'Lupa mencuci dengan PBS Tween-20 0,05% setelah konjugat menyebabkan semua sumur kuning pekat (OD > 3,5 A)!' };
          if (!s.plateClean) return { status: 'imperfect', headline: '⚠️ SPIKE OPTIK (GELEMBUNG/EMBUN)!', msg: 'Bagian bawah plate berembun/gelembung mengganggu pembacaan optik 8-kanal!' };
          if (s.filter !== '450+630') return { status: 'imperfect', headline: '⚠️ FILTER KURANG TEPAT UNTUK TMB!', msg: 'Substrat TMB optimal dibaca pada Dual Wavelength 450 nm + Ref 630 nm.' };
          return { status: 'ok', headline: '✅ HASIL DR-200Bc VALID (6 DETIK)!', msg: 'Blanko: 0,041 A | Kontrol(+): 1,892 A | Sampel: 1,410 A (Resolusi 0,001 A).' };
        },
        render3D(s) {
          const boxes = [
            { x: 0, y: 74, z: 0, w: 300, h: 14, d: 200, color: '#17112b' },
            { x: -15, y: 24, z: 0, w: 195, h: 80, d: 140, color: '#e2e8f0', stroke: '#94a3b8', tag: 'Diatek DR-200Bc' },
            { x: -20, y: -20, z: 42, w: 115, h: 24, d: 44, color: s.power ? '#0284c7' : '#0f172a', hitId: 'screen', label: 'Layar Sentuh 7" (Klik Baca)', tag: s.power ? `Filter ${s.filter}` : 'OFF' },
            { x: 68, y: 20, z: 72, w: 20, h: 18, d: 8, color: s.power ? '#10b981' : '#ef4444', hitId: 'power', label: 'Power' },
            { x: -15, y: 38, z: s.trayIn ? 10 : 88, w: 96, h: 10, d: 68, color: s.substrate ? '#facc15' : '#cbd5e1', hitId: 'tray', label: 'Plate Carrier 96-Well', tag: s.trayIn ? 'Plate Di Dalam' : 'Plate 96-Well' }
          ];
          return { boxes, particles: [], statusText: `Coat:${s.coated ? 'OK' : '-'} | Wash2:${s.washed2 ? 'OK' : '-'} | TMB:${s.substrate ? 'OK' : '-'} | Filter:${s.filter}nm` };
        }
      };
    }

    // 8. KROMATOGRAFI (HPLC VANQUISH & GC)
    return {
      name: 'HPLC Thermo Vanquish & GC System 3D',
      goal: 'Saring & Degas Fase Gerak → Filtrasi Sampel → Purge Pump → Equilibration & Lampu UV → Injeksi Sampel → Bilas Bebas Garam Pasca-Pakai!',
      initState: () => ({
        power: false, degassed: false, sampleFiltered: null, purged: false,
        equilibrated: false, injected: false, postFlushed: false, broken: false,
        log: ['[MEJA KROMATOGRAFI] Siapkan fase gerak & sampel untuk sistem HPLC Vanquish / GC!']
      }),
      materials: [
        { id: 'degas', label: '🫧 Saring & Degas Fase Gerak', action: (s) => { s.degassed = true; return ok(s, 'Pelarut bebas gas terlarut & partikel.'); } },
        { id: 'samp_clean', label: '🧪 Sampel Terfiltrasi (0,22 µm)', action: (s) => { s.sampleFiltered = 'clean'; return ok(s, 'Vial sampel jernih siap di Autosampler.'); } },
        { id: 'samp_turbid', label: '🌫️ Sampel Keruh Tanpa Filtrasi', action: (s) => { s.sampleFiltered = 'turbid'; return warn(s, 'Awas! Sampel keruh berpartikel dapat menyumbat kolom Vanquish!'); } },
        { id: 'flush_free', label: '💧 Bilas Pelarut Bebas Garam (Pasca-Pakai)', action: (s) => { s.postFlushed = true; return ok(s, 'Jalur dibilas pelarut bebas garam — bebas kristal garam!'); } }
      ],
      controlsHtml: (s) => `
        <div class="ctrl-row">
          <button class="pixel-btn btn-sm ${s.power ? 'btn-emerald' : 'btn-crimson'}" data-act="power">⚡ Power Stack: ${s.power ? 'ON' : 'OFF'}</button>
          <button class="pixel-btn btn-sm ${s.purged ? 'btn-emerald' : 'btn-cyan'}" data-act="purge">💨 Purge Semua Kanal</button>
          <button class="pixel-btn btn-sm ${s.equilibrated ? 'btn-emerald' : 'btn-royal'}" data-act="equil">⚖️ Equilibration &amp; Lampu UV</button>
          <button class="pixel-btn btn-sm btn-gold" data-act="inject">💉 INJEKSI &amp; SELESAI</button>
        </div>
      `,
      bindControls(root, s, refresh, evaluateFinal) {
        root.querySelector('[data-act="power"]').onclick = () => { s.power = !s.power; refresh(); };
        root.querySelector('[data-act="purge"]').onclick = () => {
          if (!s.power || !s.degassed) return warnRefresh(s, 'Nyalakan sistem & degas fase gerak dahulu!', refresh);
          s.purged = true; ok(s, 'Purge pompa seluruh kanal selesai — bebas udara!'); refresh();
        };
        root.querySelector('[data-act="equil"]').onclick = () => {
          if (!s.purged) return warnRefresh(s, 'Lakukan Purge Pompa terlebih dahulu!', refresh);
          s.equilibrated = true; ok(s, 'Suhu oven kolom, tekanan, dan baseline lampu UV stabil!'); refresh();
        };
        root.querySelector('[data-act="inject"]').onclick = () => {
          s.injected = true;
          evaluateFinal();
        };
      },
      onHit3D(hitId, s, refresh, evaluateFinal) {
        if (hitId === 'pump') s.power = !s.power;
        if (hitId === 'sampler') { s.injected = true; evaluateFinal(); return; }
        refresh();
      },
      evaluate(s) {
        if (!s.power) return { status: 'imperfect', headline: '⚠️ VANQUISH BELUM DINYALAKAN', msg: 'Nyalakan Power Stack HPLC/GC terlebih dahulu!' };
        if (s.sampleFiltered === 'turbid') {
          s.broken = true;
          return { status: 'broken', headline: '💥 KOLOM TERSUMBAT & OVERPRESSURE!', msg: 'Partikel dari sampel keruh tanpa filtrasi menyumbat kolom analitik Vanquish!' };
        }
        if (!s.degassed || !s.purged || !s.equilibrated) {
          return { status: 'imperfect', headline: '⚠️ BASELINE TIDAK STABIL / GELEMBUNG!', msg: 'Wajib Saring & Degas fase gerak → Purge semua kanal → Equilibration & nyalakan lampu UV!' };
        }
        if (!s.sampleFiltered) return { status: 'imperfect', headline: '⚠️ VIAL SAMPEL BELUM DIMASUKKAN', msg: 'Pilih Sampel Terfiltrasi di meja kerja!' };
        if (!s.postFlushed) {
          s.broken = true;
          return { status: 'broken', headline: '💥 KRISTAL GARAM MERUSAK POMPA!', msg: 'Lupa membilas pelarut bebas garam setelah analisis! Kristal garam merusak katup & seal pompa!' };
        }
        return { status: 'ok', headline: '✅ KROMATOGRAM VANQUISH / GC PRESISI!', msg: 'Puncak terpisah tajam, retention time konsisten, & sistem terbilas aman!' };
      },
      render3D(s, tick) {
        const boxes = [
          { x: 0, y: 76, z: 0, w: 300, h: 14, d: 190, color: '#130f26' },
          // Stacked Vanquish modules
          { x: 0, y: -52, z: 0, w: 140, h: 24, d: 95, color: '#0e7490', tag: 'Solvent Rack' },
          { x: 0, y: -22, z: 0, w: 140, h: 30, d: 95, color: '#6d28d9', hitId: 'pump', label: 'Pump & Degasser (Power)', tag: 'Vanquish Pump' },
          { x: 0, y: 12, z: 0, w: 140, h: 32, d: 95, color: '#be185d', hitId: 'sampler', label: 'Autosampler (Klik Injeksi)', tag: 'Autosampler' },
          { x: 0, y: 46, z: 0, w: 140, h: 30, d: 95, color: '#065f46', tag: 'Detector & Oven' },
          { x: 96, y: 38, z: 0, w: 36, h: 52, d: 36, color: '#7f1d1d', tag: 'Waste' }
        ];
        const particles = s.broken ? Array.from({ length: 8 }, (_, i) => ({ x: 0, y: -22 - ((tick * 2 + i * 14) % 70), z: 45, r: 5, color: '#ef4444' })) : [];
        return { boxes, particles, statusText: `Degas:${s.degassed ? 'OK' : '-'} | Purge:${s.purged ? 'OK' : '-'} | Equil:${s.equilibrated ? 'OK' : '-'} | Bilas:${s.postFlushed ? 'OK' : '-'}` };
      }
    };
  }

  function ok(s, msg) { s.log.unshift(`<span class="sim-log-ok">[OK] ${msg}</span>`); return { type: 'ok', msg }; }
  function warn(s, msg) { s.log.unshift(`<span class="sim-log-warn">[PERHATIAN] ${msg}</span>`); return { type: 'warn', msg }; }
  function log(s, msg) { s.log.unshift(`<span class="sim-log-ok">${msg}</span>`); }
  function warnRefresh(s, msg, refresh) { warn(s, msg); window.AudioEngine.playSfx('hurt'); refresh(); }
  function addHistStep(s, id, msg) { s.stepsDone.push(id); return ok(s, msg); }
  function addReagent(s, id, msg) { s.reagents.add(id); return ok(s, msg); }

  function renderSimulator(container, simId, onPassCallback = null, onJumpSim = null) {
    stop3D();

    if (!simId) {
      const quickList = [
        { id: 'fotometer', label: '🔬 Fotometer & Spektrofotometer 3D' },
        { id: 'ise', label: '⚡ Ion Selective Electrode (ISE) 3D' },
        { id: 'hematology', label: '🩸 Hematology Analyzer 3D' },
        { id: 'histologi', label: '🧫 Tissue Processor & Mikrotom 3D' },
        { id: 'pcr', label: '🧬 Alat PCR (Thermal Cycler) 3D' },
        { id: 'elektroforesis', label: '🌩️ Elektroforesis PowerPac & Mini-Sub 3D' },
        { id: 'elisa', label: '🧪 ELISA & Diatek DR-200Bc 3D' },
        { id: 'kromatografi', label: '📈 HPLC Vanquish & GC 3D' }
      ];
      container.innerHTML = `
        <div class="pixel-panel">
          <h3 style="font-family:var(--font-pixel);font-size:12px;color:var(--gold);margin:0 0 8px;">📚 BAB KONSEP FONDASI / RINGKASAN</h3>
          <p style="font-size:14px;color:#e2e8f0;">Bab ini membahas prinsip mutu &amp; ringkasan lintas instrumen (tidak terikat pada 1 mesin tunggal). Pilih salah satu <strong>Alat Lab 3D Interaktif</strong> di bawah ini untuk langsung berlatih di meja laboratorium:</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-top:12px;">
            ${quickList.map(q => `<button class="pixel-btn btn-royal btn-sm" data-jumpsim="${q.id}">${q.label}</button>`).join('')}
          </div>
        </div>
      `;
      container.querySelectorAll('[data-jumpsim]').forEach(b => {
        b.onclick = () => {
          window.AudioEngine.playSfx('click');
          renderSimulator(container, b.dataset.jumpsim, onPassCallback, onJumpSim);
        };
      });
      return;
    }

    const def = getInstrumentDef(simId);
    let state = def.initState();
    let camApi = null;
    let lastResult = null;

    function refreshUI() {
      const logsEl = container.querySelector('#sim3dLogs');
      if (logsEl) logsEl.innerHTML = state.log.slice(0, 15).map(l => `<div class="sim-log-entry">${l}</div>`).join('');

      const ctrlHost = container.querySelector('#sim3dControls');
      ctrlHost.innerHTML = def.controlsHtml(state);
      def.bindControls(ctrlHost, state, refreshUI, runEvaluation);

      const lcd = container.querySelector('#sim3dResultLcd');
      if (lastResult) {
        lcd.className = 'sim-screen-lcd ' + (lastResult.status === 'broken' ? 'broken' : lastResult.status === 'imperfect' ? 'imperfect' : '');
        lcd.innerHTML = `<strong>${lastResult.headline}</strong><br/><span style="font-size:15.5px;">${lastResult.msg}</span>`;
      } else {
        lcd.className = 'sim-screen-lcd';
        lcd.innerHTML = `> ${def.name}<br/><span style="font-size:15px;">Putar alat 3D di atas, masukkan bahan, atur tombol &amp; uji hasilnya!</span>`;
      }
    }

    function runEvaluation() {
      const res = def.evaluate(state);
      lastResult = res;
      if (res.status === 'broken') {
        window.AudioEngine.playSfx('break');
        state.log.unshift(`<span class="sim-log-err">${res.headline} — ${res.msg}</span>`);
      } else if (res.status === 'imperfect') {
        window.AudioEngine.playSfx('hurt');
        state.log.unshift(`<span class="sim-log-warn">${res.headline} — ${res.msg}</span>`);
      } else {
        window.AudioEngine.playSfx('win');
        state.log.unshift(`<span class="sim-log-ok">${res.headline} — ${res.msg}</span>`);
      }
      refreshUI();
      if (onPassCallback) onPassCallback(res);
    }

    container.innerHTML = `
      <div class="sim3d-wrap">
        <div class="sim3d-left">
          <div class="pixel-panel" style="padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <h3 style="font-family:var(--font-pixel);font-size:11px;color:var(--gold);margin:0;">🧊 ${def.name}</h3>
              <div style="display:flex;gap:5px;">
                <button class="pixel-btn btn-dark btn-xs" id="camFront">Depan</button>
                <button class="pixel-btn btn-dark btn-xs" id="camSide">Samping</button>
                <button class="pixel-btn btn-dark btn-xs" id="camTop">Atas</button>
                <button class="pixel-btn btn-dark btn-xs" id="camZoomIn">+</button>
                <button class="pixel-btn btn-dark btn-xs" id="camZoomOut">−</button>
              </div>
            </div>
            <canvas id="sim3dCanvas" width="560" height="330" style="width:100%;height:auto;border:2px solid var(--gold);border-radius:5px;display:block;"></canvas>
            <p style="font-size:12.5px;color:#93c5fd;margin:8px 0 0;"><strong>🎯 Misi:</strong> ${def.goal}</p>
          </div>

          <div class="pixel-panel mt-12" style="padding:12px;">
            <h4 style="font-family:var(--font-pixel);font-size:10px;color:var(--gold-light);margin:0 0 8px;">🎛️ TOMBOL &amp; PENGATURAN ALAT</h4>
            <div id="sim3dControls"></div>
          </div>
        </div>

        <div class="sim3d-right">
          <div id="sim3dResultLcd" class="sim-screen-lcd"></div>
          <div class="pixel-panel" style="padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <h4 style="font-family:var(--font-pixel);font-size:10px;color:#34d399;margin:0;">🧪 BAHAN &amp; REAGEN MEJA LAB</h4>
              <button class="pixel-btn btn-dark btn-xs" id="btnSim3dReset">🔧 Reset Alat</button>
            </div>
            <div class="materials-grid" id="sim3dMaterials">
              ${def.materials.map(m => `<button class="pixel-btn btn-dark btn-xs mat-btn" data-mat="${m.id}">${m.label}</button>`).join('')}
            </div>
          </div>

          <div class="pixel-panel mt-12" style="padding:12px;">
            <h4 style="font-family:var(--font-pixel);font-size:10px;color:var(--realm-accent);margin:0 0 8px;">📋 LOG AKTIVITAS ALAT</h4>
            <div class="sim-log-box" id="sim3dLogs"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#sim3dCanvas');
    camApi = create3DScene(canvas, (tick) => def.render3D(state, tick), (hitId) => {
      window.AudioEngine.playSfx('beep');
      def.onHit3D(hitId, state, refreshUI, runEvaluation);
    });

    container.querySelector('#camFront').onclick = () => camApi.setView(0, 0.25, 1.08);
    container.querySelector('#camSide').onclick = () => camApi.setView(-1.15, 0.3, 1.05);
    container.querySelector('#camTop').onclick = () => camApi.setView(-0.4, 0.95, 1.0);
    container.querySelector('#camZoomIn').onclick = () => camApi.zoomBy(0.15);
    container.querySelector('#camZoomOut').onclick = () => camApi.zoomBy(-0.15);

    container.querySelectorAll('[data-mat]').forEach(btn => {
      btn.onclick = () => {
        const mat = def.materials.find(m => m.id === btn.dataset.mat);
        if (!mat) return;
        const r = mat.action(state);
        if (r && r.type === 'err') {
          window.AudioEngine.playSfx('break');
          runEvaluation();
          return;
        }
        window.AudioEngine.playSfx(r && r.type === 'warn' ? 'hurt' : 'coin');
        refreshUI();
      };
    });

    container.querySelector('#btnSim3dReset').onclick = () => {
      window.AudioEngine.playSfx('beep');
      state = def.initState();
      lastResult = null;
      refreshUI();
    };

    refreshUI();
  }

  return { renderSimulator, stop3D };
})();
