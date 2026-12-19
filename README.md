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
- `data/<koleksi>/nomor.json`: nomor hadis ke kitab, untuk lompat ke nomor.

Terjemahan Indonesia dimuat untuk keenam kitab: Bukhari 7.585, Muslim 7.212, Abu Dawud 5.272, Tirmidzi 3.922, Nasa'i 5.679, Ibnu Majah 4.338 hadis. Semuanya hasil murajaah Markaz Inayah: terjemah lapis 1, koreksi lapis 2, dan pemeriksaan akhir.

## Hadis Pilihan

`data/pilihan/` memuat lima kitab Hadis Pilihan untuk halaman **Hadis Pilihan** (format sama, ditambah `tk` takhrij/keterangan penulis `[label, ar, id]`): al-Arba'in an-Nawawiyyah (42), Bulughul Maram (1.568), 'Umdatul Ahkam (423), al-Muharrar (1.301), al-Jam' baina ash-Shahihain al-Humaidi (3.575). Teks dan nomor mengikuti edisi tahqiq yang disebut di `data/pilihan/pengantar.json`; `dj` hanya hukum pentahqiq edisi itu. `data/pilihan/aset/` berisi logo dan huruf pembaca.

## Lisensi

Data: CC BY-NC 4.0, lihat [LICENSE-DATA.md](LICENSE-DATA.md). Boleh dipakai untuk dakwah dengan mencantumkan sumber "Markaz Inayah (markazinayah.com)"; tidak boleh dijual tanpa izin.

## Perubahan

- v1.2.1 (19 Des 2026): derajat Tirmidzi versi Muse v6 (duplikat nama penilai dirapikan, sumber berupa nama kitab dan nomor); Muslim 1527.03 ditambahkan dari cetakan; 172 catatan teknis yang terselip di kolom terjemah dibuang.

- v1.2.0 (19 Des 2026): terjemah lima kitab (Muslim, Abu Dawud, Tirmidzi, Nasa'i, Ibnu Majah) diganti hasil murajaah: terjemah lapis 1 dengan koreksi lapis 2, lengkap dengan catatan kaki.

- v1.1.0 (19 Des 2026): terjemahan Bukhari 1–2490 (murajaah) dan terjemahan dasar lima kitab lain dimuat.

- v1.0.4 (19 Des 2026): terjemahan Bukhari no. 2491–7563 dimuat (5.083 hadis, sebelumnya 211).

- v1.0.2 (18 Des 2026): data/harian/bukhari/ untuk bagian Hadis hari ini di Portal Hadis (211 hadis Bukhari yang terjemahnya final, satu berkas per hadis, indeks.json berisi daftar nomor).

- v1.0.1 (18 Des 2026): daftar isi dibersihkan. Tanda catatan kaki "(١)" dan tanda bintang yang terselip di judul bab Bukhari, Muslim, dan Nasa'i dihapus; teks hadis 1061 yang ikut masuk ke judul bab Bukhari dipotong; rentang nomor hadis per kitab Muslim dibetulkan. Isi hadis tidak berubah.
