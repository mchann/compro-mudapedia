# Spec: Section "Layanan kami" (Horizontal Scroll Terpaku)

Dokumen ini menjelaskan desain, struktur, dan animasi section `#services` di `Mudapedia_Digital_Indonesia_-_scroll.html`. Referensinya adalah video rekaman layar yang menampilkan section "Experience across industries" (judul besar, penghitung, kolom bergeser horizontal).

---

## 1. Ringkasan perilaku

- Section **terpaku (pinned)** setinggi satu layar penuh saat di-scroll.
- Scroll vertikal pengguna diterjemahkan menjadi **pergeseran horizontal** deretan kolom.
- Ada 4 kolom layanan + 1 kolom ajakan (CTA) = **5 kolom**.
- Kolom yang sedang "aktif" berwarna putih, kolom lain redup.
- Penghitung `01 /04` berganti dengan animasi bergulir, garis progres terisi sesuai posisi scroll.
- Setelah kolom terakhir, pin dilepas dan halaman lanjut ke section berikutnya (Proyek).

## 2. Dependensi

| Library | Versi | Catatan |
|---|---|---|
| GSAP | 3.12.x | sudah ada di halaman |
| ScrollTrigger | 3.12.x | sudah ada di halaman |
| Lenis | 1.1.x | smooth scroll, sudah tersinkron dengan ScrollTrigger |
| Font Inter | 300, 400, 500, 600, 700 | **weight 300 wajib** ditambahkan di link Google Fonts |

## 3. Struktur HTML

```html
<section id="services" class="sx">
  <div class="sxp">                         <!-- elemen yang di-pin -->
    <div class="sxbg"><i></i><i></i></div>  <!-- latar cincin kabur -->

    <div class="wrap sxh">                  <!-- header -->
      <div class="sxt">
        <h2 class="sx2">Layanan<br>kami</h2>
        <div class="sxm">                   <!-- meter: garis + angka -->
          <span class="sxl"><i></i></span>  <!-- garis progres -->
          <span class="sxn">
            <span class="sxd"><span class="sxr"></span></span>  <!-- digit bergulir -->
            <sup></sup>                     <!-- "/04" -->
          </span>
        </div>
      </div>
      <p class="sxs">Subjudul…</p>
    </div>

    <div class="sxv" id="sxv">              <!-- viewport track -->
      <div class="sxk" id="sxk">            <!-- track yang digeser -->
        <article class="sxc"><h3>…</h3><ul><li>…</li></ul></article> × 4
        <div class="sxc sxcta">…</div>      <!-- kolom CTA -->
      </div>
    </div>

    <div class="sxb">…</div>                <!-- bar bawah -->
  </div>
</section>
```

Catatan struktur:

- Digit `01…04` dan teks `/04` **dibuat oleh JavaScript** dari jumlah kolom layanan (`N − 1`), jadi menambah kolom tidak perlu mengubah penghitung secara manual.
- Skrip global menyisipkan eyebrow `/ 02` ke `.wrap` pertama di dalam `#services` (yaitu `.sxh`).
- Link CTA memakai class `wa` agar `href`-nya otomatis diisi tautan WhatsApp oleh skrip yang sudah ada.

## 4. Layout dan ukuran

Variabel pada `#services.sx`:

| Variabel | Nilai | Fungsi |
|---|---|---|
| `--sxp` | `clamp(20px, 4.5vw, 64px)` | padding horizontal (sama dengan nav dan hero) |
| `--cw` | `clamp(270px, 34vw, 660px)` | lebar satu kolom layanan |
| `--cw` (≤700px) | `76vw` | lebar kolom di HP |

`.sxp` adalah grid tiga baris: **header** (auto), **track** (`minmax(200px, 1fr)`), **bar bawah** (auto).

- Tinggi saat terpaku: `100svh` (`.sx-pin .sxp`).
- Padding atas: `clamp(84px, 13vh, 140px)` agar tidak tertutup navbar.
- Section memakai `padding: 0` (menimpa padding default semua `section`).
- `.wrap` di section ini dibuat selebar layar: `max-width: none; width: 100%; margin: 0`. **Margin 0 wajib**, kalau tidak, `.wrap` menyusut dan terpusat di dalam grid.

### Kolom (`.sxc`)

- `flex: 0 0 var(--cw)`, tinggi penuh track.
- Garis vertikal kiri: `1px solid rgba(255,255,255,.14)`.
- Padding horizontal `clamp(18px, 2.2vw, 36px)`.
- Isi: judul `h3` di atas, daftar `ul` **rata kanan di bawah** (`margin-top: auto`).
- Kolom CTA (`.sxcta`): lebar `1.3 × --cw` (HP: `84vw`), isi diposisikan di tengah vertikal.

## 5. Tipografi

| Elemen | Font | Ukuran | Catatan |
|---|---|---|---|
| Judul `.sx2` | Inter 300 | `clamp(40px, min(7.4vw, 12.5vh), 128px)` | line-height `.98`, letter-spacing `-.05em`. HP: `clamp(38px, 13vw, 64px)` |
| Angka `.sxd` | Inter 300 | `clamp(40px, 5.2vw, 92px)` | tabular-nums, tinggi tepat `1em` (di-clip). HP: `clamp(34px, 10vw, 52px)` |
| `/04` `sup` | Inter | 12px | warna `--mute` |
| Subjudul `.sxs` | Inter | `clamp(12px, 1vw, 14px)` | warna `#6C7690`, maks 52ch |
| Judul kolom `h3` | Inter 300 | `clamp(22px, 2.2vw, 38px)` | line-height `1.16`, maks 13ch |
| Daftar `ul` | Inter | `clamp(12.5px, .95vw, 15px)` | line-height `1.6`, rata kanan |
| Teks besar CTA | Inter 300 | `clamp(34px, 4.6vw, 78px)` | HP: `clamp(32px, 10vw, 48px)` |
| Bar bawah | Inter | 11.5px | uppercase, letter-spacing `.14em`, warna `#8B95AD` |

`min(7.4vw, 12.5vh)` pada judul mencegah judul terlalu tinggi di laptop berlayar pendek.

## 6. Warna dan state

- Kolom **aktif**: `#fff`. Kolom **tidak aktif**: `rgba(233,236,244,.34)`. Transisi warna `.6s`.
- Garis progres: dasar `rgba(255,255,255,.16)`, isi putih (`scaleX` dari 0 ke 1, `transform-origin: 0 50%`).
- Latar: gradien radial biru sangat tipis (`rgba(124,147,240,.06)`) di kanan atas, ditambah dua cincin besar berblur (lihat bagian 8).
- Seluruh warna mengikuti tema gelap navy yang sudah ada di situs.

## 7. Animasi

### 7.1 Pin dan scroll horizontal

Satu timeline GSAP dengan `scrub` (default `ease: 'none'`, `duration: 1` untuk setiap tween):

```js
gsap.timeline({
  defaults: { ease: 'none', duration: 1 },
  scrollTrigger: {
    trigger: '.sxp',
    start: 'top top',
    end: () => '+=' + Math.round((N - 1) * Math.max(innerHeight * .8, 460)),
    pin: true,
    scrub: .6,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    refreshPriority: 1,
    onUpdate: self => set(Math.round(self.progress * (N - 1)))
  }
})
.to(track,  { x: () => -step() * (N - 1) }, 0)   // geser track
.to(lineFill, { scaleX: 1 }, 0)                   // isi garis progres
.to('.sxbg i:nth-child(1)', { rotation: 50 }, 0)  // cincin berputar
.to('.sxbg i:nth-child(2)', { rotation: -60 }, 0)
.to('.sxb svg', { opacity: 0, duration: .12 }, .88) // panah menghilang di akhir
```

- `step()` = lebar satu kolom = `cols[1].offsetLeft - cols[0].offsetLeft`.
- Jarak scroll total = `(N − 1) × max(80% tinggi layar, 460px)`.
- **Penting:** durasi tween harus `1`. Jika memakai durasi default GSAP (0,5), kolom selesai bergeser di separuh scroll dan tidak sinkron dengan progres.
- `refreshPriority: 1` memastikan pin dihitung lebih dulu sehingga trigger section di bawahnya mendapat posisi yang benar.
- `ScrollTrigger.config({ ignoreMobileResize: true })` mencegah loncatan saat address bar HP naik turun.

### 7.2 Kolom aktif

`active = round(progress × (N − 1))`, nilainya 0 sampai 4. Class `.on` hanya dipasang pada kolom tersebut. Pada kolom ke-5 (CTA), penghitung tetap menampilkan `04`.

### 7.3 Penghitung bergulir

Digit disusun vertikal di `.sxr`, dan wadah `.sxd` memotongnya (`overflow: hidden`, tinggi `1em`). Saat indeks berubah:

```js
gsap.to(rl, {
  yPercent: -Math.min(i, S - 1) * 100 / S,
  duration: .7,
  ease: 'power3.out',
  overwrite: true
});
```

### 7.4 Animasi masuk

Dipicu sekali (`once: true`) pada `start: 'top 72%'`:

- Eyebrow, judul, meter, subjudul: `y: 44 → 0`, `opacity: 0 → 1`, `duration: 1`, `stagger: .09`, `power3.out`.
- Kolom: `y: 36 → 0`, `opacity: 0 → 1`, `duration: .9`, `stagger: .08`, `delay: .25`, `power3.out`.
- Keduanya memakai `clearProps: 'transform,opacity'` agar tidak mengganggu state `.on` dan transform lain.

### 7.5 Hover CTA

- Teks besar "Mari berdiskusi." mendapat garis oval (`border-radius: 99px`, border dari transparan menjadi `rgba(255,255,255,.45)`, transisi `.45s`) dan teks menjadi putih.
- Teks kecil "Balasan cepat via WhatsApp" naik dan muncul (`opacity` dan `translateY(6px → 0)`, `.4s`).
- Di perangkat sentuh (`hover: none`): garis oval dan teks kecil **selalu tampil** dengan border lebih redup (`rgba(255,255,255,.28)`).

### 7.6 Elemen dekoratif

- **Cincin latar** (`.sxbg i`): dua lingkaran besar dengan border tebal transparan, `filter: blur(26px)`. Cincin 1 putih `.04` (berputar `+50°`), cincin 2 biru `.055` (berputar `−60°`).
- **Panah bar bawah**: animasi naik-turun 4px, siklus 1,8 detik, lalu memudar di 88% scroll.

## 8. Responsif

| Kondisi | Perubahan |
|---|---|
| `≤ 700px` | `--cw: 76vw`, CTA `84vw`, judul dan angka mengecil, gap meter 10px |
| Layar pendek | judul dibatasi `12.5vh`; baris track minimum `200px` |
| Layar sentuh | CTA selalu menampilkan garis oval |

Sudah diuji tanpa overflow horizontal pada 1440×800, 1366×640, 375×740, dan 320×568.

## 9. Fallback dan aksesibilitas

- **`prefers-reduced-motion` atau GSAP/ScrollTrigger gagal dimuat:** tidak ada pin. Track menjadi area yang bisa digeser manual (`overflow-x: auto`, `scroll-snap-type: x proximity`, scrollbar disembunyikan) dan semua kolom tampil penuh warna putih.
- Class `sx-pin` baru ditambahkan pada `#services` saat pin aktif. Semua gaya redup/aktif hanya berlaku di bawah class ini.
- Meter (`.sxm`) bersifat dekoratif sehingga diberi `aria-hidden="true"`. Konten layanan tetap berupa teks biasa.
- Link CTA bisa difokus keyboard dan menampilkan teks kecil saat `:focus-visible`.

## 10. Integrasi dengan sisa halaman

- Animasi reveal `h2` global dikecualikan untuk judul ini: selektornya menjadi `h2:not(.sx2)`.
- CSS lama `.sv` (daftar layanan vertikal) sudah dihapus, begitu juga aturan `.sv` di blok `@media(hover:none)`.
- Link navbar `#services` tetap bekerja karena scroll menuju awal section (titik mulai pin).

## 11. Cara mengubah konten

| Yang ingin diubah | Caranya |
|---|---|
| Tambah/hapus layanan | tambah/hapus `<article class="sxc">` sebelum `.sxcta`. Penghitung, jarak scroll, dan garis progres menyesuaikan otomatis. |
| Kecepatan scroll | ubah `Math.max(innerHeight * .8, 460)` pada `end` (kecil = lebih cepat). |
| Kehalusan | ubah `scrub: .6` (lebih besar = lebih "licin"). |
| Lebar kolom | ubah `--cw`. |
| Teks CTA | ubah teks di `.sxcta` (tautan tetap pakai class `wa`). |

## 12. Checklist penerimaan

- [ ] Section terpaku satu layar penuh saat scroll dimulai.
- [ ] Scroll ke bawah menggeser kolom ke kiri, kolom aktif berwarna putih.
- [ ] Penghitung `01` sampai `04` bergulir dan sinkron dengan kolom aktif.
- [ ] Garis progres terisi penuh tepat saat kolom CTA tiba di kiri.
- [ ] Pada kolom CTA penghitung tetap `04`.
- [ ] Pin lepas dan section Proyek muncul normal setelahnya.
- [ ] Tidak ada scroll horizontal di halaman pada 320px sampai 1920px.
- [ ] Dengan reduced motion, kolom bisa digeser manual dan semuanya terbaca.
- [ ] Tidak ada error di console.
