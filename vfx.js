// Grand World Location Backdrops, Casting Circles, Per-Costume/Pet/Enemy VFX & Full-Screen Ultimate Animation Video
window.ArenaVFX = (() => {
  let bgRaf = null;
  let fxRaf = null;
  let ultRaf = null;
  let activeParticles = [];
  let activeBeams = [];
  let activeRings = [];
  let activeSlashes = [];
  let activeProjectiles = [];
  let activeGears = [];
  let activePillars = [];
  let activeVortices = [];
  let flashAlpha = 0;
  let flashColor = '#ffffff';

  function stop() {
    if (bgRaf) { cancelAnimationFrame(bgRaf); bgRaf = null; }
    if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = null; }
    if (ultRaf) { cancelAnimationFrame(ultRaf); ultRaf = null; }
    const existingUlt = document.getElementById('ultVideoOverlay');
    if (existingUlt) existingUlt.remove();
    activeParticles = [];
    activeBeams = [];
    activeRings = [];
    activeSlashes = [];
    activeProjectiles = [];
    activeGears = [];
    activePillars = [];
    activeVortices = [];
    flashAlpha = 0;
  }

  // ===== WORLD-SPECIFIC ILLUSTRATED LOCATION BACKDROPS =====
  function mountWorldBackdrop(canvas, worldId, realmKey) {
    if (!canvas) return;
    if (bgRaf) cancelAnimationFrame(bgRaf);
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    let t = 0;

    const amb = Array.from({ length: 44 }, (_, i) => ({
      x: (i * 59) % W,
      y: (i * 37) % H,
      r: 1.5 + (i % 4),
      vx: ((i % 5) - 2) * 0.25,
      vy: realmKey === 'flowers' ? -(0.25 + (i % 3) * 0.2) : (0.3 + (i % 4) * 0.22),
      phase: i * 0.7
    }));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      t += 0.03;

      const grad = ctx.createLinearGradient(0, 0, 0, H);
      if (worldId === 'w1') {
        grad.addColorStop(0, '#071b33'); grad.addColorStop(0.55, '#0f3460'); grad.addColorStop(1, '#164e63');
      } else if (worldId === 'w2') {
        grad.addColorStop(0, '#041424'); grad.addColorStop(0.55, '#0c3559'); grad.addColorStop(1, '#0e7490');
      } else if (worldId === 'w3') {
        grad.addColorStop(0, '#2c0720'); grad.addColorStop(0.55, '#590d38'); grad.addColorStop(1, '#831843');
      } else if (worldId === 'w4') {
        grad.addColorStop(0, '#05241b'); grad.addColorStop(0.55, '#064e3b'); grad.addColorStop(1, '#065f46');
      } else if (worldId === 'w5') {
        grad.addColorStop(0, '#091f2c'); grad.addColorStop(0.55, '#064e3b'); grad.addColorStop(1, '#115e59');
      } else if (worldId === 'w6') {
        grad.addColorStop(0, '#14082b'); grad.addColorStop(0.55, '#2e1065'); grad.addColorStop(1, '#4c1d95');
      } else {
        grad.addColorStop(0, '#1a0526'); grad.addColorStop(0.55, '#3b0764'); grad.addColorStop(1, '#581c87');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      const moonX = W * 0.5;
      const moonY = 58;
      const auraR = 62 + Math.sin(t * 1.4) * 5;
      const auraGrad = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, auraR);
      const glowCol = worldId === 'w1' || worldId === 'w2' ? 'rgba(125,211,252,0.42)'
        : worldId === 'w3' ? 'rgba(249,168,212,0.42)'
        : worldId === 'w4' || worldId === 'w5' ? 'rgba(110,231,183,0.4)'
        : 'rgba(192,132,252,0.45)';
      auraGrad.addColorStop(0, '#fff7cc');
      auraGrad.addColorStop(0.35, glowCol);
      auraGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath(); ctx.arc(moonX, moonY, auraR, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (worldId === 'w1') {
        for (let i = 0; i < 6; i++) {
          const sx = 45 + i * 135;
          const sh = 95 + (i % 2) * 35;
          ctx.fillStyle = 'rgba(186,230,253,0.18)';
          ctx.beginPath();
          ctx.moveTo(sx, H - 36);
          ctx.lineTo(sx + 32, H - 36 - sh);
          ctx.lineTo(sx + 64, H - 36);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(125,211,252,0.45)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        const beamCols = ['#ef4444', '#f59e0b', '#fde047', '#34d399', '#38bdf8', '#a855f7'];
        beamCols.forEach((col, i) => {
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.22 + Math.sin(t * 2 + i) * 0.08;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(W * 0.5, 58);
          ctx.lineTo(120 + i * 120, H - 36);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      } else if (worldId === 'w2') {
        for (let i = 0; i < 5; i++) {
          const px = 70 + i * 165;
          ctx.fillStyle = 'rgba(14,116,144,0.45)';
          ctx.fillRect(px, 70, 26, H - 106);
          ctx.fillStyle = '#22d3ee';
          ctx.fillRect(px - 4, 65, 34, 8);
          const iy = 100 + Math.sin(t * 2 + i) * 14;
          ctx.fillStyle = 'rgba(165,243,252,0.75)';
          ctx.font = 'bold 11px monospace';
          ctx.fillText(['Na⁺', 'K⁺', 'Cl⁻', 'Ca²⁺', 'Li⁺'][i], px + 4, iy);
        }
        ctx.strokeStyle = 'rgba(244,114,182,0.5)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 18) {
          const y = H - 72 + Math.sin(x * 0.03 + t * 2.5) * 6;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (worldId === 'w3') {
        for (let i = 0; i < 7; i++) {
          const cx = 60 + i * 115;
          const cy = 110 + Math.sin(t * 1.5 + i) * 12;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(244,63,94,0.28)' : 'rgba(249,168,212,0.28)';
          ctx.beginPath(); ctx.arc(cx, cy, 22 + (i % 3) * 6, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(253,224,71,0.45)';
          ctx.lineWidth = 2; ctx.stroke();
        }
        ctx.fillStyle = 'rgba(159,18,57,0.5)';
        for (let i = 0; i < 4; i++) {
          const ax = 40 + i * 200;
          ctx.fillRect(ax, H - 110, 44, 74);
          ctx.fillStyle = '#fbcfe8';
          ctx.fillRect(ax - 4, H - 118, 52, 10);
          ctx.fillStyle = 'rgba(159,18,57,0.5)';
        }
      } else if (worldId === 'w4') {
        ctx.strokeStyle = 'rgba(110,231,183,0.32)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const gx = i * 140;
          ctx.beginPath();
          ctx.arc(gx + 70, H - 36, 68, Math.PI, 0);
          ctx.stroke();
        }
        for (let i = 0; i < 5; i++) {
          const lx = 85 + i * 165;
          const ly = 85 + Math.sin(t * 2 + i * 1.3) * 8;
          ctx.fillStyle = 'rgba(253,224,71,0.7)';
          ctx.fillRect(lx - 5, ly - 7, 10, 14);
          ctx.fillStyle = 'rgba(253,224,71,0.2)';
          ctx.beginPath(); ctx.arc(lx, ly, 18, 0, Math.PI * 2); ctx.fill();
        }
      } else if (worldId === 'w5') {
        ctx.lineWidth = 3;
        for (let strand = 0; strand < 2; strand++) {
          ctx.strokeStyle = strand === 0 ? 'rgba(52,211,153,0.55)' : 'rgba(251,191,36,0.55)';
          ctx.beginPath();
          for (let x = 30; x <= W - 30; x += 12) {
            const y = 96 + Math.sin(x * 0.03 + t * 2 + strand * Math.PI) * 28;
            if (x === 30) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(167,243,208,0.35)';
        ctx.lineWidth = 2;
        for (let x = 50; x <= W - 50; x += 36) {
          const y1 = 96 + Math.sin(x * 0.03 + t * 2) * 28;
          const y2 = 96 + Math.sin(x * 0.03 + t * 2 + Math.PI) * 28;
          ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke();
        }
      } else if (worldId === 'w6') {
        ctx.fillStyle = 'rgba(30,27,75,0.75)';
        ctx.fillRect(38, 46, 46, H - 82);
        ctx.fillRect(W - 84, 46, 46, H - 82);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(52, 56, 18, 12);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(W - 70, 56, 18, 12);
        for (let b = 0; b < 5; b++) {
          const bx = 220 + b * 85;
          const by = 80 + ((b * 23) % 70);
          ctx.fillStyle = `rgba(192,132,252,${0.3 + Math.sin(t * 3 + b) * 0.15})`;
          ctx.fillRect(bx, by, 44, 6);
        }
        if (Math.sin(t * 5) > 0.7) {
          ctx.strokeStyle = 'rgba(56,189,248,0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(84, 72);
          ctx.lineTo(W * 0.35, 62 + Math.random() * 20);
          ctx.lineTo(W * 0.65, 78 + Math.random() * 20);
          ctx.lineTo(W - 84, 72);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = 'rgba(246,201,69,0.55)';
        ctx.fillStyle = 'rgba(246,201,69,0.12)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, H - 36);
        for (let x = 0; x <= W; x += 8) {
          const peak1 = Math.exp(-Math.pow((x - 180) / 26, 2)) * 85;
          const peak2 = Math.exp(-Math.pow((x - 390) / 34, 2)) * 125;
          const peak3 = Math.exp(-Math.pow((x - 620) / 28, 2)) * 95;
          const py = H - 38 - peak1 - peak2 - peak3 - Math.sin(t * 2 + x * 0.04) * 3;
          ctx.lineTo(x, py);
        }
        ctx.lineTo(W, H - 36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 6; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(250,204,21,0.25)' : 'rgba(192,132,252,0.22)';
            ctx.beginPath(); ctx.arc(310 + c * 32, 42 + r * 20, 6, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      ctx.fillStyle = 'rgba(8, 10, 24, 0.72)';
      ctx.fillRect(0, H - 36, W, 36);
      ctx.fillStyle = worldId === 'w3' ? '#f472b6'
        : (worldId === 'w4' || worldId === 'w5') ? '#34d399'
        : (worldId === 'w6' || worldId === 'w7') ? '#c084fc' : '#38bdf8';
      ctx.fillRect(0, H - 37, W, 3);

      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= 12; i++) {
        const fx = (i / 12) * W;
        ctx.beginPath();
        ctx.moveTo(fx, H - 36);
        ctx.lineTo(fx + (fx - W * 0.5) * 0.25, H);
        ctx.stroke();
      }

      amb.forEach(p => {
        p.x += p.vx + Math.sin(t + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y > H) p.y = 0;
        if (p.y < 0) p.y = H;
        if (p.x > W) p.x = 0;
        if (p.x < 0) p.x = W;
        ctx.fillStyle = worldId === 'w1' || worldId === 'w2' ? 'rgba(224,242,254,0.75)'
          : worldId === 'w3' ? 'rgba(251,207,232,0.75)'
          : worldId === 'w4' || worldId === 'w5' ? 'rgba(167,243,208,0.8)'
          : 'rgba(233,213,255,0.8)';
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.r, p.r);
      });

      bgRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  // ===== GRAND PARTICLE, PROJECTILE, PILLAR, VORTEX & SKILL ANIMATION OVERLAY =====
  function mountFxCanvas(canvas) {
    if (!canvas) return;
    if (fxRaf) cancelAnimationFrame(fxRaf);
    const ctx = canvas.getContext('2d');

    function loop() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      if (flashAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = flashAlpha;
        ctx.fillStyle = flashColor;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
        flashAlpha *= 0.86;
      }

      // Vortices (Gather Mana inward swirl, Shield Hex Dome, Enemy Dark Charge)
      for (let i = activeVortices.length - 1; i >= 0; i--) {
        const v = activeVortices[i];
        v.life -= v.decay || 0.028;
        v.rot += v.rotSpeed || 0.16;
        if (v.life <= 0) { activeVortices.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, v.life * 1.2));
        ctx.translate(v.x, v.y);
        if (v.kind === 'shield') {
          ctx.strokeStyle = v.color;
          ctx.shadowColor = v.color;
          ctx.shadowBlur = 18;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          for (let s = 0; s <= 6; s++) {
            const a = (Math.PI * 2 * s) / 6 + v.rot * 0.2;
            const px = Math.cos(a) * v.radius;
            const py = Math.sin(a) * v.radius * 1.1;
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.fillStyle = v.color;
          ctx.globalAlpha = 0.16 * v.life;
          ctx.fill();
        } else {
          const rScale = v.inward ? v.life : (1.2 - v.life * 0.4);
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI * 2 * k) / 6 + v.rot;
            const dist = v.radius * rScale;
            ctx.fillStyle = k % 2 === 0 ? v.color : (v.color2 || '#ffffff');
            ctx.shadowColor = v.color;
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist * 0.72, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Pillars / Summoned Structures (Ice Spires, Bells, Hammers, Vines, Flames, Light Beams, Caramel Crystals)
      for (let i = activePillars.length - 1; i >= 0; i--) {
        const pl = activePillars[i];
        pl.life -= pl.decay || 0.025;
        if (pl.life <= 0) { activePillars.splice(i, 1); continue; }
        const prog = 1 - pl.life;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, pl.life * 1.35));
        ctx.shadowColor = pl.color;
        ctx.shadowBlur = 20;

        if (pl.kind === 'ice' || pl.kind === 'crystal') {
          const h = pl.h * Math.min(1, prog * 3.5);
          ctx.fillStyle = pl.color;
          ctx.beginPath();
          ctx.moveTo(pl.x - pl.w / 2, pl.y + 30);
          ctx.lineTo(pl.x, pl.y + 30 - h);
          ctx.lineTo(pl.x + pl.w / 2, pl.y + 30);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (pl.kind === 'bell') {
          const dropY = pl.y - 70 + Math.min(1, prog * 2.5) * 48;
          ctx.fillStyle = '#f6c945';
          ctx.beginPath();
          ctx.arc(pl.x, dropY, 22, Math.PI, 0);
          ctx.lineTo(pl.x + 28, dropY + 22);
          ctx.lineTo(pl.x - 28, dropY + 22);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(pl.x, dropY + 25, 6, 0, Math.PI * 2); ctx.fill();
        } else if (pl.kind === 'hammer') {
          const slam = Math.min(1, prog * 3);
          const ang = -1.2 + slam * 1.2;
          ctx.translate(pl.x, pl.y - 10);
          ctx.rotate(ang);
          ctx.fillStyle = '#92400e';
          ctx.fillRect(-4, -85, 8, 75);
          ctx.fillStyle = '#f6c945';
          ctx.fillRect(-26, -108, 52, 26);
          ctx.strokeStyle = '#fffbeb';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(-26, -108, 52, 26);
        } else if (pl.kind === 'vine') {
          ctx.strokeStyle = pl.color;
          ctx.lineWidth = 5;
          for (let s = -1; s <= 1; s += 2) {
            ctx.beginPath();
            ctx.moveTo(pl.x + s * 28, pl.y + 40);
            ctx.quadraticCurveTo(pl.x - s * 24, pl.y, pl.x + s * 10, pl.y - 52 * Math.min(1, prog * 3));
            ctx.stroke();
          }
        } else {
          // Light / Flame / Mana Pillar
          const grad = ctx.createLinearGradient(pl.x - pl.w / 2, 0, pl.x + pl.w / 2, 0);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(0.5, pl.color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(pl.x - pl.w / 2, 0, pl.w, pl.y + 35);
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha *= 0.5;
          ctx.fillRect(pl.x - pl.w * 0.14, 0, pl.w * 0.28, pl.y + 35);
        }
        ctx.restore();
      }

      // Beams (solid, jagged lightning, or dual-strand helix!)
      for (let i = activeBeams.length - 1; i >= 0; i--) {
        const b = activeBeams[i];
        b.life -= 0.036;
        if (b.life <= 0) { activeBeams.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.strokeStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 20;
        ctx.lineWidth = b.width * b.life;
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        if (b.jagged) {
          const steps = 7;
          for (let s = 1; s < steps; s++) {
            const px = b.x1 + (b.x2 - b.x1) * (s / steps);
            const py = b.y1 + (b.y2 - b.y1) * (s / steps) + (Math.random() - 0.5) * 38;
            ctx.lineTo(px, py);
          }
        } else if (b.helix) {
          const steps = 16;
          for (let s = 1; s <= steps; s++) {
            const p = s / steps;
            const px = b.x1 + (b.x2 - b.x1) * p;
            const py = b.y1 + (b.y2 - b.y1) * p + Math.sin(p * Math.PI * 4 + b.life * 14) * 18;
            ctx.lineTo(px, py);
          }
        } else {
          ctx.lineTo(b.x2, b.y2);
        }
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(2, b.width * 0.35 * b.life);
        ctx.stroke();
        ctx.restore();
      }

      // Projectiles (key, note, blade, candy, spear, petal, bolt, cannon, flask, fireball, gear, orb)
      for (let i = activeProjectiles.length - 1; i >= 0; i--) {
        const pr = activeProjectiles[i];
        pr.t += pr.speed;
        if (pr.t >= 1) {
          if (pr.onHit) pr.onHit(pr.x2, pr.y2);
          activeProjectiles.splice(i, 1);
          continue;
        }
        const x = pr.x1 + (pr.x2 - pr.x1) * pr.t;
        const y = pr.y1 + (pr.y2 - pr.y1) * pr.t - Math.sin(pr.t * Math.PI) * (pr.arc || 0);
        activeParticles.push({
          x, y, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6,
          size: 3.4, color: pr.trailColor || pr.color, life: 0.72, decay: 0.055, gravity: pr.kind === 'cannon' ? 0.03 : 0, shape: pr.shape || 'star'
        });

        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = pr.color;
        ctx.shadowColor = pr.color;
        ctx.shadowBlur = 16;

        if (pr.kind === 'spear') {
          ctx.beginPath();
          ctx.moveTo(22, 0); ctx.lineTo(-14, -7); ctx.lineTo(-8, 0); ctx.lineTo(-14, 7);
          ctx.closePath(); ctx.fill();
        } else if (pr.kind === 'blade') {
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(-4, 0, 20, -1.1, 1.1);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        } else if (pr.kind === 'note') {
          ctx.font = 'bold 24px serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(i % 2 === 0 ? '♫' : '♪', 0, Math.sin(pr.t * 14) * 4);
        } else if (pr.kind === 'key') {
          ctx.rotate(pr.t * 12);
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(-8, 0, 7, 0, Math.PI * 2); ctx.stroke();
          ctx.fillRect(-1, -2, 20, 4);
          ctx.fillRect(11, 2, 4, 6);
          ctx.fillRect(16, 2, 3, 5);
        } else if (pr.kind === 'petal') {
          ctx.rotate(pr.t * 14);
          ctx.beginPath();
          ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
        } else if (pr.kind === 'candy') {
          ctx.rotate(pr.t * 14);
          for (let p = 0; p < 5; p++) {
            const a = (Math.PI * 2 * p) / 5;
            ctx.fillStyle = p % 2 === 0 ? pr.color : '#ffffff';
            ctx.beginPath();
            ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (pr.kind === 'bolt') {
          ctx.rotate(pr.t * 9);
          ctx.beginPath();
          ctx.moveTo(16, 0); ctx.lineTo(0, -9); ctx.lineTo(-16, 0); ctx.lineTo(0, 9);
          ctx.closePath(); ctx.fill();
        } else if (pr.kind === 'cannon') {
          ctx.fillStyle = '#1e293b';
          ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 3; ctx.stroke();
        } else if (pr.kind === 'flask') {
          ctx.rotate(pr.t * 12);
          ctx.fillStyle = pr.color;
          ctx.beginPath(); ctx.arc(0, 3, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(-3, -10, 6, 7);
        } else if (pr.kind === 'fireball') {
          ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(2, 0, 7, 0, Math.PI * 2); ctx.fill();
        } else if (pr.kind === 'gear') {
          ctx.rotate(pr.t * 14);
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
          for (let g = 0; g < 6; g++) {
            const a = (Math.PI * 2 * g) / 6;
            ctx.fillRect(Math.cos(a) * 11 - 3, Math.sin(a) * 11 - 3, 6, 6);
          }
        } else {
          ctx.beginPath(); ctx.arc(0, 0, pr.radius || 11, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(0, 0, (pr.radius || 11) * 0.45, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Spinning Magic / Gear Rings
      for (let i = activeGears.length - 1; i >= 0; i--) {
        const gr = activeGears[i];
        gr.life -= 0.028;
        gr.rot += 0.14;
        if (gr.life <= 0) { activeGears.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, gr.life);
        ctx.translate(gr.x, gr.y);
        ctx.rotate(gr.rot);
        ctx.strokeStyle = gr.color;
        ctx.shadowColor = gr.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, gr.radius, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = (Math.PI * k) / 2;
          ctx.moveTo(Math.cos(a) * gr.radius, Math.sin(a) * gr.radius);
          ctx.lineTo(Math.cos(a + 2.1) * gr.radius, Math.sin(a + 2.1) * gr.radius);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Shockwave Rings
      for (let i = activeRings.length - 1; i >= 0; i--) {
        const r = activeRings[i];
        r.radius += r.speed;
        r.life -= 0.034;
        if (r.life <= 0) { activeRings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, r.life);
        ctx.strokeStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 4.5 * r.life;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Slashes
      for (let i = activeSlashes.length - 1; i >= 0; i--) {
        const sl = activeSlashes[i];
        sl.life -= 0.05;
        if (sl.life <= 0) { activeSlashes.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sl.life);
        ctx.translate(sl.x, sl.y);
        ctx.rotate(sl.angle);
        ctx.strokeStyle = sl.color;
        ctx.shadowColor = sl.color;
        ctx.shadowBlur = 16;
        ctx.lineWidth = 8 * sl.life;
        ctx.beginPath();
        ctx.moveTo(-58, 0);
        ctx.quadraticCurveTo(0, -24, 58, 0);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3 * sl.life;
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (let i = activeParticles.length - 1; i >= 0; i--) {
        const p = activeParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.life -= p.decay;
        if (p.life <= 0) { activeParticles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 9;
        if (p.shape === 'star') {
          ctx.fillRect(p.x - p.size, p.y - 1.5, p.size * 2, 3);
          ctx.fillRect(p.x - 1.5, p.y - p.size, 3, p.size * 2);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      fxRaf = requestAnimationFrame(loop);
    }
    loop();
  }

  function burst(x, y, colors, count = 28, speed = 5.5, gravity = 0.08, shape = 'circle') {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = speed * (0.4 + Math.random() * 0.9);
      activeParticles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        size: 2.5 + Math.random() * 3.8,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.018 + Math.random() * 0.016,
        gravity,
        shape
      });
    }
  }

  function getAnchor(arenaEl, selector) {
    if (!arenaEl) return { x: 220, y: 140 };
    const canvas = arenaEl.querySelector('.arena-fx-canvas');
    const target = arenaEl.querySelector(selector);
    if (!canvas || !target) return { x: 420, y: 150 };
    const cRect = canvas.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    if (!cRect.width || !cRect.height) return { x: 420, y: 150 };
    return {
      x: ((tRect.left + tRect.width * 0.5 - cRect.left) / cRect.width) * canvas.width,
      y: ((tRect.top + tRect.height * 0.55 - cRect.top) / cRect.height) * canvas.height
    };
  }

  function playCastEffect(arenaEl, actorSel, color = '#f6c945', castKind = 'default') {
    if (!arenaEl) return;
    const pt = getAnchor(arenaEl, actorSel);
    activeGears.push({ x: pt.x, y: pt.y + 18, radius: 46, rot: 0, color, life: 1.15 });
    activeRings.push({ x: pt.x, y: pt.y + 18, radius: 10, speed: 3.4, color, life: 1.05 });

    if (castKind === 'mana') {
      activeVortices.push({ x: pt.x, y: pt.y, radius: 66, rot: 0, rotSpeed: 0.24, color: '#a855f7', color2: '#38bdf8', inward: true, life: 1.2, decay: 0.025 });
      burst(pt.x, pt.y + 24, ['#a855f7', '#38bdf8', '#fde047', '#ffffff'], 26, 4.2, -0.14, 'star');
    } else if (castKind === 'defend') {
      activeVortices.push({ x: pt.x, y: pt.y, radius: 52, rot: 0, rotSpeed: 0.08, color: '#38bdf8', kind: 'shield', life: 1.25, decay: 0.025 });
      burst(pt.x, pt.y + 10, ['#38bdf8', '#fde047', '#ffffff'], 20, 3.6, -0.05, 'star');
    } else if (castKind === 'enemy' || castKind === 'boss') {
      activeVortices.push({ x: pt.x, y: pt.y, radius: castKind === 'boss' ? 72 : 54, rot: 0, rotSpeed: -0.22, color, color2: '#ef4444', inward: true, life: 1.15, decay: 0.026 });
      burst(pt.x, pt.y + 16, [color, '#ef4444', '#1e1b4b'], castKind === 'boss' ? 32 : 22, 4.4, -0.1, 'star');
    } else {
      activeVortices.push({ x: pt.x, y: pt.y, radius: 50, rot: 0, rotSpeed: 0.18, color, color2: '#fde047', inward: true, life: 1.0, decay: 0.03 });
      burst(pt.x, pt.y + 20, [color, '#ffffff', '#fde047'], 24, 4.0, -0.1, 'star');
    }
  }

  const SKILL_PALETTES = {
    atlm: ['#38bdf8', '#fde047', '#ffffff'],
    clara: ['#c084fc', '#f472b6', '#fde047'],
    soldier: ['#ef4444', '#f59e0b', '#e2e8f0'],
    sugar: ['#f472b6', '#fbcfe8', '#fde047'],
    snow: ['#7dd3fc', '#e0f2fe', '#38bdf8'],
    blossom: ['#34d399', '#fde047', '#f472b6'],
    alch: ['#a855f7', '#f43f5e', '#f59e0b'],
    royal: ['#f6c945', '#fffbeb', '#38bdf8']
  };

  function shakeArena(arenaEl) {
    if (!arenaEl) return;
    arenaEl.classList.remove('arena-shake');
    void arenaEl.offsetWidth;
    arenaEl.classList.add('arena-shake');
    setTimeout(() => arenaEl.classList.remove('arena-shake'), 450);
  }

  function playEffect(arenaEl, kind, fromSel = '#allySide-p1', toSel = '#enemySide-e1') {
    if (!arenaEl) return;
    const from = getAnchor(arenaEl, fromSel);
    const to = getAnchor(arenaEl, toSel);

    const prefix = kind.split('_')[0];
    const pal = SKILL_PALETTES[prefix] || ['#fde047', '#38bdf8', '#ffffff'];

    // ===== COSTUME SKILL 1 (8 DISTINCT SIGNATURES!) =====
    if (kind.endsWith('_s1')) {
      const kindMap = {
        atlm: 'key', clara: 'note', soldier: 'blade', sugar: 'candy',
        snow: 'spear', blossom: 'petal', alch: 'bolt', royal: 'blade'
      };
      const projKind = kindMap[prefix] || 'orb';
      const count = prefix === 'blossom' || prefix === 'clara' ? 3 : 1;

      for (let c = 0; c < count; c++) {
        setTimeout(() => {
          activeProjectiles.push({
            x1: from.x, y1: from.y + (c - 1) * 10, x2: to.x, y2: to.y + (c - 1) * 8,
            t: 0, speed: 0.085, color: pal[c % pal.length], kind: projKind,
            radius: 11, arc: prefix === 'clara' ? 22 : (c - 1) * 18, shape: 'star',
            onHit: (hx, hy) => {
              activeSlashes.push({ x: hx, y: hy, angle: -0.65 + c * 0.4, color: pal[0], life: 1 });
              if (prefix === 'soldier' || prefix === 'royal' || prefix === 'atlm') {
                activeSlashes.push({ x: hx, y: hy, angle: 0.65, color: pal[1], life: 1 });
              }
              activeRings.push({ x: hx, y: hy, radius: 10, speed: 5.0, color: pal[0], life: 1 });
              burst(hx, hy, pal, 28, 6.5, 0.06, 'star');
              if (c === count - 1 && (prefix === 'clara' || prefix === 'sugar')) {
                burst(from.x, from.y, ['#34d399', '#fde047'], 18, 3.8, -0.09, 'star');
              }
            }
          });
        }, c * 65);
      }
      return;
    }

    // ===== COSTUME SKILL 2 (8 DISTINCT SIGNATURES!) =====
    if (kind.endsWith('_s2')) {
      if (prefix === 'atlm' || prefix === 'sugar') {
        activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: pal[0], width: 14, life: 1.15, helix: true });
        activeBeams.push({ x1: to.x, y1: to.y, x2: from.x, y2: from.y, color: '#34d399', width: 10, life: 1.15, helix: true });
        burst(from.x, from.y, ['#34d399', pal[1], '#ffffff'], 32, 4.8, -0.09, 'star');
      } else if (prefix === 'soldier' || prefix === 'snow') {
        activeVortices.push({ x: from.x, y: from.y, radius: 56, rot: 0, rotSpeed: 0.1, color: pal[0], kind: 'shield', life: 1.3, decay: 0.024 });
        activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: pal[0], width: 18, life: 1.05 });
        burst(from.x, from.y, [pal[0], '#fde047', '#ffffff'], 28, 4.5, -0.05, 'star');
      } else if (prefix === 'alch') {
        activePillars.push({ x: to.x, y: to.y, w: 68, h: 160, color: '#f97316', kind: 'flame', life: 1.25 });
        activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: '#a855f7', width: 15, life: 1.0 });
      } else if (prefix === 'blossom') {
        activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: '#34d399', width: 14, life: 1.05, helix: true });
        burst(to.x, to.y, ['#10b981', '#a855f7', '#fde047'], 48, 5.2, -0.04, 'circle');
      } else {
        activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: pal[0], width: 16, life: 1.1 });
        activeGears.push({ x: from.x, y: from.y, radius: 42, rot: 0, color: pal[1], life: 1.15 });
      }
      activeGears.push({ x: to.x, y: to.y, radius: 40, rot: 0, color: pal[1], life: 1.15 });
      activeRings.push({ x: to.x, y: to.y, radius: 8, speed: 5.8, color: pal[0], life: 1 });
      burst(to.x, to.y, pal, 42, 7.2, 0.08, 'star');
      return;
    }

    // ===== COSTUME SKILL 3 (8 DISTINCT SIGNATURES!) =====
    if (kind.endsWith('_s3')) {
      if (prefix === 'clara') {
        activePillars.push({ x: to.x, y: to.y, w: 64, h: 120, color: '#f6c945', kind: 'bell', life: 1.35 });
        activeRings.push({ x: to.x, y: to.y, radius: 14, speed: 7.2, color: '#c084fc', life: 1.2 });
      } else if (prefix === 'soldier') {
        activeProjectiles.push({
          x1: from.x, y1: from.y - 10, x2: to.x, y2: to.y, t: 0, speed: 0.075,
          color: '#ef4444', kind: 'cannon', arc: 36, shape: 'star',
          onHit: (hx, hy) => {
            flashColor = '#f97316'; flashAlpha = 0.35;
            activeRings.push({ x: hx, y: hy, radius: 14, speed: 7.8, color: '#ef4444', life: 1.2 });
            burst(hx, hy, ['#ef4444', '#f59e0b', '#fde047', '#ffffff'], 60, 8.8, 0.06, 'star');
            shakeArena(arenaEl);
          }
        });
        return;
      } else if (prefix === 'snow') {
        activePillars.push({ x: to.x - 24, y: to.y, w: 30, h: 135, color: '#7dd3fc', kind: 'ice', life: 1.3 });
        activePillars.push({ x: to.x + 22, y: to.y, w: 26, h: 115, color: '#38bdf8', kind: 'ice', life: 1.3 });
        activePillars.push({ x: to.x, y: to.y, w: 38, h: 160, color: '#e0f2fe', kind: 'ice', life: 1.35 });
      } else if (prefix === 'sugar') {
        activePillars.push({ x: to.x - 16, y: to.y, w: 34, h: 125, color: '#f472b6', kind: 'crystal', life: 1.3 });
        activePillars.push({ x: to.x + 16, y: to.y, w: 34, h: 135, color: '#fde047', kind: 'crystal', life: 1.3 });
      } else if (prefix === 'blossom') {
        activePillars.push({ x: to.x, y: to.y, w: 60, h: 140, color: '#10b981', kind: 'vine', life: 1.35 });
        burst(from.x, from.y, ['#34d399', '#fde047', '#ffffff'], 28, 4.5, -0.1, 'star');
      } else if (prefix === 'royal') {
        activePillars.push({ x: to.x, y: to.y, w: 66, h: 140, color: '#f6c945', kind: 'hammer', life: 1.25 });
      } else {
        activeBeams.push({ x1: from.x, y1: from.y - 25, x2: to.x, y2: to.y, color: pal[0], width: 18, life: 1.15, jagged: true });
        activeBeams.push({ x1: to.x, y1: 0, x2: to.x, y2: to.y, color: pal[1], width: 18, life: 1.15, jagged: true });
      }
      activeGears.push({ x: to.x, y: to.y, radius: 48, rot: 0.6, color: '#fde047', life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 12, speed: 6.8, color: pal[0], life: 1.15 });
      flashColor = pal[0]; flashAlpha = 0.28;
      burst(to.x, to.y, [...pal, '#fde047'], 54, 8.2, 0.04, 'star');
      shakeArena(arenaEl);
      return;
    }

    // ===== SKILL 5 PETS (3 COMPLETELY DISTINCT PET EFFECTS!) =====
    if (kind === 'pet_mouse') {
      for (let g = 0; g < 3; g++) {
        setTimeout(() => {
          activeProjectiles.push({
            x1: from.x, y1: from.y + (g - 1) * 8, x2: to.x, y2: to.y, t: 0, speed: 0.085,
            color: g === 1 ? '#ef4444' : '#f6c945', kind: 'gear', radius: 13, arc: 16 + g * 8, shape: 'star',
            onHit: (hx, hy) => {
              activeGears.push({ x: hx, y: hy, radius: 46, rot: 0, color: '#f6c945', life: 1.2 });
              activeSlashes.push({ x: hx, y: hy, angle: 0.5 - g * 0.6, color: '#ef4444', life: 1 });
              burst(hx, hy, ['#f6c945', '#cbd5e1', '#ef4444', '#ffffff'], 28, 7.2, 0.08, 'star');
            }
          });
        }, g * 80);
      }
    } else if (kind === 'pet_owl') {
      const prism = ['#ef4444', '#f59e0b', '#34d399', '#38bdf8', '#a855f7'];
      prism.forEach((col, i) => {
        activeBeams.push({ x1: from.x, y1: from.y - 28 + i * 7, x2: to.x, y2: to.y + (i - 2) * 8, color: col, width: 10, life: 1.2, jagged: false });
      });
      activeVortices.push({ x: from.x, y: from.y, radius: 52, rot: 0, rotSpeed: 0.1, color: '#38bdf8', kind: 'shield', life: 1.25, decay: 0.025 });
      activeRings.push({ x: to.x, y: to.y, radius: 12, speed: 6.4, color: '#fde047', life: 1.15 });
      burst(to.x, to.y, prism, 54, 7.8, 0.05, 'star');
    } else if (kind === 'pet_lantern') {
      activePillars.push({ x: to.x, y: to.y, w: 68, h: 200, color: '#fde047', kind: 'light', life: 1.3 });
      activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: '#f97316', width: 14, life: 1.1, helix: true });
      activeRings.push({ x: from.x, y: from.y, radius: 10, speed: 4.5, color: '#34d399', life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 10, speed: 5.8, color: '#f97316', life: 1.15 });
      burst(from.x, from.y, ['#fde047', '#34d399', '#ffffff'], 38, 5.0, -0.1, 'star');
      burst(to.x, to.y, ['#fde047', '#f97316', '#ef4444'], 46, 7.2, 0.06, 'star');
    }

    // ===== ULTIMATE IMPACT ON ARENA =====
    else if (kind.startsWith('ult_')) {
      const ultKey = kind.replace('ult_', '');
      const uPal = SKILL_PALETTES[ultKey] || ['#fde047', '#f43f5e', '#38bdf8'];
      activePillars.push({ x: to.x, y: to.y, w: 96, h: 220, color: uPal[0], kind: 'light', life: 1.35 });
      activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: uPal[0], width: 34, life: 1.25 });
      activeSlashes.push({ x: to.x, y: to.y, angle: -0.75, color: uPal[0], life: 1.25 });
      activeSlashes.push({ x: to.x, y: to.y, angle: 0.75, color: uPal[1], life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 12, speed: 8.5, color: '#fde047', life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 24, speed: 6.5, color: uPal[1], life: 1.25 });
      flashColor = uPal[0]; flashAlpha = 0.52;
      burst(to.x, to.y, [...uPal, '#fde047', '#ffffff'], 92, 9.8, 0.05, 'star');
      shakeArena(arenaEl);
    }

    // ===== GATHER MANA, DEFEND & POTIONS =====
    else if (kind === 'defend') {
      activeVortices.push({ x: from.x, y: from.y, radius: 58, rot: 0, rotSpeed: 0.08, color: '#38bdf8', kind: 'shield', life: 1.35, decay: 0.022 });
      activeGears.push({ x: from.x, y: from.y, radius: 46, rot: 0, color: '#38bdf8', life: 1.2 });
      activeRings.push({ x: from.x, y: from.y, radius: 14, speed: 4.0, color: '#38bdf8', life: 1.1 });
      activeRings.push({ x: from.x, y: from.y, radius: 28, speed: 3.0, color: '#f6c945', life: 1.1 });
      burst(from.x, from.y, ['#38bdf8', '#f6c945', '#e0f2fe', '#ffffff'], 38, 4.8, -0.04, 'star');
    } else if (kind === 'mana') {
      activePillars.push({ x: from.x, y: from.y, w: 72, h: 200, color: '#a855f7', kind: 'mana', life: 1.35 });
      activeGears.push({ x: from.x, y: from.y + 12, radius: 46, rot: 0, color: '#a855f7', life: 1.3 });
      activeRings.push({ x: from.x, y: from.y, radius: 8, speed: 4.8, color: '#38bdf8', life: 1.2 });
      burst(from.x, from.y + 22, ['#a855f7', '#38bdf8', '#e9d5ff', '#fde047', '#ffffff'], 50, 5.6, -0.14, 'star');
    } else if (kind === 'heal' || kind === 'potion') {
      activePillars.push({ x: from.x, y: from.y, w: 56, h: 180, color: '#34d399', kind: 'light', life: 1.1 });
      activeRings.push({ x: from.x, y: from.y, radius: 10, speed: 4.0, color: '#34d399', life: 1.15 });
      burst(from.x, from.y + 15, ['#34d399', '#6ee7b7', '#fde047', '#ffffff'], 40, 4.8, -0.1, 'star');
    }

    // ===== UNEXPECTED EVENTS =====
    else if (kind === 'evolve') {
      activePillars.push({ x: to.x, y: to.y, w: 84, h: 210, color: '#ef4444', kind: 'flame', life: 1.4 });
      activeRings.push({ x: to.x, y: to.y, radius: 10, speed: 6.5, color: '#ef4444', life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 22, speed: 4.8, color: '#a855f7', life: 1.25 });
      flashColor = '#7f1d1d'; flashAlpha = 0.4;
      burst(to.x, to.y, ['#ef4444', '#a855f7', '#fde047'], 58, 7.8, -0.04, 'star');
      shakeArena(arenaEl);
    } else if (kind === 'flee') {
      activeRings.push({ x: to.x, y: to.y, radius: 12, speed: 5.4, color: '#94a3b8', life: 1.1 });
      burst(to.x, to.y, ['#cbd5e1', '#64748b', '#f8fafc'], 46, 6.4, 0.02, 'circle');
    }

    // ===== DISTINCT ENEMY ATTACKS & BUFFS =====
    else if (kind === 'enemy_beam') {
      activeBeams.push({ x1: to.x, y1: to.y, x2: from.x, y2: from.y, color: '#38bdf8', width: 18, life: 1.1 });
      activeRings.push({ x: from.x, y: from.y, radius: 8, speed: 5.8, color: '#38bdf8', life: 1 });
      flashColor = '#38bdf8'; flashAlpha = 0.25;
      burst(from.x, from.y, ['#38bdf8', '#c084fc', '#ffffff'], 42, 7.2, 0.08, 'star');
      shakeArena(arenaEl);
    } else if (kind === 'enemy_thunder') {
      activeBeams.push({ x1: from.x, y1: 0, x2: from.x, y2: from.y, color: '#38bdf8', width: 20, life: 1.15, jagged: true });
      activeBeams.push({ x1: to.x, y1: to.y, x2: from.x, y2: from.y, color: '#a855f7', width: 14, life: 1.05, jagged: true });
      activeRings.push({ x: from.x, y: from.y, radius: 10, speed: 6.2, color: '#38bdf8', life: 1.1 });
      flashColor = '#7dd3fc'; flashAlpha = 0.3;
      burst(from.x, from.y, ['#38bdf8', '#fde047', '#a855f7'], 46, 7.5, 0.07, 'star');
      shakeArena(arenaEl);
    } else if (kind === 'enemy_slash' || kind === 'enemy_heavy' || kind === 'enemy_attack') {
      activeProjectiles.push({
        x1: to.x, y1: to.y, x2: from.x, y2: from.y, t: 0, speed: 0.095,
        color: '#ef4444', kind: 'blade', arc: 8, shape: 'star',
        onHit: (hx, hy) => {
          activeSlashes.push({ x: hx, y: hy, angle: -0.6, color: '#ef4444', life: 1.1 });
          activeSlashes.push({ x: hx, y: hy, angle: 0.6, color: '#f97316', life: 1.1 });
          activeRings.push({ x: hx, y: hy, radius: 10, speed: 6, color: '#ef4444', life: 1 });
          flashColor = '#ef4444'; flashAlpha = 0.26;
          burst(hx, hy, ['#ef4444', '#fde047', '#ffffff'], 42, 7.4, 0.09, 'star');
          shakeArena(arenaEl);
        }
      });
    } else if (kind === 'enemy_poison') {
      activeProjectiles.push({
        x1: to.x, y1: to.y, x2: from.x, y2: from.y, t: 0, speed: 0.08,
        color: '#10b981', kind: 'flask', arc: 34, shape: 'circle',
        onHit: (hx, hy) => {
          activeRings.push({ x: hx, y: hy, radius: 12, speed: 5.2, color: '#10b981', life: 1.1 });
          flashColor = '#10b981'; flashAlpha = 0.22;
          burst(hx, hy, ['#10b981', '#a3e635', '#a855f7'], 46, 6.2, -0.04, 'circle');
          shakeArena(arenaEl);
        }
      });
    } else if (kind === 'enemy_fire') {
      activeProjectiles.push({
        x1: to.x, y1: to.y, x2: from.x, y2: from.y, t: 0, speed: 0.085,
        color: '#f97316', kind: 'fireball', arc: 16, shape: 'star',
        onHit: (hx, hy) => {
          activePillars.push({ x: hx, y: hy, w: 60, h: 160, color: '#f97316', kind: 'flame', life: 1.15 });
          activeRings.push({ x: hx, y: hy, radius: 12, speed: 6, color: '#f97316', life: 1.1 });
          flashColor = '#f97316'; flashAlpha = 0.28;
          burst(hx, hy, ['#f97316', '#ef4444', '#fde047'], 48, 7.5, -0.05, 'star');
          shakeArena(arenaEl);
        }
      });
    } else if (kind === 'enemy_status') {
      activeGears.push({ x: from.x, y: from.y, radius: 46, rot: 0, color: '#c084fc', life: 1.2 });
      activeRings.push({ x: from.x, y: from.y, radius: 8, speed: 5.5, color: '#fde047', life: 1.15 });
      flashColor = '#c084fc'; flashAlpha = 0.25;
      burst(from.x, from.y, ['#c084fc', '#fde047', '#ffffff'], 40, 6.5, 0.04, 'star');
      shakeArena(arenaEl);
    } else if (kind === 'enemy_buff') {
      activePillars.push({ x: to.x, y: to.y, w: 66, h: 185, color: '#a855f7', kind: 'flame', life: 1.2 });
      activeGears.push({ x: to.x, y: to.y, radius: 46, rot: 0, color: '#a855f7', life: 1.25 });
      activeRings.push({ x: to.x, y: to.y, radius: 10, speed: 4.8, color: '#f43f5e', life: 1.15 });
      burst(to.x, to.y + 15, ['#a855f7', '#f43f5e', '#fde047'], 40, 5.2, -0.09, 'star');
    } else if (kind === 'companion') {
      activeBeams.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, color: '#6ee7b7', width: 13, life: 1, jagged: false });
      activeSlashes.push({ x: to.x, y: to.y, angle: 0.5, color: '#f6c945', life: 1 });
      burst(to.x, to.y, ['#6ee7b7', '#f6c945', '#ffffff'], 34, 6.4, 0.06, 'star');
    }
  }

  // ===== FULL-SCREEN ULTIMATE ANIMATION VIDEO OVERLAY (8 DISTINCT CINEMATICS) =====
  function playUltimateVideo(costumeId, casterName, skillTitle, heroSpriteHtml, onDone) {
    const existing = document.getElementById('ultVideoOverlay');
    if (existing) existing.remove();

    const themes = {
      atlm: { bg1: '#04142b', bg2: '#0f172a', c1: '#38bdf8', c2: '#fde047', c3: '#34d399', tag: 'RESONANSI LABORATORIUM EMPAT ALAM' },
      clara: { bg1: '#2e064a', bg2: '#130424', c1: '#c084fc', c2: '#f472b6', c3: '#fde047', tag: 'SIMFONI KOTAK MUSIK NATAL' },
      soldier: { bg1: '#450a0a', bg2: '#180508', c1: '#ef4444', c2: '#f6c945', c3: '#ffffff', tag: 'SERBUAN MERIAM PRAJURIT BAJA' },
      sugarplum: { bg1: '#500724', bg2: '#23061a', c1: '#f472b6', c2: '#fde047', c3: '#6ee7b7', tag: 'BADAI KRISTAL PERI GULA' },
      snowqueen: { bg1: '#082f49', bg2: '#041424', c1: '#7dd3fc', c2: '#e0f2fe', c3: '#34d399', tag: 'AURORA BADAI SALJU ABADI' },
      blossom: { bg1: '#064e3b', bg2: '#031c15', c1: '#34d399', c2: '#fde047', c3: '#f472b6', tag: 'MEKARNYA TAMAN KEABADIAN' },
      alchemist: { bg1: '#2e1065', bg2: '#090314', c1: '#a855f7', c2: '#f43f5e', c3: '#f59e0b', tag: 'SUPERNOVA TRANSMUTASI KEEMPAT' },
      royalmaster: { bg1: '#451a03', bg2: '#140802', c1: '#f6c945', c2: '#fffbeb', c3: '#38bdf8', tag: 'TITAH AGUNG MASTER ATLM' }
    };
    const th = themes[costumeId] || themes.atlm;

    const overlay = document.createElement('div');
    overlay.id = 'ultVideoOverlay';
    overlay.className = 'ult-video-overlay';
    overlay.innerHTML = `
      <canvas id="ultVideoCanvas"></canvas>
      <div class="ult-letterbox-top"></div>
      <div class="ult-letterbox-bot"></div>
      <div class="ult-video-hud">
        <div class="ult-video-kicker">⚡ ULTIMATE ANIMATION • ${th.tag}</div>
        <div class="ult-video-hero-wrap">${heroSpriteHtml}</div>
        <div class="ult-video-title">${skillTitle.toUpperCase()}</div>
        <div class="ult-video-caster">${casterName} melepaskan jurus pamungkas!</div>
      </div>
      <div class="ult-skip-hint">Klik layar untuk lewati ▶▶</div>
    `;
    document.body.appendChild(overlay);

    const canvas = overlay.querySelector('#ultVideoCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const stars = Array.from({ length: 130 }, (_, i) => ({
      ang: (Math.PI * 2 * i) / 130 + Math.random() * 0.1,
      dist: 20 + Math.random() * 140,
      spd: 6 + Math.random() * 15,
      sz: 2 + (i % 5),
      col: [th.c1, th.c2, th.c3][i % 3]
    }));

    const start = performance.now();
    const DURATION = 2550;
    let finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      if (ultRaf) { cancelAnimationFrame(ultRaf); ultRaf = null; }
      overlay.classList.add('fade-out');
      setTimeout(() => {
        overlay.remove();
        onDone();
      }, 220);
    }

    overlay.onclick = finish;

    function frame(now) {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / DURATION);

      const g = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, Math.max(W, H) * 0.72);
      g.addColorStop(0, th.bg1);
      g.addColorStop(1, th.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Anime-style radial speed lines
      ctx.save();
      ctx.translate(W / 2, H / 2);
      for (let i = 0; i < 36; i++) {
        const a = (Math.PI * 2 * i) / 36 + p * 1.5;
        ctx.strokeStyle = i % 2 === 0 ? th.c1 : th.c2;
        ctx.globalAlpha = 0.22 + 0.28 * Math.sin(p * Math.PI);
        ctx.lineWidth = 3 + (i % 3) * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (100 + p * 70), Math.sin(a) * (100 + p * 70));
        ctx.lineTo(Math.cos(a) * Math.max(W, H), Math.sin(a) * Math.max(W, H));
        ctx.stroke();
      }

      // Rotating arcane magic circles
      const circleR = 135 + Math.sin(p * Math.PI) * 105;
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = th.c2;
      ctx.shadowColor = th.c1;
      ctx.shadowBlur = 24;
      ctx.lineWidth = 4;
      ctx.rotate(p * 4.5);
      ctx.beginPath(); ctx.arc(0, 0, circleR, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, circleR * 0.72, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI * 2 * k) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * circleR, Math.sin(a) * circleR);
        ctx.lineTo(Math.cos(a + 2.09) * circleR, Math.sin(a + 2.09) * circleR);
        ctx.stroke();
      }
      ctx.restore();

      // ===== 8 COMPLETELY DIFFERENT FULL-SCREEN SIGNATURE ANIMATIONS =====
      if (p > 0.16) {
        const sp = (p - 0.16) / 0.84;
        ctx.save();
        if (costumeId === 'atlm') {
          // 4 Realm Elemental Beams converging + Quad Calibration Surge
          const corners = [[0, 0, '#7dd3fc'], [W, 0, '#f472b6'], [0, H, '#34d399'], [W, H, '#c084fc']];
          corners.forEach(([cx, cy, col]) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = 20 + Math.sin(sp * 14) * 8;
            ctx.globalAlpha = 0.55;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(W / 2, H / 2); ctx.stroke();
          });
        } else if (costumeId === 'clara') {
          // Orbiting Golden Music Box Notes & Starlight Waves
          ctx.font = 'bold 48px serif';
          ctx.textAlign = 'center';
          for (let i = 0; i < 12; i++) {
            const a = (Math.PI * 2 * i) / 12 + sp * 6;
            const r = 140 + Math.sin(sp * Math.PI) * 180;
            ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
            ctx.globalAlpha = 0.85;
            ctx.fillText(i % 2 === 0 ? '♫' : '♪', W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r * 0.65);
          }
        } else if (costumeId === 'soldier') {
          // 7 Crimson-Gold Artillery Pillars + Giant Sword Cleave
          for (let i = 0; i < 7; i++) {
            const px = (W / 8) * (i + 1);
            const pw = 24 + Math.sin(sp * 15 + i) * 10;
            ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#f6c945';
            ctx.globalAlpha = 0.5;
            ctx.fillRect(px - pw / 2, 0, pw, H);
          }
          if (sp > 0.45) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 28 * (1 - (sp - 0.45));
            ctx.globalAlpha = 0.9;
            ctx.beginPath(); ctx.moveTo(0, H * 0.8); ctx.lineTo(W, H * 0.2); ctx.stroke();
          }
        } else if (costumeId === 'sugarplum') {
          // Cascading Candy Star Meteors across screen
          for (let i = 0; i < 18; i++) {
            const mx = ((i * 137 + sp * W * 1.4) % (W + 120)) - 60;
            const my = ((i * 93 + sp * H * 1.5) % (H + 120)) - 60;
            ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#fde047';
            ctx.globalAlpha = 0.72;
            ctx.beginPath(); ctx.arc(mx, my, 16 + (i % 4) * 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();
          }
        } else if (costumeId === 'snowqueen') {
          // Polar Aurora Curtains + Giant Snowflake Spikes
          for (let band = 0; band < 2; band++) {
            ctx.strokeStyle = band === 0 ? '#7dd3fc' : '#34d399';
            ctx.lineWidth = 26;
            ctx.globalAlpha = 0.45;
            ctx.beginPath();
            for (let x = 0; x <= W; x += 25) {
              const y = H * (0.25 + band * 0.48) + Math.sin(x * 0.015 + sp * 10 + band) * 65;
              if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        } else if (costumeId === 'blossom') {
          // Expanding 12-Petal Giant Lotus Mandala
          ctx.translate(W / 2, H / 2);
          ctx.rotate(sp * 2.5);
          for (let k = 0; k < 12; k++) {
            ctx.rotate(Math.PI / 6);
            ctx.fillStyle = k % 2 === 0 ? 'rgba(52,211,153,0.45)' : 'rgba(244,114,182,0.42)';
            ctx.beginPath();
            ctx.ellipse(0, -140 - sp * 140, 34, 110, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (costumeId === 'alchemist') {
          // Growing Eclipse Black Hole + Crimson Supernova Shockwaves
          const er = 40 + sp * 210;
          ctx.fillStyle = '#05010a';
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 10;
          ctx.globalAlpha = 0.9;
          ctx.beginPath(); ctx.arc(W / 2, H / 2, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(W / 2, H / 2, er * 1.35, 0, Math.PI * 2); ctx.stroke();
        } else {
          // Royal Master: 7 Golden Instrument Pillars + Sweeping Royal Laser
          for (let i = 0; i < 7; i++) {
            const px = (W / 8) * (i + 1);
            ctx.fillStyle = '#f6c945';
            ctx.globalAlpha = 0.45;
            ctx.fillRect(px - 14, 0, 28, H);
          }
          ctx.fillStyle = '#fffbeb';
          ctx.globalAlpha = 0.42 * Math.sin(sp * Math.PI);
          const bh = 70 + sp * 180;
          ctx.fillRect(0, H / 2 - bh / 2, W, bh);
        }
        ctx.restore();
      }

      // Bursting radial stars
      stars.forEach(st => {
        st.dist += st.spd;
        const x = W / 2 + Math.cos(st.ang) * st.dist;
        const y = H / 2 + Math.sin(st.ang) * st.dist;
        ctx.fillStyle = st.col;
        ctx.fillRect(x - st.sz, y - st.sz, st.sz * 2, st.sz * 2);
      });

      // Diagonal Flash Cut-in at start
      if (p < 0.16) {
        ctx.fillStyle = th.c2;
        ctx.globalAlpha = (0.16 - p) * 3;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }

      // Climax flash at end
      if (p > 0.8) {
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.min(0.96, (p - 0.8) * 4.8);
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }

      if (p >= 1) {
        finish();
        return;
      }
      ultRaf = requestAnimationFrame(frame);
    }

    ultRaf = requestAnimationFrame(frame);
  }

  return { stop, mountWorldBackdrop, mountFxCanvas, playCastEffect, playEffect, playUltimateVideo };
})();
