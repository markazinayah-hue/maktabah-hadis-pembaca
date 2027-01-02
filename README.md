# Maktabah Hadis — data pembaca

Data ringkas untuk halaman **Maktabah Hadis** di [markazinayah.com](https://markazinayah.com): teks Arab Kutubus Sittah per kitab dan bab, nomor cetakan baku, derajat dari ulama yang disebut namanya, dan terjemahan Indonesia yang sudah final.

Berkas di sini dimuat halaman pembaca lewat jsDelivr, misalnya:

```
https://cdn.jsdelivr.net/gh/markazinayah-hue/maktabah-hadis-pembaca@<versi>/data/daftar.json
```

Untuk data lengkap per hadis (skema, kamus gharib, sumber dan perubahan), pakai repositori [al-kutub-as-sittah](https://github.com/markazinayah-hue/al-kutub-as-sittah). Format di sini dibuat sekecil mungkin untuk pembaca dan bisa berubah.

## Isi

- `data/daftar.json`: daftar kitab dan bab tiap koleksi.
- `data/<koleksi>/g*.json`: hadis per kelompok kitab. Tiap hadis: `n` nomor, `ar` teks Arab, `id` terjemahan (kosong bila belum final), `fn` catatan kaki, `dj` derajat `[hukum, oleh, sumber]`.
- `data/<koleksi>/nomor.json`: nomor hadis ke kitab, untuk lompat ke nomor (termasuk label `Ilal-1` sampai `Ilal-156` di Tirmidzi).
- `data/<koleksi>/cari.json`: indeks pencarian satu berkas per koleksi: `[nomor, kitab, urutan, Arab ternormalkan, terjemah, catatan dan derajat ternormalkan, derajat@penilai]`. Arab tanpa harakat dan tatwil, alif/hamzah, ya/alif maqshurah, ta marbuthah disamakan, tanda baca dibuang.
- `data/cari-meta.json`: nama kitab per koleksi dan daftar penilai derajat untuk halaman Cari Hadis.

Terjemahan Indonesia dimuat untuk keenam kitab: Bukhari 7.585, Muslim 7.334, Abu Dawud 5.274, Tirmidzi 3.997 (ditambah 156 butir Kitab al-'Ilal), Nasa'i 5.765, Ibnu Majah 4.343 hadis. Semuanya hasil murajaah Markaz Inayah: terjemah lapis 1, koreksi lapis 2, dan pemeriksaan akhir.

## Hadis Pilihan

`data/pilihan/` memuat lima kitab Hadis Pilihan untuk halaman **Hadis Pilihan** (format sama, ditambah `tk` takhrij/keterangan penulis `[label, ar, id]`): al-Arba'in an-Nawawiyyah (42), Bulughul Maram (1.568), 'Umdatul Ahkam (423), al-Muharrar (1.301), al-Jam' baina ash-Shahihain al-Humaidi (3.575). Teks dan nomor mengikuti edisi tahqiq yang disebut di `data/pilihan/pengantar.json`; `dj` hanya hukum pentahqiq edisi itu. `data/pilihan/aset/` berisi logo dan huruf pembaca.

## Lisensi

Data: CC BY-NC 4.0, lihat [LICENSE-DATA.md](LICENSE-DATA.md). Boleh dipakai untuk dakwah dengan mencantumkan sumber "Markaz Inayah (markazinayah.com)"; tidak boleh dijual tanpa izin.

## Perubahan

- v1.4.12 (2 Jan 2027): 38 hadis di enam kitab dibetulkan setelah catatan kaki dibaca ulang (arti kata yang salah, ejaan, satu sisa catatan kerja AI dihapus; ditulis AI, belum dimurajaah ustadz).
- v1.4.11 (1 Jan 2027): 258 catatan istilah Arab pada 229 hadis Shahih al-Bukhari no. 1–2490.
- v1.4.10 (1 Jan 2027): terjemah Shahih al-Bukhari no. 1707, 1716–1718: jilal = kain penutup unta, bukan pelana.
- v1.4.9 (1 Jan 2027): 189 catatan kaki arti kata pada 167 hadis Shahih al-Bukhari no. 1–2490 (Fathul Bari; ditulis AI, belum dimurajaah ustadz).
- v1.4.8 (1 Jan 2027): 67 catatan kaki kata sulit pada 50 hadis Shahih al-Bukhari (antara no. 2 dan 2468), maknanya dicocokkan ke Fathul Bari oleh AI (belum dimurajaah ustadz); matan tidak berubah, terjemah hanya ditambah penanda.
- v1.4.7 (1 Jan 2027): terjemah Shahih Muslim 2111.01 dibetulkan: dzarrah di situ semut kecil (an-Nawawi), bukan biji-bijian; lafaznya disamakan dengan Bukhari 5953 dan 7559. Matan tidak berubah.
- v1.4.6 (1 Jan 2027): catatan bersumber kitab lain (selain 'Aunul Ma'bud) dicocokkan ke syarahnya oleh AI (belum dimurajaah ustadz): 7 diperbaiki (Muslim 2111.01, 2635.01; Ibnu Majah 2683, 2809, 3360; Nasa'i 2370, 4099), 6 rujukan silang diarahkan ke nomor yang benar, 3 rujukan kosong dan 1 entri rusak (Bukhari 3315) dihapus; matan dan terjemah tidak berubah.
- v1.4.5 (1 Jan 2027): 175 catatan Abu Dawud yang menyebut 'Aunul Ma'bud dicocokkan ke kitabnya (oleh AI, belum dimurajaah ustadz): 38 diperbaiki sesuai kitab, 2 yang tidak ditemukan dihapus (993, 1013); matan dan terjemah tidak berubah.
- v1.4.4 (1 Jan 2027): catatan ringkasan buatan AI pada Abu Dawud 3806 (hanya memuat separuh keterangan 'Aunul Ma'bud tentang daging kuda) dihapus; hadis tidak berubah.
- v1.4.3 (1 Jan 2027): 496 catatan kaki yang belum punya tanda di terjemah Muslim, Abu Dawud, Tirmidzi, Nasa'i, dan Ibnu Majah kini diberi tanda setelah kata yang dijelaskannya; 8 catatan kerja pemeriksa dihapus; 11 catatan dirapikan; 23 catatan ditahan untuk murajaah ustadz. Indeks cari diperbarui. Berkas untuk jsDelivr ada di cabang `data-cdn` (satu commit per kitab; jangan dihapus).
- v1.4.2 (23 Des 2026): 12 catatan kaki tanpa tanda diberi tanda setelah istilah yang dijelaskannya (cocok satu tempat di terjemah, skrip tanda2). 527 catatan kaki lain masih tanpa tanda karena istilahnya tidak muncul apa adanya di terjemah; daftarnya untuk murajaah.
- v1.4.1 (23 Des 2026): indeks pencarian memuat pasangan derajat@penilai untuk penyaring derajat dan penilai; `cari-meta.json` untuk halaman Cari Hadis (markazinayah.com/cari-hadis/).
- v1.4.0 (23 Des 2026): indeks pencarian `cari.json` per koleksi (satu berkas, dimuat sekali) untuk pembaca Maktabah v14; label `Ilal-1` sampai `Ilal-156` masuk `nomor.json` Tirmidzi sehingga bisa dicari dan dibuka lewat tautan; 28 nomor Muslim yang tertulis desimal `.0` di data ditulis bulat seperti di `nomor.json`.
- Pembaca Hadis Pilihan v5 (22 Des 2026): tiap hadis Kitab al-Jami' Bulughul Maram punya bagian "Syarah Kitabul Jami'" yang dibuka dengan klik; isinya baru dimuat saat dibuka (hadis 1-30 dari halaman markazinayah.com/kitabul-jami/, hadis 31-131 dari folder kitabul-jami/ repo ini). Pembaca v4 tetap ada sebagai cadangan.
- v1.3.9 (22 Des 2026): 320 catatan kaki yang belum punya tanda di terjemah kini diberi tanda setelah kata yang dijelaskannya (247 penjelasan istilah, 73 rujukan "lihat penjelasannya"); 6 tanda tanpa isi dirapikan (Muslim 1531.05, 2029.02, 2196.02, 2677.01; Ibnu Majah 1234), dengan catatan ihsha' Muslim 2677.01 dari Syarh an-Nawawi 17/5-6.
- Pembaca Hadis Pilihan v6 (22 Des 2026): mode `#syarah` (atau `#syarah-N`) membuka Syarah Kitabul Jami' langsung di Bulughul Maram Kitab 17, syarah terbuka dan dimuat saat terlihat; tombol Daftar isi di halaman pengantar; logo di kepala pembaca dihapus. v4 dan v5 tetap ada sebagai cadangan.
- Pembaca Syarah Kitabul Jami' v1 (22 Des 2026): kitabul-jami/pembaca-syarah-v1.txt (gzip+base64 dari HTML, placeholder __ASAL__). Satu hadis per layar, daftar isi 6 bab, hadis 1–30 dimuat dari REST WordPress, 31–131 dari berkas di folder ini.
- Pembaca Syarah Kitabul Jami' v2 (22 Des 2026): mesin pembaca Hadis Pilihan v6 dengan satu koleksi 'syarah' (data di kitabul-jami/data/: matan, terjemah, derajat dari Bulughul Maram kitab 17, nomor 1–131, judul syarah). Syarah tiap hadis terbuka dan dimuat saat terlihat. v1 tetap ada sebagai cadangan.
- Pembaca Syarah Kitabul Jami' v3 (22 Des 2026): pengantar kitab = Mukadimah Subulus Salam (teks Arab + terjemah, jilid 1 hlm. 73–90), dari kitabul-jami/data/mukadimah.html yang dibangun dari MUKADIMAH-SUBULUS-SALAM-v2.txt.
- data/harian/muslim (22 Des 2026): 6.254 hadis Shahih Muslim berterjemah (terjemah ≤900 huruf), format sama dengan data/harian/bukhari, untuk kartu Hadis hari ini di portal.
- v1.3.8 (21 Des 2026): Tirmidzi ditambah Kitab al-'Ilal (al-'Ilal ash-Shaghir), 156 butir dari cetakan Basysyar 'Awwad Ma'ruf jilid 6 hlm. 227-257 beserta terjemahnya (bahan Muse, dicocokkan dengan Syamilah no. 642); terjemah Mukadimah Muslim 1-7 diganti hasil murajaah Muse.
- v1.3.7 (21 Des 2026): 375 bab tanpa judul (Tirmidzi 307, Bukhari 66, Ibnu Majah 2) kini bertulis "Bab (tanpa judul di cetakan)"; Tirmidzi 458 diberi catatan bahwa nomor itu tidak ada di cetakan Ahmad Syakir.
- v1.3.6 (21 Des 2026): Bukhari 5710, 5711, 6074, 6075 diberi catatan: di cetakan as-Sulthaniyyah nomor itu ditulis bersama no. 5709 dan 6073 untuk satu hadis, jadi teksnya ada di sana.
- v1.3.5 (21 Des 2026): Muslim ditambah Mukadimah Imam Muslim, hadis no. 1–7 (sembilan riwayat), teks Arab dari cetakan at-Turkiyyah (Syamilah) dengan nomor Fu'ad 'Abdul Baqi, dan terjemahnya; derajat Tirmidzi 226, 391.2, 535, 651, 3011.2, 3015.2 dari al-Albani, Syu'aib al-Arnauth (cetakan ar-Risalah) dan at-Tirmidzi; derajat Abu Dawud 1216 dan 4266 dari al-Albani; dua bab pembuka Bukhari (kitab 51 dan 96) diberi keterangan tanpa judul bab. Tirmidzi 458 tetap kosong karena nomor itu tidak ada di cetakan Ahmad Syakir.
- v1.2.1 (19 Des 2026): derajat Tirmidzi versi Muse v6 (duplikat nama penilai dirapikan, sumber berupa nama kitab dan nomor); Muslim 1527.03 ditambahkan dari cetakan; 172 catatan teknis yang terselip di kolom terjemah dibuang.
- v1.2.0 (19 Des 2026): terjemah lima kitab (Muslim, Abu Dawud, Tirmidzi, Nasa'i, Ibnu Majah) diganti hasil murajaah: terjemah lapis 1 dengan koreksi lapis 2, lengkap dengan catatan kaki.
- v1.1.0 (19 Des 2026): terjemahan Bukhari 1–2490 (murajaah) dan terjemahan dasar lima kitab lain dimuat.
- v1.0.4 (19 Des 2026): terjemahan Bukhari no. 2491–7563 dimuat (5.083 hadis, sebelumnya 211).
- v1.0.2 (18 Des 2026): data/harian/bukhari/ untuk bagian Hadis hari ini di Portal Hadis (211 hadis Bukhari yang terjemahnya final, satu berkas per hadis, indeks.json berisi daftar nomor).
- v1.0.1 (18 Des 2026): daftar isi dibersihkan. Tanda catatan kaki "(١)" dan tanda bintang yang terselip di judul bab Bukhari, Muslim, dan Nasa'i dihapus; teks hadis 1061 yang ikut masuk ke judul bab Bukhari dipotong; rentang nomor hadis per kitab Muslim dibetulkan. Isi hadis tidak berubah.
