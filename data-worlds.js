// 7 Worlds, 49 Levels (RPG Battle, Procedure Ordering, Materi, Simulator, Speed Quiz, Boss), and Shop Catalog
window.SHOP_DATA = {
  costumes: [
    { id: 'atlm', name: 'Seragam ATLM Pemula', price: 0, desc: 'Jas lab putih bersih dengan lencana kristal biru standar akademi.' },
    { id: 'clara', name: 'Gaun Pesta Clara', price: 80, desc: 'Gaun ungu kerajaan berhias pita emas khas malam Natal istana.' },
    { id: 'soldier', name: 'Prajurit Nutcracker', price: 140, desc: 'Seragam merah crimson dan topi shako penjaga gerbang empat alam.' },
    { id: 'sugarplum', name: 'Gaun Peri Gula', price: 200, desc: 'Kostum pastel berkilau dari Land of Sweets dengan mahkota permen.' },
    { id: 'snowqueen', name: 'Mantel Ratu Salju', price: 260, desc: 'Jubah biru es magis dengan mahkota kristal dari Land of Snow.' },
    { id: 'blossom', name: 'Gaun Taman Bunga', price: 320, desc: 'Busana zamrud berhiaskan bunga mekar dari Land of Flowers.' },
    { id: 'alchemist', name: 'Jas Alkemis Dunia Keempat', price: 400, desc: 'Jubah misterius ungu gelap dengan kacamata optik Fourth Realm.' },
    { id: 'royalmaster', name: 'Zirah Master ATLM Agung', price: 550, desc: 'Kostum legendaris berlapis emas bagi penakluk tujuh dunia!' }
  ],
  audio: [
    { id: 'musicbox', name: 'Kotak Musik Natal', price: 0, desc: 'Melodi kotak musik klasik yang hangat dan penuh keajaiban.' },
    { id: 'march', name: 'Pawai Prajurit Nutcracker', price: 90, desc: 'Irama pawai 8-bit penuh semangat untuk membakar motivasi belajar!' },
    { id: 'snow', name: 'Dansa Salju Kristal', price: 150, desc: 'Nada lembut berkilauan seperti salju turun di Istana Prisma.' },
    { id: 'flowers', name: 'Waltz Taman Bunga', price: 210, desc: 'Alunan waltz romantis dan whimsical khas Land of Flowers.' },
    { id: 'fourth', name: 'Simfoni Dunia Keempat', price: 280, desc: 'Musik dramatis bernuansa dark fairytale dan penuh ketegangan.' },
    { id: 'retro8', name: 'Chiptune 8-Bit Legendaris', price: 360, desc: 'Paket suara arcade retro cepat untuk para petualang sejati!' }
  ],
  pets: [
    { id: 'none', name: 'Tanpa Pendamping', price: 0, desc: 'Bertualang tanpa hewan peliharaan (Skill 5 terkunci sampai kamu memakai Pet!).', skillName: 'Skill 5 Terkunci', skillDesc: 'Pasang Hewan Peliharaan di Shop untuk membuka Skill 5 unik!' },
    { id: 'mouse', name: 'Tikus Jam Mekanik', price: 110, desc: 'Tikus kecil bermahkota roda gigi yang setia menemani (Skill 5: Serbuan Roda Gigi Mekanik).', skillName: 'Serbuan Roda Gigi', skillDesc: '38 DMG + efek Bleed (2 ronde) & +1 Mana dengan pusaran roda gigi!' },
    { id: 'owl', name: 'Burung Hantu Prisma', price: 220, desc: 'Penjaga ilmu pengetahuan bercahaya spektrum (Skill 5: Sinar Spektrum Kebijaksanaan).', skillName: 'Sinar Spektrum', skillDesc: '44 DMG + hapus semua Debuff diri & beri DEF Up (2 ronde)!' },
    { id: 'lantern', name: 'Lentera Natal Ajaib', price: 340, desc: 'Lentera melayang hangat penerang Fourth Realm (Skill 5: Cahaya Suci Lentera Natal).', skillName: 'Cahaya Suci Lentera', skillDesc: '36 DMG + Burn (2 ronde) ke musuh + pulihkan +28 HP & +18 Shield tim!' }
  ],
  items: [
    { id: 'hp_potion', name: 'Ramuan Kurva Sehat (HP)', price: 25, icon: '🧪', desc: 'Memulihkan +45 HP instan di dalam pertarungan dan menghentikan efek Bleed.', maxStack: 9 },
    { id: 'mp_potion', name: 'Eliksir Mana Kristal', price: 30, icon: '🔮', desc: 'Menambah +3 Mana seketika saat bertarung agar siap mengeluarkan Skill pamungkas!', maxStack: 9 },
    { id: 'shield_elixir', name: 'Tonik Perisai Kalibrasi', price: 40, icon: '🛡️', desc: 'Memberi +20 Shield serta efek DEF Up (-40% damage diterima) selama 2 ronde.', maxStack: 9 },
    { id: 'antidote_kit', name: 'Kit Netralisir Panacea', price: 35, icon: '✨', desc: 'Menghapus semua efek negatif (Bleed, Poison, Weak, Burn) dan memulihkan +20 HP.', maxStack: 9 },
    { id: 'rage_reagent', name: 'Reagen Overdrive ATLM', price: 45, icon: '🔥', desc: 'Meningkatkan serangan (ATK Up +45%) selama 2 ronde untuk memukul musuh lebih keras!', maxStack: 9 }
  ],
  companions: [
    { id: 'none', name: 'Tanpa Bala Bantuan AI', price: 0, role: 'Solo Murni', desc: 'Bertarung solo tanpa rekan AI (hanya kamu dan hewan pendamping).' },
    { id: 'nutcracker_knight', name: 'Ksatria Nutcracker Baja', price: 130, role: 'Tank & Penyerang', desc: 'Bala bantuan AI yang mendapat gilirannya sendiri! Menyerang musuh, bisa memicu Stun/Armor Break, dan memberi +12 Shield padamu.' },
    { id: 'sugar_mage', name: 'Penyihir Peri Gula', price: 180, role: 'Penyembuh & Mana', desc: 'Bala bantuan AI penyihir! Memulihkan +18 HP, memberi +1 Mana tiap beberapa aksi, dan menembakkan sihir cahaya.' },
    { id: 'lab_automaton', name: 'Automaton ATLM V-9', price: 240, role: 'Kritikal & Debuff', desc: 'Bala bantuan AI mekanik presisi! Menyerang dengan peluang Crit tinggi serta menanamkan Bleed/Burn pada musuh.' }
  ]
};

// ===== UNIQUE SKILL KITS PER COSTUME (Skills 1–4 + Full-Screen Ultimate) =====
window.COSTUME_SKILLS = {
  atlm: {
    theme: '#38bdf8',
    castSfx: 'cast_atlm',
    s1: { name: 'Tebasan Kunci Kalibrasi', cost: 0, dmg: 28, crit: 0.20, vfx: 'atlm_s1', sfx: 'atlm_s1', anim: 'anim-slash-lunge', desc: '28 DMG (20% Crit) dengan sabetan kunci kristal biru-emas.' },
    s2: { name: 'Siphon Reagen Presisi', cost: 2, dmg: 40, bleed: 2, heal: 12, vfx: 'atlm_s2', sfx: 'atlm_s2', anim: 'anim-spell-thrust', desc: '40 DMG + Bleed (2 ronde) ke musuh & serap +12 HP.' },
    s3: { name: 'Denyut Impedansi Kejutan', cost: 3, dmg: 46, stun: 1, armorBreak: 2, vfx: 'atlm_s3', sfx: 'atlm_s3', anim: 'anim-heavy-cast', desc: '46 DMG + STUN (skip 1 ronde) & Rapuh (2 ronde).' },
    s4: { name: 'Resonansi Empat Alam', cost: 4, dmg: 76, aoeDmg: 52, atkUp: 2, manaBoost: 2, vfx: 'ult_atlm', sfx: 'ult_atlm', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 76 DMG AoE + ATK+ & Mana+ (2 ronde)!' }
  },
  clara: {
    theme: '#c084fc',
    castSfx: 'cast_clara',
    s1: { name: 'Nada Kotak Musik', cost: 0, dmg: 26, heal: 6, crit: 0.15, vfx: 'clara_s1', sfx: 'clara_s1', anim: 'anim-spell-thrust', desc: '26 DMG gelombang melodi + pulihkan +6 HP diri.' },
    s2: { name: 'Tarian Pita Bintang', cost: 2, dmg: 38, atkUp: 2, manaBoost: 1, vfx: 'clara_s2', sfx: 'clara_s2', anim: 'anim-spin-grace', desc: '38 DMG pusaran pita ungu + beri ATK+ (2 ronde) & Mana+!' },
    s3: { name: 'Lonceng Tidur Malam Natal', cost: 3, dmg: 44, stun: 1, weak: 2, vfx: 'clara_s3', sfx: 'clara_s3', anim: 'anim-heavy-cast', desc: '44 DMG dentang lonceng + STUN (1 ronde) & Weak (2 ronde)!' },
    s4: { name: 'Simfoni Dansa Bintang', cost: 4, dmg: 78, aoeDmg: 54, teamHeal: 25, atkUp: 2, vfx: 'ult_clara', sfx: 'ult_clara', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 78 DMG AoE + pulihkan +25 HP tim & ATK+!' }
  },
  soldier: {
    theme: '#ef4444',
    castSfx: 'cast_soldier',
    s1: { name: 'Tusukan Pedang Baja', cost: 0, dmg: 32, shield: 6, crit: 0.18, vfx: 'soldier_s1', sfx: 'soldier_s1', anim: 'anim-slash-lunge', desc: '32 DMG tebasan baja crimson + +6 Perisai.' },
    s2: { name: 'Hantaman Perisai Benteng', cost: 2, dmg: 44, shield: 22, defUp: 2, vfx: 'soldier_s2', sfx: 'soldier_s2', anim: 'anim-defend', desc: '44 DMG + +22 Perisai & DEF+ (2 ronde)!' },
    s3: { name: 'Tembakan Meriam Kastanye', cost: 3, dmg: 52, stun: 1, armorBreak: 2, vfx: 'soldier_s3', sfx: 'soldier_s3', anim: 'anim-heavy-cast', desc: '52 DMG ledakan meriam + STUN (1 ronde) & Rapuh!' },
    s4: { name: 'Barisan Agung Nutcracker', cost: 4, dmg: 88, aoeDmg: 62, shield: 25, atkUp: 2, vfx: 'ult_soldier', sfx: 'ult_soldier', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 88 DMG AoE meriam raksasa + +25 Perisai & ATK+!' }
  },
  sugarplum: {
    theme: '#f472b6',
    castSfx: 'cast_sugar',
    s1: { name: 'Percikan Kristal Gula', cost: 0, dmg: 25, heal: 10, crit: 0.15, vfx: 'sugar_s1', sfx: 'sugar_s1', anim: 'anim-spell-thrust', desc: '25 DMG bintang permen + pulihkan +10 HP!' },
    s2: { name: 'Sirup Pemulih Manis', cost: 2, dmg: 34, teamHeal: 22, regen: 3, vfx: 'sugar_s2', sfx: 'sugar_s2', anim: 'anim-spin-grace', desc: '34 DMG + pulihkan +22 HP tim & Regen (3 ronde)!' },
    s3: { name: 'Kristalisasi Karamel', cost: 3, dmg: 44, stun: 1, bleed: 2, vfx: 'sugar_s3', sfx: 'sugar_s3', anim: 'anim-heavy-cast', desc: '44 DMG perangkap kristal + STUN (1 ronde) & Bleed!' },
    s4: { name: 'Badai Istana Peri Gula', cost: 4, dmg: 74, aoeDmg: 52, teamHeal: 35, cleanse: true, vfx: 'ult_sugarplum', sfx: 'ult_sugarplum', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 74 DMG AoE + +35 HP tim & hapus semua Debuff!' }
  },
  snowqueen: {
    theme: '#7dd3fc',
    castSfx: 'cast_snow',
    s1: { name: 'Tombak Es Prisma', cost: 0, dmg: 29, weak: 1, crit: 0.20, vfx: 'snow_s1', sfx: 'snow_s1', anim: 'anim-spell-thrust', desc: '29 DMG tombak es tajam + tanam Weak (1 ronde).' },
    s2: { name: 'Cermin Salju Pelindung', cost: 2, dmg: 38, shield: 20, defUp: 2, vfx: 'snow_s2', sfx: 'snow_s2', anim: 'anim-defend', desc: '38 DMG badai kristal + +20 Perisai & DEF+ (2 ronde)!' },
    s3: { name: 'Pembekuan Absolut', cost: 3, dmg: 48, stun: 1, armorBreak: 2, vfx: 'snow_s3', sfx: 'snow_s3', anim: 'anim-heavy-cast', desc: '48 DMG pilar es raksasa + STUN Beku (1 ronde) & Rapuh!' },
    s4: { name: 'Aurora Badai Salju Abadi', cost: 4, dmg: 84, aoeDmg: 58, stunChance: 0.65, defUp: 2, vfx: 'ult_snowqueen', sfx: 'ult_snowqueen', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 84 DMG AoE aurora es + peluang STUN & DEF+!' }
  },
  blossom: {
    theme: '#34d399',
    castSfx: 'cast_blossom',
    s1: { name: 'Sabetan Kelopak Zamrud', cost: 0, dmg: 27, crit: 0.28, manaOnCrit: 1, vfx: 'blossom_s1', sfx: 'blossom_s1', anim: 'anim-slash-lunge', desc: '27 DMG (28% Crit! Jika Crit dapat +1 Mana)!' },
    s2: { name: 'Spora Racun Taman', cost: 2, dmg: 36, poison: 3, bleed: 2, vfx: 'blossom_s2', sfx: 'blossom_s2', anim: 'anim-spin-grace', desc: '36 DMG kabut botani + Racun (3 ronde) & Bleed (2 ronde)!' },
    s3: { name: 'Akar Pengikat & Embun', cost: 3, dmg: 43, stun: 1, regen: 2, vfx: 'blossom_s3', sfx: 'blossom_s3', anim: 'anim-heavy-cast', desc: '43 DMG sulur akar + STUN (1 ronde) & Regen (2 ronde)!' },
    s4: { name: 'Mekarnya Taman Keabadian', cost: 4, dmg: 78, aoeDmg: 55, teamHeal: 25, regen: 2, poison: 2, vfx: 'ult_blossom', sfx: 'ult_blossom', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 78 DMG AoE + +25 HP & Regen tim + Racun musuh!' }
  },
  alchemist: {
    theme: '#a855f7',
    castSfx: 'cast_alch',
    s1: { name: 'Panah Arkana Gelap', cost: 0, dmg: 30, armorBreak: 1, crit: 0.22, vfx: 'alch_s1', sfx: 'alch_s1', anim: 'anim-spell-thrust', desc: '30 DMG energi ungu + Rapuh (1 ronde).' },
    s2: { name: 'Api Transmutasi Reagen', cost: 2, dmg: 44, burn: 3, gainMana: 1, vfx: 'alch_s2', sfx: 'alch_s2', anim: 'anim-heavy-cast', desc: '44 DMG ledakan api + Burn (3 ronde) & serap +1 Mana!' },
    s3: { name: 'Distorsi Medan Tegangan', cost: 3, dmg: 48, stun: 1, weak: 2, vfx: 'alch_s3', sfx: 'alch_s3', anim: 'anim-heavy-cast', desc: '48 DMG retakan arkana + STUN (1 ronde) & Weak!' },
    s4: { name: 'Supernova Alkemis Keempat', cost: 4, dmg: 92, aoeDmg: 65, burn: 2, armorBreak: 2, vfx: 'ult_alchemist', sfx: 'ult_alchemist', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 92 DMG AoE gerhana + Burn & Armor Break semua musuh!' }
  },
  royalmaster: {
    theme: '#f6c945',
    castSfx: 'cast_royal',
    s1: { name: 'Sabetan Raja Laboratorium', cost: 0, dmg: 35, crit: 0.28, vfx: 'royal_s1', sfx: 'royal_s1', anim: 'anim-slash-lunge', desc: '35 DMG sabetan emas menyala (28% Crit)!' },
    s2: { name: 'Sinar Validasi Agung', cost: 2, dmg: 46, bleed: 2, heal: 18, shield: 12, vfx: 'royal_s2', sfx: 'royal_s2', anim: 'anim-spell-thrust', desc: '46 DMG + Bleed (2 ronde) + +18 HP & +12 Shield!' },
    s3: { name: 'Vonis Kalibrasi Mutlak', cost: 3, dmg: 54, stun: 1, armorBreak: 2, vfx: 'royal_s3', sfx: 'royal_s3', anim: 'anim-heavy-cast', desc: '54 DMG palu cahaya + STUN (1 ronde) & Rapuh (2 ronde)!' },
    s4: { name: 'Titah Agung Empat Alam', cost: 4, dmg: 98, aoeDmg: 70, atkUp: 2, defUp: 2, teamHeal: 20, shield: 20, vfx: 'ult_royalmaster', sfx: 'ult_royalmaster', anim: 'anim-ult-ascend', desc: 'ULTIMATE! 98 DMG AoE + ATK+, DEF+, +20 HP & +20 Shield!' }
  }
};

// ===== UNIQUE PET SKILL 5 KITS (ONLY UNLOCKED WHEN PET EQUIPPED) =====
window.PET_SKILLS = {
  mouse: {
    name: 'Serbuan Roda Gigi Mekanik',
    cost: 1, dmg: 38, bleed: 2, gainMana: 1,
    castSfx: 'cast_pet_mouse', castColor: '#f6c945',
    anim: 'anim-pet-mouse', vfx: 'pet_mouse', sfx: 'pet_mouse',
    desc: '38 DMG pusaran roda gigi + efek Bleed (2 ronde) & +1 Mana!'
  },
  owl: {
    name: 'Sinar Spektrum Kebijaksanaan',
    cost: 1, dmg: 44, cleanse: true, defUp: 2,
    castSfx: 'cast_pet_owl', castColor: '#38bdf8',
    anim: 'anim-pet-owl', vfx: 'pet_owl', sfx: 'pet_owl',
    desc: '44 DMG sinar pelangi + hapus semua Debuff diri & DEF+ (2 ronde)!'
  },
  lantern: {
    name: 'Cahaya Suci Lentera Natal',
    cost: 1, dmg: 36, burn: 2, teamHeal: 28, teamShield: 18,
    castSfx: 'cast_pet_lantern', castColor: '#fde047',
    anim: 'anim-pet-lantern', vfx: 'pet_lantern', sfx: 'pet_lantern',
    desc: '36 DMG + Burn (2 ronde) + pulihkan +28 HP & +18 Shield ke tim!'
  }
};

// ===== WORLD-THEMED ENEMY SKILL KITS =====
window.WORLD_ENEMY_SKILLS = {
  w1: {
    heavy: { name: 'Kilatan Laser Kuvet', vfx: 'enemy_beam', sfx: 'enemy_beam', color: '#38bdf8' },
    status: { name: 'Bias Cahaya Menyilaukan', debuff: 'weak', vfx: 'enemy_status', sfx: 'enemy_status', color: '#fde047' },
    buff: { name: 'Kalibrasi Prisma Gelap', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#7dd3fc' }
  },
  w2: {
    heavy: { name: 'Gelombang Potensial Ion', vfx: 'enemy_thunder', sfx: 'enemy_thunder', color: '#22d3ee' },
    status: { name: 'Sumbatan Membran PVC', debuff: 'stun', vfx: 'enemy_thunder', sfx: 'enemy_thunder', color: '#f472b6' },
    buff: { name: 'Kondisioning Elektroda', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#06b6d4' }
  },
  w3: {
    heavy: { name: 'Hantaman Golem Bekuan', vfx: 'enemy_slash', sfx: 'enemy_heavy', color: '#f43f5e' },
    status: { name: 'Tumpahan Reagen Lisis', debuff: 'bleed', vfx: 'enemy_poison', sfx: 'enemy_poison', color: '#e11d48' },
    buff: { name: 'Koagulasi Pelindung', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#fb7185' }
  },
  w4: {
    heavy: { name: 'Tebasan Pisau Mikrotom', vfx: 'enemy_slash', sfx: 'enemy_heavy', color: '#34d399' },
    status: { name: 'Uap Xylol & Parafin Panas', debuff: 'burn', vfx: 'enemy_fire', sfx: 'enemy_fire', color: '#f59e0b' },
    buff: { name: 'Lapisan Lilin Parafin', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#10b981' }
  },
  w5: {
    heavy: { name: 'Ledakan Denaturasi 95°C', vfx: 'enemy_fire', sfx: 'enemy_fire', color: '#f97316' },
    status: { name: 'Kontaminasi Amplicon', debuff: 'poison', vfx: 'enemy_poison', sfx: 'enemy_poison', color: '#10b981' },
    buff: { name: 'Amplifikasi Eksponensial', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#34d399' }
  },
  w6: {
    heavy: { name: 'Sengatan PowerPac 300V', vfx: 'enemy_thunder', sfx: 'enemy_thunder', color: '#a855f7' },
    status: { name: 'Arus Pendek Medan Gel', debuff: 'stun', vfx: 'enemy_thunder', sfx: 'enemy_thunder', color: '#38bdf8' },
    buff: { name: 'Crossover Tegangan Tinggi', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#c084fc' }
  },
  w7: {
    heavy: { name: 'Overpressure Kolom Vanquish', vfx: 'enemy_beam', sfx: 'enemy_beam', color: '#c084fc' },
    status: { name: 'Elusi Konjugat Beracun', debuff: 'poison', vfx: 'enemy_poison', sfx: 'enemy_poison', color: '#f43f5e' },
    buff: { name: 'Puncak Kromatogram Gelap', vfx: 'enemy_buff', sfx: 'enemy_buff', color: '#f6c945' }
  }
};

window.WORLDS = [
  {
    id: 'w1',
    num: 1,
    name: 'Fotometer & Spektrometer',
    realm: 'Land of Snow',
    realmKey: 'snow',
    realmClass: 'chip-snow',
    babId: 'bab8',
    simId: 'fotometer',
    sprite: 'prism',
    bossName: 'Raja Prisma Kabur',
    desc: 'Istana kristal bersalju tempat cahaya diukur melalui Hukum Lambert–Beer, Spectronic 20, dan fondasi mutu ATLM.',
    levels: [
      {
        id: 'w1-l1', title: 'Level 1: Gerbang Cahaya & Fondasi Mutu', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Peri Bias Es', enemySprite: 'prism', enemyHp: 100,
        targetDesc: 'Kalahkan Peri Bias Es (HP 0) sebelum HP-mu habis!',
        rewardCoins: 45,
        questions: [
          { q: 'Apa perbedaan utama antara Akurasi dan Presisi dalam instrumentasi lab?', opts: ['Akurasi = kedekatan ke nilai benar; Presisi = konsistensi hasil saat diulang', 'Akurasi = harga alat; Presisi = kecepatan cetak', 'Akurasi = memakai blanko; Presisi = memakai kuvet kaca', 'Keduanya sama-sama mengukur waktu warm-up'], ans: 0, explain: 'Akurasi menilai kedekatan hasil terhadap nilai rujukan/benar, sedangkan presisi menilai konsistensi pengukuran berulang.' },
          { q: 'Apa perbedaan utama antara Fotometer dan Spektrofotometer?', opts: ['Fotometer lebih mahal dari spektrofotometer', 'Spektrofotometer menggabungkan spectrometer (pemilih λ) dan photometer (pengukur intensitas)', 'Fotometer hanya untuk gas, spektrofotometer untuk jaringan', 'Spektrofotometer tidak membutuhkan sumber cahaya'], ans: 1, explain: 'Spektrofotometer memiliki sistem pemilih panjang gelombang (monokromator/spectrometer) sekaligus pengukur intensitas cahaya (photometer).' },
          { q: 'Berdasarkan PPT, manakah 4 jenis fotometer berdasarkan prinsip kerjanya?', opts: ['Absorpsi, Refleksi, Flame photometer, Fotometer fluoresensi', 'Sentrifugasi, Filtrasi, Distilasi, Sublimasi', 'Direct, Indirect, Sandwich, Competitive', 'Impedansi, Potensiometri, Amplifikasi, Impregnasi'], ans: 0, explain: 'PPT membagi jenis fotometer menjadi: fotometer absorpsi, fotometer refleksi, flame photometer, dan fotometer fluoresensi.' },
          { q: 'Contoh instrumen Spektrometri Atom yang tercantum pada PPT adalah...', opts: ['NMR dan XRD', 'AAS dan AFS', 'HPLC dan TLC', 'ELISA dan ICT'], ans: 1, explain: 'PPT mengelompokkan NMR, IR, UV-Vis, XRD sebagai spektrometri molekul, sedangkan AAS dan AFS sebagai spektrometri atom.' },
          { q: 'Bahan tanpa analit target yang dipakai sebagai dasar koreksi absorbansi reagen/kuvet disebut...', opts: ['Kontrol High', 'Kalibrator', 'Blanko', 'Antikoagulan'], ans: 2, explain: 'Blanko mengoreksi latar belakang absorbansi dari pelarut, reagen, atau kuvet.' }
        ]
      },
      {
        id: 'w1-l2', title: 'Level 2: Alur Fotometer & Spectronic 20', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun urutan prosedur Fotometer Aspirator dengan benar (skor ≥ 75%)!',
        rewardCoins: 50,
        prompt: 'Urutkan langkah penggunaan Fotometer Aspirator sesuai urutan slide dari awal hingga akhir:',
        steps: [
          'Hubungkan ke listrik 220 V, cek selang pompa/aspirator, tekan power & warm-up (~10 menit)',
          'Lakukan pencucian awal dengan menghisap aquadest berulang (~10 kali)',
          'Siapkan sampel/reagen & inkubasi (mis. 5–10 menit) lalu pilih metode/panjang gelombang',
          'Baca blanko terlebih dahulu, diikuti standar/kontrol dan sampel sesuai SOP',
          'Setelah selesai, cuci jalur dengan disinfektan 10% lalu bilas aquadest & kembalikan selang peristaltik ke posisi semula'
        ]
      },
      {
        id: 'w1-l3', title: 'Level 3: Materi Istana Prisma (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari diagram bagian Fotometer/Spektro & jawab cek pemahaman!',
        rewardCoins: 40,
        babId: 'bab8',
        studyNotes: [
          'Hukum Lambert–Beer: A = a × b × c (atau A = εbc). A berbanding lurus dengan konsentrasi pada rentang linear.',
          'Transmitansi T = I / I₀, %T = (I / I₀) × 100, dan Absorbansi A = −log₁₀T = log₁₀(I₀ / I).',
          'Contoh PPT: Jika %T = 95%, maka A = log(100/95) ≈ 0,02227.',
          'Bagian Fotometer PPT (11 bagian): Inkubator, Printer, Touchscreen, Outlet, Kipas, Tombol power, Konektor RS-232, Selang aspirator, Pompa, Kuvet, Selang peristaltik.'
        ],
        checkQuestion: {
          q: 'Mengapa pada fotometer aspirator sampel diinkubasi terlebih dahulu sebelum dihisap masuk ke kuvet?',
          opts: ['Agar kuvet tidak pecah', 'Agar reagen dalam sampel dapat bekerja maksimal membentuk warna', 'Agar pompa peristaltik berputar lebih cepat', 'Agar lampu tungsten menyala lebih terang'],
          ans: 1,
          explain: 'Inkubasi memberi suhu dan waktu optimal agar reaksi kimia antara sampel dan reagen terbentuk sempurna.'
        }
      },
      {
        id: 'w1-l4', title: 'Level 4: Uji Lab — Operasi Spektro & Fotometer', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'fotometer',
        targetDesc: 'Selesaikan pengukuran sampel pada λ 340 nm (UV) atau 500 nm tanpa merusak alat/hasil cacat!',
        rewardCoins: 75
      },
      {
        id: 'w1-l5', title: 'Level 5: Tantangan Spektrum & Warna', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal sebelum waktu habis!',
        rewardCoins: 60,
        timePerQ: 20,
        questions: [
          { q: 'Untuk pengukuran sinar UV (< 400 nm), jenis kuvet dan lampu yang sesuai materi PPT adalah...', opts: ['Kuvet kaca & lampu tungsten', 'Kuvet quartz & lampu gas hidrogen / merkuri', 'Kuvet plastik & lampu halogen', 'Tabung EDTA & lampu LED merah'], ans: 1, explain: 'Kaca biasa menyerap UV, sehingga UV wajib memakai kuvet quartz serta lampu gas hidrogen atau merkuri.' },
          { q: 'Jika larutan tampak berwarna HIJAU (Green), warna cahaya yang diserap dan λ pada tabel slide adalah...', opts: ['Menyerap Merah (Red) pada 700 nm', 'Menyerap Ungu pada 400 nm', 'Menyerap Biru pada 450 nm', 'Menyerap Kuning pada 550 nm'], ans: 0, explain: 'Tabel slide: Teramati Green ↔ Diserap Red pada 700 nm.' },
          { q: 'Pada Spectronic 20, filter JINGGA digunakan pada rentang panjang gelombang...', opts: ['400–449 nm', '450–549 nm', '550–749 nm', '200–350 nm'], ans: 2, explain: 'Skema filter Spectronic 20: Biru 400–449 nm, Hijau 450–549 nm, Jingga 550–749 nm.' },
          { q: 'Urutan langkah Spectronic 20 setelah warm-up (~15 menit) dan atur λ adalah...', opts: ['Langsung baca sampel lalu matikan alat', 'Atur 0%T (ruang kosong) → masukkan Blanko atur 100%T → baca sampel', 'Atur 100%T dahulu baru 0%T', 'Cuci dengan disinfektan 10% sebelum blanko'], ans: 1, explain: 'Ruang kosong tertutup untuk 0%T (zero control), lalu blanko dimasukkan untuk mengatur 100%T sebelum sampel.' },
          { q: 'Dalam spektrum elektromagnetik, rentang panjang gelombang sinar Visible adalah...', opts: ['750 – 400 nm', '1 nm – 1 pm', '25 – 2,5 µm', '> 1 mm'], ans: 0, explain: 'Sinar tampak (Visible) berada pada 750–400 nm (frekuensi 4–7,5 × 10¹⁴ Hz).' }
        ]
      },
      {
        id: 'w1-l6', title: 'Level 6: Materi Spektrum & Kurva Standar (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pahami aplikasi UV/Vis, langkah kurva standar, & pemeliharaan alat!',
        rewardCoins: 40,
        babId: 'bab8',
        studyNotes: [
          'Aplikasi UV: Protein, asam amino aromatik, penentuan glukosa, aktivitas enzim hexokinase.',
          'Aplikasi Visible: Niacin, pyridoxine, vitamin B12, logam Fe, kualitas lemak (TBA), enzim glucose oxidase, KMnO₄, serta Pb dengan pengompleks.',
          '5 Langkah Penentuan Kadar: (1) Tentukan λmaks → (2) Ukur larutan standar → (3) Buat kurva standar (x = konsentrasi, y = absorbansi) → (4) Ukur absorbansi sampel → (5) Interpolasikan ke kurva standar.',
          'Pra-analitik, Analitik, Pasca-analitik (Bab 1) menentukan apakah angka absorbansi layak dilaporkan.'
        ],
        checkQuestion: {
          q: 'Apa yang terjadi jika terdapat gelembung udara pada kuvet saat pemeriksaan enzimatik?',
          opts: ['Absorbansi menjadi lebih stabil', 'Cahaya terhambur sehingga pembacaan menjadi tidak akurat', 'Lampu tungsten langsung berubah menjadi lampu UV', 'Konsentrasi standar otomatis dikalibrasi ulang'],
          ans: 1,
          explain: 'Gelembung menghamburkan cahaya dan mengganggu volume lintasan cahaya sehingga hasil pembacaan kacau.'
        }
      },
      {
        id: 'w1-boss', title: 'BOSS: Raja Prisma Kabur', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Raja Prisma Kabur', enemySprite: 'prism', enemyHp: 150,
        targetDesc: 'Kalahkan Raja Prisma Kabur untuk merebut Kunci Emas Land of Snow I!',
        rewardCoins: 120,
        questions: [
          { q: '[FASE 1] Seorang analis mengukur protein pada λ 280 nm menggunakan kuvet kaca biasa dan lupa melakukan blanko 100%T. Apa akibatnya?', opts: ['Hasil sangat presisi dan akurat', 'Kaca menyerap radiasi UV & tanpa blanko hasil terkontaminasi serapan latar', 'Lampu halogen otomatis memperbaiki kuvet', 'Transmitansi berubah menjadi 100%'], ans: 1, explain: 'Pengukuran UV wajib memakai kuvet quartz karena kaca menyerap UV, dan tanpa blanko 100%T serapan latar tidak terkoreksi.' },
          { q: '[FASE 2] Pada tabel warna PPT, jika suatu larutan menyerap cahaya BIRU pada 450 nm, warna larutan yang diamati mata adalah...', opts: ['Kuning (Yellow)', 'Jingga (Orange)', 'Merah (Red)', 'Hijau (Green)'], ans: 1, explain: 'Tabel PPT: Teramati Orange ↔ Diserap Blue pada 450 nm.' },
          { q: '[FASE 3] Setelah selesai memakai fotometer aspirator, langkah pemeliharaan terakhir pada selang peristaltik menurut slide adalah...', opts: ['Membiarkan selang terendam disinfektan semalaman', 'Mengembalikan selang peristaltik ke posisi semula setelah dibilas aquadest', 'Memotong ujung selang aspirator', 'Membuka tutup kuvet saat alat menyala'], ans: 1, explain: 'Setelah dicuci disinfektan 10% dan dibilas aquadest, selang peristaltik dikembalikan ke posisi semula agar tidak tertekan terus-menerus.' },
          { q: '[FASE 4] Diketahui %T suatu larutan adalah 95%. Sesuai contoh PPT, berapakah nilai Absorbansi (A)?', opts: ['≈ 0,02227', '≈ 0,9500', '≈ 1,9500', '≈ 9,500'], ans: 0, explain: 'A = log(100/95) = log(1/0,95) ≈ 0,02227.' },
          { q: '[SERANGAN AKHIR] Apa perbedaan antara Kalibrator dan Bahan Kontrol (QC)?', opts: ['Keduanya identik dan boleh saling menggantikan', 'Kalibrator mengatur hubungan sinyal-hasil; Kontrol memantau konsistensi/kinerja harian dalam rentang', 'Kontrol tidak memiliki rentang nilai', 'Kalibrator hanya untuk mikroskop'], ans: 1, explain: 'Kalibrator menyelaraskan skala alat, sedangkan kontrol mengawasi apakah kinerja alat tetap stabil dalam batas terima.' }
        ]
      }
    ]
  },

  {
    id: 'w2',
    num: 2,
    name: 'Instrumen ISE',
    realm: 'Land of Snow',
    realmKey: 'snow',
    realmClass: 'chip-snow',
    babId: 'bab9',
    simId: 'ise',
    sprite: 'ion',
    bossName: 'Sang Penjaga Ion Beku',
    desc: 'Gerbang ion beku tempat potensial membran selektif membaca Na⁺, K⁺, Cl⁻, Ca²⁺, dan Li⁺.',
    levels: [
      {
        id: 'w2-l1', title: 'Level 1: Gerbang Membran Selektif', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Roh Kation Beku', enemySprite: 'ion', enemyHp: 100,
        targetDesc: 'Kalahkan Roh Kation Beku dengan menguasai prinsip ISE!',
        rewardCoins: 45,
        questions: [
          { q: 'Apa prinsip dasar kerja metode Ion Selective Electrode (ISE)?', opts: ['Mengukur serapan cahaya warna pada kuvet', 'Mengukur beda potensial listrik yang dihasilkan membran selektif ion terhadap reference electrode', 'Memisahkan ion berdasarkan berat molekul di gel', 'Menggandakan ion secara siklus suhu'], ans: 1, explain: 'ISE mengukur perbedaan potensial listrik membran selektif ion dibandingkan reference electrode.' },
          { q: 'Manakah dua instrumen laboratorium yang menerapkan metode ISE menurut PPT?', opts: ['Thermal Cycler dan Mikrotom', 'Electrolyte Analyzer dan Blood Gas Analyzer (BGA)', 'Spectronic 20 dan ELISA Reader', 'Tissue Processor dan HPLC'], ans: 1, explain: 'PPT mencantumkan penerapan ISE pada Electrolyte Analyzer dan Blood Gas Analyzer (BGA).' },
          { q: 'Kation utama intrasel yang penting bagi potensial membran dan fungsi jantung (rujukan slide 3,5–5,1 mmol/L) adalah...', opts: ['Natrium (Na⁺)', 'Kalium (K⁺)', 'Klorida (Cl⁻)', 'Litium (Li⁺)'], ans: 1, explain: 'Kalium (K⁺) adalah kation utama intrasel dengan contoh rentang rujukan 3,5–5,1 mmol/L.' },
          { q: 'Apa fungsi Reference Electrode pada sistem ISE?', opts: ['Menghisap sampel urin ke saluran limbah', 'Memberikan potensial referensi stabil agar perubahan potensial elektroda pengukur dapat dihitung', 'Mengencerkan serum dengan tween-20', 'Memanaskan sampel hingga 95°C'], ans: 1, explain: 'Reference electrode mempertahankan potensial konstan sebagai acuan pembanding voltmeter.' },
          { q: 'Manakah sampel yang DAPAT diperiksa menggunakan metode ISE?', opts: ['Hanya blok jaringan parafin', 'Darah, serum, plasma, cairan serebrospinal (LCS), urine, dan dialysate', 'Hanya DNA hasil ekstraksi', 'Hanya gas karbon dioksida'], ans: 1, explain: 'ISE mengukur elektrolit dalam darah, serum, plasma, LCS, urine, dan larutan dialisis.' }
        ]
      },
      {
        id: 'w2-l2', title: 'Level 2: Alur Pengoperasian ISE Analyzer', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun urutan pengoperasian ISE Analyzer dari awal hingga selesai!',
        rewardCoins: 50,
        prompt: 'Urutkan langkah penggunaan umum ISE Analyzer sesuai modul:',
        steps: [
          'Cek identitas, antikoagulan, volume sampel serta kecukupan ISE SnapPak dan wadah limbah',
          'Nyalakan alat dan tunggu proses inisialisasi serta conditioning membran',
          'Lakukan kalibrasi sesuai jadwal lalu jalankan bahan QC (ISEtrol) hingga masuk rentang',
          'Pilih mode jenis sampel yang tepat (Whole Blood/Serum/Urine) lalu aspirasi tanpa gelembung',
          'Tinjau hasil/flag/QC sebelum validasi, lalu bersihkan/condition elektroda'
        ]
      },
      {
        id: 'w2-l3', title: 'Level 3: Materi Gerbang Ion (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pahami Direct vs Indirect ISE, parameter rujukan, dan komponen fisik!',
        rewardCoins: 40,
        babId: 'bab9',
        studyNotes: [
          '8 Parameter ISE PPT: Na⁺ (136–145 mmol/L), K⁺ (3,5–5,1 mmol/L), Cl⁻ (98–107 mmol/L), Ca²⁺ terionisasi (1,15–1,33 mmol/L), Li⁺ (0,5–1,0 mmol/L), Mg²⁺, pH, HCO₃⁻.',
          'Direct ISE: tanpa pengenceran besar (whole blood di BGA) — tidak mudah terganggu lipid/protein.',
          'Indirect ISE: sampel diencerkan (kimia klinik) — lipid/protein sangat tinggi menyebabkan pseudohyponatremia.',
          'Reagen & Kontrol di gambar PPT: ISE SnapPak dan bahan kontrol ISEtrol.'
        ],
        checkQuestion: {
          q: 'Mengapa pasien dengan hiperlipidemia atau hiperproteinemia berat dapat mengalami pseudohyponatremia pada Indirect ISE?',
          opts: ['Karena sel darah membeku', 'Karena sampel diencerkan dan fraksi padat (lipid/protein) mengurangi fraksi air per volume sampel', 'Karena lampu halogen meredup', 'Karena ion Cl⁻ berubah menjadi Li⁺'],
          ans: 1,
          explain: 'Pada Indirect ISE, pengenceran volume tetap pada sampel tinggi lipid/protein menghasilkan kadar Na⁺ tampak lebih rendah palsu.'
        }
      },
      {
        id: 'w2-l4', title: 'Level 4: Uji Lab — Operasi ISE Analyzer', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'ise',
        targetDesc: 'Jalankan Conditioning, Kalibrasi, QC ISEtrol, dan ukur sampel tanpa merusak membran PVC!',
        rewardCoins: 75
      },
      {
        id: 'w2-l5', title: 'Level 5: Tantangan Kode Sampel & Perawatan ISE', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang rentang pengukuran & perawatan ISE!',
        rewardCoins: 60,
        timePerQ: 20,
        questions: [
          { q: 'Apa 4 aspek perawatan ISE yang tercantum secara khusus pada PPT?', opts: ['Fiksasi, Dehidrasi, Clearing, Embedding', 'Cleaning, Conditioning, Kalibrasi, dan QC', 'Denaturasi, Annealing, Extension, Deteksi', 'Coating, Blocking, Washing, Reading'], ans: 1, explain: 'PPT mencantumkan empat aspek perawatan ISE: cleaning, conditioning, kalibrasi, dan QC.' },
          { q: 'Apa bahaya jika operator menggosok atau memoles permukaan membran PVC pada elektroda ISE?', opts: ['Membran menjadi lebih mengilap dan akurat', 'Membran PVC rusak permanen dan pembacaan mengalami drift/error', 'Meningkatkan umur SnapPak', 'Mengubah Direct ISE menjadi Indirect ISE'], ans: 1, explain: 'E-book menegaskan: jangan menggosok/memoles membran PVC karena merusak lapisan selektif.' },
          { q: 'Pada tabel rentang pengukuran PPT, arti kode sampel U* pada pengukuran K⁺ (60–120 mmol/L) adalah...', opts: ['Urine tanpa pengenceran', 'Urine dengan pengenceran kedua', 'Udara ambien', 'Ultrafiltrasi serum'], ans: 1, explain: 'Keterangan kode tabel slide: U = urine; U* = urine dengan pengenceran kedua.' },
          { q: 'Rentang pengukuran alat untuk Na⁺ pada sampel B/S/A/D/Q menurut tabel slide adalah...', opts: ['40–205 mmol/L', '1–300 mmol/L', '0,2–5,0 mmol/L', '136–145 mmol/L'], ans: 0, explain: 'Tabel rentang pengukuran alat (bukan rujukan klinis): Na⁺ untuk B/S/A/D/Q = 40–205 mmol/L (Urine 1–300 mmol/L).' },
          { q: 'Apa dampak adanya gelembung udara atau carryover pada jalur pengukuran ISE?', opts: ['Meningkatkan akurasi kalibrasi', 'Menimbulkan pembacaan tidak stabil atau hasil palsu', 'Mempercepat conditioning', 'Menurunkan kebutuhan kalibrator'], ans: 1, explain: 'Gelembung udara memutus kontak cairan dengan membran/referensi, dan carryover mencemari sampel berikutnya.' }
        ]
      },
      {
        id: 'w2-l6', title: 'Level 6: Materi Rentang Pengukuran & Interferensi (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Bedakan Rentang Pengukuran Alat vs Rentang Rujukan Klinis!',
        rewardCoins: 40,
        babId: 'bab9',
        studyNotes: [
          'Kode Tabel Slide: B = whole blood, S = serum/plasma, A = dialisis asetat, D = dialisis bikarbonat, Q = bahan QC berair, U = urine, U* = urine pengenceran kedua.',
          'Rentang Pengukuran Alat (B/S/A/D/Q): Na⁺ 40–205 | K⁺ 1,5–15 (A/D: 0,8–15) | Cl⁻ 50–200 | Ca²⁺ 0,2–5,0 | Li⁺ 0,1–6,0 mmol/L.',
          'Jika hasil di luar rentang pengukuran, ikuti instruksi alat (dilusi/pengulangan hanya jika metode memperbolehkan).'
        ],
        checkQuestion: {
          q: 'Mengapa rentang pengukuran alat (misal Na⁺ 40–205 mmol/L) berbeda dari rentang rujukan klinis (136–145 mmol/L)?',
          opts: ['Karena rentang pengukuran adalah batas kemampuan deteksi alat, sedangkan rentang rujukan adalah batas sehat pasien', 'Karena alat selalu salah ukur', 'Karena urine lebih encer dari serum', 'Karena lithium menggantikan natrium'],
          ans: 0,
          explain: 'Rentang pengukuran menunjukkan batas teknis kemampuan baca alat (linearitas), bukan nilai normal fisiologis.'
        }
      },
      {
        id: 'w2-boss', title: 'BOSS: Sang Penjaga Ion Beku', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Sang Penjaga Ion Beku', enemySprite: 'ion', enemyHp: 155,
        targetDesc: 'Taklukkan Sang Penjaga Ion Beku untuk membuka jalan menuju Land of Sweets!',
        rewardCoins: 130,
        questions: [
          { q: '[FASE 1] Seorang teknisi melihat endapan protein di elektroda membran PVC lalu menggosoknya dengan amplas halus/kertas gosok. Apa yang terjadi?', opts: ['Elektroda menjadi sangat tajam pembacaannya', 'Membran PVC rusak! Tidak boleh menggosok/memoles membran PVC', 'Referensi berubah menjadi kalibrator', 'Nilai K⁺ otomatis normal'], ans: 1, explain: 'Membran PVC tidak boleh digosok/dipoles; pembersihan harus memakai cleaning & conditioning solution yang sesuai.' },
          { q: '[FASE 2] Pada tabel slide, berapakah rentang pengukuran Ca²⁺ terionisasi (B/S/A/D/Q) dan rentang rujukan klinisnya?', opts: ['Pengukuran 0,2–5,0 mmol/L; Rujukan contoh 1,15–1,33 mmol/L', 'Pengukuran 50–200 mmol/L; Rujukan 98–107 mmol/L', 'Pengukuran 40–205 mmol/L; Rujukan 136–145 mmol/L', 'Tidak dapat diukur dengan ISE'], ans: 0, explain: 'Ca²⁺ memiliki rentang ukur alat 0,2–5,0 mmol/L dan contoh rentang rujukan 1,15–1,33 mmol/L.' },
          { q: '[FASE 3] Sampel pasien masuk ke analyzer kimia klinik (Indirect ISE) dengan serum sangat lipemik/keruh, menghasilkan Na⁺ rendah palsu. Fenomena ini disebut...', opts: ['Cell coincidence', 'Pseudohyponatremia', 'Electro-endosmosis', 'Carryover fluorescence'], ans: 1, explain: 'Indirect ISE mengencerkan sampel sehingga volume lipid/protein tinggi menyebabkan efek pengenceran berlebih (pseudohyponatremia).' },
          { q: '[FASE 4] Kode "A" dan "D" pada tabel rentang pengukuran ISE PPT berturut-turut merujuk pada...', opts: ['Whole blood dan Serum', 'Larutan dialisis asetat dan Larutan dialisis bikarbonat', 'Antigen dan Antibodi', 'Absorbansi dan Detektor'], ans: 1, explain: 'A = larutan dialisis mengandung asetat; D = larutan dialisis mengandung bikarbonat.' },
          { q: '[SERANGAN AKHIR] Urutan perawatan rutin yang benar untuk menjaga stabilitas slope elektroda ISE adalah...', opts: ['Gosok membran → Simpan kering', 'Cleaning → Conditioning → Kalibrasi → QC (ISEtrol)', 'Langsung aspirasi urine tanpa conditioning', 'Ganti voltmeter setiap hari'], ans: 1, explain: 'Empat pilar perawatan ISE: Cleaning, Conditioning, Kalibrasi, dan QC.' }
        ]
      }
    ]
  },

  {
    id: 'w3',
    num: 3,
    name: 'Hematology Analyzer',
    realm: 'Land of Sweets',
    realmKey: 'sweets',
    realmClass: 'chip-sweets',
    babId: 'bab6',
    simId: 'hematology',
    sprite: 'clot',
    bossName: 'Golem Bekuan Darah',
    desc: 'Benteng permen merah tempat jutaan sel darah melewati celah aperture dan fotometri hemoglobin.',
    levels: [
      {
        id: 'w3-l1', title: 'Level 1: Gerbang Impedansi Sel', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Ksatria Trombus', enemySprite: 'clot', enemyHp: 110,
        targetDesc: 'Kalahkan Ksatria Trombus dengan menguasai prinsip Hematology Analyzer!',
        rewardCoins: 50,
        questions: [
          { q: 'Jenis antikoagulan dan spesimen yang digunakan pada Hematology Analyzer sesuai materi PPT adalah...', opts: ['Darah EDTA', 'Serum beku tanpa antikoagulan', 'Urine 24 jam', 'Swab nasofaring'], ans: 0, explain: 'Hematology analyzer menggunakan darah EDTA; EDTA mengikat kalsium untuk mencegah pembekuan.' },
          { q: 'Bagaimana cara prinsip Impedansi Listrik pada Horiba menghitung jumlah dan volume sel?', opts: ['Sel menyerap warna biru TMB', 'Sel melewati celah aperture sehingga hambatan listrik meningkat sesaat membentuk pulsa sesuai volume sel', 'Sel dipanaskan hingga 95°C', 'Sel dipisahkan dengan kolom silika'], ans: 1, explain: 'Saat sel melewati aperture di antara dua elektroda, hambatan listrik meningkat menghasilkan pulsa yang dihitung dan diukur volumenya.' },
          { q: 'Pada pengukuran Hemoglobin (Hb) secara fotometri, perubahan kimia besi yang disebut pada slide adalah...', opts: ['Fe²⁺ menjadi Fe³⁺ membentuk methemoglobin berwarna stabil', 'Ca²⁺ menjadi Mg²⁺', 'Na⁺ menjadi K⁺', 'DNA menjadi cDNA'], ans: 0, explain: 'Hemoglobin direaksikan mengubah Fe²⁺ menjadi Fe³⁺ membentuk methemoglobin yang stabil lalu diukur secara fotometri.' },
          { q: 'Berapakah variasi jumlah parameter hematology analyzer dari tipe sederhana hingga canggih menurut PPT?', opts: ['1 hingga 2 parameter', 'Sekitar 8 parameter hingga 16, 21, dan 31 parameter', 'Selalu tepat 100 parameter', 'Hanya WBC dan Hb'], ans: 1, explain: 'Slide menyebut model sederhana ~8 parameter dan model lebih canggih 16, 21, hingga 31 parameter.' },
          { q: 'Apa yang dimaksud dengan kelemahan "cell coincidence" pada aperture hematology analyzer?', opts: ['Dua sel lewat bersamaan melalui aperture sehingga terbaca sebagai satu kejadian', 'Sel berubah warna menjadi merah muda', 'Reagen diluent habis sebelum waktunya', 'Printer gagal mencetak QR code'], ans: 0, explain: 'Cell coincidence terjadi ketika dua sel melewati celah secara bersamaan dan terhitung sebagai satu pulsa.' }
        ]
      },
      {
        id: 'w3-l2', title: 'Level 2: Prosedur Operasional Hematology Analyzer', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun urutan pemakaian Hematology Analyzer sesuai slide PPT!',
        rewardCoins: 55,
        prompt: 'Urutkan langkah penggunaan Hematology Analyzer dari awal menyalakan alat hingga hasil keluar:',
        steps: [
          'Pastikan alat terhubung ke stopkontak (UPS) dan selang limbah terpasang dengan baik',
          'Tekan tombol ON di bagian belakang alat lalu tunggu proses inisialisasi selesai',
          'Lakukan washing/pencucian awal sesuai instruksi alat dan jalankan QC 3 level',
          'Siapkan darah EDTA bebas hemolisis/bekuan, input ID/QR Code, lalu homogenisasikan dengan lembut',
          'Lakukan aspirasi sampel, tunggu hasil, tinjau flag/histogram, lalu cetak atau kirim ke SIL'
        ]
      },
      {
        id: 'w3-l3', title: 'Level 3: Materi Benteng Sel Darah (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari seluruh parameter dasar, indeks eritrosit, & parameter tambahan!',
        rewardCoins: 45,
        babId: 'bab6',
        studyNotes: [
          'Parameter Dasar: Hb, WBC, RBC, PLT, HCT.',
          'Indeks Eritrosit: MCV (rata-rata volume RBC), MCH (rata-rata massa Hb/RBC), MCHC (rata-rata konsentrasi Hb dalam volume RBC).',
          'Parameter Tambahan: Hitung 3 jenis WBC (granulosit, limfosit, monosit), Hitung 6 jenis WBC, IG (Immature Granulocyte), RDW, PDW, PCT, MPV, NRBC, Retikulosit, Ret-He, IPF, HPC.',
          'Contoh analyzer di slide pendahuluan: Horiba ABX Micros ESV 60, Siemens RapidLab 348EX, Stago Start Max, One Tech OT3000, HumaClot Junior.'
        ],
        checkQuestion: {
          q: 'Parameter yang menunjukkan fraksi trombosit muda/imatur dan eritrosit berinti secara berurutan adalah...',
          opts: ['IG dan MCV', 'IPF dan NRBC', 'RDW dan PDW', 'PCT dan Ret-He'],
          ans: 1,
          explain: 'IPF = Immature Platelet Fraction (trombosit imatur); NRBC = Nucleated Red Blood Cell (eritrosit berinti).'
        }
      },
      {
        id: 'w3-l4', title: 'Level 4: Uji Lab — Operasi Hematology Analyzer', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'hematology',
        targetDesc: 'Jalankan Startup, QC 3 Level, Homogenisasi lembut & Aspirasi EDTA tanpa menyumbat aperture!',
        rewardCoins: 80
      },
      {
        id: 'w3-l5', title: 'Level 5: Tantangan QC 3 Level & Maintenance', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang QC, Flag, dan Perawatan!',
        rewardCoins: 65,
        timePerQ: 20,
        questions: [
          { q: 'Kapan QC Hematology Analyzer dilakukan dan berapa level kontrol yang digunakan menurut PPT?', opts: ['Setahun sekali dengan 1 level', 'Setiap hari atau setelah pergantian reagen dengan 3 level: Low, Medium/Normal, High', 'Hanya saat alat rusak', 'Setiap 10.000 sampel tanpa kontrol'], ans: 1, explain: 'PPT menyebut QC dilakukan setiap hari atau setelah ganti reagen menggunakan 3 level: Low, Medium/Normal, High.' },
          { q: 'Apa tindakan yang BENAR jika hasil QC berada di luar rentang target yang ditetapkan?', opts: ['Tetap keluarkan hasil pasien asalkan angkanya rapi', 'Jangan langsung melaporkan hasil pasien; lakukan investigasi SOP, cek reagen, kontrol & kebersihan', 'Kocok darah pasien lebih keras', 'Matikan UPS'], ans: 1, explain: 'Hasil pasien tidak boleh dilaporkan sebelum QC masuk rentang dan penyebab penyimpangan diatasi.' },
          { q: 'Apa akibat mengocok tabung darah EDTA terlalu keras sebelum aspirasi?', opts: ['Membantu aperture lebih bersih', 'Menimbulkan hemolisis dan busa/gelembung mikro yang merusak akurasi hasil', 'Meningkatkan kadar leukosit sejati', 'Menghemat reagen diluent'], ans: 1, explain: 'Pengocokan kasar memecah eritrosit (hemolisis) dan membuat gelembung mikro yang ikut terhitung.' },
          { q: 'Contoh jadwal routine cleaning pada slide Horiba dan lokasi penyimpanan alat yang disarankan adalah...', opts: ['Sekitar setiap 1.000 analisis / mingguan + simpan di ruangan dingin/sejuk', 'Setiap 1 jam + simpan di dekat oven 60°C', 'Tidak perlu cleaning jika memakai EDTA', 'Cukup dilap setahun sekali'], ans: 0, explain: 'Slide mencontohkan shut down harian, routine cleaning ~1.000 analisis atau mingguan, dan penyimpanan di ruangan dingin.' },
          { q: 'Jika analyzer mengeluarkan flag abnormalitas morfologi sel, langkah pasca-analitik yang wajib dilakukan adalah...', opts: ['Menghapus flag agar cepat selesai', 'Validasi dengan apusan darah tepi / pemeriksaan mikroskopi', 'Mengulangi dengan air suling', 'Mengubah batas rentang rujukan'], ans: 1, explain: 'Analyzer tidak dapat menilai seluruh morfologi sel sehingga flag perlu divalidasi lewat apusan darah tepi.' }
        ]
      },
      {
        id: 'w3-l6', title: 'Level 6: Materi Anatomi & Keselamatan Alat (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Tinjau bagian depan/belakang analyzer, fungsi reagen & UPS!',
        rewardCoins: 45,
        babId: 'bab6',
        studyNotes: [
          'Reagen utama: Diluent (mengencerkan sel), Lyse (melisiskan RBC untuk hitung WBC & Hb), Cleaner (membersihkan aperture/jalur).',
          'Tombol ON/OFF utama pada Horiba berada di bagian belakang alat; dianjurkan memakai UPS.',
          'Koneksi SIL (Sistem Informasi Laboratorium) menurunkan kesalahan entri data manual dan identitas sampel.'
        ],
        checkQuestion: {
          q: 'Mengapa disarankan menggunakan UPS (Uninterruptible Power Supply) pada Hematology Analyzer?',
          opts: ['Sebagai pengganti reagen lyse', 'Menjaga kestabilan pasokan listrik dan mencegah kerusakan saat listrik padam mendadak', 'Untuk mendinginkan sampel darah', 'Untuk membaca QR code pasien'],
          ans: 1,
          explain: 'UPS menjaga kestabilan tegangan dan memberi waktu shut down aman bila listrik padam.'
        }
      },
      {
        id: 'w3-boss', title: 'BOSS: Golem Bekuan Darah', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Golem Bekuan Darah', enemySprite: 'clot', enemyHp: 165,
        targetDesc: 'Hancurkan Golem Bekuan Darah untuk membuka gerbang Land of Flowers!',
        rewardCoins: 140,
        questions: [
          { q: '[FASE 1] Seorang petugas menghisapkan sampel darah yang memiliki bekuan fibrin kecil ke probe Hematology Analyzer. Apa risiko paling langsung pada alat?', opts: ['Layar menjadi lebih terang', 'Aperture tersumbat (clogging) dan hitung sel/trombosit turun palsu atau error', 'MCV langsung menjadi akurat', 'Reagen berubah menjadi formalin'], ans: 1, explain: 'Bekuan darah menyumbat celah mikroskopis aperture dan membuat hitung sel (terutama PLT/WBC) tidak valid.' },
          { q: '[FASE 2] Pada hitung 3 jenis leukosit (3-part diff), kelompok sel apa saja yang dihitung?', opts: ['Granulosit, Limfosit, dan Monosit', 'Eritrosit, Trombosit, dan Retikulosit', 'Basofil, NRBC, dan IPF', 'IgG, IgM, dan IgA'], ans: 0, explain: 'Hitung 3 jenis leukosit mengelompokkan leukosit menjadi granulosit, limfosit, dan monosit.' },
          { q: '[FASE 3] Apa yang diukur oleh parameter RDW dan MPV secara berurutan?', opts: ['Variasi ukuran eritrosit dan Rata-rata volume trombosit', 'Kadar Hb retikulosit dan Jumlah leukosit imatur', 'Hematokrit dan Laju endap darah', 'Suhu reagen dan Tekanan pompa'], ans: 0, explain: 'RDW = Red Cell Distribution Width (variasi ukuran RBC); MPV = Mean Platelet Volume (rata-rata volume PLT).' },
          { q: '[FASE 4] Mengapa tidak boleh melewatkan prosedur shut down harian pada Hematology Analyzer?', opts: ['Agar sisa sel dan reagen tidak mengendap dan menyumbat jalur/aperture', 'Agar barcode pasien terhapus otomatis', 'Agar tombol ON pindah ke depan', 'Agar hematokrit meningkat'], ans: 0, explain: 'Shut down harian membilas jalur cairan agar sisa protein, sel, dan reagen tidak mengering/mengendap.' },
          { q: '[SERANGAN AKHIR] Mana pernyataan yang BENAR tentang prinsip fotometri Hb pada sistem Horiba di PPT?', opts: ['Mengukur beda potensial membran PVC', 'Besi Hb (Fe²⁺) diubah menjadi Fe³⁺ membentuk methemoglobin berwarna stabil lalu diukur serapannya', 'Menggunakan sinar gamma 10²⁰ Hz', 'Menghitung pulsa impedansi eritrosit utuh'], ans: 1, explain: 'Fotometri Hb mereaksikan hemoglobin membentuk methemoglobin (Fe²⁺ → Fe³⁺) yang stabil dan diukur serapan cahayanya.' }
        ]
      }
    ]
  },

  {
    id: 'w4',
    num: 4,
    name: 'Mikrotom & Tissue Processor',
    realm: 'Land of Flowers',
    realmKey: 'flowers',
    realmClass: 'chip-flowers',
    babId: 'bab7',
    simId: 'histologi',
    sprite: 'wax',
    bossName: 'Ratu Parafin Berduri',
    desc: 'Rumah kaca bunga nan indah tempat jaringan difiksasi, diproses dalam bak parafin, dan diiris setipis 3–5 µm.',
    levels: [
      {
        id: 'w4-l1', title: 'Level 1: Gerbang Histologi & Urutan Pengamatan', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Kuncup Lilin Liar', enemySprite: 'wax', enemyHp: 110,
        targetDesc: 'Kalahkan Kuncup Lilin Liar dengan menguasai konsep dasar histoteknik!',
        rewardCoins: 50,
        questions: [
          { q: 'Manakah urutan hierarki pengamatan materi biologis yang tercantum di awal PPT Histologi?', opts: ['Sistem/individu → organ → jaringan → seluler → subseluler/organel → genomik/molekuler/proteomik', 'Molekuler → individu → organ → mikrotom', 'Parafin → xylol → formalin → darah', 'Blade → water bath → block holder → basket'], ans: 0, explain: 'PPT mengurutkan: sistem/individu → organ → jaringan → seluler → subseluler/organel → genomik/molekuler/proteomik.' },
          { q: 'Apa fungsi utama Fiksasi menggunakan Formalin 10% (Neutral Buffered Formalin)?', opts: ['Mengisi ruang jaringan dengan lilin panas', 'Menghentikan aktivitas enzim dan pembusukan serta mempertahankan struktur jaringan', 'Melarutkan parafin yang menempel di kaca objek', 'Mewarnai inti sel menjadi ungu'], ans: 1, explain: 'Fiksasi menghentikan autolisis/enzim dan pembusukan serta menjaga arsitektur jaringan.' },
          { q: 'Mengapa jaringan TIDAK bisa langsung dimasukkan ke parafin tanpa melalui Dehidrasi dan Clearing?', opts: ['Karena air tidak bercampur baik dengan parafin, dan alkohol juga butuh clearing agent (xylol) sebagai perantara', 'Karena formalin membeku di suhu kamar', 'Karena pisau mikrotom tidak tajam untuk parafin murni', 'Karena etanol 70% lebih berat dari xylol'], ans: 0, explain: 'Air dikeluarkan oleh etanol bertingkat, etanol digantikan xylol (clearing), baru parafin dapat meresap (impregnasi).' },
          { q: 'Berapakah ketebalan irisan rutin jaringan parafin yang dihasilkan Mikrotom menurut PPT?', opts: ['300–500 µm', '3–5 µm', '1–2 cm', '0,01 nm'], ans: 1, explain: 'Mikrotom memotong blok parafin umumnya setipis 3–5 mikrometer (µm) agar cahaya mikroskop dapat menembusnya.' },
          { q: 'Berapakah suhu umum bak parafin (paraffin wax) pada tahap Impregnasi?', opts: ['4–8°C', '20–25°C', '56–60°C', '95–100°C'], ans: 2, explain: 'Impregnasi dilakukan dalam bak parafin cair bersuhu sekitar 56–60°C.' }
        ]
      },
      {
        id: 'w4-l2', title: 'Level 2: Urutan Processing Jaringan & Mikrotomi', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun 5 tahap utama Tissue Processing secara berurutan!',
        rewardCoins: 55,
        prompt: 'Urutkan 5 tahap processing jaringan dari awal hingga terbentuk blok siap potong:',
        steps: [
          'Fiksasi: perendaman dalam Formalin 10% (NBF) untuk mempertahankan struktur jaringan',
          'Dehidrasi: perendaman etanol bertingkat 70%, 80%, 90%, 96%, 100% untuk mengeluarkan air',
          'Clearing: perendaman Xylol/Xylene (atau toluene/chloroform) untuk mengganti alkohol & menjernihkan',
          'Impregnasi: peresapan paraffin wax cair 56–60°C (sering 2–3 bak bertahap) ke dalam ruang jaringan',
          'Embedding: penanaman & orientasi jaringan dalam cetakan parafin hingga memadat menjadi blok'
        ]
      },
      {
        id: 'w4-l3', title: 'Level 3: Materi Semi-Auto vs Automatic Processor (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari perbedaan Tissue Processor Semi-Auto, Automatic & fitur VIP 6 AI!',
        rewardCoins: 45,
        babId: 'bab7',
        studyNotes: [
          'Semi-Automatic: perpindahan basket memakai rotary carousel mekanik, timer manual/analog, tanpa/terbatas logging data.',
          'Automatic: program digital di touchscreen (standar/custom), perpindahan otomatis, ada sistem vakum/tekanan untuk bantu penetrasi, dan dapat menyimpan/ekspor data.',
          'Pada model VIP 6 AI yang disebut di PPT, tersedia fitur opsional pembacaan ID kaset melalui barcode.',
          'Orientasi saat Embedding sangat menentukan bidang struktur yang akan tampak pada irisan!'
        ],
        checkQuestion: {
          q: 'Apa fungsi sistem vakum dan tekanan pada Automatic Tissue Processor?',
          opts: ['Memotong blok jaringan menjadi 3 µm', 'Membantu penetrasi reagen dan parafin cair ke dalam jaringan lebih efektif', 'Mengukur kadar hemoglobin', 'Mendinginkan etanol ke -20°C'],
          ans: 1,
          explain: 'Vakum/tekanan mempercepat keluarnya gelembung/cairan lama dan membantu penetrasi reagen/parafin ke dalam jaringan.'
        }
      },
      {
        id: 'w4-l4', title: 'Level 4: Uji Lab — Tissue Processor & Mikrotom', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'histologi',
        targetDesc: 'Proses jaringan dgn urutan benar & potong blok pada 3–5 µm tanpa merusak jaringan atau pisau!',
        rewardCoins: 80
      },
      {
        id: 'w4-l5', title: 'Level 5: Tantangan Bagian Mikrotom & Keselamatan', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang Mikrotom, Bagian & Perawatan!',
        rewardCoins: 65,
        timePerQ: 20,
        questions: [
          { q: 'Bagian mikrotom yang berfungsi mengatur ketebalan irisan (mis. 3–5 µm) adalah...', opts: ['Hand wheel', 'Micrometer scale', 'Rotary carousel', 'Tissue basket'], ans: 1, explain: 'Micrometer scale mengatur ketebalan potongan pada setiap putaran mekanisme.' },
          { q: 'Mengapa irisan pita jaringan (serial sections) dari mikrotom dipindahkan ke water bath terlebih dahulu?', opts: ['Untuk mencuci formalin', 'Untuk merentangkan/menghilangkan lipatan pita jaringan sebelum diambil ke kaca objek', 'Untuk melelehkan seluruh jaringan', 'Untuk mensterilkan pisau'], ans: 1, explain: 'Water bath hangat membantu pita parafin meregang rata sebelum ditempel pada kaca objek.' },
          { q: 'Apa fungsi Block Holder dan Knife Holder pada mikrotom?', opts: ['Block holder memegang blok parafin; Knife holder menahan pisau pada posisi & sudut sesuai', 'Keduanya menampung xylol', 'Mengatur waktu inkubasi formalin', 'Menghubungkan alat ke SIL'], ans: 0, explain: 'Block holder menjepit blok parafin dan knife holder memegang pisau pada sudut pemotongan yang tepat.' },
          { q: 'Tindakan keselamatan WAJIB pada mikrotom ketika operator tidak sedang memotong atau sedang memasang blok adalah...', opts: ['Memutar hand wheel sekencang-kencangnya', 'Memasang pelindung pisau (knife guard) / mengunci mekanisme agar tidak melukai tangan', 'Menuangkan etanol ke blade', 'Memanaskan blade hingga 60°C'], ans: 1, explain: 'Pisau mikrotom sangat tajam; pelindung pisau wajib dipasang saat tidak memotong atau saat mengatur blok.' },
          { q: 'Perawatan harian yang tepat untuk mikrotom setelah pemotongan selesai adalah...', opts: ['Menyemprot dengan formalin 10%', 'Membersihkan sisa parafin setiap hari, memakai pelindung pisau, melumasi mekanik bila perlu & simpan kering', 'Merendam seluruh mikrotom di water bath', 'Mengasah skala mikrometer'], ans: 1, explain: 'Sisa parafin dibersihkan setiap hari agar mekanik presisi tidak macet dan pisau tetap aman.' }
        ]
      },
      {
        id: 'w4-l6', title: 'Level 6: Materi Kalibrasi & Cara Kerja Mikrotom (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Tinjau 8 langkah pemotongan mikrotom serta kalibrasi berkala!',
        rewardCoins: 45,
        babId: 'bab7',
        studyNotes: [
          'Langkah Mikrotom: (1) Dinginkan blok parafin agar keras → (2) Pasang blok pada block holder → (3) Pasang blade aman → (4) Atur mikrometer 3–5 µm → (5) Atur sudut pisau & trimming → (6) Putar hand wheel stabil → (7) Rentangkan pita di water bath & ambil ke kaca objek → (8) Cek artefak/ganti blade.',
          'Kalibrasi Tissue Processor: suhu pemanas, waktu perendaman, volume reagen.',
          'Kalibrasi Mikrotom: ketebalan irisan, kesejajaran blade-holder, presisi mekanik (lakukan berkala oleh teknisi/vendor resmi).'
        ],
        checkQuestion: {
          q: 'Mengapa etanol dehidrasi harus diberikan secara bertingkat (70% → 80% → 90% → 96% → 100%) dan tidak langsung 100%?',
          opts: ['Agar warna jaringan berubah merah', 'Agar air keluar perlahan dan jaringan tidak mengalami penyusutan/kerusakan mendadak', 'Agar formalin bertambah banyak', 'Agar suhu turun ke 0°C'],
          ans: 1,
          explain: 'Gradien etanol bertingkat mengeluarkan air secara bertahap sehingga mencegah pengerutan dan distorsi sel.'
        }
      },
      {
        id: 'w4-boss', title: 'BOSS: Ratu Parafin Berduri', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Ratu Parafin Berduri', enemySprite: 'wax', enemyHp: 170,
        targetDesc: 'Kalahkan Ratu Parafin Berduri dan rebut Kunci Bunga Histologi!',
        rewardCoins: 145,
        questions: [
          { q: '[FASE 1] Seorang petugas memasukkan jaringan basah langsung ke parafin 60°C tanpa etanol dan xylol. Apa yang terjadi?', opts: ['Terbentuk blok sempurna', 'Parafin gagal meresap (tidak bercampur air) → jaringan busuk/mengerut & hancur saat dipotong', 'Jaringan otomatis terwarnai', 'Mikrotom berputar lebih halus'], ans: 1, explain: 'Air dan parafin tidak bercampur; jaringan harus difiksasi, didehidrasi etanol bertingkat, dan di-clearing xylol terlebih dahulu.' },
          { q: '[FASE 2] Alternatif clearing agent selain Xylol/Xylene yang disebutkan pada materi PPT adalah...', opts: ['Toluene atau Chloroform', 'Formalin 10% atau PBS', 'Natrium karbonat 0,05 M', 'Ethidium bromide'], ans: 0, explain: 'PPT mencantumkan Xylol/xylene serta alternatifnya yaitu toluene atau chloroform.' },
          { q: '[FASE 3] Jika blok parafin terlalu hangat/lembek dan ketebalan disetel terlalu tebal (mis. 25 µm), hasil irisan di mikrotom akan...', opts: ['Menjadi pita tipis sempurna 3 µm', 'Rusak, berkerut/menggulung, retak (chatter), dan terlalu tebal untuk mikroskop', 'Otomatis masuk ke tissue basket', 'Berubah menjadi cDNA'], ans: 1, explain: 'Blok harus dingin/keras dan ketebalan rutin 3–5 µm agar menghasilkan pita irisan mulus yang tembus cahaya.' },
          { q: '[FASE 4] Apa fungsi utama tahap Clearing sebelum Impregnasi?', opts: ['Menggantikan alkohol dengan zat yang larut dalam parafin dan membuat jaringan lebih transparan', 'Menghentikan enzim pembusukan', 'Memisahkan pita DNA', 'Mengukur suhu parafin'], ans: 0, explain: 'Clearing menggantikan etanol karena etanol tidak ideal bercampur dengan parafin, sekaligus menjernihkan jaringan.' },
          { q: '[SERANGAN AKHIR] Fitur khusus yang disebut pada PPT untuk Tissue Processor otomatis model VIP 6 AI adalah...', opts: ['Pembacaan ID kaset melalui barcode sebagai fitur opsional', 'Pengukur tekanan darah pasien', 'Lampu halogen 8-kanal', 'Pemancar sinar gamma'], ans: 0, explain: 'PPT menyebut pada model VIP 6 AI tersedia pembacaan ID kaset melalui barcode.' }
        ]
      }
    ]
  },

  {
    id: 'w5',
    num: 5,
    name: 'Alat PCR (Thermal Cycler)',
    realm: 'Land of Flowers',
    realmKey: 'flowers',
    realmClass: 'chip-flowers',
    babId: 'bab2',
    simId: 'pcr',
    sprite: 'helix',
    bossName: 'Naga Kontaminasi DNA',
    desc: 'Taman heliks ganda bercahaya tempat jutaan salinan DNA target digandakan dalam tiga siklus suhu.',
    levels: [
      {
        id: 'w5-l1', title: 'Level 1: Gerbang Heliks Ganda', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Siluman Untai Tunggal', enemySprite: 'helix', enemyHp: 115,
        targetDesc: 'Kalahkan Siluman Untai Tunggal dengan menguasai konsep PCR & DNA!',
        rewardCoins: 55,
        questions: [
          { q: 'Apa kepanjangan dan makna kata "PCR"?', opts: ['Polymerase (enzim penyusun untai DNA) Chain (siklus berulang) Reaction (reaksi di tabung)', 'Protein Cell Ratio', 'Photometry Calibration Reader', 'Paraffin Cooling Reactor'], ans: 0, explain: 'PCR = Polymerase Chain Reaction, memperbanyak bagian DNA tertentu secara in vitro melalui siklus berulang.' },
          { q: 'Pasangan basa nitrogen komplementer yang benar pada struktur DNA heliks ganda adalah...', opts: ['A berpasangan dengan G; T berpasangan dengan C', 'Adenin (A) berpasangan dengan Timin (T); Guanin (G) berpasangan dengan Sitosin (C)', 'A berpasangan dengan C; G berpasangan dengan T', 'Semua basa berpasangan dengan Uracil'], ans: 1, explain: 'Pada DNA, A selalu berpasangan dengan T, dan G selalu berpasangan dengan C.' },
          { q: 'Apa fungsi komponen Primer dan Mg²⁺/Buffer dalam reaksi PCR?', opts: ['Primer menentukan batas wilayah target; Buffer & Mg²⁺ menjaga pH dan mendukung aktivitas DNA polymerase', 'Primer mewarnai gel; Mg²⁺ memecah tabung', 'Keduanya adalah bahan pencuci plate', 'Primer hanya dipakai saat ekstraksi'], ans: 0, explain: 'Primer menandai awal-akhir target DNA, sedangkan buffer & Mg²⁺ berperan sebagai lingkungan kerja & kofaktor enzim polymerase.' },
          { q: 'Apa arti dari hasil PCR yang dinyatakan positif untuk suatu patogen?', opts: ['Pasti membuktikan mikroorganisme masih hidup dan aktif membelah', 'Menunjukkan target materi genetik terdeteksi, tidak selalu membuktikan mikroorganisme masih hidup', 'Menunjukkan sampel mengalami hemolisis', 'Menandakan primer gagal menempel'], ans: 1, explain: 'PPT menegaskan bahwa hasil PCR positif mendeteksi materi genetik, tidak selalu berarti mikroorganisme masih hidup.' },
          { q: 'Fungsi "Heated Lid" (pemanas tutup) pada instrumen Thermal Cycler adalah...', opts: ['Mendinginkan sampel hingga 4°C', 'Menekan & memanaskan bagian atas tabung untuk mengurangi penguapan dan kondensasi', 'Memotong fragmen DNA', 'Mengukur absorbansi 450 nm'], ans: 1, explain: 'Heated lid mencegah air reaksi menguap dan mengembun di tutup tabung.' }
        ]
      },
      {
        id: 'w5-l2', title: 'Level 2: Alur Pemeriksaan & 3 Tahap Siklus PCR', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun 5 alur umum pemeriksaan PCR di laboratorium dari awal hingga analisis!',
        rewardCoins: 60,
        prompt: 'Urutkan 5 alur pemeriksaan PCR di laboratorium medik sesuai PPT:',
        steps: [
          'Spesimen: pastikan identitas, jenis (darah/swab), volume, kondisi & media transport sesuai',
          'Ekstraksi: memisahkan dan memurnikan DNA/RNA dari sel, protein & inhibitor (jika RNA, ubah ke cDNA)',
          'Persiapan reaksi: campur template + primer + DNA polymerase + dNTP + buffer/Mg²⁺ + kontrol',
          'Amplifikasi di Thermal Cycler: jalankan siklus Denaturation → Annealing → Extension berulang',
          'Analisis hasil: elektroforesis gel agarosa (Conventional) atau kurva fluoresensi & Ct/Cq (qPCR)'
        ]
      },
      {
        id: 'w5-l3', title: 'Level 3: Materi Tiga Tahap Suhu & 5 Komponen (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Kuasai suhu Denaturation, Annealing, Extension serta fungsi 5 reagen PCR!',
        rewardCoins: 45,
        babId: 'bab2',
        studyNotes: [
          'Tahap 1 — Denaturation (~94–98°C): memisahkan dua untai DNA agar primer dapat mengakses urutan komplemennya.',
          'Tahap 2 — Annealing (~50–65°C, tergantung desain primer): primer menempel pada urutan target komplementer.',
          'Tahap 3 — Extension / Elongation (~72°C untuk Taq polymerase): DNA polymerase memperpanjang primer dengan menambahkan dNTP.',
          '5 Komponen: DNA template, Primer, DNA polymerase, dNTP, Buffer dan Mg²⁺.'
        ],
        checkQuestion: {
          q: 'Mengapa pada tahap Denaturation suhu harus dinaikkan hingga sekitar 94–98°C?',
          opts: ['Agar Taq polymerase mati', 'Agar ikatan hidrogen antar dua untai DNA putus sehingga menjadi untai tunggal', 'Agar primer menempel lebih kuat', 'Agar RNA berubah menjadi protein'],
          ans: 1,
          explain: 'Pemanasan tinggi membuka heliks ganda menjadi untai tunggal agar primer dapat menempel di tahap berikutnya.'
        }
      },
      {
        id: 'w5-l4', title: 'Level 4: Uji Lab — Thermal Cycler & Mastermix', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'pcr',
        targetDesc: 'Siapkan reagen lengkap bebas kontaminasi & program suhu siklus PCR dengan benar!',
        rewardCoins: 85
      },
      {
        id: 'w5-l5', title: 'Level 5: Tantangan Jenis PCR & Anti-Kontaminasi', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang jenis PCR dan mutu laboratorium!',
        rewardCoins: 65,
        timePerQ: 20,
        questions: [
          { q: 'Apa perbedaan paling mendasar antara RT-PCR dan Real-Time PCR (qPCR)?', opts: ['Keduanya adalah nama lain untuk alat yang persis sama', 'RT-PCR (Reverse Transcription) mengubah RNA→cDNA; Real-Time PCR memantau amplifikasi secara real-time via fluoresensi (Ct/Cq)', 'RT-PCR tidak memakai primer', 'Real-Time PCR hanya untuk bakteri'], ans: 1, explain: 'Jangan tertukar! RT-PCR = Reverse Transcription (RNA menjadi cDNA); Real-Time PCR (qPCR) = pemantauan sinyal fluoresensi selama siklus.' },
          { q: 'Pemanfaatan PCR untuk mendeteksi materi genetik bakteri pada slide mencontohkan bakteri...', opts: ['Escherichia coli O157', 'Mycobacterium tuberculosis', 'Vibrio cholerae', 'Staphylococcus aureus'], ans: 1, explain: 'Tabel pemanfaatan slide mencontohkan SARS-CoV-2/influenza (virus) dan Mycobacterium tuberculosis (bakteri).' },
          { q: 'Langkah pencegahan kontaminasi PALING krusial saat menyiapkan reaksi PCR adalah...', opts: ['Memakai tip biasa berulang kali untuk menghemat', 'Memakai tip berfilter, ganti tip antarsampel, dan memisahkan area persiapan reagen, ekstraksi & pasca-amplifikasi', 'Membuka tutup tabung saat thermal cycler suhu 95°C', 'Mencampur semua kontrol ke satu tabung'], ans: 1, explain: 'PCR sangat sensitif dan rentan kontaminasi amplikon; area kerja terpisah & tip berfilter wajib diterapkan.' },
          { q: 'Jika target pemeriksaan awal adalah virus RNA (seperti SARS-CoV-2), langkah sebelum amplifikasi PCR standar adalah...', opts: ['Langsung dipanaskan 98°C tanpa enzim', 'Mengubah RNA menjadi cDNA melalui reverse transcription', 'Melakukan embedding dalam parafin', 'Mengukur di flame photometer'], ans: 1, explain: 'DNA polymerase membutuhkan cetakan DNA, sehingga RNA diubah dahulu menjadi cDNA lewat reverse transcription.' },
          { q: 'Nilai Ct / Cq pada hasil Real-Time PCR (qPCR) berarti...', opts: ['Cycle threshold / quantification cycle saat sinyal fluoresensi melampaui ambang batas', 'Total volume buffer dalam mikroliter', 'Suhu annealing terendah', 'Persentase agarosa gel'], ans: 0, explain: 'Ct/Cq menunjukkan jumlah siklus saat sinyal fluoresensi melewati garis ambang deteksi.' }
        ]
      },
      {
        id: 'w5-l6', title: 'Level 6: Materi Jenis PCR & Pencegahan Kontaminasi (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari kelebihan, keterbatasan, dan tata ruang laboratorium PCR!',
        rewardCoins: 45,
        babId: 'bab2',
        studyNotes: [
          'Conventional PCR: produk DNA diamplifikasi lalu divisualisasikan di akhir (sering memakai elektroforesis gel agarosa).',
          'Real-Time PCR (qPCR): memantau amplifikasi setiap siklus lewat kurva fluoresensi & nilai Ct/Cq.',
          'Reverse Transcription PCR (RT-PCR): untuk target RNA → cDNA (bisa digabung menjadi real-time RT-PCR).',
          'Kelebihan: sangat sensitif & spesifik. Keterbatasan: sangat rentan kontaminasi produk amplifikasi sebelumnya & dipengaruhi inhibitor.'
        ],
        checkQuestion: {
          q: 'Mengapa area pasca-amplifikasi (analisis gel) harus dipisahkan dari area persiapan mastermix reagen?',
          opts: ['Agar suhu ruangan lebih dingin', 'Untuk mencegah aerosol produk DNA amplifikasi sebelumnya mengontaminasi reaksi baru (false positive)', 'Agar mesin tidak berisik', 'Karena thermal cycler sangat berat'],
          ans: 1,
          explain: 'Miliaran salinan DNA (amplikon) di area pasca-amplifikasi dapat mencemari reagen bersih jika tidak dipisah.'
        }
      },
      {
        id: 'w5-boss', title: 'BOSS: Naga Kontaminasi DNA', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Naga Kontaminasi DNA', enemySprite: 'helix', enemyHp: 175,
        targetDesc: 'Taklukkan Naga Kontaminasi DNA untuk membuka gerbang menuju The Fourth Realm!',
        rewardCoins: 150,
        questions: [
          { q: '[FASE 1] Pada uji PCR, kontrol negatif (NTC) tiba-tiba menunjukkan pita positif! Penyebab paling mungkin adalah...', opts: ['Suhu denaturasi terlalu tinggi', 'Kontaminasi silang (aerosol amplikon atau lupa ganti tip berfilter)', 'Lupa menambahkan dNTP', 'Heated lid terlalu panas'], ans: 1, explain: 'Kontrol negatif positif menandakan adanya kontaminasi DNA target/amplikon ke dalam reagen.' },
          { q: '[FASE 2] Seorang mahasiswa memprogram Thermal Cycler: Denaturasi 60°C, Annealing 95°C, Extension 37°C. Apa akibatnya?', opts: ['Amplifikasi berjalan 10× lebih cepat', 'DNA gagal terpisah di 60°C, primer tidak menempel di 95°C, Taq gagal bekerja optimal → tidak ada produk PCR', 'Terbentuk cDNA otomatis', 'Gel agarosa langsung memadat'], ans: 1, explain: 'Urutan suhu benar: Denaturasi ~94–98°C, Annealing ~50–65°C, Extension ~72°C.' },
          { q: '[FASE 3] Dalam reaksi PCR lupa dimasukkan ion Mg²⁺ pada buffer. Apa dampaknya?', opts: ['DNA polymerase kehilangan kofaktor sehingga efisiensi amplifikasi menurun drastis atau gagal', 'DNA berubah menjadi RNA', 'Primer menempel di 100°C', 'Hasil Ct menjadi 0'], ans: 0, explain: 'Ion Mg²⁺ adalah kofaktor esensial bagi aktivitas DNA polymerase.' },
          { q: '[FASE 4] Jika operator lupa mengaktifkan Heated Lid pada Thermal Cycler, masalah apa yang muncul selama 35 siklus 95°C?', opts: ['Volume cairan reaksi menguap dan mengembun di tutup tabung sehingga konsentrasi berubah/gagal', 'Tabung langsung membeku', 'Primer berubah warna menjadi biru', 'Tidak berpengaruh sama sekali'], ans: 0, explain: 'Tanpa heated lid, uap air mengembun di tutup tabung selama suhu tinggi.' },
          { q: '[SERANGAN AKHIR] Pasangan jenis PCR dan cara pembacaan hasilnya yang BENAR adalah...', opts: ['Conventional PCR → kurva Ct; qPCR → mikrotom', 'Conventional PCR → elektroforesis gel agarosa; Real-Time PCR (qPCR) → kurva fluoresensi & Ct/Cq', 'RT-PCR → langsung membaca protein tanpa cDNA', 'Semua jenis PCR hanya memakai kertas selulosa'], ans: 1, explain: 'Conventional PCR dibaca pasca-reaksi dengan elektroforesis gel, sedangkan qPCR memantau fluoresensi secara real-time.' }
        ]
      }
    ]
  },

  {
    id: 'w6',
    num: 6,
    name: 'Alat Elektroforesis',
    realm: 'The Fourth Realm',
    realmKey: 'fourth',
    realmClass: 'chip-fourth',
    babId: 'bab5',
    simId: 'elektroforesis',
    sprite: 'volt',
    bossName: 'Phantom Tegangan Tinggi',
    desc: 'Aula kelam bertegangan DC tempat DNA bermuatan negatif berlari menembus pori gel agarosa di PowerPac Basic & Mini-Sub Cell GT.',
    levels: [
      {
        id: 'w6-l1', title: 'Level 1: Gerbang Medan Listrik', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Bayangan Katode', enemySprite: 'volt', enemyHp: 120,
        targetDesc: 'Kalahkan Bayangan Katode dengan menguasai prinsip migrasi listrik!',
        rewardCoins: 55,
        questions: [
          { q: 'Ke arah elektroda manakah DNA bermuatan negatif bergerak saat elektroforesis dijalankan?', opts: ['Menuju Katode negatif (Hitam)', 'Menuju Anode positif (Merah)', 'Diam di dalam sumur', 'Keluar menuju power supply'], ans: 1, explain: 'Tulang punggung fosfat DNA bermuatan negatif sehingga bergerak dari katode (hitam) menuju anode positif (merah).' },
          { q: 'Apa fungsi Power Supply pada sistem elektroforesis?', opts: ['Mewarnai pita DNA dengan ethidium bromide', 'Mengubah listrik AC menjadi DC terkontrol untuk membentuk medan listrik', 'Mencetak gel agarosa 7×7 cm', 'Mengukur kadar natrium darah'], ans: 1, explain: 'Power supply mengubah AC menjadi tegangan/arus DC yang stabil (mode CV atau CC).' },
          { q: 'Manakah 4 komponen utama instrumentasi elektroforesis yang tercantum di PPT?', opts: ['Catu daya (power supply), Unit elektroforesis, Injektor sampel, Detektor', 'Lampu halogen, Monokromator, Kuvet, Amplifier', 'Solvent rack, Pump, Autosampler, Column oven', 'Formalin, Etanol, Xylol, Parafin'], ans: 0, explain: 'PPT mencantumkan 4 komponen utama: catu daya, unit elektroforesis, injektor sampel, dan detektor.' },
          { q: 'Pada gel agarosa, bagaimana hubungan ukuran fragmen DNA dengan kecepatan migrasinya?', opts: ['Fragmen besar bergerak lebih cepat', 'Fragmen lebih kecil menembus pori gel lebih mudah sehingga bergerak lebih cepat', 'Semua ukuran bergerak dengan kecepatan sama', 'Kecepatan hanya ditentukan oleh warna tutup chamber'], ans: 1, explain: 'Pori gel bekerja seperti saringan molekuler: fragmen kecil lebih cepat bermigrasi.' },
          { q: 'Gugus bermuatan pada kertas atau agarosa yang dapat memicu aliran elektro-endosmosis (EEO) menurut PPT adalah...', opts: ['Gugus karboksil pada kertas dan gugus sulfat pada agarosa', 'Gugus metil pada parafin', 'Gugus amino pada dNTP', 'Gugus besi pada methemoglobin'], ans: 0, explain: 'PPT mencontohkan gugus karboksil pada kertas dan sulfat pada agarosa memengaruhi elektro-endosmosis.' }
        ]
      },
      {
        id: 'w6-l2', title: 'Level 2: Membuat Gel & Menjalankan Mini-Sub Cell GT', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun alur pembuatan gel & running elektroforesis DNA dengan aman!',
        rewardCoins: 60,
        prompt: 'Urutkan prosedur pembuatan gel dan elektroforesis pada Mini-Sub Cell GT:',
        steps: [
          'Timbang agarosa sesuai ukuran DNA (mis. 1% = 1 g + 100 mL buffer 1×), panaskan hingga larut, dinginkan ke 50–60°C',
          'Ratakan chamber, pasang UVTP tray 7×7 cm, casting gates, dan comb di sisi katode hitam (-)',
          'Tuangkan agarosa cair tanpa gelembung, diamkan 20–40 menit memadat, lalu cabut comb perlahan',
          'Tuangkan buffer 1× menutupi gel (~2–6 mm), muat loading dye + ladder + sampel, lalu tutup safety lid',
          'Hubungkan kabel hitam/merah ke PowerPac Basic (maks 150 VDC / 10 W), jalankan, lalu tekan STOP sebelum membuka tutup'
        ]
      },
      {
        id: 'w6-l3', title: 'Level 3: Materi 6 Faktor Migrasi & Jenis Elektroforesis (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari 6 faktor migrasi, jenis Kertas/Gel/Kapiler, & tabel % agarosa!',
        rewardCoins: 50,
        babId: 'bab5',
        studyNotes: [
          '6 Faktor Laju Migrasi (PPT): Muatan bersih, Massa/ukuran & bentuk, Kekuatan medan listrik (tegangan/arus/resistansi), Buffer (kekuatan ionik & pH), Sifat media (adsorpsi & elektro-endosmosis), Suhu.',
          '3 Jenis: Elektroforesis Kertas (selulosa; gugus OH berinteraksi dgn molekul polar), Elektroforesis Gel (Agarosa untuk DNA/RNA; PAGE untuk protein/fragmen kecil), Elektroforesis Kapiler (EOF, tegangan tinggi, resolusi tinggi, alat mahal).',
          'Tabel Agarosa Bio-Rad: 0,50% (1–30 kb) | 0,75% (800 bp–10 kb) | 1,00% (500 bp–10 kb) | 1,50% (200 bp–3 kb) | 2,00% (100 bp–2,5 kb) | 4,00% (10–400 bp).'
        ],
        checkQuestion: {
          q: 'Untuk memisahkan fragmen DNA berukuran sangat kecil sekitar 100–400 bp, konsentrasi gel agarosa yang lebih sesuai adalah...',
          opts: ['0,50%', '2,00% hingga 4,00%', '0,10%', 'Tanpa agarosa sama sekali'],
          ans: 1,
          explain: 'Fragmen DNA pendek membutuhkan pori gel yang lebih rapat (persentase agarosa lebih tinggi, 2–4%).'
        }
      },
      {
        id: 'w6-l4', title: 'Level 4: Uji Lab — PowerPac Basic & Mini-Sub Cell GT', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'elektroforesis',
        targetDesc: 'Cetak gel tanpa melelehkan tray, pasang polaritas benar & jalankan di bawah batas 150V/10W!',
        rewardCoins: 85
      },
      {
        id: 'w6-l5', title: 'Level 5: Tantangan Spesifikasi PowerPac & Keselamatan', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang batas alat dan keselamatan listrik!',
        rewardCoins: 70,
        timePerQ: 20,
        questions: [
          { q: 'Berapakah rentang keluaran PowerPac™ Basic vs batas maksimum ruang Mini-Sub® Cell GT?', opts: ['PowerPac 10–300 V / 75 W; Mini-Sub Cell GT maks 150 VDC / 10 W / 40°C', 'Keduanya maks 1000 V / 500 W', 'PowerPac maks 15 V; Mini-Sub 300 V', 'Tidak ada batas tegangan'], ans: 0, explain: 'PowerPac Basic mampu 10–300 V (maks 75 W), tetapi chamber Mini-Sub Cell GT hanya boleh maksimal 150 VDC dan 10 W!' },
          { q: 'Mengapa agarosa cair harus didinginkan dulu hingga sekitar 50–60°C sebelum dituangkan ke tray Mini-Sub Cell GT?', opts: ['Agar agarosa menjadi lebih panas', 'Agar tray UVTP tidak melengkung/rusak oleh panas mendidih dan gel memadat merata', 'Agar DNA langsung menempel di comb', 'Agar listrik lebih cepat mengalir'], ans: 1, explain: 'Menuang agarosa mendidih (95–100°C) dapat merusak/melengkungkan tray plastik dan casting gates.' },
          { q: 'Apa fungsi "Automatic Crossover" pada PowerPac Basic?', opts: ['Membalik kabel merah dan hitam secara otomatis', 'Berpindah otomatis antara mode Constant Voltage (CV) dan Constant Current (CC) saat batas parameter lain tercapai', 'Mematikan lampu ruangan', 'Mengisi buffer otomatis'], ans: 1, explain: 'Automatic crossover menjaga operasi tetap dalam batas V atau mA yang telah diprogram.' },
          { q: 'Mengapa tombol STOP wajib ditekan sebelum mematikan sakelar daya pada PowerPac Basic?', opts: ['Agar sistem tidak menganggapnya sebagai power failure dan memastikan output mati sebelum membuka tutup', 'Agar timer naik ke 999 menit', 'Agar gel kembali mencair', 'Tidak ada alasannya'], ans: 0, explain: 'Manual Bio-Rad menyatakan selalu tekan Stop sebelum sakelar daya agar tidak terbaca power failure serta demi keselamatan.' },
          { q: 'Volume buffer 1× pada base Mini-Sub Cell GT dan jarak ventilasi kipas PowerPac Basic berturut-turut sekitar...', opts: ['265–320 mL (menutup gel 2–6 mm) dan jarak ventilasi minimal ~6 cm', '10 mL dan 0 cm', '2.000 mL dan 50 cm', '50 mL dan ditempel di dinding'], ans: 0, explain: 'Mini-Sub Cell GT memakai ~265–320 mL buffer, sedangkan PowerPac Basic perlu ruang ventilasi minimal ~6 cm.' }
        ]
      },
      {
        id: 'w6-l6', title: 'Level 6: Materi Spesifikasi Bio-Rad & Pewarnaan (Bab B)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Pelajari fungsi Loading Dye, Pewarnaan EtBr/B3, dan Perawatan Chamber!',
        rewardCoins: 50,
        babId: 'bab5',
        studyNotes: [
          'Loading dye menambah berat jenis sampel agar tenggelam ke sumur dan memberi penanda visual front migrasi.',
          'DNA ladder / marker digunakan sebagai pembanding ukuran pasangan basa (bp / kb).',
          'Ethidium Bromide (EtBr) bersifat berbahaya/mutagenik — wajib APD dan wadah limbah B3 khusus!',
          'PowerPac Basic mendukung hingga 4 pasang output paralel (4 unit identik) dan timer 999 menit.'
        ],
        checkQuestion: {
          q: 'Apa bahaya mengisi chamber elektroforesis dengan air murni (aquadest) tanpa garam buffer?',
          opts: ['DNA bergerak 10 kali lebih cepat', 'Air murni memiliki konduktivitas sangat rendah sehingga arus tidak mengalir efektif / pH tidak terjaga', 'Tray langsung berubah menjadi kaca quartz', 'Ladder menghilang dari memori'],
          ans: 1,
          explain: 'Buffer menyediakan ion penghantar arus listrik sekaligus menjaga pH stabil selama elektroforesis.'
        }
      },
      {
        id: 'w6-boss', title: 'BOSS: Phantom Tegangan Tinggi', type: 'boss', modeTag: 'BOSS LEVEL',
        enemyName: 'Phantom Tegangan Tinggi', enemySprite: 'volt', enemyHp: 185,
        targetDesc: 'Kalahkan Phantom Tegangan Tinggi untuk masuk ke Tahta Alkemis Terakhir!',
        rewardCoins: 160,
        questions: [
          { q: '[FASE 1] Seorang mahasiswa menyetel PowerPac Basic pada 280 V untuk ruang Mini-Sub Cell GT! Apa yang akan terjadi?', opts: ['Hasil pita sangat tajam dalam 1 menit', 'Melampaui batas Mini-Sub Cell GT (maks 150 VDC / 10 W) → panas berlebih (>40°C), gel meleleh & chamber rusak!', 'Otomatis turun ke 5 V', 'DNA berubah menjadi protein'], ans: 1, explain: 'Selalu pakai batas terendah antara power supply dan chamber! Mini-Sub Cell GT maksimal 150 VDC dan 10 W.' },
          { q: '[FASE 2] Pada saat merakit gel, comb dipasang dekat kabel MERAH (+) sedangkan sumur diisi DNA. Setelah 30 menit, pita DNA hilang!', opts: ['DNA habis menguap', 'Polaritas terbalik! DNA bermuatan negatif bergerak ke anode merah (+) sehingga keluar dari ujung gel ke dalam buffer', 'Agarosa terlalu dingin', 'Kabel hitam tidak bermuatan'], ans: 1, explain: 'Sumur harus berada di sisi KATODE HITAM (-) agar DNA bermuatan negatif bermigrasi sepanjang gel menuju ANODE MERAH (+).' },
          { q: '[FASE 3] Apa yang terjadi jika kekuatan ionik buffer terlalu tinggi dan tegangan terlalu besar?', opts: ['Terjadi pemanasan Joule berlebihan yang melebarkan pita dan berisiko merusak gel', 'DNA berhenti total tanpa panas', 'Buffer berubah menjadi formalin', 'EtBr menjadi tidak mutagenik'], ans: 0, explain: 'Kekuatan ionik & tegangan berlebihan menaikkan arus dan panas Joule.' },
          { q: '[FASE 4] Manakah ukuran alas (base) dan ukuran gel base Mini-Sub Cell GT menurut manual Bio-Rad?', opts: ['Base 25,5 × 9,2 × 5,6 cm; gel base 7 × 7 cm (tray 7×7 atau 7×10 cm)', 'Base 100 × 50 cm; gel 50×50 cm', 'Base 5 × 5 cm; gel 1×1 cm', 'Tidak menggunakan tray'], ans: 0, explain: 'Manual Bio-Rad mencantumkan base 25,5 × 9,2 × 5,6 cm dan gel base 7 × 7 cm.' },
          { q: '[SERANGAN AKHIR] Apa kekurangan utama metode Elektroforesis Gel dan Elektroforesis Kapiler menurut PPT?', opts: ['Gel: pemuatan salah di sumur kecil bisa tumpah/tercampur; Kapiler: butuh peralatan khusus mahal & tegangan tinggi', 'Gel tidak bisa memisahkan DNA; Kapiler tidak butuh buffer', 'Kertas tidak punya kekurangan apa pun', 'Keduanya membutuhkan bak parafin 60°C'], ans: 0, explain: 'PPT menyebut pada gel, kesalahan pipetting di sumur kecil menyebabkan sampel bercampur/tumpah; pada kapiler, peralatannya mahal dan bertegangan tinggi.' }
        ]
      }
    ]
  },

  {
    id: 'w7',
    num: 7,
    name: 'ELISA & Kromatografi (HPLC/GC)',
    realm: 'The Fourth Realm',
    realmKey: 'fourth',
    realmClass: 'chip-fourth',
    babId: 'bab3',
    simId: 'elisa',
    sprite: 'alchemist',
    bossName: 'Alkemis Kromatogram & Plate Gelap',
    desc: 'Tahta terakhir Fourth Realm! Kuasai ELISA (Diatek DR-200Bc) serta Kromatografi (HPLC Vanquish & GC) untuk mencapai THE END!',
    levels: [
      {
        id: 'w7-l1', title: 'Level 1: Gerbang Immunoassay & Kromatografi', type: 'battle', modeTag: 'RPG BATTLE',
        enemyName: 'Ksatria Konjugat Bebas', enemySprite: 'alchemist', enemyHp: 125,
        targetDesc: 'Kalahkan Ksatria Konjugat Bebas dengan menguasai prinsip ELISA & Kromatografi!',
        rewardCoins: 60,
        questions: [
          { q: 'Mengapa ELISA disebut sebagai enzyme immunoassay HETEROGEN?', opts: ['Karena memakai dua jenis lampu halogen', 'Karena salah satu komponen reaksi diikatkan pada fase padat (sumur microplate/partikel) sehingga yang tidak terikat dapat dicuci', 'Karena menggunakan gas helium', 'Karena hanya mendeteksi DNA'], ans: 1, explain: 'Heterogen berarti ada pemisahan fase padat-cair melalui pencucian komponen bebas.' },
          { q: 'Pada format Competitive ELISA, bagaimana hubungan sinyal warna/OD dengan konsentrasi analit dalam sampel?', opts: ['Berbanding lurus (makin banyak analit, sinyal makin tinggi)', 'Berbanding terbalik (makin banyak analit sampel, makin sedikit label tertahan sehingga sinyal makin rendah)', 'Selalu tetap di angka 4,000 A', 'Tidak menghasilkan sinyal sama sekali'], ans: 1, explain: 'Karena terjadi persaingan situs ikatan terbatas, semakin banyak analit sampel maka semakin sedikit label yang tertahan.' },
          { q: 'Larutan Coating Buffer dan Larutan Pencuci ELISA yang tercantum pada PPT berturut-turut adalah...', opts: ['Sodium carbonate 0,05 M pH 9,6 dan PBS mengandung Tween-20 0,05%', 'Formalin 10% dan Xylol', 'Etanol 100% dan Parafin 60°C', 'Aquadest dan Disinfektan 10%'], ans: 0, explain: 'PPT mencantumkan coating buffer 0,05 M sodium carbonate pH 9,6 dan larutan pencuci PBS + Tween-20 0,05%.' },
          { q: 'Dalam kromatografi, komponen yang bergerak lebih CEPAT keluar dari kolom adalah komponen yang...', opts: ['Berinteraksi sangat kuat dengan fase diam', 'Lebih menyukai/larut dalam fase gerak dan lemah interaksinya dengan fase diam', 'Memiliki berat jenis paling besar di semua metode', 'Mengendap di solvent rack'], ans: 1, explain: 'Komponen yang lebih kuat terikat fase diam tertahan lebih lama, sedangkan yang lebih menyukai fase gerak keluar lebih cepat.' },
          { q: 'Pada teknik Size Exclusion / Gel Filtration Chromatography, molekul mana yang keluar (terelusi) lebih DAHULU?', opts: ['Molekul berukuran KECIL karena masuk ke semua pori', 'Molekul berukuran BESAR karena tidak masuk pori sehingga jalur tempuhnya lebih pendek', 'Semua molekul keluar di detik ke-0', 'Hanya molekul bermuatan positif'], ans: 1, explain: 'Molekul besar melewati celah antar butiran (tidak masuk pori) sehingga keluar paling awal.' }
        ]
      },
      {
        id: 'w7-l2', title: 'Level 2: Alur ELISA & Equilibration HPLC Vanquish', type: 'procedure', modeTag: 'SUSUN PROSEDUR',
        targetDesc: 'Susun urutan tahapan pemeriksaan ELISA dari Coating hingga Pembacaan!',
        rewardCoins: 65,
        prompt: 'Urutkan tahapan umum ELISA hingga pembacaan di Microplate Reader:',
        steps: [
          'Coating & Blocking: melapisi sumur dengan Ag/capture Ab (carbonate buffer pH 9,6) & blok situs kosong',
          'Penambahan Sampel & Inkubasi: analit target berikatan dengan penangkap di permukaan sumur',
          'Pencucian I (PBS Tween-20 0,05%): membuang komponen sampel yang tidak terikat',
          'Penambahan Konjugat Enzim, Inkubasi & Pencucian II: membuang konjugat bebas agar latar tidak tinggi',
          'Penambahan Substrat & Pembacaan OD di Diatek DR-200Bc (cek blanko, kontrol & kurva standar)'
        ]
      },
      {
        id: 'w7-l3', title: 'Level 3: Materi ELISA DR-200Bc & Label Immunoassay (Bab A)', type: 'study', modeTag: 'LEVEL MATERI',
        targetDesc: 'Kuasai seluruh format ELISA, label sinyal, dan spesifikasi Diatek DR-200Bc!',
        rewardCoins: 55,
        babId: 'bab3',
        studyNotes: [
          '4 Teknik Immunoassay PPT: ELISA (enzim), FIA (fluoresen), RIA (radioaktif), ICT (imunokromatografi garis).',
          'Label PPT: Enzim (Alkaline phosphatase, HRP, β-galactosidase), Fluorofor (Fluorescein), Kemiluminesen (Acridinium esters), Elektrokemiluminesen (Ruthenium chelates).',
          'Aplikasi ELISA PPT: Skrining donor (HIV-1/2, Hep B, Hep C), Hormon (hCG, LH, TSH, T3, T4), Infeksi (PMS, Toxoplasma), Obat terlarang, Alergen.',
          'Diatek DR-200Bc (versi halogen): Layar 7", 8-kanal, 400–800 nm, Filter standar 405/450/492/630 nm, plate 48/96 well, 0,000–4,000 A (resolusi 0,001 A), ~3 dtk single / 6 dtk dual.'
        ],
        checkQuestion: {
          q: 'Mengapa pada pembacaan ELISA TMB sering digunakan mode Dual Wavelength (misal 450 nm utama dan 630 nm referensi)?',
          opts: ['Untuk membaca dua pasien berbeda sekaligus', 'Panjang gelombang referensi mengoreksi gangguan latar (goresan/ketidakrataan optik plate)', 'Untuk memanaskan substrat', 'Agar enzim HRP tidak mati'],
          ans: 1,
          explain: 'Dual wavelength mengurangi noise optik akibat goresan/ketebalan dasar plastik microplate.'
        }
      },
      {
        id: 'w7-l4', title: 'Level 4: Uji Lab — ELISA DR-200Bc & HPLC/GC', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'elisa',
        targetDesc: 'Operasikan ELISA Reader DR-200Bc (cuci sempurna, plate bersih, filter 450/630 nm) tanpa latar tinggi!',
        rewardCoins: 90
      },
      {
        id: 'w7-l5', title: 'Level 5: Tantangan Kromatografi, Vanquish & GC', type: 'speedquiz', modeTag: 'QUIZ CEPAT',
        targetDesc: 'Jawab minimal 4 dari 5 soal tentang 8 teknik kromatografi, Vanquish & GC!',
        rewardCoins: 75,
        timePerQ: 22,
        questions: [
          { q: 'Pasangan Teknik Kromatografi dan Fase Diam yang BENAR sesuai tabel PPT adalah...', opts: ['Paper: selulosa; TLC/Liquid column: silika atau alumina; Size exclusion: microporous beads of silica; Affinity: agarosa/porous glass beads', 'Paper: gas helium; TLC: parafin; Affinity: kawat platina', 'Ion-exchange: xylol; Adsorption: cDNA', 'Semua memakai kertas selulosa'], ans: 0, explain: 'Semua pasangan pada opsi A sesuai tepat dengan tabel teknik & fase diam pada PPT Bab 4.' },
          { q: 'Pada sistem Thermo Scientific Vanquish, modul pompa untuk Vanquish Core, Flex, dan Horizon berturut-turut adalah...', opts: ['VC-P20, VF-P20/VF-P10, dan VH-P10', 'DR-200Bc dan PowerPac', 'Mini-Sub dan VIP 6 AI', 'Spectronic 20 dan Flame'], ans: 0, explain: 'Tabel Vanquish: Pump Core = VC-P20; Flex = VF-P20 (quat)/VF-P10 (bin); Horizon = VH-P10.' },
          { q: 'Perbedaan elusi Isocratic vs Gradient pada HPLC adalah...', opts: ['Isocratic komposisi fase gerak tetap selama analisis; Gradient komposisi diubah selama analisis', 'Isocratic memakai gas; Gradient memakai gel', 'Gradient tidak membutuhkan pompa', 'Isocratic tidak bisa menghasilkan kromatogram'], ans: 0, explain: 'Isocratic menjaga rasio pelarut tetap, sedangkan gradient mengubah komposisi pelarut seiring waktu.' },
          { q: 'Pada Gas Chromatography (GC), syarat utama sampel/analit dan jenis fase geraknya adalah...', opts: ['Analit mudah menguap (volatil) & stabil termal; fase gerak berupa gas pembawa inert (He, N₂, H₂)', 'Sampel harus berbentuk blok parafin; fase gerak formalin', 'Analit tidak boleh diuapkan', 'Fase gerak berupa PBS Tween-20'], ans: 0, explain: 'GC memisahkan senyawa volatil/mudah menguap menggunakan gas pembawa inert di dalam oven kolom terprogram.' },
          { q: 'Apa kewajiban perawatan pada Vanquish HPLC setelah selesai menjalankan fase gerak yang mengandung buffer/larutan garam?', opts: ['Langsung matikan pompa agar garam mengendap', 'Bilas sistem dengan pelarut bebas garam yang kompatibel agar kristal garam tidak terbentuk dan merusak pompa/jalur', 'Tambahkan Tween-20 50%', 'Panaskan detektor ke 300°C'], ans: 1, explain: 'Manual Vanquish menekankan pembilasan bebas garam setelah pemakaian buffer agar tidak terjadi kristalisasi garam di seal/jalur.' }
        ]
      },
      {
        id: 'w7-l6', title: 'Level 6: Uji Lab Kedua — HPLC Vanquish & GC Sandbox', type: 'simulator', modeTag: 'SIMULASI ALAT',
        simId: 'kromatografi',
        targetDesc: 'Jalankan Degas, Filtrasi, Purge, Equilibration HPLC Vanquish / GC tanpa overpressure atau kristal garam!',
        rewardCoins: 90
      },
      {
        id: 'w7-boss', title: 'FINAL BOSS: Alkemis Kromatogram & Plate Gelap', type: 'boss', modeTag: 'FINAL BOSS',
        enemyName: 'Alkemis Kromatogram & Plate Gelap', enemySprite: 'alchemist', enemyHp: 210,
        targetDesc: 'Kalahkan BOS TERAKHIR dari seluruh Negeri Empat Alam untuk mencapai THE END!',
        rewardCoins: 250,
        questions: [
          { q: '[FASE 1] Pada uji ELISA, operator lupa mencuci plate setelah penambahan konjugat enzim. Saat substrat ditambahkan, seluruh sumur (termasuk kontrol negatif!) berwarna kuning pekat. Mengapa?', opts: ['Substrat rusak karena lampu halogen', 'Konjugat enzim bebas tidak terbuang sehingga tetap bereaksi dengan substrat dan menimbulkan sinyal latar tinggi (false positive)', 'Plate Dynatech tidak cocok untuk ELISA', 'Filter 450 nm terlalu cepat membaca'], ans: 1, explain: 'Pencucian PBS Tween-20 0,05% wajib untuk membuang konjugat bebas yang tak berikatan.' },
          { q: '[FASE 2] Saat mengoperasikan HPLC Vanquish, operator menyuntikkan sampel keruh tanpa filtrasi dan lupa degas fase gerak. Apa yang terjadi pada instrumen?', opts: ['Baseline sangat halus dan puncak simetris', 'Gelembung mengganggu pompa/detektor (noise) dan partikel menyumbat kolom → tekanan melonjak (overpressure)!', 'Waktu retensi menjadi negatif', 'HPLC otomatis berubah menjadi GC'], ans: 1, explain: 'Sampel wajib difiltrasi/disentrifugasi dan pelarut di-degas agar tidak menyumbat kolom berpartikel kecil atau membentuk gelembung.' },
          { q: '[FASE 3] Dalam pemeriksaan skrining darah donor dengan ELISA serta identifikasi obat dengan HPLC, manakah pernyataan yang BENAR?', opts: ['ELISA mendeteksi anti-HIV/HBsAg/anti-HCV; HPLC menentukan waktu retensi & luas puncak pada kromatogram untuk identifikasi & kuantifikasi', 'ELISA memakai oven GC 250°C', 'HPLC memakai coating buffer pH 9,6', 'Keduanya hanya membaca %T'], ans: 0, explain: 'ELISA digunakan untuk skrining donor/hormon/infeksi; HPLC memisahkan senyawa dan menghasilkan kromatogram (retention time & luas puncak).' },
          { q: '[FASE 4] Apa perbedaan antara Reversed-Phase HPLC dan Normal-Phase HPLC?', opts: ['Reversed-phase: fase diam nonpolar, fase gerak lebih polar; Normal-phase: fase diam polar, fase gerak kurang polar', 'Reversed-phase memakai gas; Normal-phase memakai agarosa', 'Keduanya memakai fase diam identik', 'Reversed-phase memompa cairan ke arah limbah saja'], ans: 0, explain: 'Reversed-phase menggunakan kolom nonpolar (hidrofobik) dan fase gerak polar, berkebalikan dengan normal-phase.' },
          { q: '[FASE 5] Manakah ringkasan paling tepat tentang peran 4 hal pada Manual Equilibration Vanquish?', opts: ['Purge seluruh kanal pompa, flushing pelarut awal, stabilkan suhu komponen, dan nyalakan lampu detektor UV/Vis hingga baseline stabil', 'Matikan pompa, keringkan kolom, lepas selang waste, buka pintu modul', 'Isi buffer garam lalu biarkan 1 minggu', 'Ganti kolom setiap 1 injeksi'], ans: 0, explain: 'Manual Vanquish menegaskan equilibration mencakup purge seluruh kanal, flushing pelarut awal, stabilisasi suhu, dan menyalakan lampu UV/Vis.' },
          { q: '[JURUS PAMUNGKAS] Selamatkan Empat Alam! Pasangkan keempat istilah ini dengan benar: (1) Denaturation, (2) Aperture, (3) 3–5 µm, (4) Membran PVC ISE.', opts: ['(1) Pemisahan untai DNA ~95°C, (2) Celah impedansi sel darah, (3) Ketebalan irisan mikrotom, (4) Tidak boleh digosok/dipoles', '(1) Pencucian plate, (2) Lampu UV, (3) Gel agarosa, (4) Bak parafin', '(1) Homogenisasi EDTA, (2) Filter 450 nm, (3) Carrier gas He, (4) Coating buffer', 'Semua adalah bagian dari PowerPac Basic'], ans: 0, explain: 'Sempurna! Keempat kunci Empat Alam Instrumentasi Medik telah kamu satukan!' }
        ]
      }
    ]
  }
];
