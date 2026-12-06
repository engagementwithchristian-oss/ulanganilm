// Pixel-Art SVG Sprites for Hero Costumes, Companions, Enemies/Bosses, and Instrument Diagrams
window.Sprites = (() => {
  const COSTUME_PALETTES = {
    atlm: { dress: '#f8fafc', trim: '#38bdf8', hair: '#78350f', skin: '#fde68a', hat: 'none', cape: '#0284c7', staff: '#38bdf8' },
    clara: { dress: '#a855f7', trim: '#f6c945', hair: '#92400e', skin: '#fde68a', hat: 'tiara', cape: '#6b21a8', staff: '#f6c945' },
    soldier: { dress: '#dc2626', trim: '#f6c945', hair: '#451a03', skin: '#fcd34d', hat: 'shako', cape: '#7f1d1d', staff: '#e2e8f0' },
    sugarplum: { dress: '#f472b6', trim: '#fbcfe8', hair: '#ec4899', skin: '#fde68a', hat: 'crown', cape: '#be185d', staff: '#f9a8d4' },
    snowqueen: { dress: '#bae6fd', trim: '#ffffff', hair: '#e0f2fe', skin: '#fef3c7', hat: 'icecrown', cape: '#0369a1', staff: '#7dd3fc' },
    blossom: { dress: '#10b981', trim: '#fde047', hair: '#065f46', skin: '#fde68a', hat: 'wreath', cape: '#047857', staff: '#6ee7b7' },
    alchemist: { dress: '#312e81', trim: '#c084fc', hair: '#1e1b4b', skin: '#fef08a', hat: 'goggles', cape: '#4c1d95', staff: '#a855f7' },
    royalmaster: { dress: '#f59e0b', trim: '#fffbeb', hair: '#7c2d12', skin: '#fde68a', hat: 'grandcrown', cape: '#991b1b', staff: '#fde047' }
  };

  function hero(costumeId = 'atlm', size = 96) {
    const p = COSTUME_PALETTES[costumeId] || COSTUME_PALETTES.atlm;
    let hatSvg = '';
    if (p.hat === 'tiara') hatSvg = `<rect x="5" y="1" width="6" height="1" fill="#f6c945"/><rect x="7" y="0" width="2" height="1" fill="#fff"/>`;
    if (p.hat === 'shako') hatSvg = `<rect x="5" y="0" width="6" height="3" fill="#1e1b4b"/><rect x="5" y="2" width="6" height="1" fill="#f6c945"/><rect x="7" y="0" width="2" height="1" fill="#ef4444"/>`;
    if (p.hat === 'crown' || p.hat === 'grandcrown') hatSvg = `<rect x="5" y="1" width="6" height="2" fill="#f6c945"/><rect x="5" y="0" width="1" height="1" fill="#f6c945"/><rect x="7" y="0" width="2" height="1" fill="#f43f5e"/><rect x="10" y="0" width="1" height="1" fill="#f6c945"/>`;
    if (p.hat === 'icecrown') hatSvg = `<rect x="5" y="1" width="6" height="1" fill="#e0f2fe"/><rect x="6" y="0" width="1" height="1" fill="#fff"/><rect x="9" y="0" width="1" height="1" fill="#fff"/>`;
    if (p.hat === 'wreath') hatSvg = `<rect x="4" y="1" width="8" height="1" fill="#10b981"/><rect x="6" y="1" width="1" height="1" fill="#f472b6"/><rect x="9" y="1" width="1" height="1" fill="#fde047"/>`;
    if (p.hat === 'goggles') hatSvg = `<rect x="5" y="2" width="6" height="1" fill="#c084fc"/><rect x="6" y="2" width="1" height="1" fill="#38bdf8"/><rect x="9" y="2" width="1" height="1" fill="#38bdf8"/>`;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <!-- Cape -->
        <rect x="3" y="7" width="10" height="7" fill="${p.cape}"/>
        <!-- Hair & Head -->
        <rect x="5" y="2" width="6" height="5" fill="${p.hair}"/>
        <rect x="6" y="3" width="4" height="4" fill="${p.skin}"/>
        <rect x="6" y="4" width="1" height="1" fill="#111"/>
        <rect x="9" y="4" width="1" height="1" fill="#111"/>
        ${hatSvg}
        <!-- Body / Dress / Lab Coat -->
        <rect x="5" y="7" width="6" height="6" fill="${p.dress}"/>
        <rect x="4" y="11" width="8" height="2" fill="${p.dress}"/>
        <rect x="7" y="7" width="2" height="5" fill="${p.trim}"/>
        <rect x="5" y="9" width="6" height="1" fill="${p.trim}"/>
        <!-- Arms -->
        <rect x="3" y="8" width="2" height="3" fill="${p.dress}"/>
        <rect x="11" y="8" width="2" height="3" fill="${p.dress}"/>
        <!-- Magic Lab Wand / Key Staff -->
        <rect x="13" y="4" width="1" height="9" fill="#92400e"/>
        <rect x="12" y="2" width="3" height="2" fill="${p.staff}"/>
        <rect x="13" y="3" width="1" height="1" fill="#fff"/>
        <!-- Boots -->
        <rect x="5" y="13" width="2" height="2" fill="#1e293b"/>
        <rect x="9" y="13" width="2" height="2" fill="#1e293b"/>
      </svg>`;
  }

  function pet(petId = 'none', size = 46) {
    if (!petId || petId === 'none') return '';
    if (petId === 'mouse') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges">
        <rect x="2" y="2" width="2" height="2" fill="#94a3b8"/>
        <rect x="7" y="2" width="2" height="2" fill="#94a3b8"/>
        <rect x="3" y="4" width="6" height="5" fill="#cbd5e1"/>
        <rect x="4" y="5" width="1" height="1" fill="#dc2626"/>
        <rect x="7" y="5" width="1" height="1" fill="#dc2626"/>
        <rect x="5" y="6" width="2" height="1" fill="#f472b6"/>
        <rect x="5" y="8" width="2" height="1" fill="#f6c945"/>
        <rect x="9" y="7" width="2" height="1" fill="#f6c945"/>
      </svg>`;
    }
    if (petId === 'owl') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges">
        <rect x="3" y="1" width="2" height="2" fill="#38bdf8"/>
        <rect x="7" y="1" width="2" height="2" fill="#38bdf8"/>
        <rect x="3" y="3" width="6" height="6" fill="#0284c7"/>
        <rect x="4" y="4" width="2" height="2" fill="#fef08a"/>
        <rect x="7" y="4" width="2" height="2" fill="#fef08a"/>
        <rect x="5" y="6" width="2" height="1" fill="#f59e0b"/>
        <rect x="4" y="7" width="4" height="2" fill="#e0f2fe"/>
      </svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges">
      <rect x="5" y="1" width="2" height="1" fill="#f6c945"/>
      <rect x="4" y="2" width="4" height="1" fill="#f6c945"/>
      <rect x="3" y="3" width="6" height="6" fill="#fde047"/>
      <rect x="4" y="4" width="4" height="4" fill="#fffbeb"/>
      <rect x="4" y="9" width="4" height="1" fill="#b45309"/>
    </svg>`;
  }

  function companion(compId = 'none', size = 64) {
    if (!compId || compId === 'none') return '';
    if (compId === 'nutcracker_knight') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <rect x="4" y="0" width="8" height="3" fill="#1e293b"/>
        <rect x="4" y="2" width="8" height="1" fill="#f6c945"/>
        <rect x="7" y="0" width="2" height="1" fill="#ef4444"/>
        <rect x="5" y="3" width="6" height="4" fill="#fde68a"/>
        <rect x="6" y="4" width="1" height="1" fill="#111"/>
        <rect x="9" y="4" width="1" height="1" fill="#111"/>
        <rect x="6" y="6" width="4" height="1" fill="#78350f"/>
        <rect x="4" y="7" width="8" height="6" fill="#b91c3b"/>
        <rect x="7" y="7" width="2" height="5" fill="#f6c945"/>
        <rect x="1" y="7" width="3" height="5" fill="#38bdf8"/>
        <rect x="2" y="8" width="1" height="3" fill="#f6c945"/>
        <rect x="12" y="4" width="2" height="8" fill="#cbd5e1"/>
        <rect x="12" y="10" width="2" height="1" fill="#f6c945"/>
        <rect x="5" y="13" width="2" height="2" fill="#0f172a"/>
        <rect x="9" y="13" width="2" height="2" fill="#0f172a"/>
      </svg>`;
    }
    if (compId === 'sugar_mage') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <rect x="6" y="0" width="4" height="2" fill="#f472b6"/>
        <rect x="4" y="2" width="8" height="1" fill="#fde047"/>
        <rect x="5" y="3" width="6" height="4" fill="#fbcfe8"/>
        <rect x="6" y="4" width="1" height="1" fill="#701a75"/>
        <rect x="9" y="4" width="1" height="1" fill="#701a75"/>
        <rect x="4" y="7" width="8" height="6" fill="#a855f7"/>
        <rect x="6" y="7" width="4" height="6" fill="#f472b6"/>
        <rect x="2" y="8" width="2" height="4" fill="#c084fc"/>
        <rect x="12" y="8" width="2" height="4" fill="#c084fc"/>
        <rect x="14" y="3" width="1" height="10" fill="#fde047"/>
        <rect x="13" y="1" width="3" height="3" fill="#34d399"/>
        <rect x="5" y="13" width="2" height="2" fill="#4c1d95"/>
        <rect x="9" y="13" width="2" height="2" fill="#4c1d95"/>
      </svg>`;
    }
    // lab_automaton
    return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
      <rect x="7" y="0" width="2" height="2" fill="#38bdf8"/>
      <rect x="4" y="2" width="8" height="5" fill="#475569"/>
      <rect x="5" y="3" width="6" height="3" fill="#0f172a"/>
      <rect x="6" y="4" width="1" height="1" fill="#34d399"/>
      <rect x="9" y="4" width="1" height="1" fill="#34d399"/>
      <rect x="3" y="7" width="10" height="6" fill="#334155"/>
      <rect x="6" y="8" width="4" height="3" fill="#0284c7"/>
      <rect x="7" y="9" width="2" height="1" fill="#fde047"/>
      <rect x="1" y="7" width="2" height="5" fill="#64748b"/>
      <rect x="13" y="7" width="2" height="5" fill="#64748b"/>
      <rect x="5" y="13" width="2" height="2" fill="#1e293b"/>
      <rect x="9" y="13" width="2" height="2" fill="#1e293b"/>
    </svg>`;
  }

  function enemy(spriteKey, isBoss = false, size = 104, evolved = false) {
    const map = {
      prism: { body: '#38bdf8', eye: '#fef08a', core: '#e0f2fe', crown: '#f6c945' },
      ion: { body: '#06b6d4', eye: '#f43f5e', core: '#a5f3fc', crown: '#38bdf8' },
      clot: { body: '#e11d48', eye: '#fde047', core: '#fda4af', crown: '#f472b6' },
      wax: { body: '#10b981', eye: '#fff', core: '#fde68a', crown: '#f59e0b' },
      helix: { body: '#059669', eye: '#f43f5e', core: '#a7f3d0', crown: '#fde047' },
      volt: { body: '#7c3aed', eye: '#38bdf8', core: '#e9d5ff', crown: '#f6c945' },
      alchemist: { body: '#6d28d9', eye: '#fde047', core: '#f43f5e', crown: '#f6c945' }
    };
    const c = map[spriteKey] || map.prism;
    const bodyCol = evolved ? '#991b1b' : c.body;
    const eyeCol = evolved ? '#ff0055' : c.eye;
    const crown = (isBoss || evolved)
      ? `<rect x="4" y="0" width="8" height="2" fill="${evolved ? '#ef4444' : c.crown}"/><rect x="3" y="0" width="1" height="2" fill="#fde047"/><rect x="7" y="0" width="2" height="1" fill="#fff"/><rect x="12" y="0" width="1" height="2" fill="#fde047"/>`
      : '';
    const aura = evolved
      ? `<rect x="1" y="2" width="14" height="12" fill="#ef4444" opacity="0.22"/><rect x="0" y="3" width="1" height="8" fill="#f59e0b"/><rect x="15" y="3" width="1" height="8" fill="#f59e0b"/>`
      : '';
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        ${aura}
        ${crown}
        <rect x="3" y="2" width="10" height="10" fill="${bodyCol}"/>
        <rect x="2" y="4" width="12" height="6" fill="${bodyCol}"/>
        <rect x="4" y="4" width="8" height="6" fill="${c.core}" opacity="0.35"/>
        <!-- Eyes -->
        <rect x="4" y="5" width="2" height="2" fill="#111"/>
        <rect x="10" y="5" width="2" height="2" fill="#111"/>
        <rect x="5" y="5" width="1" height="1" fill="${eyeCol}"/>
        <rect x="10" y="5" width="1" height="1" fill="${eyeCol}"/>
        <!-- Mouth -->
        <rect x="5" y="9" width="6" height="2" fill="#111"/>
        <rect x="6" y="9" width="1" height="1" fill="#fff"/>
        <rect x="9" y="9" width="1" height="1" fill="#fff"/>
        <!-- Arms / Claws -->
        <rect x="0" y="6" width="2" height="4" fill="${evolved ? '#fde047' : c.crown}"/>
        <rect x="14" y="6" width="2" height="4" fill="${evolved ? '#fde047' : c.crown}"/>
        <!-- Base -->
        <rect x="4" y="12" width="3" height="3" fill="${bodyCol}"/>
        <rect x="9" y="12" width="3" height="3" fill="${bodyCol}"/>
      </svg>`;
  }

  // Interactive SVG Diagrams for Buku (Hotspot Highlightable)
  function instrumentDiagram(babId, activeHotspotId = null) {
    const hi = (id) => (activeHotspotId === id ? 'stroke="#fde047" stroke-width="3.5" filter="url(#glow)"' : 'stroke="#64748b" stroke-width="1.5"');
    const defs = `<defs><filter id="glow"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#fde047"/></filter></defs>`;

    if (babId === 'bab8') {
      // Fotometer & Spektrofotometer
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="15" y="18" width="390" height="195" rx="8" fill="#111827" stroke="#d4af37" stroke-width="2"/>
        <text x="210" y="36" fill="#fde68a" font-size="11" text-anchor="middle" font-weight="bold">SKEMA SPEKTROFOTOMETER &amp; FOTOMETER</text>
        <rect x="28" y="60" width="62" height="54" rx="4" fill="#f59e0b" ${hi('lamp')}/><text x="59" y="90" fill="#111" font-size="10" text-anchor="middle" font-weight="bold">Lampu</text>
        <line x1="90" y1="87" x2="115" y2="87" stroke="#fde047" stroke-width="3" stroke-dasharray="4 2"/>
        <polygon points="115,60 165,72 165,102 115,114" fill="#38bdf8" ${hi('mono')}/><text x="140" y="91" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="bold">Monokrom.</text>
        <line x1="165" y1="87" x2="195" y2="87" stroke="#34d399" stroke-width="3"/>
        <rect x="195" y="55" width="42" height="68" rx="3" fill="#0ea5e9" fill-opacity="0.45" ${hi('kuvet')}/><text x="216" y="92" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Kuvet</text>
        <line x1="237" y1="87" x2="270" y2="87" stroke="#34d399" stroke-width="2"/>
        <rect x="270" y="62" width="56" height="50" rx="4" fill="#8b5cf6" ${hi('detektor')}/><text x="298" y="91" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Detektor</text>
        <rect x="340" y="62" width="52" height="50" rx="4" fill="#065f46" ${hi('display')}/><text x="366" y="90" fill="#a7f3d0" font-size="9" text-anchor="middle" font-weight="bold">Display A/%T</text>
        <!-- Aspirator & Peristaltic Pump for Fotometer -->
        <rect x="34" y="142" width="110" height="46" rx="4" fill="#1e293b" ${hi('inkubator')}/><text x="89" y="169" fill="#f9a8d4" font-size="9.5" text-anchor="middle" font-weight="bold">Inkubator &amp; Aspirator</text>
        <rect x="160" y="142" width="115" height="46" rx="4" fill="#1e293b" ${hi('pompa')}/><text x="217" y="169" fill="#7dd3fc" font-size="9.5" text-anchor="middle" font-weight="bold">Pompa Peristaltik</text>
        <rect x="290" y="142" width="102" height="46" rx="4" fill="#450a0a" ${hi('outlet')}/><text x="341" y="169" fill="#fca5a5" font-size="9.5" text-anchor="middle" font-weight="bold">Outlet Limbah</text>
      </svg>`;
    }
    if (babId === 'bab9') {
      // ISE
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="15" y="16" width="390" height="198" rx="8" fill="#0b1324" stroke="#38bdf8" stroke-width="2"/>
        <text x="210" y="34" fill="#bae6fd" font-size="11" text-anchor="middle" font-weight="bold">PRINSIP PENGUKURAN ION SELECTIVE ELECTRODE (ISE)</text>
        <rect x="90" y="45" width="240" height="34" rx="4" fill="#1e293b" ${hi('voltmeter')}/><text x="210" y="66" fill="#fde047" font-size="10" text-anchor="middle" font-weight="bold">Voltmeter / Sistem Potensiometri (mV)</text>
        <line x1="130" y1="79" x2="130" y2="105" stroke="#fde047" stroke-width="2.5"/>
        <line x1="290" y1="79" x2="290" y2="105" stroke="#fde047" stroke-width="2.5"/>
        <rect x="95" y="105" width="70" height="72" rx="4" fill="#0e7490" ${hi('ise_elec')}/><text x="130" y="138" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Elektroda ISE</text>
        <rect x="95" y="170" width="70" height="10" fill="#f472b6" ${hi('membran')}/><text x="130" y="196" fill="#f9a8d4" font-size="9" text-anchor="middle" font-weight="bold">Membran Selektif</text>
        <rect x="255" y="105" width="70" height="75" rx="4" fill="#475569" ${hi('ref_elec')}/><text x="290" y="142" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Reference Elec.</text>
        <rect x="70" y="158" width="280" height="46" rx="4" fill="#0284c7" fill-opacity="0.22" ${hi('sample')}/>
        <text x="210" y="176" fill="#7dd3fc" font-size="9.5" text-anchor="middle">Sampel / SnapPak (Na⁺, K⁺, Cl⁻, Ca²⁺, Li⁺)</text>
        <rect x="28" y="105" width="54" height="75" rx="4" fill="#065f46" ${hi('snappak')}/><text x="55" y="145" fill="#a7f3d0" font-size="8.5" text-anchor="middle" font-weight="bold">SnapPak</text>
        <rect x="338" y="105" width="56" height="75" rx="4" fill="#7f1d1d" ${hi('pump')}/><text x="366" y="145" fill="#fecaca" font-size="8.5" text-anchor="middle" font-weight="bold">Peristaltik</text>
      </svg>`;
    }
    if (babId === 'bab6') {
      // Hematology Analyzer
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="15" y="15" width="390" height="200" rx="8" fill="#1b1026" stroke="#f472b6" stroke-width="2"/>
        <text x="210" y="34" fill="#fbcfe8" font-size="11" text-anchor="middle" font-weight="bold">ANATOMI HEMATOLOGY ANALYZER</text>
        <rect x="30" y="50" width="110" height="65" rx="4" fill="#0f172a" ${hi('display')}/><text x="85" y="85" fill="#34d399" font-size="10" text-anchor="middle" font-weight="bold">Display &amp; Menu</text>
        <rect x="160" y="50" width="95" height="65" rx="4" fill="#be185d" ${hi('probe')}/><text x="207" y="85" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Probe Aspirasi</text>
        <rect x="275" y="50" width="115" height="65" rx="4" fill="#1e3a8a" ${hi('aperture')}/><text x="332" y="80" fill="#bae6fd" font-size="9.5" text-anchor="middle" font-weight="bold">Aperture Impedansi</text><text x="332" y="96" fill="#fde047" font-size="8.5" text-anchor="middle">&amp; Fotometri Hb</text>
        <rect x="30" y="135" width="110" height="60" rx="4" fill="#065f46" ${hi('reagen')}/><text x="85" y="168" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-weight="bold">Diluent / Lyse / Cleaner</text>
        <rect x="160" y="135" width="105" height="60" rx="4" fill="#334155" ${hi('pompa')}/><text x="212" y="168" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Pompa &amp; Katup</text>
        <rect x="285" y="135" width="105" height="60" rx="4" fill="#7f1d1d" ${hi('waste')}/><text x="337" y="168" fill="#fecaca" font-size="9.5" text-anchor="middle" font-weight="bold">Waste &amp; SIL</text>
      </svg>`;
    }
    if (babId === 'bab7') {
      // Tissue Processor & Mikrotom
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="15" y="15" width="190" height="200" rx="8" fill="#09221a" stroke="#34d399" stroke-width="2"/>
        <text x="110" y="34" fill="#a7f3d0" font-size="10" text-anchor="middle" font-weight="bold">TISSUE PROCESSOR</text>
        <rect x="30" y="48" width="160" height="34" rx="4" fill="#1e293b" ${hi('panel_tp')}/><text x="110" y="69" fill="#fde047" font-size="9" text-anchor="middle" font-weight="bold">Panel Kontrol &amp; Vakum</text>
        <circle cx="110" cy="132" r="40" fill="#065f46" ${hi('carousel')}/><text x="110" y="130" fill="#fff" font-size="8.5" text-anchor="middle" font-weight="bold">Basket &amp; Botol</text><text x="110" y="142" fill="#a7f3d0" font-size="8" text-anchor="middle">Etanol / Xylol</text>
        <rect x="35" y="182" width="150" height="24" rx="4" fill="#b45309" ${hi('paraffin')}/><text x="110" y="198" fill="#fef3c7" font-size="8.5" text-anchor="middle" font-weight="bold">Bak Parafin 56–60°C</text>

        <rect x="215" y="15" width="190" height="200" rx="8" fill="#1a1c2e" stroke="#f6c945" stroke-width="2"/>
        <text x="310" y="34" fill="#fde68a" font-size="10" text-anchor="middle" font-weight="bold">MIKROTOM (3–5 µm)</text>
        <circle cx="366" cy="115" r="28" fill="#475569" ${hi('handwheel')}/><text x="366" y="119" fill="#fff" font-size="8.5" text-anchor="middle" font-weight="bold">Hand Wheel</text>
        <rect x="232" y="70" width="85" height="36" rx="4" fill="#fde68a" ${hi('blockholder')}/><text x="274" y="92" fill="#111" font-size="8.5" text-anchor="middle" font-weight="bold">Block Holder</text>
        <rect x="232" y="122" width="85" height="26" rx="3" fill="#cbd5e1" ${hi('blade')}/><text x="274" y="139" fill="#111" font-size="8.5" text-anchor="middle" font-weight="bold">Blade &amp; Holder</text>
        <rect x="232" y="166" width="145" height="34" rx="4" fill="#0f172a" ${hi('micrometer')}/><text x="304" y="187" fill="#38bdf8" font-size="9" text-anchor="middle" font-weight="bold">Skala Mikrometer (µm)</text>
      </svg>`;
    }
    if (babId === 'bab2') {
      // PCR Thermal Cycler
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="35" y="18" width="350" height="194" rx="10" fill="#0b1d1a" stroke="#10b981" stroke-width="2.5"/>
        <text x="210" y="38" fill="#6ee7b7" font-size="11" text-anchor="middle" font-weight="bold">THERMAL CYCLER (ALAT PCR)</text>
        <rect x="65" y="50" width="290" height="34" rx="4" fill="#b45309" ${hi('lid')}/><text x="210" y="71" fill="#fffbeb" font-size="10" text-anchor="middle" font-weight="bold">Heated Lid (Pemanas Tutup Anti-Kondensasi)</text>
        <rect x="85" y="92" width="250" height="44" rx="4" fill="#334155" ${hi('block')}/><text x="210" y="114" fill="#fde047" font-size="10" text-anchor="middle" font-weight="bold">Heating Block (Tabung PCR 95°C / 55°C / 72°C)</text>
        <rect x="65" y="148" width="135" height="48" rx="4" fill="#064e3b" ${hi('peltier')}/><text x="132" y="176" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-weight="bold">Sistem Pemanas/Pendingin</text>
        <rect x="215" y="148" width="140" height="48" rx="4" fill="#1e293b" ${hi('display')}/><text x="285" y="176" fill="#38bdf8" font-size="9.5" text-anchor="middle" font-weight="bold">Touchscreen &amp; Firmware</text>
      </svg>`;
    }
    if (babId === 'bab5') {
      // Elektroforesis PowerPac + Mini-Sub Cell GT
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="18" y="25" width="150" height="175" rx="6" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/>
        <text x="93" y="45" fill="#e9d5ff" font-size="9.5" text-anchor="middle" font-weight="bold">POWERPAC BASIC</text>
        <rect x="33" y="58" width="120" height="44" rx="3" fill="#090d16" ${hi('ps_display')}/><text x="93" y="84" fill="#f87171" font-size="10" text-anchor="middle" font-weight="bold">LED 10–300V / 4–400mA</text>
        <rect x="33" y="114" width="120" height="36" rx="3" fill="#312e81" ${hi('ps_ctrl')}/><text x="93" y="136" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">CV / CC + Timer 999m</text>
        <circle cx="62" cy="174" r="10" fill="#dc2626" ${hi('ps_out')}/><circle cx="122" cy="174" r="10" fill="#111" ${hi('ps_out')}/>

        <path d="M122,174 L210,174 L210,76" stroke="#94a3b8" stroke-width="3" fill="none"/>
        <path d="M62,174 L185,174 L185,190 L385,190 L385,76" stroke="#ef4444" stroke-width="2.5" fill="none"/>

        <rect x="195" y="25" width="210" height="150" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <text x="300" y="45" fill="#bae6fd" font-size="9.5" text-anchor="middle" font-weight="bold">MINI-SUB CELL GT (Maks 150V/10W)</text>
        <rect x="210" y="56" width="180" height="22" rx="3" fill="#38bdf8" fill-opacity="0.25" ${hi('lid')}/><text x="300" y="71" fill="#e0f2fe" font-size="9" text-anchor="middle" font-weight="bold">Safety Lid &amp; Polaritas (- ke +)</text>
        <rect x="215" y="86" width="170" height="72" rx="4" fill="#1e293b" ${hi('tray')}/><text x="300" y="114" fill="#fde047" font-size="9" text-anchor="middle" font-weight="bold">UVTP Tray 7×7cm + Gel</text><text x="300" y="130" fill="#a7f3d0" font-size="8.5" text-anchor="middle">Sumur (Katode) → Anode (+)</text>
      </svg>`;
    }
    if (babId === 'bab3') {
      // ELISA Diatek DR-200Bc
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="20" y="18" width="380" height="194" rx="8" fill="#17112b" stroke="#f6c945" stroke-width="2"/>
        <text x="210" y="38" fill="#fde68a" font-size="10.5" text-anchor="middle" font-weight="bold">ELISA READER DIATEK DR-200Bc</text>
        <rect x="38" y="54" width="150" height="64" rx="4" fill="#0c4a6e" ${hi('screen')}/><text x="113" y="88" fill="#e0f2fe" font-size="9.5" text-anchor="middle" font-weight="bold">Layar Sentuh 7" (ARM)</text>
        <rect x="206" y="54" width="176" height="64" rx="4" fill="#312e81" ${hi('optics')}/><text x="294" y="80" fill="#fde047" font-size="9" text-anchor="middle" font-weight="bold">Lampu Halogen + Filter</text><text x="294" y="96" fill="#c4b5fd" font-size="8.5" text-anchor="middle">405, 450, 492, 630 nm (8-ch)</text>
        <rect x="38" y="134" width="215" height="60" rx="4" fill="#065f46" ${hi('tray')}/><text x="145" y="162" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-weight="bold">Plate Carrier 48/96-Well</text><text x="145" y="177" fill="#fff" font-size="8">Linear Shaking &amp; 0.000–4.000 A</text>
        <rect x="270" y="134" width="112" height="60" rx="4" fill="#475569" ${hi('printer')}/><text x="326" y="168" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Printer &amp; USB/LAN</text>
      </svg>`;
    }
    if (babId === 'bab4') {
      // Kromatografi HPLC Vanquish & GC
      return `<svg viewBox="0 0 420 230" width="100%" style="max-width:440px">
        ${defs}
        <rect x="18" y="16" width="384" height="198" rx="8" fill="#130f26" stroke="#c084fc" stroke-width="2"/>
        <text x="210" y="34" fill="#e9d5ff" font-size="10.5" text-anchor="middle" font-weight="bold">SISTEM HPLC (VANQUISH) &amp; KROMATOGRAFI</text>
        <rect x="32" y="48" width="84" height="58" rx="4" fill="#0e7490" ${hi('reservoir')}/><text x="74" y="80" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Solvent Rack</text>
        <rect x="128" y="48" width="84" height="58" rx="4" fill="#6d28d9" ${hi('pump')}/><text x="170" y="80" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Pump &amp; Degasser</text>
        <rect x="224" y="48" width="84" height="58" rx="4" fill="#be185d" ${hi('sampler')}/><text x="266" y="80" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">Autosampler</text>
        <rect x="320" y="48" width="68" height="58" rx="4" fill="#b45309" ${hi('oven')}/><text x="354" y="80" fill="#fff" font-size="8.5" text-anchor="middle" font-weight="bold">Column Oven</text>
        <rect x="32" y="126" width="170" height="68" rx="4" fill="#065f46" ${hi('detector')}/><text x="117" y="164" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-weight="bold">Detektor UV/Vis &amp; Flow Cell</text>
        <rect x="216" y="126" width="172" height="68" rx="4" fill="#0f172a" ${hi('datasys')}/><text x="302" y="164" fill="#fde047" font-size="9.5" text-anchor="middle" font-weight="bold">Kromatogram &amp; Waste</text>
      </svg>`;
    }
    // Generic Bab 1 / Bab 10 Overview diagram
    return `<svg viewBox="0 0 420 220" width="100%" style="max-width:440px">
      ${defs}
      <rect x="20" y="20" width="380" height="180" rx="8" fill="#0f172a" stroke="#f6c945" stroke-width="2"/>
      <text x="210" y="42" fill="#fde68a" font-size="11" text-anchor="middle" font-weight="bold">ALUR MUTU INSTRUMENTASI LABORATORIUM MEDIK</text>
      <rect x="36" y="68" width="105" height="90" rx="5" fill="#1e3a8a" ${hi('pra')}/><text x="88" y="112" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">1. PRA-ANALITIK</text><text x="88" y="128" fill="#bae6fd" font-size="8" text-anchor="middle">ID, Tabung, Sampel</text>
      <rect x="158" y="68" width="105" height="90" rx="5" fill="#065f46" ${hi('analitik')}/><text x="210" y="112" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">2. ANALITIK</text><text x="210" y="128" fill="#a7f3d0" font-size="8" text-anchor="middle">Kalibrasi, QC, Alat</text>
      <rect x="280" y="68" width="105" height="90" rx="5" fill="#6d28d9" ${hi('pasca')}/><text x="332" y="112" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">3. PASCA-ANALITIK</text><text x="332" y="128" fill="#e9d5ff" font-size="8" text-anchor="middle">Validasi &amp; Lapor</text>
    </svg>`;
  }

  return { hero, pet, companion, enemy, instrumentDiagram };
})();
