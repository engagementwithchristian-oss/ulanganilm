// Complete Educational Content (Bab 1 - Bab 10) Preserving 100% of PPT/Module Content + Enrichments (e.g., GC)
window.BUKU_CHAPTERS = [
  {
    id: 'bab1',
    bab: 'BAB 1',
    realm: 'Land of Snow • Fondasi',
    realmClass: 'chip-snow',
    title: 'Dasar-Dasar Instrumentasi & Mutu Hasil Lab',
    simId: null,
    hotspots: [
      { id: 'pra', label: '1. Tahap Pra-Analitik', desc: 'Identitas pasien, jenis tabung, jenis spesimen, volume, waktu pengambilan, penyimpanan, transportasi, dan kualitas sampel. Kesalahan di sini membuat angka alat rapi tetapi tidak mewakili kondisi pasien.' },
      { id: 'analitik', label: '2. Tahap Analitik', desc: 'Persiapan reagen, kalibrasi, QC, pemrograman metode, pengoperasian alat, serta pencegahan kontaminasi agar prosedur berjalan sesuai rencana.' },
      { id: 'pasca', label: '3. Tahap Pasca-Analitik', desc: 'Pemeriksaan kewajaran hasil, validasi, pelaporan, dan penyimpanan data sesuai metode, rentang rujukan, serta konteks klinis.' }
    ],
    videoScenes: [
      { title: 'Alur Kerja Instrumen', caption: 'Sampel (darah, serum, DNA, jaringan) masuk ke instrumen → sinyal diproses secara fisik/kimia → menghasilkan angka, kurva, pita, atau citra yang harus divalidasi.', mode: 'flow_intro' },
      { title: 'Akurasi vs Presisi', caption: 'Akurasi = kedekatan terhadap nilai benar/rujukan. Presisi = konsistensi hasil saat pengukuran diulang. Keduanya harus terjaga melalui Kalibrasi dan QC!', mode: 'accuracy_precision' },
      { title: 'Tiga Pilar Mutu ATLM', caption: 'Pra-analitik (sampel benar) → Analitik (kalibrasi, QC, prosedur alat tepat) → Pasca-analitik (validasi klinis).', mode: 'three_pillars' }
    ],
    sections: [
      {
        title: '1.1 Pengertian Instrumentasi Laboratorium',
        html: `<p>Instrumentasi laboratorium adalah penggunaan alat dan sistem pengukuran untuk mengolah sampel menjadi informasi yang dapat dibaca dan ditafsirkan. Sampel dapat berupa darah, serum, plasma, urine, swab, jaringan, DNA, protein, atau bahan lain. Instrumen menerima sampel atau sinyal dari sampel, melakukan proses fisik/kimia, lalu menghasilkan angka, kurva, citra, pita, atau laporan.</p>
        <div class="buku-callout"><strong>Analogi Sederhana:</strong> Sampel adalah “bahan yang ingin diketahui”, instrumen adalah “alat yang mengerjakan pengukuran”, sedangkan hasil adalah “informasi yang keluar”. Agar hasil bermakna, sampel harus benar, proses harus sesuai, dan alat harus bekerja dalam kondisi terkendali.</div>`
      },
      {
        title: '1.2 Kelompok Fungsi Alat',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Kelompok</th><th>Fungsi Umum</th><th>Contoh dari Materi</th></tr></thead>
          <tbody>
            <tr><td><strong>Analitik / Pengukuran</strong></td><td>Mengukur kadar, jumlah, intensitas, potensial, atau sinyal analit.</td><td>ELISA reader, fotometer/spektrofotometer, hematology analyzer, ISE.</td></tr>
            <tr><td><strong>Pemisahan</strong></td><td>Memisahkan komponen berdasarkan sifat fisik/kimia atau muatan.</td><td>Kromatografi, HPLC, GC, elektroforesis.</td></tr>
            <tr><td><strong>Preparasi / Persiapan Sampel</strong></td><td>Mengubah atau menyiapkan sampel agar cocok dianalisis.</td><td>Tissue processor, mikrotom, thermal cycler pada amplifikasi.</td></tr>
            <tr><td><strong>Pendukung Proses</strong></td><td>Menjaga kondisi proses, memberi energi, atau mengatur lingkungan.</td><td>Power supply elektroforesis, ruang elektroforesis, inkubasi pada ELISA.</td></tr>
          </tbody></table></div>`
      },
      {
        title: '1.3 Istilah Mutu yang Harus Dipahami',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Istilah</th><th>Makna Sederhana</th><th>Contoh / Kenapa Penting</th></tr></thead>
          <tbody>
            <tr><td><strong>Akurasi</strong></td><td>Seberapa dekat hasil terhadap nilai yang benar/rujukan.</td><td>Pembacaan kontrol harus dekat nilai target yang ditetapkan.</td></tr>
            <tr><td><strong>Presisi</strong></td><td>Seberapa konsisten hasil jika pengukuran diulang.</td><td>Sampel sama diukur berulang memberi hasil berdekatan.</td></tr>
            <tr><td><strong>Kalibrasi</strong></td><td>Menyelaraskan respons alat terhadap standar atau nilai acuan.</td><td>Dilakukan supaya skala pembacaan alat tidak bergeser.</td></tr>
            <tr><td><strong>Quality Control (QC)</strong></td><td>Memeriksa apakah proses dan alat masih bekerja dalam batas diterima.</td><td>Kontrol level rendah, normal, tinggi pada hematology analyzer.</td></tr>
            <tr><td><strong>Blanko</strong></td><td>Bahan tanpa analit target atau bahan latar untuk dasar koreksi.</td><td>Mengoreksi absorbansi dari reagen/kuvet.</td></tr>
            <tr><td><strong>Standar / Kalibrator</strong></td><td>Bahan dengan kadar atau karakteristik yang diketahui.</td><td>Dipakai membangun kurva atau mengatur respons pengukuran.</td></tr>
            <tr><td><strong>Kontrol</strong></td><td>Bahan yang hasil/rentangnya sudah ditetapkan untuk memantau kinerja.</td><td>Tidak sama dengan kalibrator; kontrol mengawasi konsistensi pemeriksaan.</td></tr>
          </tbody></table></div>`
      },
      {
        title: '1.4 Pra-Analitik, Analitik, Pasca-Analitik & Cara Berpikir ATLM',
        html: `<ul>
          <li><strong>Pra-analitik:</strong> Identitas pasien, jenis tabung, jenis spesimen, volume, waktu pengambilan, penyimpanan, transportasi, dan kualitas sampel.</li>
          <li><strong>Analitik:</strong> Persiapan reagen, kalibrasi, QC, pemrograman metode, pengoperasian alat, serta pencegahan kontaminasi.</li>
          <li><strong>Pasca-analitik:</strong> Pemeriksaan kewajaran hasil, validasi, pelaporan, dan penyimpanan data sesuai metode, rentang rujukan, dan konteks klinis.</li>
        </ul>
        <div class="buku-callout warn"><strong>CARA BERPIKIR ATLM:</strong> Jangan hanya menghafal tombol alat. Pahami apa yang diukur, apa yang dapat mengganggu pengukuran, bagaimana alat mengubah sinyal menjadi hasil, dan kontrol apa yang membuktikan hasil layak dipercaya.</div>`
      }
    ]
  },

  {
    id: 'bab8',
    bab: 'BAB 8 (World 1)',
    realm: 'Land of Snow',
    realmClass: 'chip-snow',
    title: 'Fotometer dan Spektrofotometer',
    simId: 'fotometer',
    hotspots: [
      { id: 'lamp', label: 'Sumber Cahaya (Lampu)', desc: 'Fotometer/Spektrofotometer memakai lampu Tungsten untuk sinar tampak (Visible) dan lampu gas Hidrogen (H₂) / Deuterium / Merkuri untuk sinar UV.' },
      { id: 'mono', label: 'Filter / Monokromator', desc: 'Memilih panjang gelombang tertentu dari cahaya polikromatik agar sesuai warna serapan analit (λmaks). Pada Spectronic 20 ada filter biru (400–449 nm), hijau (450–549 nm), jingga (550–749 nm).' },
      { id: 'kuvet', label: 'Kuvet / Sample Cell', desc: 'Wadah optik berlintasan cahaya b (umumnya 1 cm). Kuvet Quartz dipakai untuk UV karena kaca menyerap UV; kuvet kaca dipakai untuk Visible. Harus jernih, bebas sidik jari & gelembung!' },
      { id: 'detektor', label: 'Detektor & Amplifier', desc: 'Mendeteksi intensitas cahaya diteruskan (I) dibandingkan cahaya awal (I₀), lalu amplifier memperkuat sinyal ke sistem data.' },
      { id: 'display', label: 'Display (%T & Absorbansi)', desc: 'Menampilkan nilai Transmitansi (%T = I/I₀ × 100) dan Absorbansi (A = −log₁₀T = a × b × c).' },
      { id: 'inkubator', label: 'Inkubator & Selang Aspirator (Fotometer)', desc: 'Inkubator menjaga suhu reaksi (contoh inkubasi 5–10 menit) agar reagen bekerja maksimal sebelum sampel dihisap selang aspirator.' },
      { id: 'pompa', label: 'Pompa Peristaltik (Fotometer)', desc: 'Mengalirkan sampel/reagen ke kuvet dan menghisapnya menuju pembuangan setelah dibaca. Selang harus dikembalikan ke posisi semula setelah selesai.' },
      { id: 'outlet', label: 'Outlet Limbah, Kipas, Printer & RS-232', desc: 'Outlet membuang sisa sampel; kipas mendinginkan komponen; printer mencetak hasil; RS-232 menghubungkan ke perangkat lain.' }
    ],
    videoScenes: [
      { title: 'Hukum Lambert–Beer', caption: 'Cahaya awal I₀ melewati monokromator → menembus kuvet berisi larutan berwarna (panjang lintasan b, konsentrasi c) → cahaya keluar I. Semakin pekat larutan, semakin besar Absorbansi A = a·b·c!', mode: 'lambert_beer' },
      { title: 'Alur Fotometer Aspirator', caption: 'Sampel diinkubasi agar reaksi warna optimal → selang aspirator menghisap ke kuvet → optik membaca → pompa peristaltik membuang ke outlet → bilas aquadest & disinfektan 10%.', mode: 'photometer_flow' },
      { title: 'Kalibrasi 0%T & 100%T (Blanko)', caption: 'Sebelum baca sampel pada Spectronic 20: Warm-up 15 menit → atur λ → ruang kosong atur 0%T → masukkan Blanko atur 100%T → baca sampel!', mode: 'spec20_zero' }
    ],
    sections: [
      {
        title: '8.1–8.3 Pengertian, Jenis & Spesifikasi Fotometer',
        html: `<p><strong>Fotometer</strong> adalah peralatan dasar di laboratorium klinik untuk mengukur intensitas atau kekuatan cahaya dari suatu larutan. Reaksi kimia menghasilkan warna yang menyerap cahaya; fotometer mengukur cahaya yang diteruskan atau dipantulkan dan mengonversinya menjadi nilai kadar analit.</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Jenis Fotometer (PPT)</th><th>Prinsip Sederhana</th><th>Contoh Penggunaan Umum</th></tr></thead>
          <tbody>
            <tr><td><strong>Fotometer absorpsi</strong></td><td>Mengukur cahaya yang diserap sampel.</td><td>Pengukuran warna hasil reaksi kimia.</td></tr>
            <tr><td><strong>Fotometer refleksi</strong></td><td>Mengukur cahaya yang dipantulkan permukaan sampel.</td><td>Pembacaan strip reagen / permukaan reflektif.</td></tr>
            <tr><td><strong>Flame photometer</strong></td><td>Mengukur cahaya yang dipancarkan atom setelah tereksitasi nyala.</td><td>Analisis unsur seperti Na dan K pada metode terkait.</td></tr>
            <tr><td><strong>Fotometer fluoresensi</strong></td><td>Mengukur cahaya fluoresen yang dipancarkan setelah sampel dieksitasi.</td><td>Analisis senyawa fluoresen pada kadar rendah.</td></tr>
          </tbody></table></div>
        <p><strong>Spesifikasi Fotometer (PPT):</strong> Dibagi menjadi <strong>Fotometer portabel</strong> dan <strong>Fotometer non-portable</strong> (contoh kategori: spektrum optik reflektan, transmisi UV-Vis, transmisi cahaya inframerah, dan penyerapan atom).</p>`
      },
      {
        title: '8.4–8.7 Bagian, Prinsip Kerja, Prosedur & Pemeliharaan Fotometer',
        html: `<p><strong>11 Bagian Fotometer sesuai PPT:</strong> Inkubator, Printer, Touchscreen, Outlet, Kipas, Tombol power, Konektor RS-232, Selang aspirator, Pompa, Kuvet, Selang peristaltik.</p>
        <p><strong>Prinsip Kerja:</strong> Sampel yang sudah diinkubasi (agar reagen bekerja maksimal) dihisap oleh aspirator masuk ke kuvet → cahaya melewati larutan di kuvet dan dibaca sistem optik → sampel dihisap kembali oleh pompa peristaltik menuju pembuangan.</p>
        <p><strong>Prosedur Penggunaan Fotometer (Urutan Slide):</strong></p>
        <ol>
          <li>Pastikan fotometer terhubung ke sumber listrik sesuai (slide menyebut 220 V); periksa selang pompa &amp; jalur aspirator.</li>
          <li>Tekan tombol power &amp; tunggu stabil/warm-up (slide memberi contoh ~10 menit; secara umum rentang warm-up 5–30 menit).</li>
          <li>Lakukan pencucian awal: masukkan ujung aspirator ke aquadest/air suling, jalankan washing sampai jalur bersih (contoh slide ~10 kali).</li>
          <li>Siapkan sampel dan reagen; inkubasi sesuai jenis reaksi (contoh slide ~5–10 menit, aktual ikuti metode).</li>
          <li>Pilih metode dan panjang gelombang bila pengaturan tersedia.</li>
          <li>Baca <strong>blanko</strong> terlebih dahulu, kemudian standar/kontrol dan sampel sesuai SOP.</li>
          <li>Periksa hasil pada display atau print-out.</li>
          <li>Setelah pemeriksaan, cuci jalur memakai pembersih direkomendasikan (slide mencontohkan <strong>disinfektan 10%</strong> lalu pembilasan aquadest berulang).</li>
          <li>Bilas sampai sisa reagen/larutan pencuci terangkat, <strong>kembalikan selang peristaltik ke posisi semula</strong>, bersihkan bagian luar, tutup dari debu, matikan/cabut listrik.</li>
        </ol>
        <div class="buku-callout warn"><strong>Hal Penting &amp; Pemeliharaan:</strong> Pastikan lampu sesuai; gunakan sumber listrik stabil/UPS; warm-up 5–30 menit; filter/monokromator bersih &amp; bebas minyak; kuvet jernih tanpa goresan/sidik jari; volume cukup menutupi lintasan cahaya &amp; hindari gelembung (terutama enzimatik); jaga dari debu/kelembapan/meja tidak stabil.</div>`
      },
      {
        title: '8.8–8.11 Spektrofotometer, Hukum Lambert–Beer & Absorbansi',
        html: `<p><strong>Spektrofotometer</strong> = gabungan <em>spectrometer</em> (menghasilkan/memilih cahaya pada panjang gelombang tertentu) + <em>photometer</em> (mengukur intensitas cahaya diteruskan, diserap, atau dipantulkan). Dibagi menjadi <strong>Spektrometri Molekul</strong> (NMR, IR, UV-Vis, XRD) dan <strong>Spektrometri Atom</strong> (AAS, AFS).</p>
        <div class="buku-callout"><strong>Hukum Lambert–Beer:</strong> <code>A = a × b × c</code> (atau <code>A = εbc</code>)<br/>
        • A = absorbansi | a/ε = absorptivitas molar | b = panjang lintasan kuvet (cm) | c = konsentrasi (mol/L).<br/>
        • Transmitansi: <code>T = I / I₀</code> | <code>%T = (I / I₀) × 100</code><br/>
        • Absorbansi: <code>A = −log₁₀ T = log₁₀(I₀ / I)</code> | <code>T = 10^(−A)</code><br/>
        • <em>Contoh PPT:</em> Jika %T = 95%, maka A = log(100/95) = log(1/0,95) ≈ <strong>0,02227</strong>.</div>`
      },
      {
        title: '8.12–8.17 Spektrum Elektromagnetik, Warna, Komponen, Spectronic 20 & Aplikasi',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Tipe Radiasi</th><th>Frekuensi (Hz)</th><th>Panjang Gelombang</th></tr></thead>
          <tbody>
            <tr><td>Gamma</td><td>10²⁰–10²⁴</td><td>&lt; 1 pm</td></tr>
            <tr><td>X-ray</td><td>10¹⁷–10²⁰</td><td>1 nm – 1 pm</td></tr>
            <tr><td>Ultraviolet</td><td>10¹⁵–10¹⁷</td><td>400 nm – 1 nm</td></tr>
            <tr><td>Visible</td><td>4–7,5 × 10¹⁴</td><td>750 – 400 nm</td></tr>
            <tr><td>Near Infrared</td><td>1–4 × 10¹⁴</td><td>2,5 µm – 750 nm</td></tr>
            <tr><td>Infrared</td><td>10¹³–10¹⁴</td><td>25 – 2,5 µm</td></tr>
            <tr><td>Microwave</td><td>3 × 10¹¹–10¹³</td><td>1 mm – 25 µm</td></tr>
            <tr><td>Radio waves</td><td>&lt; 3 × 10¹¹</td><td>&gt; 1 mm</td></tr>
          </tbody></table></div>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Warna Teramati</th><th>Warna Diserap</th><th>Panjang Gelombang (nm)</th></tr></thead>
          <tbody>
            <tr><td>Green (Hijau)</td><td>Red (Merah)</td><td>700</td></tr>
            <tr><td>Blue-green</td><td>Orange-red</td><td>600</td></tr>
            <tr><td>Violet (Ungu)</td><td>Yellow (Kuning)</td><td>550</td></tr>
            <tr><td>Red-violet</td><td>Yellow-green</td><td>530</td></tr>
            <tr><td>Red (Merah)</td><td>Green (Hijau)</td><td>500</td></tr>
            <tr><td>Orange (Jingga)</td><td>Blue (Biru)</td><td>450</td></tr>
            <tr><td>Yellow (Kuning)</td><td>Violet (Ungu)</td><td>400</td></tr>
          </tbody></table></div>
        <p><strong>Komponen Spektrofotometer:</strong> Sumber cahaya/lampu (UV: lampu gas hidrogen/merkuri; Visible: lampu tungsten), Monokromator, Kuvet (UV: quartz; Visible: kaca), Detektor, Amplifier, Display/data system.</p>
        <p><strong>Prosedur Spectronic 20 (PPT):</strong> (1) Warm-up ≥15 menit; (2) Ruang sampel kosong tertutup, atur λ; (3) Atur <strong>0%T</strong> dengan zero control; (4) Masukkan <strong>blanko</strong>, tutup, atur <strong>100%T</strong>; (5) Masukkan sampel/dye &amp; catat %T atau A; (6) Jika λ diubah, ulangi pengaturan blanko/100%T; (7) Ganti filter periodik: <strong>Biru 400–449 nm, Hijau 450–549 nm, Jingga 550–749 nm</strong>.</p>
        <p><strong>Aplikasi:</strong> UV (protein, asam amino aromatik, glukosa, aktivitas enzim hexokinase); Visible (niacin, pyridoxine, vitamin B12, logam Fe, kualitas lemak TBA, enzim glucose oxidase, KMnO₄, serta Pb dengan pengompleks berwarna). Penentuan kadar: tentukan λmaks → ukur standar → buat kurva standar (x=konsentrasi, y=absorbansi) → ukur sampel → interpolasi.</p>`
      }
    ]
  },

  {
    id: 'bab9',
    bab: 'BAB 9 (World 2)',
    realm: 'Land of Snow',
    realmClass: 'chip-snow',
    title: 'Ion Selective Electrode (ISE)',
    simId: 'ise',
    hotspots: [
      { id: 'membran', label: 'Ion-Selective Membrane', desc: 'Membran selektif yang merespons ion target (Na⁺, K⁺, Cl⁻, Ca²⁺, Li⁺). Membran kristal dan PVC berbeda karakter — JANGAN menggosok/memoles membran PVC!' },
      { id: 'ise_elec', label: 'Ion-Selective Electrode + Inner Solution', desc: 'Menghasilkan potensial listrik yang berubah sesuai aktivitas/konsentrasi ion target melalui glass capillary & inner solution.' },
      { id: 'ref_elec', label: 'Reference Electrode', desc: 'Memberikan potensial referensi yang konstan/stabil sehingga beda potensial dengan elektroda pengukur dapat dihitung.' },
      { id: 'voltmeter', label: 'Voltmeter / Measuring System', desc: 'Mengukur beda potensial listrik (mV) antara elektroda pengukur & referensi, lalu mengonversinya menjadi kadar mmol/L.' },
      { id: 'snappak', label: 'ISE SnapPak & ISEtrol', desc: 'Paket reagen (kalibrator, reference, conditioning, cleaning) seperti ISE SnapPak serta bahan QC seperti ISEtrol.' },
      { id: 'pump', label: 'Peristaltic Pump, Valves & Waste', desc: 'Mengalirkan sampel, kalibrator, conditioning, dan cairan pencuci ke measuring chamber lalu ke waste/discharge.' },
      { id: 'sample', label: 'Sample Door & Measuring Chamber', desc: 'Tempat aspirasi whole blood, serum, plasma, urine, LCS, atau dialysate ke jalur elektroda.' }
    ],
    videoScenes: [
      { title: 'Membran Selektif Ion', caption: 'Ion target (misal Na⁺ atau K⁺) menembus/berinteraksi selektif pada membran → timbul beda potensial terhadap Reference Electrode → Voltmeter mengonversi ke mmol/L.', mode: 'ise_membrane' },
      { title: 'Direct vs Indirect ISE', caption: 'Direct ISE mengukur sampel tanpa pengenceran (umum di BGA). Indirect ISE mengencerkan sampel; lipid/protein tinggi dapat memicu pseudohyponatremia!', mode: 'ise_direct_indirect' },
      { title: '4 Pilar Perawatan ISE', caption: 'Cleaning (bersihkan residu) → Conditioning (stabilkan membran) → Kalibrasi (titik standar) → QC (ISEtrol dalam rentang).', mode: 'ise_care' }
    ],
    sections: [
      {
        title: '9.1–9.4 Elektrolit, Prinsip ISE & Penerapan',
        html: `<p><strong>Elektrolit</strong> adalah garam/mineral berbentuk ion dalam cairan tubuh (menjaga keseimbangan cairan, kontraksi otot, pH, tekanan darah). Sampel: darah, serum, plasma, cairan serebrospinal (LCS), urine, dialysate.</p>
        <p><strong>Prinsip ISE:</strong> Mengukur perbedaan potensial listrik yang dihasilkan oleh membran selektif ion dibandingkan dengan <em>reference electrode</em> yang stabil. Komponen prinsip: Ion-selective membrane, Reference electrode, Voltmeter/sistem potensiometri, Inner solution/electrode, Sample solution (+ glass capillary pada diagram PPT).</p>
        <p><strong>Penerapan:</strong> <em>Electrolyte Analyzer</em> dan <em>Blood Gas Analyzer (BGA)</em>.</p>`
      },
      {
        title: '9.5–9.6 Parameter ISE & Direct vs Indirect ISE',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Parameter</th><th>Makna Fisiologis Ringkas</th><th>Contoh Rentang Rujukan Slide</th></tr></thead>
          <tbody>
            <tr><td><strong>Natrium (Na⁺)</strong></td><td>Kation utama ekstrasel; keseimbangan cairan &amp; osmolalitas.</td><td>136–145 mmol/L</td></tr>
            <tr><td><strong>Kalium (K⁺)</strong></td><td>Kation utama intrasel; potensial membran &amp; otot/jantung.</td><td>3,5–5,1 mmol/L</td></tr>
            <tr><td><strong>Klorida (Cl⁻)</strong></td><td>Anion utama ekstrasel; keseimbangan muatan &amp; asam-basa.</td><td>98–107 mmol/L</td></tr>
            <tr><td><strong>Kalsium terionisasi (Ca²⁺)</strong></td><td>Kontraksi otot, transmisi saraf, dan koagulasi.</td><td>1,15–1,33 mmol/L</td></tr>
            <tr><td><strong>Litium (Li⁺)</strong></td><td>Pemantauan pasien terapi lithium.</td><td>0,5–1,0 mmol/L</td></tr>
            <tr><td><strong>Magnesium (Mg²⁺)</strong></td><td>Kofaktor enzim dan fungsi neuromuskular.</td><td>(Tidak di tabel slide)</td></tr>
            <tr><td><strong>pH</strong></td><td>Derajat keasaman sampel.</td><td>(Tidak di tabel slide)</td></tr>
            <tr><td><strong>Bikarbonat (HCO₃⁻)</strong></td><td>Komponen utama sistem buffer bikarbonat.</td><td>(Tidak di tabel slide)</td></tr>
          </tbody></table></div>
        <p><strong>Direct ISE vs Indirect ISE (Pengayaan):</strong> Direct ISE mengukur tanpa pengenceran besar (whole blood di BGA, relatif tidak terpengaruh lipid/protein tinggi). Indirect ISE mengencerkan sampel (umum di kimia klinik; fraksi lipid/protein sangat tinggi dapat menyebabkan <strong>pseudohyponatremia</strong>).</p>`
      },
      {
        title: '9.7–9.8 Bagian Analyzer ISE & Tabel Rentang Pengukuran Alat',
        html: `<p><strong>Bagian pada gambar PPT:</strong> ISE SnapPak, display, keypad, front cover, sample door, peristaltic pump, thermal printer, measuring chamber, valves, wires, dan discharge/waste point. Reagen/QC contoh: <strong>ISE SnapPak</strong> dan <strong>ISEtrol</strong>.</p>
        <p><strong>Tabel Rentang Pengukuran Alat (Bukan Rentang Rujukan Klinis!):</strong> Kode: <strong>B</strong>=whole blood, <strong>S</strong>=serum/plasma, <strong>A</strong>=dialisis asetat, <strong>D</strong>=dialisis bikarbonat, <strong>Q</strong>=QC berair, <strong>U</strong>=urine, <strong>U*</strong>=urine pengenceran kedua.</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Ion</th><th>B / S / A / D / Q (mmol/L)</th><th>Urine (mmol/L)</th></tr></thead>
          <tbody>
            <tr><td><strong>Na⁺</strong></td><td>40–205</td><td>1–300</td></tr>
            <tr><td><strong>K⁺</strong></td><td>B/S/Q: 1,5–15; A/D: 0,8–15</td><td>4,5–120; U*: 60–120</td></tr>
            <tr><td><strong>Cl⁻</strong></td><td>50–200</td><td>1–300</td></tr>
            <tr><td><strong>Ca²⁺</strong></td><td>0,2–5,0</td><td>—</td></tr>
            <tr><td><strong>Li⁺</strong></td><td>0,1–6,0</td><td>—</td></tr>
          </tbody></table></div>`
      },
      {
        title: '9.9–9.11 Prosedur Pemakaian, 4 Aspek Perawatan & Interferensi',
        html: `<ol>
          <li>Cek identitas, jenis spesimen, antikoagulan, volume &amp; kondisi sampel.</li>
          <li>Cek reagent pack/SnapPak, kalibrator, pencuci, &amp; wadah limbah.</li>
          <li>Nyalakan alat &amp; tunggu inisialisasi/conditioning.</li>
          <li>Lakukan kalibrasi sesuai jadwal; jalankan bahan QC (ISEtrol) dalam rentang.</li>
          <li>Pilih mode jenis sampel yang tepat (whole blood, serum/plasma, urine, QC, dialysate).</li>
          <li>Aspirasi sampel via sample port — hindari gelembung &amp; carryover.</li>
          <li>Tunggu pengukuran potensial &amp; tinjau hasil/flag/QC sebelum validasi.</li>
          <li>Bersihkan/condition elektroda sesuai prosedur.</li>
        </ol>
        <div class="buku-callout warn"><strong>4 Aspek Perawatan (PPT):</strong> <strong>Cleaning</strong>, <strong>Conditioning</strong>, <strong>Kalibrasi</strong>, dan <strong>QC</strong>. Membran kristal &amp; membran PVC berbeda: <strong>JANGAN menggosok/memoles membran PVC!</strong> Waspadai gelembung udara, carryover, suhu berubah, elektroda kering/tergores (slope drift).</div>`
      }
    ]
  },

  {
    id: 'bab6',
    bab: 'BAB 6 (World 3)',
    realm: 'Land of Sweets',
    realmClass: 'chip-sweets',
    title: 'Hematology Analyzer',
    simId: 'hematology',
    hotspots: [
      { id: 'display', label: 'Panel Depan, Display & SIL', desc: 'Menampilkan menu starting/shut down, running sampel, hasil, flag, histogram/scattergram, serta koneksi ke SIL/LIS dan printer.' },
      { id: 'probe', label: 'Probe / Sample Aspiration', desc: 'Menghisap darah EDTA yang sudah terhomogenisasi lembut (tanpa bekuan dan tanpa hemolisis).' },
      { id: 'aperture', label: 'Aperture Impedansi & Fotometri Hb', desc: 'Celah kecil tempat sel darah melewati arus listrik satu per satu (menghasilkan pulsa volume sel), serta kuvet fotometri untuk ukur Hb (Fe²⁺ → Fe³⁺ membentuk methemoglobin).' },
      { id: 'reagen', label: 'Reagen (Diluent, Lyse, Cleaner)', desc: 'Kompartemen reagen khusus untuk pengenceran sel, lisis eritrosit/reaksi Hb, dan pembersihan jalur.' },
      { id: 'pompa', label: 'Sistem Pompa, Katup & Power/UPS', desc: 'Mengatur perpindahan cairan secara presisi; disarankan memakai UPS agar tegangan listrik stabil.' },
      { id: 'waste', label: 'Waste Outlet & Limbah', desc: 'Menyalurkan dan menampung limbah cair pemeriksaan. Pastikan selang terpasang baik sebelum menyalakan tombol ON di belakang alat.' }
    ],
    videoScenes: [
      { title: 'Prinsip Impedansi Listrik', caption: 'Dua elektroda mengapit celah aperture. Saat sel darah lewat satu per satu, hambatan listrik naik sesaat → pulsa dihitung & besar pulsa menunjukkan volume sel!', mode: 'hematology_impedance' },
      { title: 'Cell Coincidence & Bekuan', caption: 'Jika dua sel lewat bersamaan (cell coincidence) atau ada bekuan/gelembung mikro, hasil hitung sel menjadi salah dan aperture bisa tersumbat!', mode: 'hematology_coincidence' },
      { title: 'Fotometri Hemoglobin & QC 3 Level', caption: 'Fe²⁺ dioksidasi menjadi Fe³⁺ (methemoglobin berwarna stabil) lalu diukur fotometri. Jangan lupa QC harian 3 level: Low, Normal, High!', mode: 'hematology_hb_qc' }
    ],
    sections: [
      {
        title: '6.1–6.2 Pendahuluan Analyzer & Fungsi Hematology Analyzer',
        html: `<p><strong>Contoh instrumen analyzer pada slide:</strong> Horiba ABX Micros ESV 60, Siemens RapidLab 348EX, Stago Start Max, One Tech OT3000, dan HumaClot Junior (masing-masing punya parameter berbeda; tidak semua adalah hematology analyzer).</p>
        <p><strong>Hematology Analyzer</strong> menghitung/memeriksa darah lengkap secara otomatis menggunakan <strong>darah EDTA</strong> (EDTA mengikat kalsium agar darah tidak membeku). Berdasarkan jumlah parameter: tipe sederhana mengukur ~8 parameter, tipe lebih canggih memeriksa 16, 21, hingga 31 parameter.</p>`
      },
      {
        title: '6.3 Parameter Pemeriksaan Hematology Analyzer (Lengkap)',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Kelompok</th><th>Parameter</th><th>Makna Ringkas</th></tr></thead>
          <tbody>
            <tr><td><strong>Parameter dasar</strong></td><td>Hb, WBC, RBC, PLT, HCT</td><td>Kadar hemoglobin, jumlah leukosit, eritrosit, trombosit, hematokrit.</td></tr>
            <tr><td><strong>Indeks eritrosit</strong></td><td>MCV, MCH, MCHC</td><td>Rata-rata volume eritrosit, massa Hb/eritrosit, konsentrasi Hb dalam eritrosit.</td></tr>
            <tr><td><strong>Parameter tambahan</strong></td><td>Hitung 3 jenis leukosit</td><td>Granulosit, limfosit, dan monosit.</td></tr>
            <tr><td><strong>Parameter tambahan</strong></td><td>Hitung 6 jenis leukosit, IG</td><td>Diferensial lebih rinci &amp; Immature Granulocyte.</td></tr>
            <tr><td><strong>Variasi &amp; Trombosit</strong></td><td>RDW, PDW, PCT, MPV, IPF</td><td>Variasi ukuran RBC/PLT, plateletcrit, rata-rata volume PLT, Immature Platelet Fraction.</td></tr>
            <tr><td><strong>Sel Muda / Lanjut</strong></td><td>NRBC, Retikulosit, Ret-He, HPC</td><td>Eritrosit berinti, eritrosit muda ber-RNA, Hb retikulosit, Hematopoietic Progenitor Cell.</td></tr>
          </tbody></table></div>`
      },
      {
        title: '6.4–6.6 Kelebihan/Kelemahan, Bagian & 3 Prinsip Kerja (Horiba)',
        html: `<p><strong>Kelebihan:</strong> Efisien waktu, koneksi SIL menurunkan kesalahan entri, distandarkan dengan kalibrasi &amp; QC, hitung diferensial/lanjutan.<br/>
        <strong>Kelemahan:</strong> Tidak menilai semua abnormalitas morfologi (perlu apusan darah tepi bila ada flag), alat &amp; reagen khusus mahal, <strong>cell coincidence</strong> (2 sel lewat bersamaan terbaca 1 pulsa), gelembung mikro/partikel ikut terhitung.</p>
        <p><strong>3 Prinsip Kerja (pada Horiba di PPT):</strong></p>
        <ul>
          <li><strong>A. Impedansi Listrik:</strong> Dua elektroda di kedua sisi aperture; sel melewati celah menggantikan cairan penghantar → hambatan naik sesaat → pulsa dihitung &amp; besarnya mencerminkan volume sel.</li>
          <li><strong>B. Fotometri untuk Hb:</strong> Reaksi mengubah besi <strong>Fe²⁺ menjadi Fe³⁺</strong> dan membentuk senyawa berwarna stabil (methemoglobin) yang serapannya diukur di kuvet.</li>
          <li><strong>C. Kalkulasi:</strong> Perangkat lunak mengolah sinyal menjadi jumlah/indeks berdasarkan algoritme &amp; faktor kalibrasi.</li>
        </ul>`
      },
      {
        title: '6.7–6.10 Prosedur, QC 3 Level & Perawatan',
        html: `<ol>
          <li>Pastikan listrik &amp; selang limbah terpasang baik (gunakan UPS bila direkomendasikan).</li>
          <li>Tekan tombol ON di bagian belakang alat &amp; tunggu inisialisasi.</li>
          <li>Lakukan washing/pencucian awal sesuai instruksi.</li>
          <li>Siapkan darah EDTA; cek <strong>tidak ada hemolisis dan tidak ada bekuan</strong>.</li>
          <li>Masuk menu running sampel, input ID pasien / QR Code.</li>
          <li>Homogenisasikan sampel dengan lembut (jangan kocok keras hingga hemolisis/busa!).</li>
          <li>Lakukan aspirasi sampel, tunggu hasil, tinjau flag &amp; histogram/scattergram, cetak/kirim ke SIL.</li>
        </ol>
        <div class="buku-callout"><strong>Kalibrasi &amp; QC:</strong> QC dilakukan setiap hari atau setelah ganti reagen menggunakan <strong>3 level kontrol: Low, Medium/Normal, dan High</strong>. Jika QC di luar rentang, jangan laporkan hasil pasien!</div>
        <div class="buku-callout warn"><strong>Perawatan:</strong> Lakukan shut down harian, routine cleaning (contoh slide: setiap ~1.000 analisis atau mingguan), ikuti manual, simpan di ruangan dingin/sejuk agar sisa sel &amp; reagen tidak mengendap di jalur.</div>`
      }
    ]
  },

  {
    id: 'bab7',
    bab: 'BAB 7 (World 4)',
    realm: 'Land of Flowers',
    realmClass: 'chip-flowers',
    title: 'Tissue Processor dan Mikrotom',
    simId: 'histologi',
    hotspots: [
      { id: 'panel_tp', label: 'Control Panel & Sistem Vakum/Tekanan', desc: 'Memilih program standar/custom, mengatur waktu rendaman, suhu parafin, serta siklus vakum-tekanan untuk membantu penetrasi.' },
      { id: 'carousel', label: 'Tissue Basket, Chamber & Botol Reagen', desc: 'Menampung kaset jaringan (pada VIP 6 AI mendukung barcode ID kaset) dan memindahkannya melalui formalin, etanol bertingkat (70→80→90→96→100%), dan xylol/toluene.' },
      { id: 'paraffin', label: 'Heated Paraffin Bath (56–60°C)', desc: 'Bak parafin cair (sering 2–3 bak bertahap) untuk tahap impregnasi agar ruang jaringan terisi parafin dan mengeras.' },
      { id: 'blockholder', label: 'Block Holder (Mikrotom)', desc: 'Memegang blok parafin dingin hasil embedding dengan orientasi permukaan potong yang tepat.' },
      { id: 'blade', label: 'Knife / Blade & Knife Holder', desc: 'Memotong blok pada sudut sesuai; wajib menggunakan teknik aman dan memasang pelindung pisau saat tidak memotong!' },
      { id: 'handwheel', label: 'Handle / Hand Wheel', desc: 'Diputar secara stabil agar blok bergerak ke pisau dan menghasilkan pita irisan (serial sections) tanpa chatter.' },
      { id: 'micrometer', label: 'Micrometer Scale (3–5 µm)', desc: 'Mengatur ketebalan irisan jaringan, umumnya 3–5 µm agar cahaya mikroskop dapat menembus irisan.' }
    ],
    videoScenes: [
      { title: '5 Tahap Processing Jaringan', caption: 'Fiksasi (Formalin 10%) → Dehidrasi (Etanol 70–100%) → Clearing (Xylol) → Impregnasi (Parafin 56–60°C) → Embedding (orientasi blok). Urutan tak boleh tertukar karena air tidak campur parafin!', mode: 'tissue_process' },
      { title: 'Semi-Auto vs Automatic Processor', caption: 'Semi-automatic memakai rotary carousel mekanik & timer analog; Automatic memakai panel digital, program custom, logging data, & vakum/tekanan.', mode: 'tissue_types' },
      { title: 'Pemotongan Mikrotom (3–5 µm)', caption: 'Blok didinginkan → pasang di block holder → atur 3–5 µm → putar hand wheel stabil → rentangkan pita di water bath → ambil dengan kaca objek.', mode: 'microtome_cut' }
    ],
    sections: [
      {
        title: '7.1–7.2 Hierarki Pengamatan & 5 Tahap Processing Jaringan',
        html: `<p><strong>Urutan pengamatan materi:</strong> Sistem/individu → organ → jaringan → seluler → subseluler/organel → genomik/molekuler/proteomik.</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Tahap</th><th>Tujuan</th><th>Bahan pada PPT</th><th>Proses</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Fiksasi</strong></td><td>Menghentikan enzim/pembusukan &amp; mempertahankan struktur.</td><td>Formalin 10% (NBF)</td><td>Perendaman beberapa jam (umum 6–24 jam tergantung ukuran).</td></tr>
            <tr><td><strong>2. Dehidrasi</strong></td><td>Menghilangkan air agar bisa diganti clearing agent.</td><td>Etanol bertingkat 70%, 80%, 90%, 96%, 100%</td><td>Bertahap agar air keluar perlahan tanpa merusak jaringan.</td></tr>
            <tr><td><strong>3. Clearing</strong></td><td>Menggantikan alkohol dengan zat larut parafin &amp; menjernihkan.</td><td>Xylol/xylene; alternatif toluene/chloroform</td><td>Direndam dalam clearing agent menggantikan etanol.</td></tr>
            <tr><td><strong>4. Impregnasi</strong></td><td>Mengisi ruang kosong jaringan dengan parafin cair.</td><td>Paraffin wax 56–60°C</td><td>Direndam beberapa jam (bisa 2–3 bak bertahap).</td></tr>
            <tr><td><strong>5. Embedding</strong></td><td>Membentuk blok parafin dengan orientasi tepat.</td><td>Parafin &amp; cetakan/mold</td><td>Jaringan diorientasikan pada bidang potong lalu didinginkan memadat.</td></tr>
          </tbody></table></div>
        <div class="buku-callout"><strong>Mengapa berurutan?</strong> Air tidak bercampur dengan parafin → air dikeluarkan etanol → etanol diganti xylol (clearing) → parafin meresap (impregnasi) → blok dicetak (embedding).</div>`
      },
      {
        title: '7.3–7.7 Tissue Processor: Semi-Automatic vs Automatic & Proses',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Aspek</th><th>Semi-Automatic</th><th>Automatic</th></tr></thead>
          <tbody>
            <tr><td><strong>Perpindahan basket</strong></td><td>Sistem putar/rotary carousel mekanik.</td><td>Program digital otomatis.</td></tr>
            <tr><td><strong>Kontrol &amp; Logging</strong></td><td>Timer manual/analog, tanpa/terbatas logging.</td><td>Touchscreen, program standar/custom, simpan &amp; ekspor data (mis. VIP 6 AI dgn barcode kaset).</td></tr>
            <tr><td><strong>Bagian contoh</strong></td><td>Rotary carousel, tissue basket, reagent bottles, heating chamber/paraffin, frame/base, timer &amp; selector switch.</td><td>Control panel touchscreen, tissue box/chamber, reagent bottles, heated paraffin bath, sistem vakum/tekanan.</td></tr>
          </tbody></table></div>
        <p><strong>Proses Penggunaan (PPT):</strong> Pemrograman awal (jaringan lunak/keras/cepat) → atur parameter (waktu, suhu, siklus vakum-tekanan) → isi kaset ke basket → masukkan ke chamber (VIP 6 AI punya fitur opsional barcode ID) → dehidrasi etanol bertingkat → clearing xylol/toluene → impregnasi 2–3 bak parafin 56–60°C dengan vakum/tekanan → keluarkan basket → embedding (orientasi sangat krusial!).</p>`
      },
      {
        title: '7.8–7.10 Mikrotom, Cara Kerja, Kalibrasi & Perawatan',
        html: `<p><strong>Mikrotom</strong> memotong blok jaringan parafin menjadi irisan tipis umumnya <strong>3–5 µm</strong> agar dapat ditembus cahaya mikroskop.</p>
        <p><strong>5 Bagian Mikrotom:</strong> Handle/hand wheel, Block holder, Knife/blade, Knife holder, Micrometer scale.</p>
        <ol>
          <li>Pastikan blok parafin keras &amp; sudah didinginkan sesuai prosedur.</li>
          <li>Pasang blok pada block holder dengan orientasi permukaan potong benar.</li>
          <li>Pasang blade di knife holder secara aman (pakai pelindung pisau saat tidak memotong!).</li>
          <li>Atur ketebalan di micrometer scale (3–5 µm untuk rutin).</li>
          <li>Atur sudut pisau &amp; lakukan trimming awal.</li>
          <li>Putar hand wheel secara stabil membentuk pita irisan (serial sections).</li>
          <li>Pindahkan irisan ke water bath untuk merentangkan pita, ambil pada kaca objek, cek artefak/ganti blade bila perlu.</li>
        </ol>
        <div class="buku-callout warn"><strong>Kalibrasi &amp; Perawatan:</strong> Tissue processor (kalibrasi suhu pemanas, waktu, volume reagen; ganti reagen berkala, bersihkan sisa jaringan, cek kebocoran). Mikrotom (kalibrasi ketebalan irisan, kesejajaran blade-holder, presisi mekanik; bersihkan parafin tiap hari, pakai pelindung pisau, lumasi mekanik, simpan kering).</div>`
      }
    ]
  },

  {
    id: 'bab2',
    bab: 'BAB 2 (World 5)',
    realm: 'Land of Flowers',
    realmClass: 'chip-flowers',
    title: 'Polymerase Chain Reaction (PCR) & Thermal Cycler',
    simId: 'pcr',
    hotspots: [
      { id: 'lid', label: 'Heated Lid (Pemanas Tutup)', desc: 'Menekan dan memanaskan bagian atas tabung reaksi agar cairan tidak menguap dan mengembun (kondensasi) di tutup tabung.' },
      { id: 'block', label: 'Heating Block', desc: 'Tempat meletakkan tabung/strip PCR yang suhunya berubah cepat & presisi untuk Denaturation (~94–98°C), Annealing (~50–65°C), dan Extension (~72°C).' },
      { id: 'peltier', label: 'Sistem Pemanas & Pendingin', desc: 'Melakukan pemanasan dan pendinginan blok secara cepat dan stabil mengikuti program siklus.' },
      { id: 'display', label: 'Display / Touchscreen & Control Unit / Firmware', desc: 'Mengatur, menyimpan, dan mengendalikan urutan suhu, waktu, serta jumlah siklus amplifikasi.' }
    ],
    videoScenes: [
      { title: 'Struktur DNA & Pasangan Basa', caption: 'DNA adalah heliks ganda dengan basa komplementer A–T dan G–C. Primer menempel mengapit wilayah target yang akan digandakan.', mode: 'pcr_dna' },
      { title: '3 Tahap Siklus PCR', caption: '1. Denaturation (~94–98°C): buka untai ganda → 2. Annealing (~50–65°C): primer menempel → 3. Extension (~72°C): Taq polymerase menambah dNTP. Diulang berpuluh siklus secara eksponensial!', mode: 'pcr_cycles' },
      { title: 'Conventional vs qPCR vs RT-PCR', caption: 'Conventional PCR dibaca di akhir via gel elektroforesis. qPCR (Real-Time) dipantau langsung via kurva fluoresensi & Ct/Cq. RT-PCR mengubah RNA → cDNA lewat reverse transcription!', mode: 'pcr_types' }
    ],
    sections: [
      {
        title: '2.1–2.4 Mengapa PCR, Pemanfaatan, Pengertian & Struktur DNA',
        html: `<p><strong>PCR</strong> (Polymerase = enzim penyusun untai DNA baru; Chain = rangkaian siklus berulang; Reaction = reaksi kimia &amp; enzimatis dalam tabung) memperbanyak bagian DNA tertentu secara <em>in vitro</em>.</p>
        <p><strong>Pemanfaatan (PPT):</strong> Infeksi virus (SARS-CoV-2, influenza), infeksi bakteri (<em>Mycobacterium tuberculosis</em>), pemeriksaan genetik/mutasi gen, onkologi, dan forensik. <em>Catatan:</em> PCR positif menunjukkan target genetik terdeteksi, tidak selalu menandakan mikroorganisme masih hidup.</p>
        <p><strong>Struktur DNA:</strong> Heliks ganda; <strong>Adenin (A) berpasangan dengan Timin (T)</strong>, <strong>Guanin (G) berpasangan dengan Sitosin (C)</strong>.</p>`
      },
      {
        title: '2.5–2.7 Tiga Tahap Utama, Thermal Cycler & 5 Komponen Reaksi',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Tahap</th><th>Apa yang Terjadi?</th><th>Mengapa Diperlukan?</th><th>Suhu Umum</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Denaturation</strong></td><td>DNA untai ganda dipanaskan hingga dua untai terpisah.</td><td>Agar primer dapat mengakses urutan komplemennya.</td><td>94–98°C</td></tr>
            <tr><td><strong>2. Annealing</strong></td><td>Suhu diturunkan agar primer menempel pada target komplementer.</td><td>Primer menentukan batas awal &amp; akhir target.</td><td>50–65°C (tergantung primer)</td></tr>
            <tr><td><strong>3. Extension / Elongation</strong></td><td>DNA polymerase memperpanjang primer dengan menambahkan dNTP.</td><td>Membentuk untai DNA baru mengikuti cetakan.</td><td>~72°C (Taq polymerase)</td></tr>
          </tbody></table></div>
        <p><strong>5 Komponen Reaksi PCR:</strong> (1) <strong>DNA template</strong> (sumber target), (2) <strong>Primer</strong> (penanda batas target), (3) <strong>DNA polymerase</strong> (enzim penyambung untai), (4) <strong>dNTP</strong> (bahan baku nukleotida), (5) <strong>Buffer dan Mg²⁺</strong> (lingkungan kerja &amp; kofaktor enzim).</p>
        <p><strong>Bagian Thermal Cycler:</strong> Heating block, Lid/pemanas tutup (cegah kondensasi), Display/touchscreen/keypad, Sistem pemanas &amp; pendingin, Control unit/firmware.</p>`
      },
      {
        title: '2.8–2.11 Alur Umum, 3 Jenis PCR, Kelebihan/Keterbatasan & Mutu',
        html: `<p><strong>5 Alur Pemeriksaan PCR:</strong> (1) Spesimen (darah/swab) → (2) Ekstraksi (DNA/RNA bebas inhibitor) → (3) Persiapan reaksi (template + reagen + kontrol) → (4) Amplifikasi di Thermal Cycler → (5) Analisis (elektroforesis atau kurva Ct/Cq).</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Jenis PCR</th><th>Ciri Utama</th><th>Cara Baca Hasil</th></tr></thead>
          <tbody>
            <tr><td><strong>Conventional PCR</strong></td><td>Amplifikasi target, dianalisis setelah reaksi selesai.</td><td>Elektroforesis gel agarosa untuk melihat pita DNA.</td></tr>
            <tr><td><strong>Real-Time PCR (qPCR)</strong></td><td>Memantau amplifikasi selama reaksi lewat fluoresensi.</td><td>Kurva amplifikasi &amp; nilai <strong>Ct/Cq</strong>.</td></tr>
            <tr><td><strong>Reverse Transcription PCR (RT-PCR)</strong></td><td>Target awal berupa RNA diubah dulu menjadi <strong>cDNA</strong>.</td><td>Setelah PCR (konvensional) atau format real-time RT-PCR.</td></tr>
          </tbody></table></div>
        <div class="buku-callout warn"><strong>JANGAN TERTUKAR:</strong> <strong>RT-PCR</strong> = Reverse Transcription PCR (RNA → cDNA), sedangkan <strong>Real-Time PCR</strong> = qPCR (pemantauan real-time). Keduanya konsep berbeda namun bisa digabung!<br/>
        <strong>Pencegahan Kontaminasi:</strong> Gunakan tip berfilter, ganti tip antarsampel, pisahkan area persiapan reagen, ekstraksi, &amp; pasca-amplifikasi!</div>`
      }
    ]
  },

  {
    id: 'bab5',
    bab: 'BAB 5 (World 6)',
    realm: 'The Fourth Realm',
    realmClass: 'chip-fourth',
    title: 'Elektroforesis: PowerPac Basic & Mini-Sub Cell GT',
    simId: 'elektroforesis',
    hotspots: [
      { id: 'ps_display', label: 'PowerPac Basic Display & Rentang', desc: 'Display LED 3 digit (V/mA/Ω). Rentang PowerPac Basic: 10–300 V (langkah 1 V), 4–400 mA (langkah 1 mA), daya maks 75 W, 4 pasang output paralel.' },
      { id: 'ps_ctrl', label: 'Mode CV / CC, Automatic Crossover & Timer', desc: 'Constant Voltage (CV) atau Constant Current (CC) dengan automatic crossover. Timer hingga 999 menit. Tekan STOP sebelum mematikan sakelar!' },
      { id: 'ps_out', label: 'Terminal Output Merah (+) & Hitam (-)', desc: 'Sumur gel berada di sisi KATODE HITAM (-). DNA bermuatan negatif (gugus fosfat) bergerak menuju ANODE MERAH (+)!' },
      { id: 'lid', label: 'Safety Lid Chamber (Mini-Sub Cell GT)', desc: 'Penutup keselamatan transparan berinsulasi. Batas Mini-Sub Cell GT: maks 150 VDC, daya maks 10 W, suhu buffer maks 40°C!' },
      { id: 'tray', label: 'UVTP Tray 7×7 cm, Casting Gates & Comb', desc: 'Base 25,5×9,2×5,6 cm (buffer 265–320 mL menutupi gel ~2–6 mm). Tuang agarosa setelah didinginkan ke 50–60°C agar tray tidak rusak!' }
    ],
    videoScenes: [
      { title: 'Prinsip Migrasi Bermuatan', caption: 'Kation (+) bergerak ke Katode (-); Anion (-) seperti DNA (gugus fosfat negatif) bergerak ke Anode (+, merah). Molekul kecil menembus pori gel lebih cepat daripada molekul besar!', mode: 'electro_migration' },
      { title: 'Persiapan Gel Agarosa & Batas Alat', caption: 'Pilih % agarosa sesuai ukuran DNA (mis. 1% untuk 500bp–10kb), dinginkan 50–60°C sebelum tuang, comb di dekat katode hitam. Jangan lampaui 150 VDC / 10 W pada Mini-Sub Cell GT!', mode: 'electro_gel' },
      { title: 'Keselamatan & Visualisasi Pita', caption: 'Tekan STOP di PowerPac sebelum buka penutup chamber. Visualisasi pita DNA di imager/UV (hati-hati Ethidium Bromide bersifat mutagenik!).', mode: 'electro_bands' }
    ],
    sections: [
      {
        title: '5.1–5.4 Pengertian, Prinsip, 4 Komponen & 6 Faktor Migrasi',
        html: `<p><strong>Elektroforesis</strong> (<em>electro</em>=listrik, <em>phoresis</em>=pergerakan): pergerakan partikel bermuatan melalui elektrolit di bawah medan listrik. DNA bermuatan negatif (gugus fosfat) bergerak menuju <strong>anode positif (merah)</strong>.</p>
        <p><strong>4 Komponen Utama (PPT):</strong> (1) Catu daya (power supply DC + timer), (2) Unit elektroforesis (elektroda, reservoir buffer, penyangga gel, tutup berinsulasi), (3) Injektor sampel (mikropipet), (4) Detektor (pewarnaan/dokumentasi gel, optik, atau kapiler).</p>
        <p><strong>6 Faktor Laju Migrasi:</strong> (1) Muatan bersih partikel, (2) Massa/ukuran &amp; bentuk (linear/circular/supercoiled), (3) Medan listrik (tegangan, arus, resistansi), (4) Buffer (kekuatan ionik &amp; pH), (5) Sifat media (adsorpsi, elektro-endosmosis dari gugus karboksil kertas / sulfat agarosa), (6) Suhu (panas Joule melebar pita/merusak gel).</p>`
      },
      {
        title: '5.5–5.7 Jenis Elektroforesis, Aplikasi, Langkah Gel & Tabel Agarosa',
        html: `<p><strong>3 Jenis:</strong> (A) <strong>Kertas</strong> (selulosa; cepat, noda kecil, tapi gugus OH kertas berinteraksi dengan molekul polar), (B) <strong>Gel</strong> (Agarosa untuk DNA/RNA, Poliakrilamida/PAGE untuk protein/fragmen kecil; hati-hati pipetting di sumur kecil), (C) <strong>Kapiler</strong> (tegangan tinggi, EOF, resolusi tinggi, alat mahal).</p>
        <p><strong>10 Aplikasi PPT:</strong> Spesies homolog, DNA fingerprinting, kelainan genetik, lokasi/jumlah mRNA, siklus sel, evolusi molekuler, variasi genetik, massa molekul DNA/RNA/protein, persamaan/perbedaan antigen, jumlah fragmen DNA kloning di plasmid rekombinan.</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Konsentrasi Agarosa (%)</th><th>Ukuran DNA (Panduan Bio-Rad)</th></tr></thead>
          <tbody>
            <tr><td>0,50%</td><td>1–30 kb</td></tr>
            <tr><td>0,75%</td><td>800 bp – 10 kb</td></tr>
            <tr><td>1,00%</td><td>500 bp – 10 kb (contoh: 1 g agarosa + 100 mL buffer 1×)</td></tr>
            <tr><td>1,25%</td><td>400 bp – 7 kb</td></tr>
            <tr><td>1,50%</td><td>200 bp – 3 kb</td></tr>
            <tr><td>2,00%</td><td>100 bp – 2,5 kb</td></tr>
            <tr><td>3,00%</td><td>40 bp – 2 kb</td></tr>
            <tr><td>4,00%</td><td>10 – 400 bp (perlu agarosa penyaring khusus)</td></tr>
          </tbody></table></div>`
      },
      {
        title: '5.8–5.11 PowerPac™ Basic & Bio-Rad Mini-Sub® Cell GT',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Spesifikasi</th><th>PowerPac™ Basic</th><th>Mini-Sub® Cell GT</th></tr></thead>
          <tbody>
            <tr><td><strong>Tegangan / Arus / Daya</strong></td><td>10–300 V (per 1 V), 4–400 mA (per 1 mA), maks 75 W</td><td>Batas maks ruang: <strong>150 VDC, daya maks 10 W, suhu buffer maks 40°C</strong></td></tr>
            <tr><td><strong>Fitur / Ukuran</strong></td><td>4 pasang output paralel, CV/CC + automatic crossover, timer hingga 999 menit, deteksi no-load/overload</td><td>Alas 25,5×9,2×5,6 cm, buffer ~265–320 mL (menutup gel 2–6 mm), gel base 7×7 cm (tray 7×7 atau 7×10 cm), UVTP tray, leveling bubble</td></tr>
          </tbody></table></div>
        <div class="buku-callout warn"><strong>KESELAMATAN &amp; KOMPATIBILITAS:</strong> Meski PowerPac Basic mampu 300 V / 75 W, <strong>JANGAN</strong> melebihi batas Mini-Sub Cell GT (150 VDC / 10 W)! Dinginkan agarosa ke <strong>50–60°C</strong> sebelum menuang (diamkan 20–40 menit), beri jarak ventilasi kipas ≥6 cm, gunakan outlet 3-pin grounded, tekan <strong>Stop</strong> sebelum mematikan sakelar, putuskan listrik sebelum membuka tutup, dan tangani Ethidium Bromide (mutagenik) sebagai limbah B3!</div>`
      }
    ]
  },

  {
    id: 'bab3',
    bab: 'BAB 3 (World 7A)',
    realm: 'The Fourth Realm',
    realmClass: 'chip-fourth',
    title: 'ELISA & Microplate Reader Diatek DR-200Bc',
    simId: 'elisa',
    hotspots: [
      { id: 'screen', label: 'Layar Sentuh 7" (Sistem ARM)', desc: 'Mengatur mode Single/Dual Wavelength, Endpoint/Kinetic, kurva standar, cut-off, serta dapat bekerja mandiri atau lewat PC.' },
      { id: 'optics', label: 'Lampu Halogen & Optik 8-Kanal', desc: 'Rentang 400–800 nm. Filter standar: 405, 450, 492, dan 630 nm (+ posisi tambahan). Kecepatan baca ~3 dtk (single) & 6 dtk (dual wavelength).' },
      { id: 'tray', label: 'Plate Carrier 48/96-Well & Shaking', desc: 'Untuk microplate flat-bottom 48/96 well (Dynatech, Nunc, Sterilin). Rentang baca 0,000–4,000 A (resolusi 0,001 A, akurasi 0,008 A), 3 mode linear shaking, inkubasi opsional.' },
      { id: 'printer', label: 'Printer Termal & Konektivitas', desc: 'Printer termal internal serta port USB-A, USB-B, RS-232, LAN, VGA, HDMI.' }
    ],
    videoScenes: [
      { title: 'Direct, Indirect, Sandwich & Competitive', caption: 'Direct (Ag + Ab-enzim), Indirect (Ag + Ab sampel + Ab2-enzim), Sandwich (Capture Ab + Ag + Detection Ab), Competitive (persaingan → sinyal berbanding terbalik dengan analit!).', mode: 'elisa_formats' },
      { title: 'Pentingnya Pencucian (PBS Tween-20)', caption: 'Jika tidak dicuci memakai PBS Tween-20 0,05%, konjugat bebas akan bereaksi dengan substrat dan menghasilkan sinyal latar palsu (false positive)!', mode: 'elisa_wash' },
      { title: 'Pembacaan Diatek DR-200Bc', caption: 'Plate 96-well masuk tray → pilih panjang gelombang (mis. 450 nm untuk TMB + referensi 630 nm) → optik 8-kanal membaca OD → bandingkan kurva standar / cut-off.', mode: 'elisa_reader' }
    ],
    sections: [
      {
        title: '3.1–3.4 Immunoassay, Pengertian ELISA, Bahan PPT & Fungsi Pencucian',
        html: `<p><strong>Teknik Immunoassay (PPT):</strong> <strong>ELISA</strong> (label enzim), <strong>FIA</strong> (label fluoresen), <strong>RIA</strong> (label radioaktif), <strong>ICT</strong> (imunokromatografi pada membran → garis).</p>
        <p><strong>ELISA</strong> adalah enzyme immunoassay heterogen (salah satu komponen terikat fase padat: sumur microplate, partikel magnetik, atau butiran plastik).</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Bahan ELISA (PPT)</th><th>Keterangan &amp; Fungsi</th></tr></thead>
          <tbody>
            <tr><td><strong>Coating buffer</strong></td><td>0,05 M sodium carbonate, pH 9,6; membantu pelapisan antigen di sumur.</td></tr>
            <tr><td><strong>Antigen</strong></td><td>Contoh konsentrasi slide: 1–20 µg/mL dalam carbonate buffer.</td></tr>
            <tr><td><strong>PBS + Tween-20</strong></td><td>PBS dengan Tween-20 0,05%; larutan pencuci mengurangi ikatan nonspesifik.</td></tr>
            <tr><td><strong>MicroELISA plate</strong></td><td>Contoh merek slide: Dynatech, Nunc, Sterilin.</td></tr>
            <tr><td><strong>Antibodi uji &amp; Conjugate</strong></td><td>Antibodi sampel + enzyme-conjugated second anti-Ig antibody.</td></tr>
            <tr><td><strong>Substrate &amp; MicroELISA reader</strong></td><td>Substrat bereaksi dgn enzim → warna/sinyal dibaca reader; kit komersial tersedia.</td></tr>
          </tbody></table></div>
        <p><strong>Mengapa dicuci?</strong> Membuang molekul/konjugat bebas agar tidak bereaksi dengan substrat dan menaikkan sinyal latar belakang.</p>`
      },
      {
        title: '3.5–3.9 Tahapan, 5 Format ELISA, Aplikasi & Label Immunoassay',
        html: `<p><strong>9 Tahapan Umum:</strong> (1) Coating → (2) Blocking → (3) Tambah sampel → (4) Inkubasi → (5) Cuci → (6) Tambah antibodi deteksi/konjugat → (7) Cuci ulang → (8) Tambah substrat → (9) Pembacaan OD di microplate reader (dibandingkan blanko, kontrol, kurva standar/cut-off).</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Format</th><th>Penangkap di Sumur</th><th>Hubungan Sinyal dengan Target</th></tr></thead>
          <tbody>
            <tr><td><strong>Direct</strong></td><td>Antigen target</td><td>Ab primer berlabel enzim → sinyal meningkat seiring target.</td></tr>
            <tr><td><strong>Indirect</strong></td><td>Antigen target</td><td>Ab sampel + Ab sekunder berlabel enzim → sinyal meningkat seiring Ab target.</td></tr>
            <tr><td><strong>Sandwich</strong></td><td>Capture antibody (bisa jg capture Ab utk mendeteksi Ab)</td><td>Target diapit capture &amp; detection Ab → sinyal meningkat seiring target.</td></tr>
            <tr><td><strong>Competitive</strong></td><td>Situs ikatan terbatas</td><td>Analit sampel bersaing dgn komponen berlabel → <strong>berbanding terbalik</strong>.</td></tr>
            <tr><td><strong>Non-Competitive</strong></td><td>Direct / Indirect / Sandwich</td><td>Tanpa kompetisi → sinyal umumnya searah dengan target.</td></tr>
          </tbody></table></div>
        <p><strong>Aplikasi PPT:</strong> Skrining darah donor (HIV-1/2 anti-HIV, Hepatitis C antibodi, Hepatitis B Ab &amp; Ag), Hormon (hCG, LH, TSH, T3, T4), Infeksi (PMS: HIV, sifilis, Chlamydia; Hep B/C; <em>Toxoplasma gondii</em>), Obat terlarang (illicit drugs), Alergen makanan &amp; debu rumah.</p>
        <p><strong>Variasi Metode &amp; Label (PPT):</strong> Enzyme-EIA/ELISA (<strong>Alkaline phosphatase, Horseradish peroxidase/HRP, β-galactosidase</strong>), ELFA (fluorofor <strong>Fluorescein</strong>), CLEIA (kemiluminesen <strong>Acridinium esters</strong>), ECLIA (elektrokemiluminesen <strong>Ruthenium chelates</strong>).</p>`
      },
      {
        title: '3.10–3.11 ELISA Microplate Reader & Diatek DR-200Bc',
        html: `<p><strong>Komponen Reader:</strong> Sumber cahaya, Filter/monokromator, Optik &amp; jalur cahaya, Detektor/fotodioda, Tray/plate carrier, Elektronik &amp; software, Layar/printer/port, Shaking/incubation (opsional). Mode: Endpoint vs Kinetic; Single vs Dual Wavelength (contoh TMB: 450 nm &amp; referensi 620–650 nm).</p>
        <div class="buku-callout"><strong>Spesifikasi Diatek DR-200Bc (Versi Lampu Halogen; catat varian LED berbeda):</strong> Layar sentuh 7" berbasis ARM; Single/Dual wavelength; Filter standar <strong>405, 450, 492, 630 nm</strong>; Optik 8-kanal; Lampu halogen <strong>400–800 nm</strong>; Plate flat-bottom 48/96 well; Rentang <strong>0,000–4,000 A</strong> (resolusi 0,001 A, akurasi 0,008 A); Printer termal, 3 mode linear shaking, inkubasi opsional; Kecepatan ~3 dtk single / 6 dtk dual; Port USB-A, USB-B, RS-232, LAN, VGA, HDMI.</div>
        <div class="buku-callout warn"><strong>Gangguan Pembacaan:</strong> Panjang gelombang salah, plate salah orientasi, gelembung, sidik jari/goresan/kotor/embun di bawah plate, evaporasi tepi sumur, pencucian tak sempurna, atau optik kotor.</div>`
      }
    ]
  },

  {
    id: 'bab4',
    bab: 'BAB 4 (World 7B)',
    realm: 'The Fourth Realm',
    realmClass: 'chip-fourth',
    title: 'Kromatografi, HPLC Vanquish & GC (Pengayaan)',
    simId: 'kromatografi',
    hotspots: [
      { id: 'reservoir', label: 'Solvent Rack & Fase Gerak', desc: 'Menampung pelarut fase gerak berlabel & bebas partikel (disaring & di-degas).' },
      { id: 'pump', label: 'Pump & Degasser (Vanquish VC/VF/VH-P)', desc: 'Degasser membuang gas terlarut pencegah gelembung; pompa mendorong fase gerak bertekanan tinggi secara isokratik atau gradien.' },
      { id: 'sampler', label: 'Autosampler & Needle Wash', desc: 'Menginjeksikan volume sampel terukur dari vial ke aliran fase gerak; sistem cuci jarum mencegah carryover.' },
      { id: 'oven', label: 'Column Oven & Analytical Column (+ Guard)', desc: 'Guard column melindungi kolom analitik (tempat pemisahan sesungguhnya). Column oven menjaga kestabilan suhu agar waktu retensi konsisten.' },
      { id: 'detector', label: 'Detektor (UV/Vis, PDA, MS) & Flow Cell', desc: 'Membaca komponen yang keluar (elusi) dari kolom melalui flow cell yang sesuai.' },
      { id: 'datasys', label: 'Kromatogram & Waste Container', desc: 'Menampilkan grafik respons detektor (y) vs waktu retensi (x). Efluen dialirkan ke wadah limbah yang harus dikosongkan rutin.' }
    ],
    videoScenes: [
      { title: 'Dua Fase & Interaksi Pemisahan', caption: 'Fase Gerak membawa sampel melewati Fase Diam. Senyawa yang kuat berinteraksi dengan fase diam tertahan lebih lama (waktu retensi besar); yang suka fase gerak keluar lebih cepat!', mode: 'chrom_phases' },
      { title: 'Size Exclusion vs Ion Exchange vs HPLC', caption: 'Size Exclusion: molekul besar keluar duluan karena tak masuk pori. Ion-Exchange: pemisahan muatan. HPLC Vanquish: pompa bertekanan mendorong eluen melewati kolom berpartikel halus!', mode: 'chrom_hplc' },
      { title: 'Kromatografi Gas (GC) — Pengayaan', caption: 'Pada GC, fase gerak adalah gas pembawa inert (Helium/Nitrogen), sampel diuapkan di injektor panas lalu dipisahkan dalam kolom kapiler di dalam oven suhu terprogram hingga detektor (FID/TCD/MS)!', mode: 'chrom_gc' }
    ],
    sections: [
      {
        title: '4.1–4.5 Pengertian, 2 Fase & Klasifikasi Kromatografi (Lengkap PPT)',
        html: `<p><strong>Kromatografi</strong> memisahkan komponen campuran berdasarkan distribusi antara <strong>Fase Gerak</strong> (cairan/gas pembawa) dan <strong>Fase Diam</strong> (padatan atau cairan tersalut). Dipengaruhi ukuran, bentuk, massa, muatan, titik didih, polaritas, &amp; afinitas.</p>
        <p><strong>Klasifikasi Mekanisme (PPT):</strong> Adsorpsi, Partisi, Penukar ion, Filtrasi/permeasi (size exclusion), serta pada slide turut tercantum <strong>Elektroforesis</strong> &amp; <strong>Imunokromatografi (ICT)</strong>.<br/>
        <strong>Berdasarkan Fase:</strong> Solid phase (solid–liquid, solid–gas) dan Liquid phase (liquid–liquid, liquid–gas).<br/>
        <strong>Berdasarkan Bentuk Lapisan:</strong> Planar ("Planner" di slide: Paper chromatography, TLC) dan Column chromatography (Packed column, Open tubular column).</p>`
      },
      {
        title: '4.6–4.9 Tabel 8 Teknik Kromatografi, Kegunaan & Gambar Teknik PPT',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Teknik</th><th>Fase Diam</th><th>Fase Gerak</th><th>Dasar Pemisahan</th></tr></thead>
          <tbody>
            <tr><td><strong>Paper chromatography</strong></td><td>Selulosa / kertas</td><td>Cairan</td><td>Polaritas molekul (pakai Rf)</td></tr>
            <tr><td><strong>Thin Layer (TLC)</strong></td><td>Silika atau alumina</td><td>Cairan</td><td>Polaritas molekul</td></tr>
            <tr><td><strong>Liquid column</strong></td><td>Silika atau alumina</td><td>Cairan</td><td>Polaritas molekul</td></tr>
            <tr><td><strong>Size exclusion / Gel filtration</strong></td><td>Microporous beads of silica</td><td>Cairan</td><td>Ukuran molekul (besar keluar dulu)</td></tr>
            <tr><td><strong>Ion-exchange</strong></td><td>Resin kation atau anion</td><td>Cairan</td><td>Muatan ion molekul</td></tr>
            <tr><td><strong>Affinity</strong></td><td>Agarosa / porous glass beads</td><td>Cairan</td><td>Afinitas antar molekul</td></tr>
            <tr><td><strong>Adsorption</strong></td><td>Padatan</td><td>Cairan / gas</td><td>Gaya tarik zat terlarut ke fase diam</td></tr>
            <tr><td><strong>Partition</strong></td><td>Lapisan tipis cairan pada padat</td><td>Cairan / gas</td><td>Kesetimbangan koefisien partisi</td></tr>
          </tbody></table></div>
        <p><strong>Kegunaan:</strong> Analisis, Identifikasi, Purifikasi, Pengukuran kuantitas. Dipakai di industri farmasi, rumah sakit/lab klinik, Dinas Lingkungan Hidup, dan manufaktur. Materi PPT juga menampilkan gambar <strong>ICT</strong> (garis uji &amp; kontrol) dan <strong>Immunoelectrophoresis</strong> (gabungan pemisahan listrik + presipitasi Ag–Ab).</p>`
      },
      {
        title: '4.10–4.12 HPLC, Kromatogram, Thermo Scientific Vanquish & Pengayaan GC',
        html: `<p><strong>Mode HPLC:</strong> Isocratic (komposisi tetap) vs Gradient (komposisi berubah); Reversed-phase (fase diam nonpolar, fase gerak polar) vs Normal-phase (fase diam polar, gerak kurang polar); Ion-exchange; Size-exclusion; Affinity LC.</p>
        <p><strong>11 Alur HPLC:</strong> Perencanaan metode → Persiapan fase gerak (saring &amp; degas) → Persiapan sampel (filtrasi/sentrifugasi) → Cek awal → Purge/prime pump → Equilibration (tekanan, suhu, baseline stabil) → Condition column → System suitability → Analisis (blanko, standar, QC, sampel) → Olah kromatogram (retention time &amp; luas puncak) → Pencucian &amp; shutdown.</p>
        <div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Modul Vanquish</th><th>Vanquish Core</th><th>Vanquish Flex</th><th>Vanquish Horizon</th></tr></thead>
          <tbody>
            <tr><td><strong>Detector</strong></td><td>VC-D40</td><td>VF-D40</td><td>VH-D10</td></tr>
            <tr><td><strong>Column Comp.</strong></td><td>VC-C10</td><td>VH-C10</td><td>VH-C10</td></tr>
            <tr><td><strong>Autosampler</strong></td><td>VC-A12</td><td>VF-A10</td><td>VH-A10</td></tr>
            <tr><td><strong>Pump</strong></td><td>VC-P20</td><td>VF-P20 (quat) / VF-P10 (bin)</td><td>VH-P10</td></tr>
          </tbody></table></div>
        <div class="buku-callout"><strong>Pengayaan Gas Chromatography (GC):</strong> Untuk senyawa mudah menguap (volatil) &amp; stabil termal (mis. alkohol darah, toksikologi, asam lemak). Fase gerak berupa <strong>gas pembawa inert</strong> (He, N₂, H₂). Komponen utama: Tabung gas &amp; pengatur aliran → <strong>Injektor panas</strong> (menguapkan sampel) → <strong>Kolom kapiler di dalam Column Oven</strong> (suhu isotermal atau terprogram) → <strong>Detektor</strong> (FID/Flame Ionization, TCD, ECD, atau MS) → Kromatogram!</div>
        <div class="buku-callout warn"><strong>Perawatan Vanquish:</strong> Cek kebocoran/sumbatan; setelah memakai buffer garam wajib bilas pelarut bebas garam agar kristal garam tidak merusak jalur/pompa; bersihkan/ganti filter jalur berair (risiko mikroba); kosongkan waste sebelum penuh.</div>`
      }
    ]
  },

  {
    id: 'bab10',
    bab: 'BAB 10 (Ringkasan)',
    realm: 'Istana Empat Alam',
    realmClass: 'chip-sweets',
    title: 'Ringkasan Lintas Instrumen, Pembeda & Glosarium',
    simId: null,
    hotspots: [
      { id: 'pra', label: 'Peta Cepat 9 Instrumen', desc: 'Memahami masukan sampel, aksi utama instrumen, dan bentuk keluaran hasil untuk semua instrumen lab medik.' },
      { id: 'analitik', label: 'Pembeda Alat yang Sering Tertukar', desc: 'Fotometer vs Spektrofotometer, ELISA vs ELISA Reader, HPLC vs Vanquish, Elektroforesis vs Power Supply, Tissue Processor vs Mikrotom, Kalibrasi vs QC.' },
      { id: 'pasca', label: 'Glosarium Lengkap ATLM', desc: '28 istilah kunci mulai dari Absorbansi, Annealing, Aperture, Ct/Cq, hingga UVTP tray.' }
    ],
    videoScenes: [
      { title: 'Peta Besar Instrumen Lab Medik', caption: 'Setiap alat mengubah sampel menjadi sinyal khas: cahaya (Fotometer/ELISA), potensial (ISE), pulsa listrik (Hematologi), pita (Elektroforesis/PCR), kromatogram (HPLC/GC), dan preparat jaringan (Tissue Processor/Mikrotom).', mode: 'flow_intro' }
    ],
    sections: [
      {
        title: '10.1 Peta Cepat: Apa yang Dikerjakan Tiap Instrumen?',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Instrumen</th><th>Masukan</th><th>Proses Alat</th><th>Bentuk Hasil</th></tr></thead>
          <tbody>
            <tr><td><strong>PCR / Thermal Cycler</strong></td><td>DNA/cDNA + reagen PCR</td><td>Ubah suhu berulang untuk amplifikasi</td><td>Produk DNA; pita gel / kurva Ct/Cq</td></tr>
            <tr><td><strong>ELISA + Reader</strong></td><td>Plate Ag–Ab + enzim-substrat</td><td>Baca intensitas optik tiap sumur</td><td>OD/absorbansi, kurva standar, cut-off</td></tr>
            <tr><td><strong>HPLC / Vanquish / GC</strong></td><td>Sampel + fase gerak (cair/gas)</td><td>Pisahkan di kolom lalu deteksi</td><td>Kromatogram, retention time, kadar</td></tr>
            <tr><td><strong>Elektroforesis</strong></td><td>Sampel bermuatan di gel/kertas/kapiler</td><td>Gerakkan partikel dgn medan listrik</td><td>Pita (bands) atau electropherogram</td></tr>
            <tr><td><strong>Hematology Analyzer</strong></td><td>Darah EDTA</td><td>Hitung sel (impedansi) &amp; ukur Hb</td><td>CBC, indeks, diferensial, flag/histogram</td></tr>
            <tr><td><strong>Tissue Processor</strong></td><td>Kaset jaringan</td><td>Fiksasi→Etanol→Clearing→Parafin</td><td>Jaringan siap embedding</td></tr>
            <tr><td><strong>Mikrotom</strong></td><td>Blok jaringan parafin</td><td>Potong blok menjadi irisan tipis</td><td>Irisan 3–5 µm</td></tr>
            <tr><td><strong>Fotometer / Spektro</strong></td><td>Larutan / reaksi warna</td><td>Ukur intensitas cahaya diteruskan/diserap</td><td>Absorbansi / %T &amp; kadar</td></tr>
            <tr><td><strong>ISE</strong></td><td>Darah/serum/plasma/urine/LCS</td><td>Ukur beda potensial membran selektif</td><td>Konsentrasi ion (mmol/L) / pH</td></tr>
          </tbody></table></div>`
      },
      {
        title: '10.2 Pasangan Alat/Konsep yang Sering Tertukar',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Pasangan</th><th>Perbedaan Inti</th></tr></thead>
          <tbody>
            <tr><td><strong>Fotometer vs Spektrofotometer</strong></td><td>Fotometer mengukur intensitas cahaya; spektrofotometer punya sistem pemilih panjang gelombang + pengukur intensitas.</td></tr>
            <tr><td><strong>ELISA vs ELISA Reader</strong></td><td>ELISA adalah metode reaksi Ag–Ab berlabel; reader adalah alat pembaca sinyal optik plate.</td></tr>
            <tr><td><strong>HPLC vs Vanquish</strong></td><td>HPLC adalah teknik kromatografi; Vanquish adalah keluarga instrumen Thermo Scientific untuk HPLC/UHPLC.</td></tr>
            <tr><td><strong>Elektroforesis vs Power Supply</strong></td><td>Elektroforesis adalah teknik pemisahan; power supply memberi tegangan/arus DC penggerak partikel.</td></tr>
            <tr><td><strong>Power Supply vs Ruang Elektroforesis</strong></td><td>Power supply menghasilkan DC terkontrol; ruang elektroforesis menampung buffer, elektroda, gel, &amp; sampel.</td></tr>
            <tr><td><strong>Tissue Processor vs Mikrotom</strong></td><td>Tissue processor menyiapkan jaringan secara kimia; mikrotom memotong blok parafin jadi irisan 3–5 µm.</td></tr>
            <tr><td><strong>Kalibrasi vs QC</strong></td><td>Kalibrasi menyelaraskan respons alat dgn nilai acuan; QC memantau kestabilan kinerja dalam rentang kontrol.</td></tr>
          </tbody></table></div>`
      },
      {
        title: '10.3 Glosarium Penting Instrumentasi Medik',
        html: `<div class="buku-table-wrap"><table class="buku-table">
          <thead><tr><th>Istilah</th><th>Arti</th></tr></thead>
          <tbody>
            <tr><td><strong>Absorbansi (A)</strong></td><td>Ukuran logaritmik cahaya yang diserap sampel.</td></tr>
            <tr><td><strong>Antigen (Ag) &amp; Antibodi (Ab)</strong></td><td>Molekul target &amp; protein imun yang mengenalinya secara spesifik.</td></tr>
            <tr><td><strong>Aperture</strong></td><td>Celah kecil pada sistem impedansi yang dilewati sel darah.</td></tr>
            <tr><td><strong>Annealing / Denaturation / Extension</strong></td><td>3 tahap siklus PCR: penempelan primer / pemisahan untai / pemanjangan untai.</td></tr>
            <tr><td><strong>Anode</strong></td><td>Elektroda positif dalam sistem DC; DNA bermuatan negatif bergerak ke arahnya.</td></tr>
            <tr><td><strong>Autosampler</strong></td><td>Sistem otomatis pengambil &amp; penginjeksi sampel ke instrumen.</td></tr>
            <tr><td><strong>Buffer</strong></td><td>Larutan penjaga pH dan/atau penghantar arus listrik.</td></tr>
            <tr><td><strong>cDNA</strong></td><td>DNA komplementer yang dibuat dari RNA melalui reverse transcription.</td></tr>
            <tr><td><strong>Ct/Cq</strong></td><td>Cycle threshold / quantification cycle pada qPCR saat sinyal melewati ambang.</td></tr>
            <tr><td><strong>dNTP</strong></td><td>Deoxynucleotide triphosphates, bahan pembentuk untai DNA baru.</td></tr>
            <tr><td><strong>Electropherogram</strong></td><td>Rekaman/grafik hasil pemisahan elektroforesis.</td></tr>
            <tr><td><strong>Elution &amp; Retention time</strong></td><td>Keluarnya komponen dari kolom &amp; waktu sejak injeksi hingga puncak detektor.</td></tr>
            <tr><td><strong>Embedding</strong></td><td>Penanaman dan orientasi jaringan dalam blok parafin.</td></tr>
            <tr><td><strong>Fase diam &amp; Fase gerak</strong></td><td>Fase tetap berinteraksi dgn sampel &amp; cairan/gas pembawa sampel.</td></tr>
            <tr><td><strong>Flow cell</strong></td><td>Wadah optik tempat aliran eluat melewati detektor.</td></tr>
            <tr><td><strong>Impedansi</strong></td><td>Hambatan listrik; pulsa perubahan impedansi dipakai menghitung jumlah &amp; volume sel.</td></tr>
            <tr><td><strong>Kalibrator &amp; Kontrol/QC</strong></td><td>Acuan pengatur skala hasil vs bahan pemantau konsistensi harian.</td></tr>
            <tr><td><strong>λmaks</strong></td><td>Panjang gelombang serapan maksimum suatu analit.</td></tr>
            <tr><td><strong>Microplate</strong></td><td>Pelat bersumur banyak (48/96 well) untuk pengujian paralel.</td></tr>
            <tr><td><strong>Primer</strong></td><td>Oligonukleotida pendek pengapit target PCR.</td></tr>
            <tr><td><strong>Transmittance (T)</strong></td><td>Perbandingan intensitas cahaya diteruskan terhadap cahaya awal.</td></tr>
            <tr><td><strong>UVTP tray</strong></td><td>Tray transparan UV pencetak/penyangga gel elektroforesis.</td></tr>
          </tbody></table></div>`
      }
    ]
  }
];
