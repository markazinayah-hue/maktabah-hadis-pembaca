/* Pembuat Poster Markaz Inayah (markazinayah.com/pembuat-poster/). Dirakit otomatis; jangan disunting langsung. */
window.MILogoPoster={light:'/wp-content/uploads/2026/12/logo-markaz-terang.png',color:'/wp-content/uploads/2026/12/logo-markaz-warna.png'};
/* Logo dan tulisan bawah pilihan pengunjung. Dipakai bersama Pembuat PPT, PDF, dan Poster (kunci mi-identitas); hanya disimpan di perangkat pengunjung. */
window.MIIdentitas = window.MIIdentitas || (function () {
  const KUNCI = 'mi-identitas', ASLI = 'markazinayah.com', MEREK = /markaz\W*inayah/i, s = { logo: 'markaz', kaki: ASLI };
  /* Nama dan logo Markaz hanya untuk isi asli situs yang tidak diubah (31 Des 2026). Pengaman ini jangan dihapus.
     asli(): isi masih sama dengan sumbernya. bersih(): tidak ada tulisan tambahan pengguna. tim: penulis situs yang sedang masuk. */
  const q = { gb: '', r: 1, ASLI, MEREK, asli: () => false, bersih: () => true, segar: () => {},
    get tim() { return !!document.getElementById('wp-admin-bar-new-content'); },
    resmi: () => q.tim || !!q.asli(), boleh: () => q.tim || !!q.asli() && !!q.bersih() && (s.kaki === ASLI || !s.kaki),
    get logo() { return s.logo === 'markaz' && !q.boleh() ? 'tanpa' : s.logo; }, set logo(v) { s.logo = v; },
    get tulisan() { return s.kaki; }, get kaki() { return !q.resmi() && MEREK.test(s.kaki) ? '' : s.kaki; }, set kaki(v) { s.kaki = v; } };
  try { const o = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (o) { if (typeof o.kaki === 'string') q.kaki = o.kaki.slice(0, 80); if (/^data:image\/png;base64,/.test(o.gb || '')) { q.gb = o.gb; q.r = +o.r || 1; } if (o.logo === 'tanpa' || (o.logo === 'sendiri' && q.gb)) q.logo = o.logo; } } catch (e) { /* setelan rusak atau penyimpanan dimatikan: pakai bawaan */ }
  q.bawaan = () => s.logo === 'markaz' && s.kaki === ASLI;
  q.simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify({ logo: s.logo, kaki: s.kaki, gb: q.gb, r: q.r })); } catch (e) { /* penuh: tetap berlaku sampai laman ditutup */ } };
  q.unggah = f => new Promise((y, t) => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const k = Math.min(1, 660 / i.width, 300 / i.height), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); q.gb = c.toDataURL('image/png'); q.r = c.width / c.height; q.logo = 'sendiri'; URL.revokeObjectURL(u); q.simpan(); y(); }; i.onerror = () => { URL.revokeObjectURL(u); t(new Error('logo')); }; i.src = u; });
  /* ukuran logo sendiri di dalam kotak w x h */
  q.muat = (w, h) => { const l = Math.min(w, h * q.r); return [l, l / q.r]; };
  /* kotak pilihan */
  q.panel = (wadah, ubah) => {
    const el = (t, o) => Object.assign(document.createElement(t), o), baris = el('div', { className: 'mi-id-b' }), berkas = el('input', { type: 'file', accept: 'image/*', hidden: true }), ganti = el('button', { type: 'button', textContent: 'Ganti berkas logo', className: 'mi-id-g' }), kabar = el('p', { className: 'mi-id-k' }), lb = el('label', { textContent: 'Tulisan di bagian bawah' }), tulis = el('input', { type: 'text', maxLength: 80, value: q.kaki, placeholder: 'Nama masjid, akun, atau kosongkan', id: wadah.id + '-kaki' }), dua = el('div', { className: 'mi-id-b' });
    kabar.setAttribute('role', 'status'); berkas.setAttribute('aria-label', 'Pilih berkas logo'); lb.htmlFor = tulis.id; const catatan = el('p', { className: 'mi-id-k', textContent: 'Logo Markaz hanya tersedia untuk isi asli dari situs Markaz Inayah yang tidak diubah dan tidak ditambahi tulisan sendiri. Untuk isi ini, pakai logo sendiri atau tanpa logo.' }); baris.setAttribute('role', 'group'); baris.setAttribute('aria-label', 'Logo'); let jeda;
    const segar = () => { [...baris.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === q.logo)); ganti.hidden = q.logo !== 'sendiri'; catatan.hidden = q.boleh(); if (baris.children[0]) baris.children[0].hidden = !q.boleh(); if (dua.children[0]) dua.children[0].hidden = !q.resmi(); if (document.activeElement !== tulis) tulis.value = q.kaki; }, selesai = () => { segar(); q.simpan(); ubah(); };
    [['markaz', 'Logo Markaz'], ['tanpa', 'Tanpa logo'], ['sendiri', 'Logo sendiri']].forEach(([v, n]) => { const b = el('button', { type: 'button', textContent: n }); b.dataset.v = v; b.onclick = () => { if (v === 'sendiri' && !q.gb) return berkas.click(); q.logo = v; selesai(); }; baris.append(b); });
    ganti.onclick = () => berkas.click(); berkas.onchange = async () => { const f = berkas.files[0]; berkas.value = ''; if (!f) return; try { await q.unggah(f); kabar.textContent = ''; selesai(); } catch (e) { kabar.textContent = 'Logonya tidak bisa dibuka. Pilih PNG atau JPG.'; } };
    tulis.oninput = () => { q.kaki = tulis.value.trim(); q.simpan(); clearTimeout(jeda); jeda = setTimeout(ubah, 450); };
    [['Tulisan asli', ASLI], ['Kosongkan', '']].forEach(([n, v]) => { const b = el('button', { type: 'button', textContent: n }); b.onclick = () => { q.kaki = tulis.value = v; selesai(); }; dua.append(b); });
    wadah.append(baris, catatan, ganti, berkas, kabar, lb, tulis, dua, el('p', { className: 'mi-id-c', textContent: 'Pilihan ini diingat di perangkat Anda dan berlaku juga di Pembuat PPT, PDF, dan Poster. Logo PNG berlatar bening hasilnya paling rapi. Isi yang ditulis atau diubah pengguna bukan tanggung jawab Markaz Inayah.' })); q.segar = segar; segar();
  };
  return q;
})();

/* Label slide menurut bahasa materi: Indonesia, Arab, Inggris. */
window.MIBahasa = (function () {
  const HAD = '“Barang siapa menunjukkan kepada kebaikan, ia mendapat pahala seperti pahala pelakunya.” (HR. Muslim no. 1893)';
  const L = {
    id: { isi: 'Daftar Isi', bahas: 'Yang akan dibahas', ulang: 'Coba jelaskan kembali', tanya: 'Pertanyaan', jawab: 'Jawaban', muka: 'Mukadimah', pokok: 'Pokok bahasan', quran: 'Al-Qur’an', hadis: 'Hadis', atsar: 'Atsar', ulama: 'Perkataan ulama', dalil: 'Dalil', faedah: 'Faedah', penulis: 'Penulis: ', bersama: 'Bersama ', terkait: 'Bacaan Terkait', had: HAD, sebar: 'Sebarkan tulisan ini kepada keluarga dan sahabat Anda.', buat: 'Buat slide seperti ini', baca: 'Baca artikel ini di situs', ustadz: 'Tanya Ustadz', medsos: 'Media Sosial', jaga: 'Dokumen ini memuat ayat Al-Qur’an dan hadis. Mohon dijaga dengan baik.', dari: 'Disarikan dari: ', tentang: 'Tentang ', dan: ' dan ', materi: 'Materi Kajian', lembar: 'Ringkasan Materi', catat: 'Catatan', penuh: 'Baca artikel lengkapnya', pindai: 'Pindai kode ini dengan kamera HP.', ringkas: 'Lembar ini hanya ringkasan. Hal yang belum jelas, tanyakan kepada ustadz.' },
    ar: { isi: 'المحتويات', bahas: 'محاور الدرس', ulang: 'مراجعة: اشرح ما يلي', tanya: 'السؤال', jawab: 'الجواب', muka: 'المقدمة', pokok: 'محتوى الدرس', quran: 'القرآن الكريم', hadis: 'الحديث الشريف', atsar: 'من الآثار', ulama: 'من أقوال العلماء', dalil: 'الدليل', faedah: 'فائدة', penulis: 'إعداد: ', bersama: 'مع ', terkait: 'اقرأ أيضًا', had: 'رواه مسلم (١٨٩٣)', sebar: 'شارك هذا المحتوى مع أهلك وأصدقائك.', buat: 'أنشئ عرضًا مثل هذا', baca: 'اقرأ المقال في الموقع', ustadz: 'اسأل الشيخ', medsos: 'وسائل التواصل', jaga: 'يحتوي هذا الملف على آيات قرآنية وأحاديث نبوية، فنرجو العناية به.', dari: 'المصدر: ', tentang: '', dan: ' و', materi: 'مادة الدرس', lembar: 'ملخص الدرس', catat: 'ملاحظات', penuh: 'اقرأ المقال كاملًا', pindai: 'امسح الرمز بكاميرا الهاتف.', ringkas: 'هذه الورقة ملخص فقط، وما أشكل فاسأل عنه أهل العلم.' },
    en: { isi: 'Contents', bahas: 'What we will cover', ulang: 'Explain in your own words', tanya: 'Question', jawab: 'Answer', muka: 'Introduction', pokok: 'Main points', quran: 'The Qur’an', hadis: 'Hadith', atsar: 'Athar', ulama: 'Words of the scholars', dalil: 'Evidence', faedah: 'Benefit', penulis: 'By ', bersama: 'With ', terkait: 'Related reading', had: '“Whoever guides someone to good has a reward like that of the one who does it.” (Muslim no. 1893)', sebar: 'Share this with your family and friends.', buat: 'Make slides like this', baca: 'Read this article online', ustadz: 'Ask a Question', medsos: 'Social Media', jaga: 'This file contains Qur’an verses and hadith. Please treat it with care.', dari: 'Based on: ', tentang: 'About ', dan: ' and ', materi: 'Study Material', lembar: 'Lesson Summary', catat: 'Notes', penuh: 'Read the full article', pindai: 'Scan this code with your phone camera.', ringkas: 'This sheet is only a summary. Please ask a scholar about anything unclear.' }
  };
  /* Arab bila hampir seluruh hurufnya Arab; Inggris bila kata umumnya Inggris dan bukan Indonesia */
  function kenali(t) {
    const a = (t.match(/[\u0620-\u064A\u0671-\u06D3]/g) || []).length, l = (t.match(/[A-Za-zÀ-ž]/g) || []).length; if (a > 20 && a / (a + l) > .8) return 'ar';
    const n = r => (t.match(r) || []).length, id = n(/\b(yang|dan|di|dengan|untuk|adalah|itu|ini|pada|dari|tidak|dalam|kepada|orang)\b/gi), en = n(/\b(the|and|of|is|to|in|that|for|are|with|not|his|who|be)\b/gi); return en > 5 && en > id * 2 ? 'en' : 'id';
  }
  return { L, kenali, ambil: b => L[b] || L.id, angka: t => String(t).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) };
})();

/* Pemilah artikel Markaz Inayah menjadi susunan slide. Tanpa AI: kalimat diambil utuh, tidak pernah dipotong atau diubah. */
window.MIPilah = (function () {
  const rapi = t => (t || '').replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
  const SINGKATAN = /(?:^|[\s(])(HR|QS|no|hlm|jld|cet|Dr|Prof|H|KH|Ust|Lc|M\.A|dll|dst|dsb|bin|ra|as|saw|swt|vol)\.$/i;
  const GANTUNG = /^(Ia |Hal |Itu |Ini |Riwayat (ini|itu|tersebut)|Atsar ini|Mereka |Beliau |Karena itu|Oleh sebab itu|Oleh karena itu|Namun|Akan tetapi|Tetapi|Sebaliknya|Adapun|Praktik tersebut|Kedudukan tersebut|Pasangan tersebut|Ayat ini|Hadis ini|Cahaya itu|Tugas ini|Dugaan|Misalnya|Pendapat terakhir|Dalam praktik|Penggabungan|Setelah riwayat|Dengan demikian|Selain itu|Hakikatnya|Ketika ditanya|Hal ini)/;
  const PENGECUALI = /^(Namun|Akan tetapi|Tetapi|Kecuali|Adapun|Sebaliknya|Asar juga|Ia bukan)/;
  const LEWATI = /^(Semoga|Alhamdulillah|Segala puji|Sebagai penutup|Pelajarilah materi|Berikut|Berdasarkan dalil-dalil yang ada)/;
  let BHS = 'id', LB = MIBahasa.L.id; /* bahasa materi yang sedang disusun */
  const GANTUNG_AR = /^(وهذا|وهذه|فهذا|فهذه|وهو |وهي |فهو |فهي |وذلك|ولذلك|لذلك|ولكن|لكن|إلا |وعليه|ومع ذلك|وبهذا|وكذلك|بل )/, LEWATI_AR = /^(الحمد لله|إن الحمد لله|أما بعد|والله أعلم|والله تعالى أعلم|وصلى الله|والصلاة والسلام|نسأل الله|وآخر دعوانا|بسم الله|السلام عليكم)/;
  const tanpaHarakat = t => t.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
  const URUTAN = /^(Pertama|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh)\b[,:]?\s*/;

  function kalimat(t) {
    const p = rapi(t).split(BHS === 'ar' ? /([.!?؟][”"’)»]?)\s+/ : /([.!?][”"’)]?)\s+/), out = [];
    let buf = '';
    for (let i = 0; i < p.length; i += 2) {
      buf += p[i] + (p[i + 1] || '');
      const lanjut = p[i + 2] || '';
      if (lanjut !== '' && (SINGKATAN.test(buf) || !(BHS === 'ar' ? /^[“"«(﴿]*[\u0620-\u064A\d]/ : /^[“"‘'(]*[A-ZÀ-ÞĀ-ŽḤṢṬẒ‘]/).test(lanjut))) { buf += ' '; continue; }
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    }
    return out;
  }
  const kapital = s => s.charAt(0).toUpperCase() + s.slice(1);

  const adaArab = /[\u0620-\u064A]/, rasioArab = t => { const a = (t.match(/[\u0620-\u064A]/g) || []).length, l = (t.match(/[A-Za-zÀ-ž]/g) || []).length; return a / Math.max(1, a + l); };
  const SUMBER = /^\(?\s*(QS|HR|Q\.S|H\.R|Muttafaq|Hadis riwayat|Diriwayatkan|Surah)/i;
  const SAPA = /^(Assalamu|Wa.?alaikum|Hadirin|Jamaah|Jama.ah|Kaum muslimin|Kaum Muslim|Ma.?asyiral|Saudara|Ayyuhal|Ustadz|Ustaz|Bismillah)/i;
  function jenisDalil(kelas, src, tr) {
    if (/^Atsar/i.test(src)) return LB.atsar;
    if (/mi-ayah/.test(kelas) || /^\(?\s*(QS|Q\.S|Surah|Quran|Qur.an)/i.test(src)) return LB.quran;
    if (/mi-hadith/.test(kelas) || /^\(?\s*(HR|H\.R|Muttafaq|Hadis|Diriwayatkan|Reported|Narrated|Sahih)/i.test(src)) return LB.hadis;
    return /mi-scholar/.test(kelas) ? LB.ulama : LB.dalil;
  }
  /* materi Arab: ayat ﴿ ﴾ dan hadis « » yang mengisi hampir seluruh paragraf menjadi slide dalil */
  const SANDAR = /(قال|يقول|قوله|لقوله|وقال|فقال)\s*[^.:،]{0,60}[:،]?\s*$/;
  function dalilAr(t) {
    const a = t.match(/[﴿{]([^﴾}]{12,})[﴾}]\s*((?:\[[^\]]{3,60}\]|\([^)]{3,60}\)))?/), h = a ? null : t.match(/[«"“]([^»"”]{18,})[»"”]\s*((?:\(?\s*(?:رواه|أخرجه|متفق)[^.)]{0,80}\)?|\[[^\]]{3,90}\]))?/), m = a || h; if (!m) return null;
    const muka = tanpaHarakat(t.slice(0, m.index)); if (h && !/(رسول الله|النبي|ﷺ|صلى الله عليه)/.test(muka)) if (!m[2]) return null;
    const sisa = (t.slice(0, m.index).replace(SANDAR, '') + ' ' + t.slice(m.index + m[0].length)).replace(/^[\s.،:]+|[\s،:]+$/g, ''); if (tanpaHarakat(sisa).length > 60 && tanpaHarakat(m[1]).length < tanpaHarakat(sisa).length) return null;
    return { ar: (a ? '﴿' : '«') + m[1].trim() + (a ? '﴾' : '»'), src: (m[2] || '').replace(/^[\[(\s]+|[\])\s]+$/g, ''), jenis: a ? LB.quran : LB.hadis, sisa: sisa.length > 25 ? sisa : '' };
  }

  /* ratakan artikel (format baru, fatwa, khutbah, maupun artikel lama) menjadi urutan blok */
  /* kalimat pengantar dalil: "Rasulullah ﷺ bersabda," */
  const ANTAR = /\b(bersabda|berfirman|berkata|firman-?Nya|sabda(nya|\s+(Nabi|Rasulullah|beliau))|said|says)\b[^.!?]{0,90}[:,]?\s*$/i, ULAS = /^(Hadis|Ayat|Hadits|Atsar|Riwayat|Dari (hadis|ayat|hadits)|Maka|Dalam|Ini|Itu|Oleh|Karena|Jadi|Maksud|Makna|This|The (hadith|verse))\b/i;
  function blok(akar) {
    const o = [], BUANG = 'script,style,nav,button,form,figure,iframe,svg,h1,.mi-toc,.toc,.toolbar,.mi-history,.mi-number,.mi-hero,.hero,.mi-js-panel,.mi-share,.progress-wrap,aside,.mi-bacaan-terkait,.sharedaddy,.jp-relatedposts';
    akar.querySelectorAll(BUANG).forEach(e => e.remove());
    (function jalan(p) {
      for (const e of p.children) {
        const t = rapi(e.textContent), g = e.tagName; if (!t) continue;
        if (/^H[2-5]$/.test(g)) o.push({ g, t });
        else if (e.matches('.mi-quote') || (g === 'BLOCKQUOTE' && adaArab.test(t) && BHS !== 'ar')) {
          const ps = [...e.querySelectorAll('p')], ar = ps.filter(x => rasioArab(x.textContent) > .6).map(x => rapi(x.textContent)).join(' '), src = rapi((e.querySelector('.mi-source') || ps.find(x => SUMBER.test(rapi(x.textContent))) || {}).textContent), lain = ps.filter(x => rasioArab(x.textContent) <= .6 && !x.matches('.mi-source') && rapi(x.textContent) !== src).map(x => rapi(x.textContent));
          if (ar) o.push({ g: 'DALIL', ar, tr: lain.join(' '), src, k: e.className }); else if (lain.length > 1) lain.forEach(x => o.push({ g: 'KUTIP', t: x })); else lain.forEach(x => o.push({ g: 'P', t: x }));
        }
        else if (e.matches('.mi-source')) o.push({ g: 'SRC', t });
        else if (e.matches('.mi-faedah')) o.push({ g: 'FAEDAH', t, j: e.dataset.judul });
        else if (g === 'UL' || g === 'OL') { const li = [...e.children].filter(x => x.tagName === 'LI'); if (li.length) o.push({ g: 'UL', li }); }
        else if (g === 'P' || g === 'BLOCKQUOTE') { if (BHS === 'ar') { const d = dalilAr(t); if (d) { if (d.sisa) o.push({ g: 'P', t: d.sisa, k: '' }); o.push({ g: 'DALIL', ar: d.ar, tr: '', src: d.src, k: '', jenis: d.jenis }); } else o.push({ g: 'P', t, k: e.className }); } else o.push(rasioArab(t) > .6 ? { g: 'DALIL', ar: t, tr: '', src: '', k: e.className, lepas: 1 } : { g: 'P', t, k: e.className }); }
        else if (g === 'TABLE') continue;
        else if (e.querySelector('p,ul,ol,h2,h3,h4,blockquote,.mi-quote')) jalan(e);
        else if (g === 'DIV' && t.length > 40) o.push({ g: 'P', t, k: '' });
      }
    })(akar);
    /* pengantar menandai dalil sesudahnya; terjemahan tanpa tanda kutip pun dikenali dari letak dan panjangnya */
    const pengantar = b => b && b.g === 'P' && b.t.length < 420 && ANTAR.test(b.t);
    /* pasangkan teks Arab lepas dengan terjemah dan sumber sesudahnya */
    for (let i = 0; i < o.length; i++) {
      const b = o[i]; if (b.g !== 'DALIL') continue;
      if (b.lepas) { while (o[i + 1] && o[i + 1].g === 'DALIL' && o[i + 1].lepas) { b.ar += ' ' + o[i + 1].ar; o.splice(i + 1, 1); } const n = o[i + 1]; if (n && n.g === 'P' && (/mi-translation|terjemah|arti/i.test(n.k) || /^([“"«‘]|Artinya|\(?Terjemah|Meaning)/.test(n.t) || (pengantar(o[i - 1]) && !pengantar(n) && !NOMOR.test(n.t) && !ULAS.test(n.t) && !SUMBER.test(n.t) && n.t.length > tanpaHarakat(b.ar).length * .6 && n.t.length < tanpaHarakat(b.ar).length * 3.6))) { b.tr = n.t.replace(/^Artinya\s*:?\s*/i, ''); o.splice(i + 1, 1); } }
      const n = o[i + 1]; if (!b.src && n && (n.g === 'SRC' || (n.g === 'P' && SUMBER.test(n.t) && n.t.length < 160))) { b.src = n.t; o.splice(i + 1, 1); }
      if (!b.src) { const m = b.tr.match(/\(((?:QS|HR|Q\.S|H\.R|Quran|Qur.an|Surah|Reported|Narrated|Sahih|Al-Bukhari|Bukhari|Muslim)[^)]{3,140})\)\.?$/); if (m) { b.src = m[1]; b.tr = b.tr.slice(0, m.index).trim(); } }
    }
    for (let i = 0; i < o.length - 1; i++) {
      if (!pengantar(o[i])) continue; const p = o[i], n = o[i + 1];
      if (n.g === 'P' && BHS !== 'ar' && /^[“"]/.test(n.t) && n.t.length > 30) { const m = n.t.match(/\(((?:QS|HR|Q\.S|H\.R|Quran|Muslim|Bukhari|Al-Bukhari)[^)]{3,140})\)\.?$/), q = o[i + 2], d = { g: 'DALIL', ar: '', tr: m ? n.t.slice(0, m.index).trim() : n.t, src: m ? m[1] : '', k: '' }; if (!m && q && (q.g === 'SRC' || (q.g === 'P' && SUMBER.test(q.t) && q.t.length < 160))) { d.src = q.t; o.splice(i + 2, 1); } o[i + 1] = d; }
      const d = o[i + 1]; if (d.g !== 'DALIL') continue; p.antar = 1; d.antar = 1;
      if (!d.jenis && !d.src && !/mi-(ayah|hadith|scholar)/.test(d.k || '') && !/qudsi/i.test(p.t)) { const e = p.t.slice(-110); if (/\b(berfirman|firman-?Nya)\b/i.test(e)) d.jenis = LB.quran; else if (/\b(bersabda|sabda)/i.test(e)) d.jenis = LB.hadis; }
    }
    return o;
  }

  const NOMOR = /^\s*(?:(?:\d{1,2}|[a-h])[.)]\s+|[٠-٩\d]{1,2}\s*[-–ـ.)]\s*(?=[\u0620-\u064A])|(?:أول|ثاني|ثالث|رابع|خامس|سادس|سابع|ثامن|تاسع|عاشر)[\u064B-\u0652]*ا[\u064B-\u0652]*\s*[:،.-]\s*)/, URUT1 = /^(Pertama|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh)\s*[:.]?$/i;
  const UMUM = /^(berikut|di antaranya|antara lain|yaitu|yakni|penjelasannya|rinciannya)?.{0,60}(sebagai berikut|di antaranya|antara lain|berikut ini|beberapa poin)$/i, PENTING = /\b(tidak|bukan|jangan|kecuali|larang|dilarang|haram|makruh|salah|keliru|batal|boleh|dibolehkan|wajib|sunnah|syarat|rukun|sebab|alasan)\b/i;

  function bagian(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html'), terkait = [], bab = []; BHS = MIBahasa.kenali((doc.querySelector('.mi-body') || doc.body).textContent); LB = MIBahasa.ambil(BHS);
    doc.querySelectorAll('.mi-bacaan-terkait a').forEach(a => terkait.push({ judul: rapi(a.textContent), url: a.href }));
    const o = blok(doc.querySelector('.mi-body') || doc.body), n2 = o.filter(b => b.g === 'H2').length, n3 = o.filter(b => b.g === 'H3').length, pakai = n2 > 1 ? 'H2' : n3 > 1 ? 'H3' : '';
    let kini = null, pengantar = '', daftar = 0, h3 = '', h3di = 0;
    /* subjudul yang isinya hanya dalil tetap ditulis sebagai poin, di tempatnya */
    const tuntas = () => { if (h3 && kini) if (!/^(Dalil|Dalil-dalil(nya)?|Penjelasan(nya)?|Contoh(nya)?|Teks( Arab)?|Artinya|Terjemah(an)?(nya)?|Sumber|Catatan|Hadis|Ayat)$/i.test(h3)) kini.isi.splice(h3di, 0, { t: 'butir', p: h3, sub: '', kel: '' }); h3 = ''; };
    const buka = j => { tuntas(); kini = { judul: j.replace(NOMOR, ''), isi: [] }; bab.push(kini); pengantar = ''; daftar = 0; h3 = ''; };
    const butir = (p, sub) => kini.isi.push({ t: 'butir', p, sub: sub || '', kel: pengantar });
    if (!pakai) buka(o.some(b => /mi-answer/.test(b.k || '') || /^Jawaban\s*:?$/i.test(b.t || '')) ? LB.tanya : LB.pokok);
    for (let i = 0; i < o.length; i++) {
      const b = o[i];
      if (b.g === pakai || (pakai === 'H3' && b.g === 'H2')) { if (/^(Referensi|Daftar Pustaka|Bacaan Terkait|Catatan Kaki|Rujukan|Sumber|Daftar Isi|References|Bibliography|المراجع|المصادر|الفهرس|فهرس|قائمة المراجع|اقرأ أيضا)/i.test(b.t)) break; buka(b.t); continue; }
      if (!kini) continue;
      if (/^H/.test(b.g)) { tuntas(); h3 = b.t.replace(NOMOR, '').replace(/[:.]$/, ''); h3di = kini.isi.length; daftar = 0; pengantar = ''; continue; }
      if (b.g === 'DALIL') { daftar = 0; pengantar = ''; kini.isi.push({ t: 'dalil', jenis: b.jenis || jenisDalil(b.k, b.src, b.tr), ar: b.ar, tr: b.tr, src: b.src, antar: b.antar }); continue; }
      if (b.g === 'FAEDAH') { kini.isi.push({ t: 'faedah', judul: b.j || 'Faedah', teks: b.t }); continue; }
      if (b.g === 'SRC') continue;
      if (b.g === 'KUTIP') { kini.isi.push({ t: 'butir', p: b.t, sub: '', kel: '' }); continue; }
      if (b.g === 'UL') { if (h3 && kini.isi.length === h3di) { pengantar = pengantar || h3; h3 = ''; } b.li.forEach(li => { const x = li.querySelector('strong,b'), s = rapi(li.textContent), h = x ? rapi(x.textContent) : ''; if (h && h.length > 2 && s.startsWith(h) && s.length > h.length + 3) butir(h.replace(/[:.,]$/, ''), kapital(s.slice(h.length).replace(/^[\s,:.–-]+/, '').replace(/^yang /, ''))); else butir(s); }); daftar = 0; pengantar = ''; continue; }
      const t = b.t;
      if (b.antar) { kini.isi.push({ t: 'p', teks: t, antar: 1 }); pengantar = ''; daftar = 0; continue; }
      if (!pakai && (/mi-answer/.test(b.k) || /^Jawaban\s*:?$/i.test(t))) { buka(LB.jawab); if (t.length > 40) kini.isi.push({ t: 'p', teks: t.replace(/^Jawaban\s*:\s*/i, '') }); continue; }
      if (URUT1.test(t)) { if (!pakai) buka('Jawaban ' + t.replace(/[\s:.]+$/, '').toLowerCase()); continue; }
      if ((SAPA.test(t) && t.length < 90) || (/^(Assalamu|Wa.?alaikum)/i.test(t) && t.length < 130)) continue;
      if (NOMOR.test(t)) { butir(t.replace(NOMOR, '').replace(/[;,]$/, '.')); daftar = 1; continue; }
      if (daftar === 2) { butir(kapital(t).replace(/[;,]$/, '.')); if (/\.$/.test(t)) daftar = 0; continue; }
      if (/:$/.test(t)) { const k = kalimat(t), a = k[k.length - 1].replace(/\s*:$/, ''); if (k.length > 1) kini.isi.push({ t: 'p', teks: k.slice(0, -1).join(' ') }); const nx = o[i + 1]; pengantar = UMUM.test(a) && !PENTING.test(a) ? '' : a; daftar = nx && nx.g === 'P' && !NOMOR.test(nx.t) && /[;,]$/.test(nx.t) ? 2 : 0; continue; }
      if (daftar === 1) { daftar = 0; } pengantar = '';
      if (h3) { const q = poinParagraf(t, true)[0]; kini.isi.splice(h3di, 0, { t: 'sub', teks: h3 }); kini.isi.push({ t: 'butir', tj: 1, p: h3, sub: q ? (q.p + ' ' + q.sub).trim() : t, kel: '', penuh: t }); h3 = ''; continue; }
      kini.isi.push({ t: 'p', teks: t });
    }
    tuntas(); return { bhs: BHS, bab: bab.filter(b => b.isi.length), terkait, rapi: !!pakai };
  }

  function poinParagraf(teks, lengkap) {
    const ar = BHS === 'ar', gantung = ar ? GANTUNG_AR : GANTUNG, k = kalimat(teks);
    if (LEWATI.test(teks) || (ar && LEWATI_AR.test(tanpaHarakat(teks)))) return [];
    const urut = k.filter(x => URUTAN.test(x));
    if (urut.length > 1) return urut.map(x => ({ p: kapital(x.replace(URUTAN, '')), sub: '', wajib: 1, urut: 1 }));
    let i = k.findIndex(x => !gantung.test(ar ? tanpaHarakat(x) : x) && !/:$/.test(x) && x.length >= 30 && x.length <= 190);
    if (i < 0) i = k.findIndex(x => !gantung.test(ar ? tanpaHarakat(x) : x) && !/:$/.test(x) && x.length <= 260);
    if (i < 0 || (i > 0 && /\bme\w+nya\b/.test(k[i]))) return [];
    const sub = [], maks = lengkap ? 2 : 1;
    for (let j = i + 1; j < k.length && sub.length < maks; j++) {
      if (/:$/.test(k[j]) || LEWATI.test(k[j])) break;
      if (k[j].length > (lengkap ? 260 : 200)) break;
      sub.push(k[j]);
      if (sub.length === maks && k[j + 1] && (PENGECUALI.test(k[j + 1]) || /\b(bukan|kecuali|tidak (tepat|berarti|boleh|perlu))\b/.test(k[j + 1])) && k[j + 1].length < 215) { sub.push(k[j + 1]); break; }
    }
    return [{ p: k[i], sub: sub.join(' ') }];
  }

  /* dalil panjang dibagi ke beberapa slide, dipotong hanya di batas jeda */
  function penggal(t, maks) { const p = t.split(/([.،؛:;,۝۞]\S*)\s+/), o = []; let k = ''; for (let i = 0; i < p.length; i += 2) { const q = p[i] + (p[i + 1] || ''); if (k && (k + ' ' + q).length > maks) { o.push(k); k = q; } else k = k ? k + ' ' + q : q; } if (k) o.push(k); return o; }
  function pecah(x) {
    if (x.ar.length <= 430 && x.tr.length <= 620 && x.ar.length * 1.25 + x.tr.length <= 1000) return [{}];
    const o = [...penggal(x.ar, 520).map(a => ({ ar: a, tr: '', src: '' })), ...penggal(x.tr, 640).map(t => ({ ar: '', tr: t, src: '' }))]; o[o.length - 1].src = x.src; o.forEach((q, i) => { q.bag = (i + 1) + '/' + o.length; }); return o;
  }
  function susun(html, meta, opsi) {
    const semua = bagian(html), bab = semua.bab.filter((b, i) => !opsi.lewati || !opsi.lewati.includes(i)), { terkait, rapi: berbab } = semua, L = !!opsi.lengkap, s = [], nb = bab.length;
    let [atas, ...bawah] = meta.judul.split(/:\s+/), sub = bawah.join(': ');
    if (atas.length < 3) [atas, sub] = [meta.judul, '']; if (sub && /^(Khutbah|Serial|Tadabb?ur|Fatwa|Hadis|Kajian|Kisah|Biografi|Info)/i.test(atas) && atas.length < 40) [atas, sub] = [sub, atas];
    s.push({ j: 'sampul', judul: atas, sub, penulis: (meta.penulis || '').replace(/^(Penulis|Penyusun): /, x => BHS === 'id' ? x : LB.penulis), pemateri: opsi.pemateri || '', acara: opsi.acara || '' });
    if (nb > 2) for (let i = 0; i < nb; i += 10) s.push({ j: 'daftar', judul: LB.bahas + (nb > 10 ? ' (' + (i / 10 + 1) + '/' + Math.ceil(nb / 10) + ')' : ''), mulai: i, butir: bab.slice(i, i + 10).map(b => b.judul) });
    let jatah = L || nb < 10 ? 99 : 8;
    const maksBebas = L ? 99 : nb > 12 ? 1 : nb > 8 ? 2 : nb < 3 ? 9 : 3;
    bab.forEach((b, n) => {
      const catatan = b.isi.filter(x => x.t !== 'sub').map(x => x.t === 'butir' ? (x.kel ? x.kel + ': ' : '') + '• ' + x.p + (x.penuh ? ': ' + x.penuh : x.sub ? ': ' + x.sub : '') : x.t === 'dalil' ? [x.ar, x.tr, x.src && '(' + x.src + ')'].filter(Boolean).join('\n') : x.teks).join('\n\n');
      let poin = [];
      b.isi.forEach(x => { if (x.t === 'butir') poin.push({ p: x.p, sub: x.sub, wajib: 1, kel: x.kel }); else if (x.t === 'p') { const k = x.antar ? kalimat(x.teks).slice(0, -1).join(' ') : x.teks; if (k) poin.push(...poinParagraf(k, L)); } });
      /* bagian yang isinya hanya kalimat panjang tetap diberi satu slide, supaya tidak hilang dari urutan */
      if (!poin.length && nb > 1 && !b.isi.some(q => q.t === 'dalil')) { const q = b.isi.filter(q => q.t === 'p' && !(BHS === 'ar' ? LEWATI_AR.test(tanpaHarakat(q.teks)) : LEWATI.test(q.teks))).map(q => kalimat(q.teks)[0] || '').find(t => t.length > 30 && t.length <= 440); if (q) poin.push({ p: q, sub: '' }); }
      const ada = poin.some(p => p.wajib); let bebas = 0;
      if (!L) poin = poin.filter(p => p.wajib || ++bebas <= (ada ? Math.min(2, maksBebas) : maksBebas));
      if (poin.some(p => p.urut)) poin = poin.filter(p => p.wajib);
      const rk = opsi.sumber === 'skrip' ? null : (meta.poin || []).find(x => x.bab === semua.bab.indexOf(b) + 1);
      if (rk) poin = rk.poin.map(x => ({ p: x[0], sub: x[1] || '' }));
      /* tiap kelompok daftar punya judul sendiri (kalimat pengantarnya) supaya maknanya tidak terbalik */
      const grup = []; poin.forEach(p => { const k = p.kel || '', g = grup[grup.length - 1]; if (g && g.k === k) g.p.push(p); else grup.push({ k, p: [p] }); });
      let pertama = 1; const d = b.isi.filter(x => x.t === 'dalil' && ((x.ar && (x.tr || BHS === 'ar')) || (x.antar && (x.ar || x.tr)))), dp = L ? d : d.slice(0, jatah > 0 ? (nb > 9 ? 1 : 3) : 0), sisip = () => dp.forEach(x => { jatah--; pecah(x).forEach(y => s.push(Object.assign({ j: 'dalil', bn: n, judul: b.judul, catatan }, x, y))); });
      grup.forEach(g => {
        const maks = g.p.length === 4 ? 2 : 3, hal = []; let kini = [], pj = 0, mulai = 0;
        g.p.forEach(p => { const c = p.p.length + p.sub.length; if (kini.length && (kini.length >= maks || pj + c > 620)) { hal.push(kini); kini = []; pj = 0; } kini.push(p); pj += c; });
        if (kini.length) hal.push(kini);
        hal.forEach((h, i) => { s.push({ j: 'isi', bn: n, no: n + 1, judul: g.k && g.k.length <= 130 ? g.k : b.judul, poin: g.k && g.k.length > 130 && !i ? h.map((p, q) => q ? p : { p: g.k + ':', sub: p.p + ' ' + p.sub }) : h, mulai, total: g.p.length, bag: hal.length > 1 ? (i + 1) + '/' + hal.length : '', catatan }); mulai += h.length; if (pertama) { pertama = 0; sisip(); } });
      });
      if (pertama) sisip();
      b.isi.filter(x => x.t === 'faedah').forEach(x => s.push({ j: 'dalil', jenis: 'Faedah', judul: x.judul, ar: '', tr: x.teks, src: '', catatan }));
    });
    if (L && nb > 2) s.push({ j: 'daftar', ulang: 1, judul: LB.ulang, butir: bab.map(b => b.judul).filter(x => !/^(penutup|kesimpulan|pertanyaan|conclusion|question|الخاتمة|خاتمة|السؤال|الخلاصة)/i.test(x)).slice(0, 5) });
    s.push({ j: 'tutup', url: meta.url, sendiri: meta.sendiri && !meta.luar, terkait: terkait.slice(0, 3) });
    s.forEach(d => { d.bhs = semua.bhs; }); s.bhs = semua.bhs; s.berbab = berbab; s.bab = semua.bab.map(b => b.judul); return s;
  }

  /* materi yang diketik sendiri: "# Judul bagian", "- poin", baris Arab, paragraf */
  const aman = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function dariTeks(t) {
    let h = '', li = 0; const tutup = () => { if (li) { h += '</ul>'; li = 0; } };
    t.split(/\n/).forEach(b => { b = b.trim(); if (!b) return tutup(); if (/^#+\s*/.test(b)) { tutup(); h += '<h2>' + aman(b.replace(/^#+\s*/, '')) + '</h2>'; } else if (/^[-•*]\s+/.test(b)) { if (!li) { h += '<ul>'; li = 1; } h += '<li>' + aman(b.replace(/^[-•*]\s+/, '')) + '</li>'; } else { tutup(); h += '<p>' + aman(b) + '</p>'; } });
    tutup(); return h;
  }
  /* tempelan apa adanya (salinan laman web, WhatsApp, Word): buang menu dan tombol, kenali judul bagian, daftar, serta dalil */
  const KEPALA = /(\bmenit baca\b|waktu baca|^Penulis\s+\S.*\d|^Daftar isi\s*:|^Daftar isi\s*\[|^(Oleh|By)\s+\S.{2,60}$|min read|yang lalu\b.*\d|Send an email|^Photo of |^Nomor Fatwa\b|^Pertama kali terbit|^Siang$|^Malam$|^A\s?[−+–-]?$|^Menu$|^Cari$|^Daftar Isi$|^Skip to content|^Langsung ke konten|^Beranda\b)/i;
  const KAKI = /^(\W{0,3}\s*)?(Footnotes?\s*:?$|Catatan Kaki\s*:?$|Artikel sebelumnya|Artikel selanjutnya|Previous (post|article)|Next (post|article)|Subscribe$|\d+ Komentar$|Bacaan Terkait|Artikel Terkait|Baca Juga\b|Baca PDF|Unduh PDF|Buat PPT dari|Bagikan( artikel| ini|:|$)|Tinggalkan Balasan|Related (posts|articles)|Leave a (reply|comment)|Share this|Komentar\s*\*?$|Ikuti Media Sosial|Back to top)/i;
  const BUANG = /^(Wall?[aā]hu.?\s?a.?lam\b.{0,40}|Nomor Fatwa\b.*|Pertama kali terbit.*|Daftar Isi|Siang|Malam|A\s?[−+–-]?|Facebook|X|Twitter|Messenger|WhatsApp|Telegram|Print|Cetak|×|https?:\/\/\S+)$/i;
  const samakan = t => (t || '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
  /* judul bila penulis tidak membuatnya: pertanyaan di awal, atau kata yang paling sering dibahas */
  const UMUMNYA = new Set(('yang dan dengan untuk adalah pada dari tidak dalam kepada orang akan atau juga oleh karena bahwa sebagai agar dapat bisa harus lebih seorang seseorang hendaklah telah sudah maka jika ketika mereka kita kami dia beliau hal setiap semua para saat antara serta menjadi melakukan memiliki setelah sebelum hingga namun tetapi bukan jangan sangat banyak sebuah suatu tersebut merupakan seperti yaitu ialah lain sama saja pula ada itulah inilah dirinya hamba manusia muslim islam nabi rasulullah shallallahu alaihi wasallam rahimahullah radhiyallahu anhu berkata bersabda berfirman artinya hadis riwayat muttafaqun beberapa pertama kedua ketiga allah taala subhanahu that with this from have they them their which will when what your into than then also been were should would there about said allah prophet peace upon messenger because '
    + 'الله تعالى الذي التي الذين على إلى هذا هذه ذلك كان كانت رسول النبي قال وسلم صلى عليه عنه عنها رضي كما ولا وما فإن وقد حتى بعد قبل عند غير بين ولم كلها منها فيها به له لها هو هي وهو وهي أيضا لأن ومن وفي').split(' '));
  function pilihJudul(o, bhs, LB) {
    const a = o.find(x => x.t.length > 12 && !x.arab), t0 = a ? kalimat(a.t)[0] || '' : ''; if (/[?؟]$/.test(t0) && t0.length <= 110) return t0;
    const hit = {}, bentuk = {}; let n = 0; o.filter(x => !x.arab).forEach(x => (bhs === 'ar' ? tanpaHarakat(x.t) : x.t).split(/[^\p{L}’'‘-]+/u).forEach(w => { if (w.length < 4) return; const k = w.toLowerCase().replace(/(nya|lah|kah)$/, ''); n++; if (UMUMNYA.has(k) || UMUMNYA.has(w.toLowerCase())) return; hit[k] = (hit[k] || 0) + 1; bentuk[k] = bentuk[k] || [k, n]; }));
    const u = Object.keys(hit).sort((x, y) => hit[y] - hit[x] || bentuk[x][1] - bentuk[y][1]); if (!u.length || hit[u[0]] < 2) return t0 && t0.length <= 80 ? t0.replace(/[.]$/, '') : LB.materi;
    const k = u.slice(0, 2).filter(x => hit[x] >= 2 && hit[x] >= hit[u[0]] * .6).sort((x, y) => bentuk[x][1] - bentuk[y][1]).map(kapital); return LB.tentang + k.join(LB.dan);
  }
  /* judul yang seluruhnya huruf besar dibuat biasa */
  const KECIL = /^(dan|atau|di|ke|dari|yang|untuk|dengan|dalam|pada|atas|bagi|oleh|sebagai|terhadap|kepada|wa|al|the|of|and|in|to)$/;
  const wajar = t => /[a-z]/.test(t.replace(/\b(Lc|M\.A)\b/g, '')) || !/[A-Z]{4}/.test(t) ? t : t.toLowerCase().split(' ').map((w, i) => i && KECIL.test(w) ? w : w.replace(/(^|[-“"(‘'’])(\p{L})/gu, (m, a, b) => (a === '’' || a === '\'') && m.length > 1 ? a + b : a + b.toUpperCase())).join(' ');
  function dariTempelan(teks, judulKetik) {
    teks = teks.replace(/!?\[\[?([^\][]*)\]?\]\((?:https?:|#|mailto:)[^)\s]*\)/g, (m, a) => /^\d+$/.test(a) ? '' : a).replace(/\[\d{1,3}\]/g, '');
    const pagar = /^\s*#{1,4}\s*\S/m.test(teks); let b = teks.replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').replace(/\u00a0/g, ' ').split(/\r?\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean), judul = '', penulis = '', tanda = 0;
    /* kepala laman: semua baris sampai penanda terakhir di 45 baris pertama */
    let awal = -1; b.slice(0, 45).forEach((x, i) => { if (KEPALA.test(x) && x.length < 220) { awal = i; tanda++; } });
    if (tanda > 1) {
      const k = b.slice(0, awal + 1), foto = k.findIndex(x => /^Photo of |menit baca|min read|waktu baca|^Penulis\s|^(Oleh|By)\s/i.test(x)), hit = {}; k.forEach(x => { hit[x] = (hit[x] || 0) + 1; });
      const atas = foto > 0 ? k[foto - 1] : ''; judul = (atas.length > 14 && !KEPALA.test(atas) && k.some((x, i) => i !== foto - 1 && x.includes(atas)) ? atas : '') || k.find(x => hit[x] > 1 && x.length > 14 && !KEPALA.test(x)) || (foto > 0 && !KEPALA.test(k[foto - 1]) ? k[foto - 1] : '');
      const m = k.map(x => x.match(/^Photo of (.+?) \1/)).find(Boolean); if (m) penulis = m[1];
      const pn = k.map(x => x.match(/^Penulis\s+([^\d]+?)\s*-?\s*(?:(?:Sen|Sel|Rab|Kam|Jum|Sab|Ahd|Ahad|Min)[a-z]*,\s*)?\d/)).find(Boolean); if (!penulis && pn) penulis = pn[1].trim(); const adaDaftar = /^Daftar Isi\b/i.test(b[awal]); b = b.slice(awal + 1);
      if (adaDaftar) { let n = 0; while (n < b.length && b[n].length < 140 && b.indexOf(b[n], n + 1) > 0) n++; b = b.slice(n); }
    }
    const kaki = b.findIndex((x, i) => i > Math.min(5, b.length * .2) && x.length < 90 && KAKI.test(x)); if (kaki > 0) { if (/^(\W{0,3}\s*)?(Tinggalkan|Baca PDF|Unduh PDF|Artikel Terkait|Bacaan Terkait)/i.test(b[kaki])) tanda++; b = b.slice(0, kaki); }
    b = b.filter(x => !BUANG.test(x));
    const bhs = MIBahasa.kenali(b.join(' ')), AR = bhs === 'ar', LB = MIBahasa.ambil(bhs), dicetak = x => /^([*_~]{1,2})[^*_~].*\1$/.test(x), polos = x => x.replace(/(^|[\s(“"])[*_~]{1,2}(?=\S)/g, '$1').replace(/(\S)[*_~]{1,2}(?=$|[\s).,:;!?”"])/g, '$1');
    let o = b.map(x => { const p = x.match(/^(#{1,4})\s*(\S.*)$/), t = polos(p ? p[2] : x); return { t, pg: p ? p[1].length : 0, tebal: !pagar && dicetak(x) && t.length <= 110, arab: !AR && rasioArab(t) > .6, no: NOMOR.test(t) || /^\d{1,2}️⃣/.test(t), li: /^[-•▪◾●✅✔➡👉🔹🔸*]\uFE0F?\s*\S/u.test(t) }; });
    /* terjemah yang terbagi beberapa paragraf disatukan sampai tanda kutip penutup */
    for (let i = 0; i < o.length; i++) if (/^“/.test(o[i].t) && !o[i].arab && !/”/.test(o[i].t)) { let n = i + 1; while (n < o.length && n < i + 5 && !o[n].arab && !/”/.test(o[n].t)) n++; if (o[n] && !o[n].arab && /”/.test(o[n].t)) { o[i].t = o.slice(i, n + 1).map(x => x.t).join(' '); o.splice(i + 1, n - i); } }
    const miripAr = x => x && !x.li && x.t.length <= 80 && x.t.length > 2 && !/[.؛،,!…»”﴾)\]]$/.test(x.t) && (!/:$/.test(x.t) || (x.t.length <= 45 && !/(قال|يقول|قوله|روى|عن |منها|التالية|الآتية|يلي|وهي|هي|فهو|أهمها)/.test(tanpaHarakat(x.t)))) && !/^[«﴿“"]/.test(x.t) && !LEWATI_AR.test(tanpaHarakat(x.t));
    const berjudul = x => x && !x.arab && !x.li && !x.no && x.t.length <= 60 && /[^\s:]:$/.test(x.t) && !ANTAR.test(x.t) && x.t.replace(/:$/, '').split(/\s+/).filter(w => !KECIL.test(w)).every(w => /^[“"‘']?\p{Lu}/u.test(w));
    const mirip = x => AR ? miripAr(x) : berjudul(x) ? true : x && !x.arab && !x.li && x.t.length <= 110 && x.t.length > 2 && !/[.;,:!…”"»)]$/.test(x.t) && /^[“"‘'(]?[\p{Lu}\d]/u.test(x.t) && !SUMBER.test(x.t) && !SAPA.test(x.t);
    if (!judul && !judulKetik && o.length > 1 && !o[0].pg && !o[0].no && !/^(Pertanyaan|Jawaban|Question|السؤال)\s*:?$/i.test(o[0].t) && (mirip(o[0]) || o[0].tebal) && !(mirip(o[1]) && mirip(o[2]) && !pagar && o[1].t.length < 40)) judul = o.shift().t.replace(/\s*:$/, ''); if (!judul && !judulKetik && o.length > 1 && o[0].pg && (o[1].pg > o[0].pg || (o.filter(x => x.pg === o[0].pg).length === 1 && o.some(x => x.pg > o[0].pg)))) judul = o.shift().t;
    const J = samakan(judulKetik || judul); while (o.length && (samakan(o[0].t) === J || samakan(o[0].t) === samakan(judul))) o.shift();
    /* rangkaian bernomor: bila ada penjelasan di antara nomornya, nomornya adalah judul; bila tidak, itu daftar */
    const jd = o.map(x => pagar ? (x.pg ? 1 : 0) : (mirip(x) || (x.tebal && !x.arab)) ? 1 : 0), dasar = Math.min(9, ...o.filter(x => x.pg).map(x => x.pg));
    o.forEach((x, i) => { if (!jd[i]) return; const n = o[i + 1]; if (pagar) { x.sub = 'H'; return; } if (x.no) { let k = i, isi = 0; for (let q = i - 1; q >= 0 && q > i - 40 && !(jd[q] && !o[q].no); q--) if (o[q].no && jd[q]) { if (q < k - 1) isi = 1; k = q; } k = i; for (let q = i + 1; q < o.length && q < i + 40 && !(jd[q] && !o[q].no); q++) if (o[q].no && jd[q]) { if (q > k + 1) isi = 1; k = q; } x.sub = n && !n.no && (isi || k === i && !(o[i - 1] && o[i - 1].no)) ? 'H' : 'L'; } else x.sub = n ? 'H' : 'P'; });
    /* tiga baris pendek atau lebih yang berurutan adalah daftar, bukan judul */
    for (let i = 0; i < o.length;) { let n = i; while (!pagar && n < o.length && o[n].sub === 'H' && !o[n].no) n++; if (n - i > 2) for (let q = i; q < n; q++) o[q].sub = 'L'; i = Math.max(n, i + 1); }
    /* daftar faedah, syarat, dan semisalnya yang nomornya hilang saat disalin: empat paragraf atau lebih di bawah judulnya */
    if (!pagar) o.forEach((x, i) => { if (x.sub !== 'H' || !/\b(faedah|faidah|pelajaran|hikmah|syarat|rukun|adab|sunn?ah-sunn?ah|manfaat|kesimpulan|lessons|benefits)\b|فوائد|الفوائد|شروط|آداب/i.test(x.t)) return; let n = i + 1; while (n < o.length && !o[n].sub && !o[n].arab && !o[n].li && !o[n].no && o[n].t.length < 420 && !/:$/.test(o[n].t) && !/^[“"]/.test(o[n].t)) n++; if (n - i > 4 && (!o[n] || o[n].sub === 'H')) for (let q = i + 1; q < n; q++) o[q].li = true; });
    const induk = o.filter(x => x.sub === 'H' && !x.no).length, tJ = o.findIndex(x => /^(Jawaban?|Answer|الجواب|الإجابة)\s*:?$/i.test(x.t)); let h = '', li = 0, ada = 0;
    const tutup = () => { if (li) { h += '</ul>'; li = 0; } }, butir = t => { if (!li) { h += '<ul>'; li = 1; } h += '<li>' + aman(t) + '</li>'; };
    o.forEach((x, i) => {
      if (i === tJ) { tutup(); if (!(o[i + 1] && o[i + 1].sub === 'H')) { h += '<h2>' + LB.jawab + '</h2>'; } ada = 1; return; }
      if (x.sub === 'H') { tutup(); const g = pagar ? (x.pg > dasar ? 'h3' : 'h2') : x.no && induk > 1 ? 'h3' : 'h2'; h += '<' + g + '>' + aman(x.t.replace(NOMOR, '').replace(/\s*:$/, '')) + '</' + g + '>'; ada = 1; return; }
      if (!ada && (induk || tJ > 0 || o.some(q => q.sub === 'H'))) { h += '<h2>' + (tJ > i ? LB.tanya : LB.muka) + '</h2>'; ada = 1; }
      if (x.li) return butir(x.t.replace(/^[-•▪◾●✅✔➡👉🔹🔸*]\uFE0F?\s*/u, ''));
      if (x.sub === 'L') return butir(x.t.replace(NOMOR, ''));
      tutup(); h += '<p>' + aman(x.no && /:$/.test(x.t) ? x.t.replace(NOMOR, '') : x.t) + '</p>';
    });
    tutup(); const pilihan = judulKetik || judul ? '' : pilihJudul(o, bhs, LB); return { judul: wajar(judulKetik || judul) || pilihan, dipilihkan: !!pilihan, asli: judul, html: h, penulis, situs: tanda > 1, bhs };
  }
  return { susun, bagian, kalimat, dariTeks, dariTempelan };
})();


/* Model Pembuat Poster Markaz Inayah: 36 desain x 10 warna, semua digambar dengan kode. Tanpa gambar unduhan, tanpa makhluk bernyawa. */
window.MIPosterModel = (function () {
  const TAU = Math.PI * 2;
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), cm = (a, b, k) => { const x = hx(a), y = hx(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); }, al = (c, k) => 'rgba(' + hx(c).join() + ',' + k + ')';
  /* t tua, s sedang, m muda, a aksen di latar gelap, b aksen di latar terang */
  const W = { zamrud: ['Zamrud', '#0b3d31', '#0c7257', '#f3f7ee', '#eac978', '#9a6f16'], tosca: ['Tosca', '#0b3a49', '#1490a8', '#e9f6f8', '#ffd98a', '#0f7488'], biru: ['Biru malam', '#0c1a42', '#2f4f9a', '#eef2fb', '#f0d083', '#2f55a8'], ungu: ['Ungu', '#2c1c48', '#6a4aa6', '#f4effb', '#f2cf8d', '#7046b0'], marun: ['Marun', '#4a0f1e', '#8d2740', '#fcf1ee', '#f0c777', '#a12e47'], mawar: ['Mawar', '#6c2340', '#c0678a', '#fdeff3', '#ffdccb', '#a8476a'], cokelat: ['Cokelat', '#3c2412', '#8a5a2b', '#faf2e5', '#f1c98a', '#8f5313'], terakota: ['Terakota', '#5a2413', '#c0593a', '#fdf1ea', '#ffd9a0', '#a8431d'], zaitun: ['Zaitun', '#2e3617', '#6f7d3a', '#f6f5e6', '#e8d48b', '#656b1e'], hitam: ['Hitam emas', '#151515', '#454545', '#f6f4ef', '#e5c476', '#866620'] };
  const P = {}; Object.keys(W).forEach(k => { const [n, t, s, m, a, b] = W[k]; P[k] = { n, t, s, m, a, b }; });

  const grad = (g, W, H, c, x) => { const q = g.createLinearGradient(0, 0, W * (x === undefined ? .35 : x), H); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const isi = (g, W, H, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
  const sinar = (g, W, H, x, y, r, c, k) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, al(c, k)); q.addColorStop(1, al(c, 0)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const bintang = (g, x, y, r, n, d, p) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n + (p || 0), q = i % 2 ? r * d : r; g.lineTo(x + q * Math.sin(a), y - q * Math.cos(a)); } g.closePath(); };
  const pola = (g, W, H, c, s) => { g.strokeStyle = c; g.lineWidth = 2; for (let y = 0, b = 0; y < H + s; y += s / 2, b++) for (let x = b % 2 ? s / 2 : 0; x < W + s; x += s) { bintang(g, x, y, s * .34, 8, .72); g.stroke(); } };
  const bingkai = (g, W, H, m, c, l) => { g.strokeStyle = c; g.lineWidth = l; g.strokeRect(m, m, W - m * 2, H - m * 2); };
  const sudut = (g, W, H, m, c) => { g.fillStyle = c; [[m, m], [W - m, m], [m, H - m], [W - m, H - m]].forEach(p => { bintang(g, p[0], p[1], 26, 8, .7); g.fill(); }); };
  const mihrab = (g, x, y, w, h) => { const c = x + w / 2, b = Math.min(w * .42, h * .3); g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + b); g.bezierCurveTo(x, y + b * .45, c - w * .16, y + b * .3, c, y); g.bezierCurveTo(c + w * .16, y + b * .3, x + w, y + b * .45, x + w, y + b); g.lineTo(x + w, y + h); g.closePath(); };
  const bulat = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const bayang = (g, c, b, y) => { g.shadowColor = c; const k = g.getTransform().a; g.shadowBlur = b * k; g.shadowOffsetY = (y || 0) * k; }, tanpa = g => { g.shadowColor = 'transparent'; g.shadowBlur = g.shadowOffsetY = 0; };
  const bukit = (g, W, H, y, t, c, f, n) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) g.lineTo(x, y - Math.sin(x / W * (n || 5) + f) * t - Math.sin(x / W * 11 + f * 2) * t * .3); g.lineTo(W, H); g.fill(); };
  const gunung = (g, W, H, y, t, c, s) => { let r = acak(s); g.fillStyle = c; g.beginPath(); g.moveTo(0, H); g.lineTo(0, y); for (let x = 0, k = 0; x < W + 60; k++) { x += 45 + r() * 70; g.lineTo(x, y - (k % 2 ? t * (.15 + r() * .3) : t * (.55 + r() * .6))); } g.lineTo(W + 80, H); g.fill(); };
  const masjid = (g, W, H, c, u) => { g.save(); g.translate(W / 2, H); g.scale(u || 1, u || 1); g.fillStyle = c; const d = -70, L = W / 2 / (u || 1); g.fillRect(-L, d, L * 2, 72);
    const kubah = (x, r, t) => { g.beginPath(); g.moveTo(x - r, d + 1); g.lineTo(x - r, d - t); g.bezierCurveTo(x - r * 1.18, d - t - r * .75, x - r * .3, d - t - r * 1.05, x, d - t - r * 1.55); g.bezierCurveTo(x + r * .3, d - t - r * 1.05, x + r * 1.18, d - t - r * .75, x + r, d - t); g.lineTo(x + r, d + 1); g.fill(); g.fillRect(x - 2, d - t - r * 1.55 - 26, 4, 28); };
    const menara = (x, t) => { g.fillRect(x - 11, d - t, 22, t + 1); g.fillRect(x - 17, d - t * .72, 34, 8); g.beginPath(); g.moveTo(x - 14, d - t); g.lineTo(x, d - t - 46); g.lineTo(x + 14, d - t); g.fill(); };
    kubah(0, 92, 44); kubah(-173, 46, 26); kubah(173, 46, 26); menara(-324, 190); menara(324, 190); g.restore(); };
  const daun = (g, x, y, p, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = g.fillStyle = c; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(p * .12, -p * .5, 0, -p); g.stroke();
    for (let i = 1; i < 9; i++) [-1, 1].forEach(s => { const q = p * i / 9, l = p * .27 * (1.15 - i / 11); g.save(); g.translate(p * .05 * Math.sin(i / 9 * 3), -q); g.rotate(s * .95); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .34, -l * .5, 0, -l); g.quadraticCurveTo(-l * .34, -l * .5, 0, 0); g.fill(); g.restore(); }); g.restore(); };
  const kurma = (g, x, y, t, c, miring) => { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = c; g.lineCap = 'round'; g.lineWidth = t * .045; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(miring * .3, -t * .5, miring, -t); g.stroke(); g.translate(miring, -t);
    [-2.75, -2.2, -1.75, -1.25, -.75, -.3, .25, 3.0].forEach((a, i) => { const l = t * (i > 5 ? .36 : .44), ex = Math.cos(a) * l, ey = Math.sin(a) * l * .7 + l * .3; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(ex * .5, ey - l * .55, ex, ey); g.quadraticCurveTo(ex * .55, ey - l * .28, 0, 0); g.fill(); }); g.restore(); };
  const lentera = (g, x, l, u, c, api) => { g.save(); g.translate(x, 0); g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l); g.stroke(); g.translate(0, l); g.scale(u, u); sinar(g, 0, 0, 0, 0, 1, api, 0); const q = g.createRadialGradient(0, 78, 0, 0, 78, 120); q.addColorStop(0, al(api, .5)); q.addColorStop(1, al(api, 0)); g.fillStyle = q; g.fillRect(-130, -50, 260, 260); g.fillStyle = c; g.beginPath(); g.moveTo(-30, 30); g.quadraticCurveTo(-24, 6, 0, 0); g.quadraticCurveTo(24, 6, 30, 30); g.fill(); g.fillRect(-36, 30, 72, 9); g.beginPath(); g.moveTo(-30, 39); g.lineTo(-40, 78); g.lineTo(-26, 122); g.lineTo(26, 122); g.lineTo(40, 78); g.lineTo(30, 39); g.closePath(); g.fillStyle = al(api, .85); g.fill(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); g.beginPath(); g.moveTo(0, 39); g.lineTo(0, 122); g.moveTo(-40, 78); g.lineTo(40, 78); g.stroke(); g.fillStyle = c; g.fillRect(-32, 122, 64, 10); g.beginPath(); g.moveTo(-14, 132); g.lineTo(0, 156); g.lineTo(14, 132); g.fill(); g.restore(); };
  const bulan = (g, W, H, x, y, r, c) => { g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(x + r * .4, y - r * .3, r * .93, 0, TAU, true); g.clip(); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); };
  const acak = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const taburan = (g, W, H, n, c, s, y) => { const r = acak(s); for (let i = 0; i < n; i++) { g.fillStyle = al(c, .2 + r() * .6); g.beginPath(); g.arc(r() * W, r() * H * (y || .8), 1 + r() * 2.4, 0, TAU); g.fill(); } };
  let bintik; const serat = (g, W, H, k) => { if (!bintik) { bintik = document.createElement('canvas'); bintik.width = bintik.height = 220; const q = bintik.getContext('2d'), d = q.createImageData(220, 220), r = acak(11); for (let i = 0; i < d.data.length; i += 4) { const v = r() > .5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 60; } q.putImageData(d, 0, 0); } g.save(); g.globalAlpha = k; g.fillStyle = g.createPattern(bintik, 'repeat'); g.fillRect(0, 0, W, H); g.restore(); };
  const sobek = (g, x, y, w, h, s) => { const r = acak(s), n = 46; g.beginPath(); for (let i = 0; i <= n; i++) g.lineTo(x + w * i / n, y + (r() - .5) * 16); for (let i = 1; i <= 8; i++) g.lineTo(x + w + (r() - .5) * 5, y + h * i / 8); for (let i = n; i >= 0; i--) g.lineTo(x + w * i / n, y + h + (r() - .5) * 26); g.closePath(); };
  const selotip = (g, x, y, w, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(-w / 2, -24); g.lineTo(w / 2, -24); for (let i = 0; i < 5; i++) g.lineTo(w / 2 + (i % 2 ? 0 : 8), -24 + 48 * (i + 1) / 5); g.lineTo(-w / 2, 24); for (let i = 0; i < 5; i++) g.lineTo(-w / 2 - (i % 2 ? 0 : 8), 24 - 48 * (i + 1) / 5); g.fill(); g.restore(); };

  const R = (l, u, d) => (W, H, a, b) => ({ x: l, y: a + (u || 0), w: W - l * 2, h: H - a - b - (u || 0) - (d || 0) });
  const G = { isi: 'gelap' }, L = { isi: 'terang' }, K = { isi: 'terang', tepi: 'gelap' };
  const kartu = (g, x, y, w, h, r, c) => { bayang(g, 'rgba(0,0,0,.32)', 46, 18); bulat(g, x, y, w, h, r); g.fillStyle = c; g.fill(); tanpa(g); };
  const M = [
    /* klasik */
    { id: 'emas', nama: 'Bingkai Emas', k: 'klasik', w: 'zamrud', ...G, ruang: R(104), bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .6), p.s]); pola(g, W, H, al(p.a, .1), 216); bingkai(g, W, H, 34, al(p.a, .75), 3); sudut(g, W, H, 34, p.a); } },
    { id: 'krem', nama: 'Bingkai Klasik', k: 'klasik', w: 'zamrud', ...L, ruang: R(112), bg(g, W, H, a, b, p) { grad(g, W, H, [cm('#fffaf0', p.m, .35), cm('#f3e8cf', p.m, .45)]); pola(g, W, H, al(p.b, .08), 180); bingkai(g, W, H, 34, p.b, 5); bingkai(g, W, H, 50, p.b, 1.5); sudut(g, W, H, 42, p.t); } },
    { id: 'mihrab', nama: 'Mihrab', k: 'klasik', w: 'zamrud', ...K, tengah: 1, ruang: (W, H, a, b) => { const t = (H - a - b) * .15; return { x: 150, y: a + t, w: W - 300, h: H - a - b - t - 34 }; }, bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .7)]); pola(g, W, H, al(p.a, .14), 150); mihrab(g, 68, a - 10, W - 136, H - a - b + 14); g.fillStyle = p.a; g.fill(); mihrab(g, 80, a + 8, W - 160, H - a - b - 16); g.fillStyle = cm('#fffcf5', p.m, .4); g.fill(); } },
    { id: 'gerbang', nama: 'Gerbang', k: 'klasik', w: 'biru', ...G, tengah: 1, ruang: (W, H, a, b) => { const t = (H - a - b) * .15; return { x: 164, y: a + t, w: W - 328, h: H - a - b - t - 20 }; }, bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.t, p.s, .45), p.t]); [0, 1, 2].forEach(i => { mihrab(g, 40 + i * 34, a - 28 + i * 30, W - 80 - i * 68, H - a - b + 180); g.fillStyle = [cm(p.t, p.s, .3), cm(p.t, p.s, .16), cm(p.t, '#000000', .18)][i]; g.fill(); g.strokeStyle = al(p.a, .35 + i * .28); g.lineWidth = 3; g.stroke(); }); } },
    { id: 'zellij', nama: 'Pita Zellij', k: 'klasik', w: 'marun', ...G, sela: 126, ruang: R(150), bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .5), p.t]); [0, W - 84].forEach(x => { g.save(); g.beginPath(); g.rect(x, 0, 84, H); g.clip(); g.fillStyle = cm(p.t, '#000000', .3); g.fillRect(x, 0, 84, H); for (let y = 0; y < H + 84; y += 84) { bintang(g, x + 42, y, 40, 8, .68); g.fillStyle = cm(p.a, p.s, .15); g.fill(); bintang(g, x + 42, y, 20, 8, .68, Math.PI / 8); g.fillStyle = p.s; g.fill(); } g.restore(); g.fillStyle = p.a; g.fillRect(x ? x - 5 : 84, 0, 5, H); }); } },
    { id: 'rozet', nama: 'Rozet Agung', k: 'klasik', w: 'hitam', ...G, ruang: R(110), bg(g, W, H, a, b, p) { isi(g, W, H, p.t); sinar(g, W, H, W / 2, H / 2, W * .8, p.s, .75); const y = H / 2; for (let i = 0; i < 9; i++) { g.strokeStyle = al(p.a, .3 - i * .024); g.lineWidth = 2.5; bintang(g, W / 2, y, 110 + i * 78, 16, .8, i * .1); g.stroke(); } bingkai(g, W, H, 30, al(p.a, .5), 2); } },
    { id: 'mushaf', nama: 'Tepi Mushaf', k: 'klasik', w: 'tosca', ...L, ruang: R(146, 38, 48), sela: 136, turun: 44, naik: 58, bg(g, W, H, a, b, p) { isi(g, W, H, p.t); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.rect(92, 92, W - 184, H - 184); g.clip('evenodd'); for (let y = 46; y < H; y += (H - 92) / Math.round((H - 92) / 74)) for (let x = 46; x < W; x += (W - 92) / Math.round((W - 92) / 74)) { bintang(g, x, y, 34, 8, .62); g.fillStyle = p.a; g.fill(); bintang(g, x, y, 20, 8, .62); g.fillStyle = p.s; g.fill(); g.fillStyle = p.m; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); } g.restore(); g.fillStyle = cm('#fffcf4', p.m, .4); g.fillRect(88, 88, W - 176, H - 176); g.strokeStyle = p.a; g.lineWidth = 8; g.strokeRect(88, 88, W - 176, H - 176); g.strokeStyle = p.s; g.lineWidth = 2; g.strokeRect(104, 104, W - 208, H - 208); } },
    { id: 'kubah', nama: 'Kubah', k: 'klasik', w: 'ungu', ...K, tengah: 1, ruang: (W, H, a, b) => { const t = (H - a - b) * .2; return { x: 128, y: a + t, w: W - 256, h: H - a - b - t - 26 }; }, bg(g, W, H, a, b, p) { grad(g, W, H, [p.s, p.t], 0); pola(g, W, H, al('#ffffff', .06), 170); const y = a + 34, c = W / 2, x = 72, w = W - 144, k = (H - a - b) * .27; bayang(g, 'rgba(0,0,0,.3)', 40, 12); g.beginPath(); g.moveTo(x, H - b); g.lineTo(x, y + k); g.bezierCurveTo(x - 30, y + k * .5, c - 150, y + k * .34, c, y); g.bezierCurveTo(c + 150, y + k * .34, x + w + 30, y + k * .5, x + w, y + k); g.lineTo(x + w, H - b); g.closePath(); g.fillStyle = cm('#fffdf8', p.m, .5); g.fill(); tanpa(g); g.fillStyle = p.a; g.fillRect(c - 3, y - 34, 6, 40); g.beginPath(); g.arc(c, y - 34, 11, 0, TAU); g.fill(); g.fillRect(x, H - b - 14, w, 14); } },
    { id: 'lentera', nama: 'Lentera', k: 'klasik', w: 'biru', ...G, ruang: (W, H, a, b) => ({ x: 110, y: a + 40, w: W - 220, h: H - a - b - 40 }), bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .55), p.t], 0); taburan(g, W, H, 46, p.a, 5, .6); const u = H > 1700 ? 1.35 : 1; lentera(g, 74, 128 * u, .78 * u, p.a, '#ffd98a'); lentera(g, 188, 24 * u, .56 * u, p.a, '#ffd98a'); lentera(g, W - 74, 128 * u, .78 * u, p.a, '#ffd98a'); lentera(g, W - 188, 24 * u, .56 * u, p.a, '#ffd98a'); bukit(g, W, H, H - 30, 12, cm(p.t, '#000000', .35), 1); }, sela: 262 },
    { id: 'bintang', nama: 'Bintang Delapan', k: 'klasik', w: 'tosca', ...G, ruang: R(104), bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .4), p.s]); g.lineWidth = 2; for (let i = 1; i < 9; i++) { g.strokeStyle = 'rgba(255,255,255,' + (.17 - i * .015) + ')'; bintang(g, W, H, i * 95, 8, .78); g.stroke(); bintang(g, 0, 0, i * 80, 8, .78); g.stroke(); } g.fillStyle = p.a; g.fillRect(0, H - 12, W, 12); } },
    /* alam */
    { id: 'malam', nama: 'Malam Berbintang', k: 'alam', w: 'biru', ...G, selaKanan: 232, ruang: R(104, 0, 200), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.t, '#000000', .25), cm(p.t, p.s, .4), p.s]); taburan(g, W, H, 90, '#fff4d6', 7); bulan(g, W, H, W - 142, 196, 60, p.a); masjid(g, W, H, cm(p.t, '#000000', .5)); } },
    { id: 'fajar', nama: 'Fajar', k: 'alam', w: 'terakota', ...L, ruang: R(104, 0, 110), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, ['#fef3e0', cm(p.m, p.s, .14), cm(p.m, p.s, .42)]); sinar(g, W, H, W / 2, H * .86, W * .6, '#fff8d6', .95); bukit(g, W, H, H - 175, 22, cm(p.m, p.s, .72), 0); bukit(g, W, H, H - 130, 24, p.s, 2); bukit(g, W, H, H - 84, 16, p.t, 4); } },
    { id: 'gurun', nama: 'Gurun', k: 'alam', w: 'cokelat', ...L, ruang: R(104, 0, 90), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, [cm('#fdf6e6', p.m, .5), cm(p.m, p.a, .4)]); g.fillStyle = al(p.a, .28); g.beginPath(); g.arc(W * .8, H - 215, 105, 0, TAU); g.fill(); bukit(g, W, H, H - 160, 34, cm(p.m, p.s, .4), 1); bukit(g, W, H, H - 105, 30, cm(p.m, p.s, .75), 3.2); bukit(g, W, H, H - 62, 14, p.s, 5); } },
    { id: 'kurma', nama: 'Kebun Kurma', k: 'alam', w: 'terakota', ...G, ruang: R(110, 0, 215), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .75), cm(p.s, p.a, .55)], 0); g.fillStyle = al(p.a, .75); g.beginPath(); g.arc(W * .5, H - 140, 105, 0, TAU); g.fill(); const c = cm(p.t, '#000000', .45); bukit(g, W, H, H - 96, 10, c, 2); kurma(g, 110, H - 80, 215, c, 24); kurma(g, 238, H - 80, 140, c, -14); kurma(g, W - 110, H - 80, 200, c, -26); kurma(g, W - 240, H - 80, 130, c, 12); } },
    { id: 'gunung', nama: 'Pegunungan', k: 'alam', w: 'tosca', ...L, ruang: R(104, 0, 185), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, ['#ffffff', p.m, cm(p.m, p.s, .3)], 0); [[215, 110, .22, 5], [172, 95, .42, 9], [130, 80, .7, 17], [92, 45, 1, 23]].forEach(([y, t, k, s]) => gunung(g, W, H, H - y, t, k === 1 ? p.t : cm(p.m, p.s, k), s)); } },
    { id: 'laut', nama: 'Ombak', k: 'alam', w: 'biru', ...L, ruang: R(104, 0, 120), kakiGelap: 1, bg(g, W, H, a, b, p) { grad(g, W, H, ['#ffffff', p.m], 0); g.fillStyle = al(p.a, .32); g.beginPath(); g.arc(W - 60, 70, 210, 0, TAU); g.fill(); [[210, .2, 0], [165, .42, 1.6], [120, .72, 3.1], [74, 1, 4.6]].forEach(([y, k, f]) => bukit(g, W, H, H - y, 20, k === 1 ? p.t : cm(p.m, p.s, k), f, 12)); } },
    { id: 'hujan', nama: 'Hujan Rahmat', k: 'alam', w: 'tosca', ...G, ruang: R(108), bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.t, p.s, .5), p.t], 0); const r = acak(31); g.lineCap = 'round'; for (let i = 0; i < 130; i++) { const x = r() * W * 1.2, y = r() * H, l = 26 + r() * 60; g.strokeStyle = 'rgba(255,255,255,' + (.05 + r() * .15) + ')'; g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * .28, y + l); g.stroke(); } g.lineWidth = 2; for (let i = 0; i < 9; i++) { const x = r() * W, y = H - 10 - r() * 60, q = 26 + r() * 46; g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(x, y, q, q * .2, 0, 0, TAU); g.stroke(); } } },
    { id: 'daun', nama: 'Daun Lembut', k: 'alam', w: 'mawar', ...L, ruang: R(118), bg(g, W, H, a, b, p) { grad(g, W, H, ['#fffaf7', p.m, cm(p.m, p.s, .16)]); daun(g, W + 10, 20, 430, -2.35, al(p.b, .26)); daun(g, W - 170, -30, 300, -2.9, 'rgba(120,150,120,.3)'); daun(g, -10, H - 10, 430, .8, al(p.b, .14)); daun(g, 190, H + 20, 300, .25, 'rgba(120,150,120,.16)'); bingkai(g, W, H, 40, al(p.b, .5), 2); } },
    { id: 'kebun', nama: 'Kebun Malam', k: 'alam', w: 'zaitun', ...G, ruang: R(120), bg(g, W, H, a, b, p) { isi(g, W, H, p.t); sinar(g, W, H, W / 2, H / 2, W * .75, p.s, .6); const c = cm(p.t, p.s, .75); [[-20, 60, 380, 2.2], [150, -40, 330, 2.9], [W + 20, 60, 380, -2.2], [W - 150, -40, 330, -2.9], [-20, H - 40, 400, .95], [170, H + 40, 330, .2], [W + 20, H - 40, 400, -.95], [W - 170, H + 40, 330, -.2]].forEach((d, i) => daun(g, d[0], d[1], d[2], d[3], al(i % 2 ? p.a : c, i % 2 ? .16 : .5))); } },
    /* kertas */
    { id: 'sobek', nama: 'Kertas Sobek', k: 'kertas', w: 'zamrud', ...K, ruang: R(130, 50, 34), bg(g, W, H, a, b, p) { grad(g, W, H, [p.s, p.t]); serat(g, W, H, .22); const c = cm('#fffdf7', p.m, .35); g.save(); g.translate(W / 2, H / 2); g.rotate(-.014); g.translate(-W / 2, -H / 2); bayang(g, 'rgba(0,0,0,.4)', 40, 16); sobek(g, 62, a - 4, W - 124, H - a - b + 8, 3); g.fillStyle = cm(c, '#cfc3a8', .4); g.fill(); tanpa(g); sobek(g, 68, a + 4, W - 136, H - a - b - 8, 8); g.fillStyle = c; g.fill(); g.clip(); serat(g, W, H, .12); g.restore(); selotip(g, W / 2, a, 210, -.05, al(p.a, .82)); } },
    { id: 'catatan', nama: 'Buku Catatan', k: 'kertas', w: 'biru', huruf: 'tangan', ...L, ruang: (W, H, a, b) => ({ x: 190, y: a, w: W - 280, h: H - a - b }), sela: 180, bg(g, W, H, a, b, p) { isi(g, W, H, cm('#fffef9', p.m, .3)); g.strokeStyle = al(p.s, .22); g.lineWidth = 2; for (let y = 90; y < H; y += 56) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.fillStyle = 'rgba(214,72,72,.55)'; g.fillRect(142, 0, 3, H); for (let y = 90; y < H; y += 112) { g.fillStyle = '#d9dcd8'; g.beginPath(); g.arc(66, y, 21, 0, TAU); g.fill(); g.fillStyle = '#f7f7f4'; g.beginPath(); g.arc(68, y + 3, 18, 0, TAU); g.fill(); } serat(g, W, H, .08); } },
    { id: 'memo', nama: 'Catatan HP', k: 'kertas', w: 'hitam', rata: 'kiri', ...L, ruang: (W, H, a, b) => ({ x: 96, y: a + 70, w: W - 192, h: H - a - b - 70 }), bg(g, W, H, a, b, p) { isi(g, W, H, '#fdfcf8'); g.fillStyle = p.b; g.font = '600 34px Poppins,sans-serif'; g.textAlign = 'left'; g.fillText('‹  Catatan', 88, a + 34); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(W - 150 + i * 24, a + 24, 6, 0, TAU); g.fill(); } g.fillStyle = 'rgba(0,0,0,.09)'; g.fillRect(0, a + 62, W, 2); g.fillRect(0, H - b + 8, W, 2); } },
    { id: 'selotip', nama: 'Kartu Tempel', k: 'kertas', w: 'terakota', ...K, ruang: R(140, 50, 50), bg(g, W, H, a, b, p) { isi(g, W, H, cm(p.s, p.t, .25)); g.fillStyle = al(p.m, .1); for (let y = 20; y < H; y += 44) for (let x = 20; x < W; x += 44) { g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); } g.save(); g.translate(W / 2, H / 2); g.rotate(.022); g.translate(-W / 2, -H / 2); kartu(g, 86, a + 12, W - 172, H - a - b - 24, 10, cm('#ffffff', p.m, .4)); g.restore(); selotip(g, 128, a + 30, 170, -.7, al(p.a, .85)); selotip(g, W - 128, H - b - 24, 170, -.7, al(p.a, .85)); } },
    { id: 'kraft', nama: 'Kertas Kraft', k: 'kertas', w: 'cokelat', ...L, ruang: R(128), bg(g, W, H, a, b, p) { isi(g, W, H, cm('#dfc39a', p.m, .42)); serat(g, W, H, .34); g.setLineDash([22, 16]); bingkai(g, W, H, 46, al(p.t, .65), 4); g.setLineDash([]); bingkai(g, W, H, 66, al(p.t, .3), 1.5); } },
    { id: 'kotak', nama: 'Kertas Kotak', k: 'kertas', w: 'zamrud', ...L, ruang: R(110), bg(g, W, H, a, b, p) { isi(g, W, H, '#fffef9'); g.strokeStyle = al(p.s, .16); g.lineWidth = 1.5; for (let x = 0; x <= W; x += 45) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H; y += 45) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.save(); g.translate(W, 0); g.fillStyle = p.s; g.beginPath(); g.moveTo(-150, 0); g.lineTo(0, 150); g.lineTo(0, 0); g.fill(); g.fillStyle = p.a; g.beginPath(); g.moveTo(-150, 0); g.lineTo(-132, 132); g.lineTo(0, 150); g.fill(); g.restore(); g.fillStyle = p.s; g.fillRect(0, H - 18, W, 18); }, selaKanan: 190 },
    { id: 'surat', nama: 'Sampul Surat', k: 'kertas', w: 'marun', ...L, ruang: R(120), bg(g, W, H, a, b, p) { g.save(); isi(g, W, H, '#fffdf7'); for (let i = -H; i < W + H; i += 116) { [[0, p.s], [58, cm(p.t, p.a, .2)]].forEach(([o, c], j) => { g.fillStyle = j ? cm('#315a8c', p.t, .3) : c; g.beginPath(); g.moveTo(i + o, 0); g.lineTo(i + o + 36, 0); g.lineTo(i + o + 36 - H, H); g.lineTo(i + o - H, H); g.fill(); }); } g.fillStyle = cm('#fffdf7', p.m, .35); g.fillRect(36, 36, W - 72, H - 72); g.translate(36, 36); serat(g, W - 72, H - 72, .12); g.restore(); g.strokeStyle = al(p.b, .2); g.lineWidth = 3; g.beginPath(); g.arc(W - 150, H - 170, 78, 0, TAU); g.stroke(); g.beginPath(); g.arc(W - 150, H - 170, 62, 0, TAU); g.stroke(); bintang(g, W - 150, H - 170, 40, 8, .7); g.stroke(); } },
    { id: 'tempelan', nama: 'Memo Tempel', k: 'kertas', w: 'zaitun', huruf: 'tangan', ...L, tepi: 'gelap', ruang: R(150, 74, 56), bg(g, W, H, a, b, p) { isi(g, W, H, p.t); serat(g, W, H, .2); const c = cm(p.a, '#ffffff', .4); g.save(); g.translate(W / 2, H / 2); g.rotate(-.02); g.translate(-W / 2, -H / 2); bayang(g, 'rgba(0,0,0,.42)', 44, 22); g.beginPath(); g.moveTo(92, a + 14); g.lineTo(W - 92, a + 14); g.lineTo(W - 92, H - b - 76); g.quadraticCurveTo(W - 104, H - b - 30, W - 162, H - b - 16); g.lineTo(92, H - b - 16); g.closePath(); const q = g.createLinearGradient(0, a, 0, H - b); q.addColorStop(0, cm(c, '#ffffff', .25)); q.addColorStop(1, c); g.fillStyle = q; g.fill(); tanpa(g); g.fillStyle = cm(c, p.t, .22); g.beginPath(); g.moveTo(W - 92, H - b - 76); g.quadraticCurveTo(W - 150, H - b - 70, W - 162, H - b - 16); g.quadraticCurveTo(W - 104, H - b - 30, W - 92, H - b - 76); g.fill(); g.restore(); g.fillStyle = '#c94b3b'; bayang(g, 'rgba(0,0,0,.4)', 14, 8); g.beginPath(); g.arc(W / 2, a + 26, 20, 0, TAU); g.fill(); tanpa(g); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(W / 2 - 6, a + 19, 6, 0, TAU); g.fill(); } },
    /* modern */
    { id: 'bersih', nama: 'Bersih', k: 'modern', w: 'zamrud', rata: 'kiri', ...L, ruang: R(104), bg(g, W, H, a, b, p) { isi(g, W, H, '#ffffff'); g.fillStyle = cm(p.m, p.s, .1); g.beginPath(); g.arc(W, 0, 330, 0, TAU); g.fill(); g.fillStyle = p.s; g.fillRect(0, 0, 26, H); g.fillStyle = p.a; g.fillRect(26, 0, 8, H); } },
    { id: 'gradasi', nama: 'Gradasi Halus', k: 'modern', w: 'ungu', ...G, ruang: R(104), bg(g, W, H, a, b, p) { isi(g, W, H, p.t); sinar(g, W, H, W * .1, H * .05, W * .95, p.s, .95); sinar(g, W, H, W * 1.02, H * .32, W * .7, cm(p.s, '#d8567a', .45), .75); sinar(g, W, H, W * .85, H, W * .9, cm(p.s, p.a, .35), .65); sinar(g, W, H, 0, H * .95, W * .7, p.t, .9); serat(g, W, H, .3); } },
    { id: 'kaca', nama: 'Kartu Kaca', k: 'modern', w: 'biru', ...G, ruang: R(136, 30, 30), bg(g, W, H, a, b, p) { grad(g, W, H, [p.t, cm(p.t, p.s, .6)]); [[W * .12, H * .2, 230, p.s], [W * .95, H * .36, 260, cm(p.s, p.a, .5)], [W * .2, H * .86, 280, cm(p.s, '#3cc0b0', .4)]].forEach(([x, y, r, c]) => { const q = g.createLinearGradient(x - r, y - r, x + r, y + r); q.addColorStop(0, cm(c, '#ffffff', .15)); q.addColorStop(1, al(c, .35)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }); bulat(g, 72, a + 2, W - 144, H - a - b - 4, 44); g.fillStyle = al(p.t, .62); g.fill(); g.fillStyle = 'rgba(255,255,255,.08)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.42)'; g.lineWidth = 2.5; g.stroke(); } },
    { id: 'blok', nama: 'Blok Warna', k: 'modern', w: 'terakota', ...L, rata: 'kiri', ruang: R(104, 20, 60), kakiGelap: 1, bg(g, W, H, a, b, p) { isi(g, W, H, cm('#fffaf3', p.m, .6)); g.fillStyle = p.s; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H - 60); g.lineTo(W, H - 190); g.lineTo(W, H); g.fill(); g.fillStyle = p.t; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H - 128); g.lineTo(W, H - 40); g.lineTo(W, H); g.fill(); g.fillStyle = p.a; g.beginPath(); g.moveTo(W, 0); g.lineTo(W, 260); g.lineTo(W - 260, 0); g.fill(); g.fillStyle = p.s; g.beginPath(); g.moveTo(W, 0); g.lineTo(W, 150); g.lineTo(W - 150, 0); g.fill(); }, selaKanan: 280 },
    { id: 'tebal', nama: 'Tegas', k: 'modern', w: 'hitam', huruf: 'tegas', rata: 'kiri', ...G, ruang: R(88), bg(g, W, H, a, b, p) { isi(g, W, H, p.t); g.fillStyle = p.a; g.fillRect(88, a - 26, 150, 14); g.fillStyle = al(p.a, .08); g.font = '700 900px Georgia,serif'; g.textAlign = 'right'; g.fillText('”', W + 20, H + 330); } },
    { id: 'majalah', nama: 'Majalah', k: 'modern', w: 'hitam', huruf: 'elegan', ...L, ruang: R(110), bg(g, W, H, a, b, p) { isi(g, W, H, cm('#fbf9f4', p.m, .4)); g.fillStyle = p.t; [[a - 18, 5], [a - 8, 1.5], [H - b + 14, 1.5], [H - b + 22, 5]].forEach(([y, t]) => g.fillRect(88, y, W - 176, t)); } },
    { id: 'bentuk', nama: 'Bentuk Ceria', k: 'modern', w: 'mawar', ...L, ruang: R(110), bg(g, W, H, a, b, p) { isi(g, W, H, cm('#fffaf5', p.m, .7)); g.fillStyle = al(p.s, .85); g.beginPath(); g.arc(-10, 60, 190, 0, TAU); g.fill(); g.fillStyle = al(p.a, .9); g.beginPath(); g.arc(W + 30, H - 40, 240, 0, TAU); g.fill(); g.fillStyle = al(p.s, .3); bintang(g, W - 90, 210, 92, 8, .75); g.fill(); g.fillStyle = al(p.b, .22); g.beginPath(); g.arc(80, H - 70, 120, Math.PI, 0); g.fill(); g.fillStyle = al(p.b, .5); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(W - 250 + i * 26, 70 + j * 26, 4.5, 0, TAU); g.fill(); } }, sela: 210, selaKanan: 280 },
    { id: 'pesan', nama: 'Gelembung Pesan', k: 'modern', w: 'tosca', ...K, ruang: R(150, 26, 70), bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.s, '#ffffff', .12), p.t]); g.fillStyle = 'rgba(255,255,255,.07)'; const r = acak(19); for (let i = 0; i < 26; i++) { bintang(g, r() * W, r() * H, 14 + r() * 26, 8, .7); g.fill(); } bayang(g, 'rgba(0,0,0,.3)', 36, 14); g.beginPath(); g.moveTo(170, H - b - 70); g.lineTo(150, H - b + 4); g.lineTo(290, H - b - 60); g.fillStyle = '#ffffff'; g.fill(); kartu(g, 78, a, W - 156, H - a - b - 46, 60, '#ffffff'); } },
    { id: 'cahaya', nama: 'Cahaya', k: 'modern', w: 'zamrud', ...G, ruang: R(110), bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.t, p.s, .5), p.t, cm(p.t, '#000000', .35)], 0); g.save(); g.translate(W / 2, -90); for (let i = -7; i <= 7; i++) { g.save(); g.rotate(i * .15); const q = g.createLinearGradient(0, 0, 0, H * 1.05); q.addColorStop(0, al(p.a, .24)); q.addColorStop(1, al(p.a, 0)); g.fillStyle = q; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.lineTo(62, H * 1.2); g.lineTo(-62, H * 1.2); g.fill(); g.restore(); } g.restore(); taburan(g, W, H, 60, p.a, 13, 1); } },
    { id: 'buku', nama: 'Sampul Buku', k: 'modern', w: 'marun', huruf: 'klasik', ...G, sela: 150, ruang: (W, H, a, b) => ({ x: 176, y: a, w: W - 270, h: H - a - b }), bg(g, W, H, a, b, p) { grad(g, W, H, [cm(p.t, p.s, .4), p.t]); serat(g, W, H, .2); const q = g.createLinearGradient(0, 0, 100, 0); q.addColorStop(0, 'rgba(0,0,0,.45)'); q.addColorStop(.6, 'rgba(255,255,255,.1)'); q.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = q; g.fillRect(0, 0, 100, H); g.strokeStyle = al(p.a, .85); g.lineWidth = 4; g.strokeRect(134, 44, W - 182, H - 88); g.lineWidth = 1.5; g.strokeRect(148, 58, W - 210, H - 116); [[134, 44], [W - 48, 44], [134, H - 44], [W - 48, H - 44]].forEach(c => { bintang(g, c[0], c[1], 22, 8, .7); g.fillStyle = p.a; g.fill(); }); } }
  ];
  const warna = (m, p) => { const G1 = m.isi === 'gelap', T1 = (m.tepi || m.isi) === 'gelap'; return { ink: G1 ? '#fdf9ef' : cm(p.t, '#3a3a3a', .35), jd: G1 ? '#ffffff' : p.t, ak: G1 ? p.a : p.b, ar: G1 ? '#ffffff' : p.t, logo: T1 ? 'light' : 'color', kepala: T1 ? p.a : p.b, kaki: T1 || m.kakiGelap ? p.a : p.b, no: G1 ? p.t : '#ffffff' }; };
  return { M, P, warna, bintang, mihrab, grad, al, cm, R, KAT: [['semua', 'Semua'], ['klasik', 'Klasik'], ['alam', 'Alam'], ['kertas', 'Kertas'], ['modern', 'Modern'], ['foto', 'Foto dan latar']] };
})();

/* Hiasan poster: ikon garis buatan sendiri dan emoji bawaan perangkat. Hanya benda dan alam, tanpa makhluk bernyawa. */
window.MIHias = (function () {
  const I = {
    masjid: ['Masjid', 'M8 56h48M14 56V38h36v18M18 38c0-9 8-12 14-18 6 6 14 9 14 18M32 20v-7M27 56V48a5 5 0 0 1 10 0v8M6 56V26l3-5 3 5v30M52 56V26l3-5 3 5v30', 'masjid jamaah azan mihrab'],
    kabah: ['Ka’bah', 'M10 20l22-9 22 9v28l-22 9-22-9zM10 20l22 9 22-9M32 29v28M10 28l22 9 22-9M42 45v-7l6-2.5v7z', 'kabah haji umrah makkah tawaf ihram kiblat arafah'],
    bulan: ['Bulan sabit', 'M42 47A21 21 0 1 1 36 12a17 17 0 1 0 6 35zM49 15l2.2 5.3 5.3 2.2-5.3 2.2L49 30l-2.2-5.3-5.3-2.2 5.3-2.2z', 'puasa ramadan bulan malam sahur berbuka syawal'],
    bintang: ['Bintang', 'M32 8l6 10 11-3-3 11 10 6-10 6 3 11-11-3-6 10-6-10-11 3 3-11-10-6 10-6-3-11 11 3zM32 24a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', 'takwa iman tauhid'],
    mushaf: ['Mushaf', 'M32 18c-6-5-15-6-24-5v33c9-1 18 0 24 5 6-5 15-6 24-5V13c-9-1-18 0-24 5zM32 18v33M14 22c5 0 9 .5 12 2.5M14 30c5 0 9 .5 12 2.5M14 38c5 0 9 .5 12 2.5M50 22c-5 0-9 .5-12 2.5M50 30c-5 0-9 .5-12 2.5M50 38c-5 0-9 .5-12 2.5', 'quran alquran membaca bacaan wahyu kitab diturunkan ayat'],
    rehal: ['Rehal', 'M32 20c-6-4-13-5-20-4v18c7-1 14 0 20 4 6-4 13-5 20-4V16c-7-1-14 0-20 4zM32 20v18M14 56l34-20M50 56L16 36M10 56h10M44 56h10', 'tilawah tadabur hafalan'],
    lentera: ['Lentera', 'M32 6v6M26 12h12l4 9H22zM22 21l-3 24 5 7h16l5-7-3-24M19 45h26M27 52l-2 6h14l-2-6M32 28c4 5 5 7 5 10a5 5 0 0 1-10 0c0-3 1-5 5-10z', 'cahaya petunjuk hidayah'],
    tasbih: ['Tasbih', 'M24.7 45.6h.1M18.6 41.4h.1M14.4 35.3h.1M13.0 28.0h.1M14.4 20.7h.1M18.6 14.6h.1M24.7 10.4h.1M32.0 9.0h.1M39.3 10.4h.1M45.4 14.6h.1M49.6 20.7h.1M51.0 28.0h.1M49.6 35.3h.1M45.4 41.4h.1M39.3 45.6h.1M32 45v6M28 60l4-9 4 9zM30 47h4', 'zikir tasbih mengingat subhanallah mahasuci pujian istigfar'],
    kurma: ['Pohon kurma', 'M33 58c-2-12-2-22 1-34M34 24C28 15 19 14 11 19c9-1 16 1 23 5M34 24c-10-1-17 5-19 14 5-7 11-11 19-14M34 24c0-9 7-14 17-13-8 2-13 6-17 13M34 24c9-3 17 1 20 9-6-5-12-8-20-9M34 24c7 3 11 9 10 17-2-7-5-12-10-17M20 58h26', 'kurma sahur berbuka madinah'],
    daun: ['Daun', 'M12 52C10 28 24 12 53 11c1 28-14 42-34 38M12 56c5-14 15-25 29-33M24 39V26M32 31V20M27 36h14', 'alam hidup tumbuh baik'],
    bunga: ['Bunga', 'M32 26a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM32 26a7 7 0 1 0 12-8M32 26a7 7 0 1 0 8 11M32 26a7 7 0 1 1-8 11M32 26a7 7 0 1 1-12-8M32 40v18M32 52c6 0 11-3 13-9-7 0-12 3-13 9zM32 55c-6 0-11-3-13-9 7 0 12 3 13 9z', 'muslimah istri menikah kasih'],
    hujan: ['Hujan', 'M18 38a10 10 0 0 1 0-20 14 14 0 0 1 27-1 10.5 10.5 0 0 1 1 21zM20 46l-3 7M32 46l-3 7M44 46l-3 7', 'hujan awan angin rahmat'],
    matahari: ['Matahari', 'M32 21a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5', 'pagi duha dhuha subuh matahari siang'],
    gunung: ['Gunung', 'M4 52l18-30 9 14 7-10 22 26zM16 32l6 5 5-6M46 16a5 5 0 1 0 0 .1', 'sabar musibah ujian kesulitan kemudahan'],
    ombak: ['Laut', 'M6 26c5 0 5-6 10.5-6S22 26 27 26s5-6 10.5-6S43 26 48 26s5-6 10-6M6 38c5 0 5-6 10.5-6S22 38 27 38s5-6 10.5-6S43 38 48 38s5-6 10-6M6 50c5 0 5-6 10.5-6S22 50 27 50s5-6 10.5-6S43 50 48 50s5-6 10-6', 'laut safar perjalanan kapal'],
    hati: ['Hati', 'M32 54C16 42 8 33 8 23c0-8 6-13 12-13 5 0 9 3 12 8 3-5 7-8 12-8 6 0 12 5 12 13 0 10-8 19-24 31z', 'hati cinta mencintai kasih sayang ikhlas tenteram ibu bapak orang tua'],
    timbangan: ['Timbangan', 'M32 9v44M20 55h24M14 17h36M14 17L6 37h16zM50 17l-8 20h16zM6 37a8 8 0 0 0 16 0M42 37a8 8 0 0 0 16 0', 'adil timbangan mizan hukum amal'],
    pena: ['Pena', 'M12 52l4-14L42 12a6 6 0 0 1 10 10L26 48zM16 38l10 10M38 16l10 10M12 52l6-6', 'ilmu belajar menulis niat amal'],
    buku: ['Kitab', 'M14 12h30a6 6 0 0 1 6 6v36H20a6 6 0 0 1-6-6zM14 48a6 6 0 0 1 6-6h30M24 22h16M24 30h16', 'ilmu agama memahamkan sunnah kitab hadis'],
    lampu: ['Lampu', 'M24 44c0-6-8-9-8-20a16 16 0 0 1 32 0c0 11-8 14-8 20zM25 50h14M27 56h10M32 44V30M27 26l5 4 5-4', 'faedah nasihat hikmah'],
    tetes: ['Air wudu', 'M32 8c10 13 16 20 16 29a16 16 0 0 1-32 0c0-9 6-16 16-29zM24 38a8 8 0 0 0 8 8', 'wudu mandi suci bersuci air'],
    jam: ['Jam', 'M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48zM32 18v14l9 6', 'waktu masa umur hari esok'],
    kalender: ['Kalender', 'M10 14h44v40H10zM10 26h44M21 8v11M43 8v11M20 35h5M30 35h5M40 35h5M20 45h5M30 45h5', 'kajian jadwal hari jumat'],
    mikrofon: ['Mikrofon', 'M32 8a8 8 0 0 0-8 8v14a8 8 0 0 0 16 0V16a8 8 0 0 0-8-8zM16 29a16 16 0 0 0 32 0M32 45v11M22 56h20', 'kajian ceramah menyeru dakwah khotbah khutbah'],
    hadiah: ['Hadiah', 'M10 24h44v11H10zM14 35h36v20H14zM32 24v31M32 24c-4-12-17-12-16-5 0 4 7 5 16 5zM32 24c4-12 17-12 16-5 0 4-7 5-16 5z', 'idulfitri idul raya kurban berkurbanlah gembira'],
    koin: ['Sedekah', 'M32 34a15 7 0 1 0 0-14 15 7 0 0 0 0 14zM17 27v9c0 4 7 7 15 7s15-3 15-7v-9M17 36v10c0 4 7 7 15 7s15-3 15-7V36', 'sedekah infak zakat menafkahkan harta'],
    rumah: ['Rumah', 'M8 32L32 11l24 21M14 28v27h36V28M27 55V40h10v15', 'rumah keluarga tetangga anak'],
    kunci: ['Kunci', 'M22 24a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM31 28L53 10M46 16l6 7M40 21l5 6M22 36h.1', 'surga doa rezeki kunci'],
    jabat: ['Dua cincin', 'M24 24a15 15 0 1 0 0 30 15 15 0 0 0 0-30zM40 24a15 15 0 1 1-7 28M40 24a15 15 0 0 0-7 2M20 14l4-5h6l3 5-6.5 7z', 'menikah pernikahan nikah pasangan'],
    payung: ['Payung', 'M8 34a24 24 0 0 1 48 0c-4-4-9-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0-3-4-8-4-12 0zM32 10V6M32 34v18a5 5 0 0 1-10 0', 'berlindung perlindungan']
  };
  const E = ['🕌', '🕋', '📖', '📿', '🌙', '⭐', '✨', '🌟', '🕯️', '🏮', '💡', '☀️', '🌅', '🌄', '⛅', '🌧️', '☔', '🌈', '⛰️', '🏜️', '🌊', '💧', '🌴', '🌿', '🍃', '🌱', '🌾', '🌸', '🌹', '🌷', '🌻', '💐', '🤍', '💚', '💛', '❤️', '📚', '📝', '✏️', '🎙️', '📅', '⏰', '📍', '📢', '🎁', '🏠', '💍', '🔑', '⚖️', '🧭', '🥛', '🍇', '🍯', '💎'];
  /* pasangan emoji untuk pilihan "sesuai isi" */
  const PAS = { masjid: '🕌', kabah: '🕋', bulan: '🌙', bintang: '⭐', mushaf: '📖', rehal: '📖', lentera: '🏮', tasbih: '📿', kurma: '🌴', daun: '🌿', bunga: '🌸', hujan: '🌧️', matahari: '☀️', gunung: '⛰️', ombak: '🌊', hati: '🤍', timbangan: '⚖️', pena: '📝', buku: '📚', lampu: '💡', tetes: '💧', jam: '⏰', kalender: '📅', mikrofon: '🎙️', hadiah: '🎁', koin: '💚', rumah: '🏠', kunci: '🔑', jabat: '💍', payung: '☔' };
  const kata = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'‘`]/g, '').replace(/shalat|sholat/g, 'salat').replace(/ramadhan/g, 'ramadan').split(/[^a-z]+/);
  function tema(p) {
    if (p._ikon) return p._ikon;
    const w = kata(p.j === 'kajian' ? p.judul : [p.judul, p.teks, p.tr, p.butir, p.sub].join(' ')); let b = 0, k = '';
    Object.keys(I).forEach(i => { const d = I[i][2].split(' '); let n = 0; w.forEach(x => { if (x.length > 3 && d.some(y => x === y || (y.length > 4 && x.startsWith(y)))) n++; }); if (n > b) { b = n; k = i; } });
    return k || (p.j === 'kajian' ? 'mikrofon' : /^QS/.test(p.src || '') ? 'mushaf' : 'bintang');
  }
  const jl = {};
  function ikon(g, k, x, y, s, c, tebal) { if (!I[k]) return; g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 64, s / 64); g.strokeStyle = c; g.lineWidth = tebal || 2.6; g.lineCap = g.lineJoin = 'round'; if (k === 'tasbih') g.lineWidth *= 2.1; g.stroke(jl[k] || (jl[k] = new Path2D(I[k][1]))); g.restore(); }
  function emoji(g, e, x, y, s) { g.save(); g.font = s * .8 + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillStyle = '#000'; g.fillText(e, x, y + s * .04); g.restore(); }
  /* h = {jenis:'ikon'|'emoji', isi:'oto'|kunci} */
  function taruh(g, h, p, x, y, s, c, tebal) { const t = h.isi === 'oto' ? tema(p) : h.isi; if (h.jenis === 'ikon') ikon(g, t, x, y, s, c, tebal); else emoji(g, h.isi === 'oto' ? PAS[t] : t, x, y, s); }
  const TITIK = [[.09, .2, .8], [.91, .235, .7], [.13, .42, .6], [.9, .47, .9], [.07, .63, .85], [.93, .7, .65], [.14, .83, .75], [.86, .87, .8], [.5, .15, .6], [.33, .9, .55], [.66, .93, .6]];
  function latar(g, h, p, W, H, c) {
    g.save();
    if (h.letak === 'besar') { g.globalAlpha = h.jenis === 'ikon' ? .13 : .16; taruh(g, h, p, W / 2, H / 2, W * .74, c, 1.5); }
    else TITIK.forEach(([a, b, u], i) => { g.save(); g.globalAlpha = h.jenis === 'ikon' ? .3 : .42; g.translate(a * W, b * H); g.rotate((i % 2 ? 1 : -1) * (.12 + i % 3 * .08)); taruh(g, h, p, 0, 0, 96 * u, c, 2.4); g.restore(); });
    g.restore();
  }
  return { I, E, taruh, latar, tema, ikon };
})();

/* Latar siap pakai: lukisan pemandangan dari kode, ditambah kumpulan latar milik Markaz Inayah yang sudah ada di situs. */
window.MILatar = (function () {
  const acak = s => () => (s = (s * 16807) % 2147483647) / 2147483647, W = 1080, H = 1920;
  const langit = (g, c) => { const q = g.createLinearGradient(0, 0, 0, H); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const pijar = (g, x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c + Math.round(a * 255).toString(16).padStart(2, '0')); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const punggung = (g, y, t, c, s, kasar) => { const r = acak(s), n = [r() * 6, r() * 6, r() * 6]; g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 4) g.lineTo(x, y - t * (Math.sin(x / 260 + n[0]) * .55 + Math.sin(x / 97 + n[1]) * .28 * kasar + Math.sin(x / 31 + n[2]) * .09 * kasar + (r() - .5) * .02 * kasar)); g.lineTo(W, H); g.fill(); };
  const butir = (g, k) => { const c = document.createElement('canvas'); c.width = c.height = 256; const d = c.getContext('2d'), m = d.createImageData(256, 256), r = acak(77); for (let i = 0; i < m.data.length; i += 4) { m.data[i] = m.data[i + 1] = m.data[i + 2] = r() * 255; m.data[i + 3] = k; } d.putImageData(m, 0, 0); g.fillStyle = g.createPattern(c, 'repeat'); g.fillRect(0, 0, W, H); };
  const awan = (g, n, y0, y1, c, s) => { const r = acak(s); for (let i = 0; i < n; i++) { const x = r() * W, y = y0 + r() * (y1 - y0), u = 120 + r() * 260; for (let k = 0; k < 9; k++) { const a = x + (r() - .5) * u * 2.2, b = y + (r() - .5) * u * .3, z = u * (.25 + r() * .35), q = g.createRadialGradient(a, b, 0, a, b, z); q.addColorStop(0, c + '38'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(a - z, b - z, z * 2, z * 2); } } };
  const taburBintang = (g, n, y1, s) => { const r = acak(s); for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(255,255,255,' + (.25 + r() * .7) + ')'; const u = r() < .06 ? 3.4 : .8 + r() * 1.5; g.beginPath(); g.arc(r() * W, r() * y1, u, 0, 7); g.fill(); } };
  const L = {
    fajar: ['Fajar', g => { langit(g, ['#26406b', '#7d7fa6', '#f0b48f', '#ffd9a8']); pijar(g, 540, 1010, 620, '#fff1c9', .9); awan(g, 9, 420, 900, '#ffd7c2', 5); punggung(g, 1060, 90, '#8f86a6', 11, 1); punggung(g, 1170, 110, '#625f86', 23, 1); punggung(g, 1330, 120, '#3b3f63', 31, 1); punggung(g, 1540, 110, '#1d2440', 47, 1); }],
    malam: ['Malam berbintang', g => { langit(g, ['#050b22', '#0d1c48', '#23407a', '#48639a']); taburBintang(g, 520, 1250, 9); pijar(g, 760, 480, 420, '#cfe0ff', .35); g.fillStyle = '#fdf6df'; g.beginPath(); g.arc(760, 480, 92, .75, 5.2); g.arc(800, 455, 80, 4.95, 1.05, true); g.fill(); punggung(g, 1330, 100, '#14244e', 13, 1); punggung(g, 1520, 120, '#091433', 29, 1); }],
    gurun: ['Gurun senja', g => { langit(g, ['#5d3156', '#c9694f', '#f6b267', '#ffe1a0']); pijar(g, 540, 900, 520, '#fff0b8', .95); g.fillStyle = '#fff4cf'; g.beginPath(); g.arc(540, 900, 86, 0, 7); g.fill(); punggung(g, 1040, 70, '#d98a4c', 7, .15); punggung(g, 1190, 100, '#b9653a', 19, .12); punggung(g, 1400, 130, '#8a402b', 37, .1); punggung(g, 1660, 110, '#5a2620', 53, .1); }],
    laut: ['Laut tenang', g => { langit(g, ['#8fc7e6', '#cfe9f3', '#f8efd9', '#f8efd9']); pijar(g, 540, 820, 560, '#ffffff', .8); awan(g, 10, 200, 760, '#ffffff', 41); const q = g.createLinearGradient(0, 940, 0, H); q.addColorStop(0, '#7fc3d0'); q.addColorStop(.35, '#2f93ab'); q.addColorStop(1, '#0a4c68'); g.fillStyle = q; g.fillRect(0, 940, W, H); const r = acak(3); for (let i = 0; i < 900; i++) { const y = 945 + Math.pow(r(), 1.7) * 960, k = (y - 930) / 960, x = 540 + (r() - .5) * W * (.35 + k * 1.3); g.fillStyle = 'rgba(255,255,255,' + (.08 + r() * .3) * (1 - k * .55) + ')'; g.beginPath(); g.ellipse(x, y, 8 + k * 60 * r(), .8 + k * 2.6, 0, 0, 7); g.fill(); } }],
    kabut: ['Hutan berkabut', g => { langit(g, ['#dbe8e2', '#bcd3c9', '#8db0a2', '#53796b']); const r = acak(61); [[980, 150, '#a9c4b9'], [1140, 210, '#7ea395'], [1340, 290, '#4b7566'], [1600, 380, '#234a3e']].forEach(([y, t, c], n) => { punggung(g, y + 30, 40, c, 71 + n, .6); g.fillStyle = c; for (let x = -40; x < W + 60; x += t * .2) { const h = t * (.6 + r() * .6), b = y + 70 + r() * 30, a = x + r() * 30; g.beginPath(); g.moveTo(a, b - h); for (let k = 1; k < 7; k++) { g.lineTo(a + h * .035 * k + 5, b - h + h * k / 7); g.lineTo(a + h * .018 * k, b - h + h * k / 7); } g.lineTo(a + 4, b + 60); g.lineTo(a - 4, b + 60); for (let k = 6; k > 0; k--) { g.lineTo(a - h * .018 * k, b - h + h * k / 7); g.lineTo(a - h * .035 * k - 5, b - h + h * k / 7); } g.fill(); } const q = g.createLinearGradient(0, y - 40, 0, y + 260); q.addColorStop(0, 'rgba(230,240,235,0)'); q.addColorStop(1, 'rgba(230,240,235,.45)'); g.fillStyle = q; if (n < 3) g.fillRect(0, y - 40, W, 300); }); }],
    awan: ['Langit cerah', g => { langit(g, ['#2f7fc1', '#6fb4e0', '#bfe0f1', '#eef7fb']); pijar(g, 300, 380, 520, '#ffffff', .55); awan(g, 26, 700, 1700, '#ffffff', 17); awan(g, 26, 1100, 1900, '#ffffff', 27); }],
    cahaya: ['Cahaya lampu', g => { langit(g, ['#1a1208', '#3a2410', '#5a3614', '#1c1208']); const r = acak(83); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, u = 20 + r() * 95, c = ['#ffcf7a', '#ffb14d', '#ffe6b0', '#e8893a'][i % 4]; g.globalAlpha = .1 + r() * .3; g.fillStyle = c; g.beginPath(); g.arc(x, y, u, 0, 7); g.fill(); g.globalAlpha *= .7; g.strokeStyle = '#fff3d6'; g.lineWidth = 2; g.stroke(); } g.globalAlpha = 1; pijar(g, 540, 900, 800, '#ffcf7a', .25); }],
    padang: ['Padang hijau', g => { langit(g, ['#7cbfe3', '#cfe8ee', '#f7f1d5', '#f7f1d5']); pijar(g, 800, 700, 520, '#fff6cf', .9); awan(g, 9, 250, 700, '#ffffff', 97); punggung(g, 1000, 60, '#a9c98f', 5, .2); punggung(g, 1130, 80, '#7bb06a', 15, .15); punggung(g, 1320, 90, '#4c8d4d', 25, .12); punggung(g, 1560, 90, '#256238', 35, .1); }]
  };
  const D = '/wp-content/uploads/2026/12/markaz-sampul-', F = [['alam-feminin', ['Pantai', 'Pegunungan', 'Mawar', 'Daun emas', 'Dedaunan', 'Gurun', 'Senja ungu', 'Lengkung bunga', 'Ombak']], ['perpustakaan-ruang', ['Perpustakaan', 'Meja belajar', 'Ruang baca', 'Taman', 'Pelataran masjid', 'Lorong malam', 'Sudut jendela', 'Relung putih', 'Lampu baca']]];
  const jadi = {}, lembar = {};
  const muat = f => lembar[f] || (lembar[f] = new Promise((y, n) => { const i = new Image(); i.onload = () => y(i); i.onerror = () => { delete lembar[f]; n(new Error('latar')); }; i.src = D + f + '.webp'; }));
  async function ambil(k) {
    if (jadi[k]) return jadi[k]; const c = document.createElement('canvas'), g = c.getContext('2d');
    if (L[k]) { c.width = W; c.height = H; g.save(); L[k][1](g); g.restore(); butir(g, 12); }
    else { const [f, n] = k.split('#'), i = await muat(f), w = i.naturalWidth / 3, h = i.naturalHeight / 3, x = n % 3, y = Math.floor(n / 3); c.width = 1080; c.height = Math.round(1080 * (h - 8) / (w - 8)); g.imageSmoothingQuality = 'high'; g.drawImage(i, x * w + 4, y * h + 4, w - 8, h - 8, 0, 0, c.width, c.height); butir(g, 9); }
    return jadi[k] = c;
  }
  return { ambil, daftar: [...Object.keys(L).map(k => [k, L[k][0]]), ...F.flatMap(([f, n]) => n.map((x, i) => [f + '#' + i, x]))], lukis: Object.keys(L) };
})();

/* Pencari ayat dan hadis. Ayat dan terjemahnya dari QuranEnc (Mujamma' Raja Fahd); hadis dari Maktabah Hadis Markaz Inayah. Teks tidak diubah. */
window.MIDalil = (function () {
  const NID = 'Al-Fatihah|Al-Baqarah|Ali ‘Imran|An-Nisa’|Al-Ma’idah|Al-An‘am|Al-A‘raf|Al-Anfal|At-Taubah|Yunus|Hud|Yusuf|Ar-Ra‘d|Ibrahim|Al-Hijr|An-Nahl|Al-Isra’|Al-Kahf|Maryam|Taha|Al-Anbiya’|Al-Hajj|Al-Mu’minun|An-Nur|Al-Furqan|Asy-Syu‘ara’|An-Naml|Al-Qasas|Al-‘Ankabut|Ar-Rum|Luqman|As-Sajdah|Al-Ahzab|Saba’|Fatir|Yasin|As-Saffat|Sad|Az-Zumar|Gafir|Fussilat|Asy-Syura|Az-Zukhruf|Ad-Dukhan|Al-Jasiyah|Al-Ahqaf|Muhammad|Al-Fath|Al-Hujurat|Qaf|Az-Zariyat|At-Tur|An-Najm|Al-Qamar|Ar-Rahman|Al-Waqi‘ah|Al-Hadid|Al-Mujadalah|Al-Hasyr|Al-Mumtahanah|As-Saff|Al-Jumu‘ah|Al-Munafiqun|At-Tagabun|At-Talaq|At-Tahrim|Al-Mulk|Al-Qalam|Al-Haqqah|Al-Ma‘arij|Nuh|Al-Jinn|Al-Muzzammil|Al-Muddassir|Al-Qiyamah|Al-Insan|Al-Mursalat|An-Naba’|An-Nazi‘at|‘Abasa|At-Takwir|Al-Infitar|Al-Mutaffifin|Al-Insyiqaq|Al-Buruj|At-Tariq|Al-A‘la|Al-Gasyiyah|Al-Fajr|Al-Balad|Asy-Syams|Al-Lail|Ad-Duha|Asy-Syarh|At-Tin|Al-‘Alaq|Al-Qadr|Al-Bayyinah|Az-Zalzalah|Al-‘Adiyat|Al-Qari‘ah|At-Takasur|Al-‘Asr|Al-Humazah|Al-Fil|Quraisy|Al-Ma‘un|Al-Kausar|Al-Kafirun|An-Nasr|Al-Lahab|Al-Ikhlas|Al-Falaq|An-Nas'.split('|'), NAR = 'الفاتحة|البقرة|آل عمران|النساء|المائدة|الأنعام|الأعراف|الأنفال|التوبة|يونس|هود|يوسف|الرعد|إبراهيم|الحجر|النحل|الإسراء|الكهف|مريم|طه|الأنبياء|الحج|المؤمنون|النور|الفرقان|الشعراء|النمل|القصص|العنكبوت|الروم|لقمان|السجدة|الأحزاب|سبإ|فاطر|يس|الصافات|ص|الزمر|غافر|فصلت|الشورى|الزخرف|الدخان|الجاثية|الأحقاف|محمد|الفتح|الحجرات|ق|الذاريات|الطور|النجم|القمر|الرحمن|الواقعة|الحديد|المجادلة|الحشر|الممتحنة|الصف|الجمعة|المنافقون|التغابن|الطلاق|التحريم|الملك|القلم|الحاقة|المعارج|نوح|الجن|المزمل|المدثر|القيامة|الانسان|المرسلات|النبإ|النازعات|عبس|التكوير|الإنفطار|المطففين|الإنشقاق|البروج|الطارق|الأعلى|الغاشية|الفجر|البلد|الشمس|الليل|الضحى|الشرح|التين|العلق|القدر|البينة|الزلزلة|العاديات|القارعة|التكاثر|العصر|الهمزة|الفيل|قريش|الماعون|الكوثر|الكافرون|النصر|المسد|الإخلاص|الفلق|الناس'.split('|'), JML = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  const ASAL = 'https://cdn.jsdelivr.net/gh/markazinayah-hue/maktabah-hadis-pembaca@1c11619942e3d3fdf4e4ac9c866495d2a9ea1687/data/', QE = 'https://quranenc.com/api/v1/translation/aya/indonesian_complex/', INDEKS = 'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ind-indonesianislam.min.json';
  /* koleksi: nama rujukan, nama Arab, kitab pertama tiap berkas */
  const K = { bukhari: ['HR. Bukhari', 'صحيح البخاري', [1, 9, 17, 25, 33, 41, 49, 57, 65, 73, 81, 89, 97]], muslim: ['HR. Muslim', 'صحيح مسلم', [0, 9, 17, 25, 33, 41, 49]], abudawud: ['HR. Abu Dawud', 'سنن أبي داود', [1, 9, 17, 25, 33, 41]], tirmidhi: ['HR. Tirmidzi', 'سنن الترمذي', [1, 9, 17, 25, 33, 41, 49]], nasai: ['HR. An-Nasa’i', 'سنن النسائي', [1, 9, 17, 25, 33, 41, 49]], ibnmajah: ['HR. Ibnu Majah', 'سنن ابن ماجه', [0, 8, 16, 24, 32]],
    arbain: ['Al-Arba‘in An-Nawawiyyah', 'الأربعون النووية', [0], 1], umdah: ['‘Umdatul Ahkam', 'عمدة الأحكام', [0, 8, 16], 1], bulugh: ['Bulughul Maram', 'بلوغ المرام', [0, 8, 16], 1] };
  const POLA = [['bukhari', /^(hr\.?\s*|sahih\s*|shahih\s*)*(al-?\s*)?bu[kh]+ari/], ['muslim', /^(hr\.?\s*|sahih\s*|shahih\s*)*muslim/], ['abudawud', /^(hr\.?\s*|sunan\s*)*abu\s*da(w|u|wu)d/], ['tirmidhi', /^(hr\.?\s*|sunan\s*)*(at-?\s*)?t[iu]rmi[dz]+h?i/], ['nasai', /^(hr\.?\s*|sunan\s*)*(an-?\s*)?nasa.?i/], ['ibnmajah', /^(hr\.?\s*|sunan\s*)*ibnu?\s*majah/], ['arbain', /^(al-?\s*)?arba.?in/], ['umdah', /^.?umdat?/], ['bulugh', /^bulugh?ul|^bulugh/]];
  const simpan = {}, tunggu = ms => new Promise(y => setTimeout(y, ms));
  async function sekali(u) { for (let i = 0; ; i++) { try { const r = await fetch(u, { credentials: 'omit' }); if (r.status === 404) throw Object.assign(new Error('tidak ada'), { tetap: 1 }); if (!r.ok) throw new Error(r.status); return await r.json(); } catch (e) { if (e.tetap || i > 1) throw e; await tunggu(700 * (i + 1)); } } }
  const ambil = u => simpan[u] || (simpan[u] = sekali(u).catch(e => { delete simpan[u]; throw e; }));
  const rapi = t => String(t || '').replace(/\s+/g, ' ').trim();
  /* ejaan disamakan supaya "sholat, shalat, salat" atau "ramadhan, ramadan" sama-sama ketemu */
  const samakan = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'‘`ʻʼ]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/sh/g, 's').replace(/sy/g, 's').replace(/dh/g, 'd').replace(/dz/g, 'z').replace(/th/g, 't').replace(/kh/g, 'k').replace(/gh/g, 'g').replace(/q/g, 'k').replace(/([a-z])\1/g, '$1').replace(/\bsolat/g, 'salat').replace(/taubat/g, 'tobat').replace(/s[ho]+da[kc]oh?|sodakoh|sadakah/g, 'sedekah').replace(/\bakhirat/g, 'akirat').replace(/barang siapa/g, 'barangsiapa').trim();
  const HR = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, polos = t => String(t || '').replace(HR, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ﷺ/g, ' صلي الله عليه وسلم ').replace(/[^\u0621-\u064A]+/g, ' ').trim();

  /* ---------- ayat ---------- */
  async function ayat(s, a, b) {
    b = Math.min(b || a, JML[s - 1]); if (!(s > 0 && 115 > s && a > 0 && JML[s - 1] >= a) || a > b) return null; b = Math.min(b, a + 6);
    const l = await Promise.all(Array.from({ length: b - a + 1 }, (_, i) => ambil(QE + s + '/' + (a + i)).then(r => r.result)));
    const bersih = t => rapi(t.replace(/\s*\[\d+\]/g, '').replace(/[۞۩]/g, '')), banyak = l.length > 1, ang = n => String(n).replace(/\d/g, d => String.fromCharCode(0x660 + +d));
    const no = banyak ? a + '-' + b : String(a);
    return { j: 'dalil', label: 'Allah Ta‘ala berfirman', labelAr: 'قَالَ اللَّهُ تَعَالَى', ar: l.map(x => bersih(x.arabic_text) + (banyak ? ' ﴿' + ang(x.aya) + '﴾' : '')).join(' '), tr: l.map(x => (banyak ? '(' + x.aya + ') ' : '') + bersih(x.translation)).join(' '), src: 'QS. ' + NID[s - 1] + ': ' + no, srcAr: 'سورة ' + NAR[s - 1] + ': ' + (banyak ? ang(a) + '-' + ang(b) : ang(a)) };
  }
  /* "Al-Baqarah 153", "2:153", "surah yasin ayat 1-5", "ayat kursi" */
  const KS = NID.map(n => samakan(n).replace(/ /g, '')), LAIN = { fatihah: 1, alfatiha: 1, bakarah: 2, imran: 3, baraah: 9, lukman: 31, yasin: 36, yaasiin: 36, mukmin: 40, waqiah: 56, wakiah: 56, tabaraka: 67, insirah: 94, alinsirah: 94, alamnasrah: 94, ikhlas: 112, iklas: 112, masad: 111, dahr: 76, isra: 17, kahfi: 18, alkahfi: 18, kahf: 18, thaha: 20, toha: 20, ar: 0 };
  function rujukAyat(q) {
    if (/ayat\s*kursi/i.test(q)) return [2, 255]; const m = q.trim().match(/^(?:qs\.?|q\.s\.?|surah|surat)?\s*(.*?)[\s:,]*(?:ayat)?[\s:,]*(\d+)\s*(?:(?:-|–|sampai)\s*(\d+))?$/i); if (!m) return null;
    let s = 0, t = m[1].replace(/\bayat\b/i, '').trim(); if (/^\d+\s*:?$/.test(t)) s = parseInt(t, 10); else { const k = samakan(t).replace(/ /g, ''); if (3 > k.length && !['sad', 'hud', 'nuh', 'kaf'].includes(k)) return null; s = KS.indexOf(k) + 1 || LAIN[k] || KS.findIndex(x => x.replace(/^(al|an|ar|as|at|az|ad)/, '') === k) + 1; if (!s && k.length > 4) s = KS.findIndex(x => x.includes(k)) + 1; }
    return s ? [s, +m[2], m[3] ? +m[3] : 0] : null;
  }
  async function cariAyat(q, n) {
    const w = samakan(q).split(' ').filter(x => x.length > 1); if (!w.length) return [];
    const d = await ambil(INDEKS); if (!d.siap) { d.quran.forEach(x => { x.k = ' ' + samakan(x.text) + ' '; }); d.siap = 1; }
    return d.quran.filter(x => w.every(y => x.k.includes(4 > y.length ? ' ' + y + ' ' : y))).map(x => [w.reduce((a, y) => a + (x.k.includes(' ' + y + ' ') ? 0 : 200), 0) + Math.abs(x.text.length - 130) * .6, x]).sort((a, b) => a[0] - b[0]).slice(0, n || 10).map(x => [x[1].chapter, x[1].verse]);
  }

  /* ---------- hadis ---------- */
  const LEMAH = /da[‘’']?if|dha[‘’']?if|lemah|maud[h]?u|palsu|munkar|sya[d]?z|tidak sahih|munqathi|mursal|matruk|batil|mu[‘’']?allal|terputus/i;
  const besar = t => t ? t[0].toUpperCase() + t.slice(1) : t;
  /* sabda Nabi saja, bila letaknya pasti: satu pasang tanda kutip, didahului "Rasulullah bersabda", diikuti takhrij saja */
  function sabda(h) {
    const kn = h.ar.search(/قَالَ أَبُو عِيسَى/), ki = h.id.search(/ Abu ['‘’]?Isa berkata/); if (kn > 0 && ki > 0) h = { ar: h.ar.slice(0, kn), id: h.id.slice(0, ki) };
    const T = /[«»"“”]/g, m = (h.ar.match(T) || []).length === 2 && h.ar.match(/^([^«"“]*)[«"“]([^»"”]+)[»"”](.*)$/s); if (!m) return null;
    const NB = '(رسول الله|النبي|نبي الله)', SL = '( صلي الله عليه( واله)? وسلم)?', muka = polos(m[1]); if (!new RegExp('((قال|يقول) ' + NB + SL + '|' + NB + SL + '( انه)? (قال|يقول))$').test(muka)) return null;
    const ekor = polos(m[3]); if (ekor && !/^(رواه|اخرجه|متفق|اخرجاه|اخرجهما|واللفظ)/.test(ekor)) return null;
    const id = rapi(h.id); if ((id.match(/bersabda/g) || []).length !== 1) return null; const z = id.match(/bersabda[,:]?\s*(["“'‘])(.+)(["”'’])([^"”]{0,40})$/s); if (!z || (/["“]/.test(z[1]) ? /["“”]/.test(z[2]) : !/^[.\s]*$/.test(z[4]))) return null;
    let isi = rapi(z[2]); if (/[.!?]['’]$/.test(isi) && !/(^|[\s(])['‘]/.test(isi)) isi = isi.slice(0, -1); return { ar: '«' + rapi(m[2]) + '»', tr: '“' + isi + '”' };
  }
  function jadikan(k, h) {
    /* angka kecil penanda catatan kaki tidak ikut ke poster */
    h = Object.assign({}, h, { id: h.id.replace(/\s?[¹²³⁰⁴⁵⁶⁷⁸⁹]+/g, '') });
    const n = K[k], tk = (h.tk || []).filter(t => /diriwayatkan oleh/i.test(t[2])), dj = h.dj || [], imam = /Bukhari|Muslim/i.test(n[0]) || (tk[0] && /oleh (Ahmad, )?(al-Bukhari|Muslim|dua imam|tujuh imam)/.test(tk[0][2]));
    const lemah = dj.some(d => LEMAH.test(d[0])), hk = dj.length && (!imam || lemah) ? dj.slice(0, 2).map(d => besar(d[0]) + ' (' + d[1].replace(/, muhaqqiq$/, '') + ')').join('; ') : '', hks = hk.length > 150 ? 'Derajatnya dirinci ulama, lihat sumbernya' : hk;
    const siapa = tk[0] ? rapi(tk[0][2]).replace(/^Keduanya diriwayatkan/, 'Diriwayatkan').split(/[.:;] |, dan di dalamnya/)[0].replace(/\.$/, '') : '';
    const src = (n[3] ? (siapa && 110 > siapa.length ? siapa + '\n' : '') + n[0] + ' no. ' + h.n : n[0] + ' no. ' + h.n) + (hks ? '\n' + hks : ''), arAng = String(h.n).replace(/\d/g, d => String.fromCharCode(0x660 + +d));
    const s = lemah ? null : sabda(h), L = { j: 'dalil', src, srcAr: n[1] + ': ' + arAng, _lemah: lemah, _dj: dj.map(d => besar(d[0]) + ', menurut ' + d[1].replace(/, muhaqqiq$/, '')).join('; '), _url: n[3] ? '' : 'https://markazinayah.com/maktabah-hadis/#' + k + '-' + String(h.n).replace('.', '-') };
    const utuh = Object.assign({}, L, { label: 'Hadis', labelAr: 'الحديث', ar: rapi(h.ar), tr: rapi(h.id) });
    return s ? [Object.assign({}, L, { label: 'Rasulullah ﷺ bersabda', labelAr: 'قَالَ رَسُولُ اللَّهِ ﷺ' }, s), utuh] : [utuh];
  }
  const dir = k => ASAL + (K[k][3] ? 'pilihan/' : '') + k + '/';
  async function hadis(k, no) {
    no = String(no); if (k === 'bukhari' || k === 'muslim') { try { const h = await ambil(ASAL + 'harian/' + k + '/' + no + '.json'); return jadikan(k, Object.assign({}, h, { dj: [] })); } catch (e) { if (!e.tetap) throw e; } }
    const p = await ambil(dir(k) + 'nomor.json'); let kt = p[no]; if (kt === undefined) { const v = Object.keys(p).find(x => x.startsWith(no + '.')); if (!v) return null; no = v; kt = p[v]; if (k === 'muslim') { try { return jadikan(k, Object.assign({}, await ambil(ASAL + 'harian/muslim/' + no + '.json'), { dj: [] })); } catch (e) { if (!e.tetap) throw e; } } }
    if (Array.isArray(kt)) kt = kt[0]; const i = K[k][2].filter(x => kt >= x).length - 1, d = await ambil(dir(k) + 'g' + i + '.json'), h = (d[kt] || []).find(x => String(x.n) === no); return h && h.ar && h.id ? jadikan(k, h) : null;
  }
  function rujukHadis(q) { const t = q.toLowerCase().trim(), n = t.match(/(\d+(?:\.\d+)?)\s*$/); if (!n) return null; const k = POLA.find(p => p[1].test(t)); return k ? [k[0], n[1]] : null; }
  async function cariHadis(q, n) {
    const w = samakan(q).split(' ').filter(x => x.length > 1), arab = polos(q); if (!w.length && 3 > arab.length) return [];
    const f = ['arbain', 'umdah', 'bulugh'].flatMap(k => K[k][2].map((_, i) => [k, dir(k) + 'g' + i + '.json'])), d = await Promise.all(f.map(x => ambil(x[1]))), o = [];
    d.forEach((x, i) => { const k = f[i][0]; Object.values(x).forEach(l => l.forEach(h => { if (!h.id || h.n === 0) return; if (h.k === undefined) { h.k = ' ' + samakan(h.id) + ' '; h.a = polos(h.ar); } if (w.length ? w.every(y => h.k.includes(4 > y.length ? ' ' + y + ' ' : y)) : h.a.includes(arab)) { if ((h.dj || []).some(z => /maud[h]?u|palsu|batil/i.test(z[0]))) return; const lm = (h.dj || []).some(z => LEMAH.test(z[0])); o.push([w.reduce((a, y) => a + (h.k.includes(' ' + y + ' ') ? 0 : 200), 0) + Math.abs(h.id.length - 170) * .5 + (lm ? 1500 : 0) + (k === 'arbain' ? -60 : 0), k, h]); } })); });
    const lihat = new Set(); return o.sort((a, b) => a[0] - b[0]).filter(x => { const s = sabda(x[2]), c = polos(s ? s.ar : x[2].ar).slice(0, 60); if (lihat.has(c)) return false; lihat.add(c); return true; }).slice(0, n || 12).map(x => jadikan(x[1], x[2]));
  }
  /* indeks ringan enam kitab: dimuat hanya bila diminta; dicari sedikit demi sedikit supaya HP tidak macet */
  const RINGAN = 'https://cdn.jsdelivr.net/gh/markazinayah-hue/maktabah-hadis-pembaca@940b8360f61374dde3f4b439020ad59ab0325de4/data/indeks-ringan/';
  async function cariKitab(k, q, n) {
    const w = samakan(q).split(' ').filter(x => x.length > 1); if (!w.length) return []; const d = await ambil(RINGAN + k + '.json'), o = [], utuh = y => 4 > y.length ? ' ' + y + ' ' : y;
    for (let i = 0; i < d.length; i++) { const r = d[i]; if (r.k === undefined) r.k = ' ' + samakan(r[1]) + ' '; if (w.every(y => r.k.includes(utuh(y)))) o.push([w.reduce((a, y) => a + (r.k.includes(' ' + y + ' ') ? 0 : 200), 0) + Math.abs(r[1].length - 170) * .5 + (r[2] ? 1500 : 0), r]); if (i % 400 === 399) await tunggu(0); }
    const ada = new Set(); return o.sort((a, b) => a[0] - b[0]).filter(x => { const s = samakan(x[1][1]).slice(-60); if (ada.has(s)) return false; ada.add(s); return true; }).slice(0, n || 5).map(x => ({ k, n: String(x[1][0]), teks: x[1][1].replace(/\s?[¹²³⁰⁴⁵⁶⁷⁸⁹]+/g, ''), lemah: !!x[1][2], judul: K[k][0] + ' no. ' + x[1][0] }));
  }
  return { cariKitab, NAMA: { bukhari: 'Shahih Bukhari', muslim: 'Shahih Muslim', abudawud: 'Sunan Abu Dawud', tirmidhi: 'Sunan Tirmidzi', nasai: 'Sunan An-Nasa’i', ibnmajah: 'Sunan Ibnu Majah' }, ENAM: ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah'], ayat, cariAyat, rujukAyat, hadis, rujukHadis, cariHadis, NID };
})();

/* Pembuat Poster Markaz Inayah. Semua digambar di perangkat pengunjung (canvas): tanpa plugin, tanpa server, tanpa AI. */
(function () {
  const $ = i => document.getElementById('po-' + i), DEMO = window.MP_DEMO || null, API = '/wp-json/wp/v2/posts';
  const rapi = t => (t || '').replace(/\s+/g, ' ').trim(), bersih = h => { const t = document.createElement('textarea'); t.innerHTML = h; return t.value; };
  let LAT = 'Poppins,Amiri,sans-serif', ARB = 'Amiri,serif'; const TAU = Math.PI * 2;

  const { M, P: WR, warna, bintang, mihrab, grad, al, KAT } = MIPosterModel;
  /* huruf dimuat hanya saat dipilih */
  const HRF = { oto: 'Sesuai model', modern: 'Modern', klasik: 'Klasik', elegan: 'Elegan', tegas: 'Tegas', tangan: 'Tulisan tangan' }, KEL = { modern: ['Poppins'], klasik: ['Lora', 'Lora:wght@400;500;600;700'], elegan: ['Playfair Display', 'Playfair+Display:wght@400;500;600;700'], tegas: ['Montserrat', 'Montserrat:wght@500;600;700;800'], tangan: ['Kalam', 'Kalam:wght@400;700'] };
  const HAR = { amiri: ['Amiri', 'Amiri'], syahr: ['Scheherazade New', 'Syahrazad', 'Scheherazade+New:wght@400;700'], naskh: ['Noto Naskh Arabic', 'Naskh', 'Noto+Naskh+Arabic:wght@400;700'] };
  const css = {}; const muatCss = q => css[q] || (css[q] = new Promise(y => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + q + '&display=swap'; l.onload = y; l.onerror = y; setTimeout(y, 6000); document.head.append(l); }));
  const huruf = m => st.huruf === 'oto' ? m.huruf || 'modern' : st.huruf;
  /* foto sendiri: penuh, separuh atas, atau di dalam lengkung */
  const isiFoto = (g, x, y, w, h) => { const f = st.foto; if (!f) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#6f837b'; g.fillRect(x, y, w, h); g.restore(); return; } const s = Math.max(w / f.width, h / f.height), a = f.width * s, b = f.height * s; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(f, x + (w - a) / 2, y + (h - b) / 2, a, b); g.restore(); };
  const FOTO = [
    { id: 'foto', nama: 'Foto Penuh', k: 'foto', w: 'zamrud', isi: 'gelap', ruang: (W, H, a, b) => ({ x: 104, y: a, w: W - 208, h: H - a - b }), bg(g, W, H, a, b, p) { isiFoto(g, 0, 0, W, H); g.fillStyle = al(MIPosterModel.cm(p.t, '#000000', .4), st.gelap / 100); g.fillRect(0, 0, W, H); } },
    { id: 'fotoatas', nama: 'Foto di Atas', k: 'foto', w: 'zamrud', isi: 'terang', tepi: 'gelap', ruang: (W, H, a, b) => ({ x: 100, y: H * (H < 1200 ? .27 : .42) + 34, w: W - 200, h: H - H * (H < 1200 ? .27 : .42) - b - 40 }), bg(g, W, H, a, b, p) { g.fillStyle = MIPosterModel.cm('#fffdf8', p.m, .5); g.fillRect(0, 0, W, H); isiFoto(g, 0, 0, W, H * (H < 1200 ? .27 : .42)); const q = g.createLinearGradient(0, 0, 0, H * (H < 1200 ? .27 : .42)); q.addColorStop(0, al(p.t, .75)); q.addColorStop(.7, al(p.t, .1)); g.fillStyle = q; g.fillRect(0, 0, W, H * (H < 1200 ? .27 : .42)); g.fillStyle = p.a; g.fillRect(0, H * (H < 1200 ? .27 : .42), W, 10); g.fillStyle = p.t; g.fillRect(0, H - b + 26, W, b); }, kakiGelap: 1 },
    { id: 'fotolengkung', nama: 'Foto Lengkung', k: 'foto', w: 'zamrud', isi: 'gelap', tengah: 1, ruang: (W, H, a, b) => ({ x: 96, y: a + (H - a - b) * .46, w: W - 192, h: (H - a - b) * .54 }), bg(g, W, H, a, b, p) { grad(g, W, H, [p.s, p.t], 0); const h = (H - a - b) * .43, w = Math.min(560, h * 1.25), x = (W - w) / 2; g.save(); mihrab(g, x - 10, a - 14, w + 20, h + 18); g.fillStyle = p.a; g.fill(); mihrab(g, x, a, w, h); g.clip(); isiFoto(g, x, a, w, h); g.restore(); } }
  ];

  /* ---------- tata letak tulisan ---------- */
  const pecah = (g, t, w) => { const o = []; t.split('\n').forEach(p => { let k = ''; p.split(' ').forEach(x => { const c = k ? k + ' ' + x : x; if (k && g.measureText(c).width > w) { o.push(k); k = x; } else k = c; }); o.push(k); }); return o; };
  const imbang = (g, t, w) => { const n = pecah(g, t, w).length; if (n < 2 || n > 12) return pecah(g, t, w); let a = w * .5, b = w; for (let i = 0; i < 7; i++) { const c = (a + b) / 2, q = pecah(g, t, c); if (q.length > n || q.some(x => g.measureText(x).width > c)) a = c; else b = c; } return pecah(g, t, b); };
  const T = (t, u, o) => Object.assign({ t: rapi2(t), u, tb: 400, lh: 1.45, ar: 0, jarak: 34, min: 25 }, o), rapi2 = t => (t || '').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
  /* tulisan yang mayoritas Arab memakai huruf Arab dan arah kanan ke kiri */
  const arabkan = b => { if (!b.ar && hurufArab(b.t)) { b.ar = 1; b.u *= 1.12; b.lh = Math.max(b.lh, 1.75); b.tb = b.tb > 500 ? 700 : 400; } return b; };
  const hurufArab = x => (x.match(/[\u0620-\u064A]/g) || []).length > (x.match(/[a-z]/gi) || []).length;
  const bahasa = p => st.bhs === 'ar' && rapi(p.ar) ? 'ar' : st.bhs === 'id' && rapi(p.tr) ? 'id' : 'dua';
  const LAR = { Hadis: 'الحديث', 'Al-Qur’an': 'قَالَ اللَّهُ تَعَالَى', Doa: 'دعاء' };
  const lengkapiAr = p => { if (p.labelAr === undefined) p.labelAr = LAR[p.label] || ''; if (p.srcAr === undefined) p.srcAr = p.src || ''; return p; };
  function blokDari(p, m) {
    if (!ID.resmi()) { const h = t => (t || '').replace(/\s*(www\.)?markaz\W*inayah(\.com)?/gi, '').trim(); p = Object.assign({}, p, { label: h(p.label), oleh: h(p.oleh), tempat: h(p.tempat), dari: h(p.dari) }); }
    const a = m.ak, o = [], tambah = (...x) => { if (rapi(x[0])) o.push(arabkan(T(...x))); }, H = st.hias, bh = p.j === 'dalil' ? bahasa(p) : '';
    if (H.jenis !== 'tanpa' && H.letak === 'atas') o.push({ ikon: 1, sisi: 120 });
    if (p.j === 'sampul') { tambah(p.label, 30, { tb: 600, w: a, jarak: 30 }); tambah(p.judul, 88, { tb: 700, w: m.jd, lh: 1.2, min: 44 }); tambah(p.sub, 38, { jarak: 30 }); o.push({ garis: 1, jarak: 40 }); tambah(p.oleh, 32, { tb: 500, jarak: 32 }); }
    else if (p.j === 'kutipan') { if (!o.length) o.push({ kutip: 1 }); tambah(p.teks, !p.teks ? 50 : p.teks.length < 90 ? 70 : p.teks.length < 170 ? 58 : 48, { tb: 600, w: m.jd, lh: 1.4, jarak: 20 }); o.push({ garis: 1, jarak: 40 }); tambah(p.oleh, 29, { tb: 500, jarak: 30 }); }
    else if (p.j === 'dalil') { if (bh === 'ar') lengkapiAr(p); tambah(bh === 'ar' ? p.labelAr : p.label, 30, { tb: 600, w: a, jarak: 24 }); if (bh !== 'id') tambah(p.ar, bh === 'ar' ? 76 : 66, { ar: 1, tb: 700, w: m.ar, lh: 1.85, min: 36, jarak: 22 }); if (bh === 'dua' ? rapi(p.ar) && rapi(p.tr) : bh === 'ar') o.push({ garis: 1, jarak: 26 }); if (bh !== 'ar') tambah(p.tr, bh === 'id' ? 48 : 38, { lh: 1.5, jarak: 28 }); tambah(bh === 'ar' ? p.srcAr : p.src, 29, { tb: 600, w: a, jarak: 26 }); }
    else if (p.j === 'poin') { tambah(p.judul, 54, { tb: 700, w: m.jd, lh: 1.25, min: 34, jarak: 26 }); o.push({ garis: 1, jarak: 30 }); p.butir.split('\n').map(rapi).filter(Boolean).forEach((x, i) => o.push(arabkan(T(x, 38, { no: i + 1, lh: 1.42, jarak: i ? 26 : 38 })))); }
    else if (p.j === 'isi') { tambah(p.judul, 54, { tb: 700, w: m.jd, lh: 1.25, min: 34, jarak: 26 }); o.push({ garis: 1, jarak: 34 }); tambah(p.teks, 44, { lh: 1.5, jarak: 40 }); }
    else if (p.j === 'jadwal') { tambah(p.label, 30, { tb: 600, w: a, jarak: 24 }); tambah(p.judul, 58, { tb: 700, w: m.jd, lh: 1.2, min: 36, jarak: 16 }); tambah(p.sub, 30, { tb: 500, jarak: 14 }); o.push({ garis: 1, jarak: 26 }); p.daftar.split(/\n\s*\n/).forEach((x, i) => { const l = x.split('\n').map(rapi).filter(Boolean); l.forEach((t, n) => tambah(t, n === 1 ? 36 : 27, { tb: n > 1 ? 400 : n ? 700 : 600, w: n === 1 ? m.jd : n ? undefined : a, lh: n === 1 ? 1.28 : 1.4, min: n === 1 ? 24 : 20, jarak: n ? 3 : i ? 30 : 30 })); }); }
    else if (p.j === 'ucapan') { tambah(p.label, 40, { tb: 700, w: a, jarak: 24 }); tambah(p.ar, 58, { ar: 1, tb: 700, w: m.ar, lh: 1.8, min: 34, jarak: 24 }); tambah(p.tr, 32, { lh: 1.5, jarak: 20 }); tambah(p.src, 24, { tb: 500, w: a, min: 20, jarak: 14 }); o.push({ garis: 1, jarak: 34 }); tambah(p.untuk, 60, { tb: 700, w: m.jd, lh: 1.25, min: 36, jarak: 34 }); tambah(p.pesan, 34, { lh: 1.5, jarak: 20 }); tambah(p.dari, 30, { tb: 600, w: a, jarak: 30 }); }
    else if (p.j === 'kajian') { tambah(p.label, 32, { tb: 600, w: a, jarak: 26 }); tambah(p.judul, 78, { tb: 700, w: m.jd, lh: 1.2, min: 42, jarak: 24 }); tambah(p.oleh, 42, { tb: 600, jarak: 30 }); o.push({ garis: 1, jarak: 36 }); tambah(p.hari, 38, { tb: 600, w: a, jarak: 34 }); tambah(p.jam, 38, { tb: 500, jarak: 8 }); tambah(p.tempat, 34, { jarak: 20 }); }
    else { tambah(p.judul, 62, { tb: 700, w: m.jd, lh: 1.25, min: 38, jarak: 26 }); tambah(p.teks, 36, { jarak: 28 }); }
    if ((p.j === 'penutup' || st.qr) && qr()) o.push({ qr: 1, jarak: 36, sisi: p.j === 'penutup' ? 250 : 170 });
    if (p.j === 'penutup') tambah(ID.kaki, 36, { tb: 700, w: a, jarak: 30 });
    return o;
  }
  let qrIsi = '', qrJadi = null;
  function qr() { const u = st.art && st.art.url; if (!u || !window.qrcode || !ID.resmi()) return null; if (qrIsi !== u) { qrIsi = u; qrJadi = qrcode(0, 'M'); qrJadi.addData(u); qrJadi.make(); } return qrJadi; }
  function ukur(g, bl, w, s, kiri) {
    let y = 0, kurang = 0; const o = bl.map((b, i) => {
      const j = (i ? b.jarak || 0 : 0) * Math.max(.45, Math.min(1, s)); y += j; const q = { b, y };
      if (b.garis) q.h = 6; else if (b.kutip) q.h = 84 * Math.min(1, s + .15); else if (b.qr) q.h = b.sisi; else if (b.ikon) q.h = b.sisi * Math.max(.5, Math.min(1.15, s + .1));
      else { let u = b.u * s; if (u < b.min) { u = b.min; kurang = 1; } q.u = u; g.font = b.tb + ' ' + u + 'px ' + (b.ar ? ARB : LAT); g.direction = b.ar ? 'rtl' : 'ltr'; const lw = b.no ? w - 92 : w; q.l = b.no || kiri ? pecah(g, b.t, lw) : imbang(g, b.t, lw); q.lh = u * b.lh; q.h = q.l.length * q.lh; q.lebar = Math.max(...q.l.map(x => g.measureText(x).width)); if (b.no) q.h = Math.max(q.h, 62); if (q.lebar > lw + 2) q.lebih = 1; }
      y += q.h; return q; });
    return { o, h: y, kurang, lebih: o.some(q => q.lebih) };
  }
  const gbr = {}; Object.keys(MILogoPoster).forEach(k => { gbr[k] = new Image(); gbr[k].src = MILogoPoster[k]; });

  function gambar(c, m0, p, W, H, n, tot, skala, wr, mini, lap) {
    const P = WR[wr || warnanya(p)] || WR[m0.w], m = Object.assign({}, m0, warna(m0, P)); LAT = "'" + KEL[mini && !css[(KEL[huruf(m0)] || [])[1]] ? 'modern' : huruf(m0)][0] + "',Poppins,Amiri,sans-serif"; ARB = "'" + HAR[st.arab][0] + "',Amiri,serif";
    /* huruf transliterasi (ṣ, ḥ, ḍ) tidak ada di Poppins; pakai huruf tanpa kait lain, bukan Amiri */
    if (Object.keys(p).some(k => k[0] !== '_' && /[\u1E00-\u1EFF]/.test(p[k]))) LAT = LAT.replace('Amiri,', "'Plus Jakarta Sans',system-ui,'Noto Sans',Amiri,");
    c.width = Math.round(W * skala); c.height = Math.round(H * skala); const g = c.getContext('2d'); g.scale(skala, skala);
    const cerita = H > 1700, tepi = cerita ? 190 : 0, adaLogo = ID.logo !== 'tanpa' && (ID.logo !== 'sendiri' || ID_GB), kepala = adaLogo || tot > 1 || m.id === 'memo', atas = tepi + (kepala ? 172 : 128), tr = tepi ? 0 : m.turun || 0, nk = tepi ? 0 : m.naik || 0, bawah = tepi + (ID.kaki || tot > 1 ? 122 : 100), r = m.ruang(W, H, atas, bawah), rata = st.rata === 'oto' ? m.rata : st.rata, kiri = rata === 'kiri' && p.j !== 'dalil', bl = blokDari(p, m);
    const satu = lap && lap.k !== undefined; if (!satu) {
    g.save(); m.bg(g, W, H, atas, bawah, P); g.restore(); if (st.hias.jenis !== 'tanpa' && st.hias.letak !== 'atas') MIHias.latar(g, st.hias, p, W, H, m.ak);
    const tengah = tot < 2 || m.tengah, sela = m.sela || 88;
    if (adaLogo) { let i = ID.logo === 'sendiri' ? ID_GB : gbr[m.logo], lh = 50, lw = 292; if (ID.logo === 'sendiri') { const k = Math.min(330 / i.width, 92 / i.height); lw = i.width * k; lh = i.height * k; } if (i.naturalWidth !== 0) g.drawImage(i, tengah ? (W - lw) / 2 : sela, tepi + tr + 111 - lh / 2, lw, lh); }
    g.textBaseline = 'alphabetic'; g.direction = 'ltr';
    if (tot > 1 && !m.tengah) { g.fillStyle = m.kepala; g.font = '600 28px Poppins,sans-serif'; g.textAlign = 'right'; g.fillText(n + 1 + ' / ' + tot, W - (m.selaKanan || sela), tepi + tr + 122); }
    g.fillStyle = m.kaki; g.font = '600 27px ' + LAT; g.textAlign = 'center'; const ky = cerita && !m0.kakiGelap ? H - tepi - 60 : H - 58 - nk, kk = [p.j === 'penutup' ? '' : ID.kaki, tot > 1 && n < tot - 1 ? 'geser ›' : ''].filter(Boolean).join('   ·   '); if (kk) { let u = 27; while (u > 17 && g.measureText(kk).width > W - 2 * Math.max(110, sela)) { u--; g.font = '600 ' + u + 'px ' + LAT; } g.fillText(kk, W / 2, ky); }
    }
    let a = .3, b = 1.3 * st.besar, u = ukur(g, bl, r.w, b, kiri); if (u.h > r.h || u.lebih) { for (let i = 0; i < 11; i++) { const s = (a + b) / 2; u = ukur(g, bl, r.w, s, kiri); if (u.h > r.h || u.lebih) b = s; else a = s; } u = ukur(g, bl, r.w, a, kiri); }
    const y0 = r.y + Math.max(0, (r.h - u.h) / 2), cx = r.x + r.w / 2;
    const nomor = u.o.filter(q => q.b.no), lebarNo = nomor.length ? Math.max(...nomor.map(q => q.lebar)) + 92 : 0, xNo = kiri ? r.x : r.x + Math.max(0, (r.w - lebarNo) / 2);
    if (lap && lap.latar) return { blok: u.o.map(q => ({ y: y0 + q.y, h: q.h })) };
    g.textBaseline = 'alphabetic'; u.o.forEach((q, qi) => { if (satu && qi !== lap.k) return; const b = q.b, y = y0 + q.y;
      if (b.garis) { g.fillStyle = m.ak; if (kiri) g.fillRect(r.x, y, 110, 5); else { g.fillRect(cx - 120, y + 2, 92, 2.5); g.fillRect(cx + 28, y + 2, 92, 2.5); bintang(g, cx, y + 3, 15, 8, .68); g.fill(); } return; }
      if (b.ikon) { MIHias.taruh(g, st.hias, p, kiri ? r.x + q.h / 2 : cx, y + q.h / 2, q.h, m.ak, 2.8); return; }
      if (b.kutip) { g.fillStyle = m.ak; g.font = '700 ' + q.h * 2.1 + 'px Georgia,serif'; g.textAlign = kiri ? 'left' : 'center'; g.fillText('“', kiri ? r.x - 6 : cx, y + q.h * 1.5); return; }
      if (b.qr) { const z = qrJadi, k = z.getModuleCount(), s = b.sisi, d = s / (k + 4), x = kiri ? r.x : cx - s / 2; g.fillStyle = '#fff'; g.fillRect(x, y, s, s); g.fillStyle = '#10231c'; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (z.isDark(i, j)) g.fillRect(x + (j + 2) * d, y + (i + 2) * d, d + .4, d + .4); return; }
      g.font = b.tb + ' ' + q.u + 'px ' + (b.ar ? ARB : LAT); g.direction = b.ar ? 'rtl' : 'ltr'; let x = cx; g.textAlign = 'center';
      const kananan = b.ar && (b.no || kiri), t0 = t => b.ar && st.arab === 'naskh' ? t.replace(/\u06E1/g, '\u0652') : t;
      if (b.no && b.ar) { const xn = kiri ? r.x + r.w : r.x + r.w - (xNo - r.x), yn = y + Math.max(q.lh / 2, 31); g.fillStyle = m.ak; g.beginPath(); g.arc(xn - 30, yn, 30, 0, TAU); g.fill(); g.fillStyle = m.no; const f = g.font; g.font = '700 34px Amiri,serif'; g.fillText(String(b.no).replace(/\d/g, d => String.fromCharCode(0x660 + +d)), xn - 30, yn + 11); g.font = f; x = xn - 92; } else if (b.no) { g.fillStyle = m.ak; g.beginPath(); g.arc(xNo + 30, y + Math.max(q.lh / 2, 31), 30, 0, TAU); g.fill(); g.fillStyle = m.no; const f = g.font; g.font = '700 30px Poppins,sans-serif'; g.fillText(b.no, xNo + 30, y + Math.max(q.lh / 2, 31) + 11); g.font = f; x = xNo + 92; g.textAlign = 'left'; } else if (kiri) { x = b.ar ? r.x + r.w : r.x; g.textAlign = 'left'; } if (kananan) g.textAlign = 'right';
      g.fillStyle = b.w || m.ink; const naik = b.ar ? .62 : .7, geser = b.no && q.l.length < 2 ? Math.max(0, (62 - q.lh) / 2) : 0; q.l.forEach((t, i) => g.fillText(t0(t), x, y + geser + i * q.lh + q.lh * naik));
    });
    return { penuh: u.h > r.h + 2 || u.lebih };
  }

  /* ---------- isi dari artikel ---------- */
  const ULANG = /^(Ia|Hal|Itu|Ini|Mereka|Beliau|Karena|Oleh|Namun|Akan tetapi|Tetapi|Sebaliknya|Adapun|Dengan demikian|Maka|Sebab|Selain itu|Kemudian|Lalu|Jadi|Demikian|Berikut|Bahkan|Sehingga|Sedangkan|Dan|Atau|Praktik|Kemungkinan|Di antara|Di antaranya|Hadis (ini|tersebut)|Ayat (ini|tersebut)|Doa (ini|tersebut)|Riwayat|Janji|Keutamaan (ini|tersebut)|Ya,|Ya\.|Tidak,|Perhatikan|Perlu|Meskipun|Padahal|Selawat|Segala puji|Alhamdulillah|Dalam (hadis|ayat|riwayat)|Kedua|Kata|Lafaz|Pertanyaan|Penulis|Kami|Terdapat|Ada)\b/i, SAMBUNG = /^(Namun|Akan tetapi|Tetapi|Kecuali|Hanya saja|Meskipun|Sebaliknya|Adapun|Dengan syarat|Bukan berarti|Kendati)\b/i;
  /* bagian yang butirnya bisa disalahpahami bila berdiri sendiri, atau bukan isi pokok */
  const LEWAT = /kesalahpahaman|syubhat|keliru|kekeliruan|bantahan|tashih|mitos|referensi|daftar pustaka|rujukan|kosakata|takhrij|kumpulan riwayat|biografi perawi|pertanyaan|evaluasi|kuis|catatan kaki|bacaan terkait/i;
  /* buang kurung pembungkus saja; kurung di dalam rujukan tetap utuh */
  const sumber = t => { t = t.trim().replace(/\.$/, ''); return /^\([^()]*(\([^()]*\)[^()]*)*\)$/.test(t) ? t.slice(1, -1) : t; };
  /* Penjaga dalil: hadis yang sedang dikritik di artikelnya tidak boleh menjadi poster seolah-olah sahih. */
  const RIW = '(hadi[ts]s?|hadis|sanad|riwayat|atsar|perawi|rawi|derajat|status(nya)?|lafaz|redaksi)', CACAT = '(lemah|cacat|bermasalah|terputus|gugur|tertolak|ditolak|diingkari|tidak kuat|tidak benar|tidak valid|tidak (dapat|bisa) (dijadikan|diterima|dipakai)|tidak berdasar)', LEMAH = new RegExp("\\bd[h]?a.?[ie]+f\\b|\\bdla.?if|\\bma[uw]d[hl]?u|\\b(hadi[ts]s?|riwayat|kisah|dialog)[^.]{0,40}\\bpalsu|dipalsukan|pemalsu|pendusta|\\bm[uo]n[gk]+ar\\b(?= (al|hadi|menurut|dan|\\())|\\bmatruk|\\bbatil\\b|\\bsya?[dz]{1,2}\\b|mursal|munqa[th]+i|tidak (ada yang )?s[h]?ahih|tidak ada (satu pun )?(asal|dasar|sanad|hadi)|tidak memiliki (asal|dasar|sanad)|tidak (ditemukan|dijumpai)|l[aā] a[sṣ]h?la|" + RIW + '[^.]{0,90}' + CACAT + '|' + CACAT + '[^.]{0,60}' + RIW, 'i'), KRITIK = /takhrij|tashih|meneliti|benarkah|benar(-| )?tidakkah|kesahihan|kritik|derajat hadi|status hadi|hadi[ts]s?(-hadi[ts]s?)? (yang )?(lemah|palsu|da.?if|dha.?if|maudhu|populer|tidak)|(lemah|palsu|da.?if|dha.?if)|koreksi|meluruskan/i, KUAT = { test: s => /Bukhari|Muslim|Muttafaq/i.test(s) && !/Adab|Tarikh|Muqad+imah|Dhu.?afa/i.test(s) && !LEMAH.test(s) };
  const isiBlok = x => [x.teks, x.p, x.sub, x.tr, x.src].filter(Boolean).join(' ');
  function meragukan(b, i, x, art, seluruh) {
    if (x.jenis === 'Al-Qur’an' || /^\(?\s*(QS|Q\.S)/i.test(x.src || '')) return false; let t = [b.judul, x.src || '', i ? isiBlok(b.isi[i - 1]) : ''].join(' . '); for (let n = i + 1; n < b.isi.length && b.isi[n].t !== 'dalil'; n++) t += ' . ' + isiBlok(b.isi[n]);
    if (KUAT.test(x.src || '')) return false; if (LEMAH.test(t)) return true; return KRITIK.test(art.judul) || (!x.src && LEMAH.test(seluruh));
  }
  function olah(html, art) {
    let tahan = 0;
    const s = MIPilah.bagian(html), bab = s.bab.filter(b => !LEWAT.test(b.judul)), kut = [], dal = [], poi = [], oleh = art.judul, seluruh = s.bab.map(b => b.judul + ' . ' + b.isi.map(isiBlok).join(' . ')).join(' . ');
    bab.forEach(b => {
      const grup = {}; b.isi.forEach((x, i) => {
        if (x.t === 'faedah' || x.t === 'p') { const k = MIPilah.kalimat(x.teks), nx = b.isi[i + 1], bersambung = nx && nx.t === 'p' && SAMBUNG.test(nx.teks); if (!x.antar && !(KRITIK.test(art.judul) && !/penutup|kesimpulan|faedah|nasihat|sikap|pelajaran|bimbingan|amalan/i.test(b.judul))) k.forEach((q, n) => { const lanjut = k[n + 1]; if (q.length < 45 || q.length > 210 || !/[.!]$/.test(q) || /["“”«:]/.test(q) || ULANG.test(q) || /\b(tersebut|di atas|berikut|artikel|pembahasan|menurut|menjelaskan|mengatakan|berpendapat|diriwayatkan|ditanya|bertanya|menceritakan|menyebut|menyebutkan|mengemukakan|tulisan ini|riwayat|no\.|hlm)\b/i.test(q)) return; if (lanjut ? SAMBUNG.test(lanjut) : bersambung) return; kut.push({ j: 'kutipan', teks: q, oleh, _n: x.t === 'faedah' ? 0 : 1 }); }); }
        else if (x.t === 'dalil' && (x.tr || x.ar)) { if (/^و?الله( تعالى)? ا?أ?علم/.test(x.ar.replace(/[\u064B-\u0652\u0670]/g, '').trim())) return; if (meragukan(b, i, x, art, seluruh)) { tahan++; return; } const tr = x.tr.replace(/^(Terjemah(an)?(nya)?|Artinya)\s*:\s*/i, ''), doa = /^[“"]?Ya (Allah|Rabb)/.test(tr); dal.push({ j: 'dalil', label: doa ? 'Doa' : x.jenis, ar: x.ar, tr, src: sumber(x.src), _bab: b.judul }); }
        else if (x.t === 'butir') { let t = x.p; if (/\?$/.test(t)) { if (x.sub && x.sub.length < 150) t = x.sub; else return; } if (t.length > 185 || /:$/.test(t)) return; const kel = x.kel || b.judul; (grup[kel] = grup[kel] || []).push(t); }
      });
      Object.keys(grup).forEach(k => { const a = grup[k]; if (a.length < 2) return; for (let i = 0; i < a.length; i += 5) { let q = a.slice(i, i + 5); if (a.length - i === 6) q = a.slice(i, i += 6); if (q.length > 1 || i === 0) poi.push({ j: 'poin', judul: k.replace(/[:.]$/, ''), butir: q.join('\n') }); } });
    });
    kut.sort((a, b) => a._n - b._n);
    const pj = d => d.ar.length + d.tr.length, layak = dal.filter(d => pj(d) < 1100).sort((a, b) => (pj(a) > 520) - (pj(b) > 520) || (a.label === 'Perkataan ulama') - (b.label === 'Perkataan ulama') || !a.src - !b.src);
    return { kutipan: kut.slice(0, 24), dalil: layak, poin: poi, urut: bab, _dal: dal, tahan };
  }
  function korsel(d, art) {
    const [a, ...z] = art.judul.split(/:\s+/), o = [{ j: 'sampul', label: 'Artikel', judul: a, sub: z.join(': '), oleh: 'Markaz Inayah' }], isi = [];
    d.urut.forEach(b => { d.poin.filter(p => p.judul === b.judul.replace(/[:.]$/, '')).slice(0, 1).forEach(p => isi.push(Object.assign({}, p)));
      const q = d.dalil.filter(x => x._bab === b.judul && x.label !== 'Perkataan ulama' && x.ar.length + x.tr.length < 640).slice(0, 1); q.forEach(x => isi.push(Object.assign({}, x)));
      if (!isi.length || !isi.some(x => x._bab === b.judul || x.judul === b.judul.replace(/[:.]$/, ''))) { const p = !/^(Mukadimah|Pendahuluan|Penutup)$/i.test(b.judul) && b.isi.find(x => x.t === 'p' && !x.antar && MIPilah.kalimat(x.teks).join(' ').length < 330 && !/^(Namun|Tetapi|Akan tetapi|Berikut|Selawat|Segala puji|Alhamdulillah|Sebaliknya|Adapun)/i.test(x.teks) && !/:$/.test(x.teks)); if (p) isi.push({ j: 'isi', judul: b.judul, teks: p.teks }); } });
    d.kutipan.slice(0, Math.max(0, 3 - isi.length)).forEach(x => isi.push(Object.assign({}, x)));
    return o.concat(isi.slice(0, 8), [{ j: 'penutup', judul: 'Baca selengkapnya', teks: art.judul }]);
  }

  /* ---------- keadaan ---------- */
  const st = { art: null, data: null, jenis: 'dalil', pilih: 0, hal: [], i: 0, m: M[0], kat: 'semua', warna: '', huruf: 'oto', arab: 'amiri', rata: 'oto', ukuran: '4x5', besar: 1, qr: false, foto: null, latar: '', gelap: 55, bhs: 'dua', hias: { jenis: 'tanpa', isi: 'oto', letak: 'atas' } };
  const ID = MIIdentitas; let ID_GB = null;
  /* isi dianggap asli bila semua halaman masih sama dengan sumbernya: artikel, jadwal, atau ayat dan hadis dari situs, tanpa foto sendiri */
  const kunciP = p => { const x = p.j === 'dalil' ? lengkapiAr(Object.assign({}, p)) : p; return JSON.stringify([p.j, ...KOLOM[p.j].map(k => rapi(x[k[0]])), rapi(x.labelAr), rapi(x.srcAr)]); };
  ID.asli = () => st.hal.length > 0 && st.jenis !== 'ucapan' && !(st.jenis !== 'kajian' && st.art && st.art.sendiri) && st.hal.every(p => !p._kosong && p._asli === kunciP(p)) && !(st.foto && !st.latar && st.hal.some(p => modelnya(p).k === 'foto'));
  const UK = { '4x5': [1080, 1350], '1x1': [1080, 1080], '3x4': [1080, 1440], '9x16': [1080, 1920] }, JN = { kutipan: 'Kutipan', dalil: 'Dalil', poin: 'Poin', korsel: 'Carousel', kajian: 'Info Kajian', ucapan: 'Kartu Ucapan' };
  const KAJIAN = { j: 'kajian', label: 'Hadirilah Kajian Islam', judul: 'Tulis Judul Kajian di Sini', oleh: 'Nama Pemateri', hari: 'Hari, tanggal', jam: 'Pukul 00.00 sampai selesai', tempat: 'Nama masjid atau tautan siaran' };
  /* satu paket boleh memuat model dan warna berbeda tiap halaman */
  const modelnya = p => p && p._m && SEMUA.find(m => m.id === p._m) || st.m, warnanya = p => p && p._m ? p._w || '' : st.warna, urutan = i => st.jenis === 'paket' ? [0, 1] : [i, st.hal.length];
  const setModel = m => { const p = kini(); if (p && p._m) p._m = m.id; else st.m = m; }, setWarna = k => { const p = kini(); if (p && p._m) p._w = k; else st.warna = k; };
  const kini = () => st.hal[st.i], JADWAL = [Object.assign({ _kosong: 1 }, KAJIAN)];
  const siapHuruf = async (p, m) => {
    const t = Object.keys(p).filter(k => k[0] !== '_' && k !== 'ar' && typeof p[k] === 'string').map(k => p[k]).join(' ') + ID.kaki + ' 0123456789/›·‹Catatan', h = KEL[huruf(m || modelnya(p))], ar = HAR[st.arab], batas = x => Promise.race([Promise.all(x).catch(() => 0), new Promise(y => setTimeout(y, 7000))]);
    await batas([h[1] && muatCss(h[1]), ar[2] && muatCss(ar[2])]);
    return batas([...[400, 500, 600, 700].flatMap(w => [document.fonts.load(w + " 40px '" + h[0] + "'", t), document.fonts.load(w + ' 40px Poppins', t)]), ...[400, 600, 700].map(w => document.fonts.load(w + ' 40px Amiri', 'ﷺب' + t)), document.fonts.load("700 40px '" + ar[0] + "'", (p.ar || '') + 'ب' + t)]);
  };
  let giliran = 0, jedaMini;
  async function lukis(tunda) {
    const p = kini(); if (!p) return; const no = ++giliran; ID.segar(); await siapHuruf(p); await Promise.all(Object.values(gbr).map(i => i.decode().catch(() => 0))); if (no !== giliran) return;
    const [W, H] = UK[st.ukuran], h = gambar($('kanvas'), modelnya(p), p, W, H, ...urutan(st.i), Math.min(1, (window.devicePixelRatio || 1) * 460 / W));
    $('kanvas').setAttribute('aria-label', 'Pratinjau poster: ' + rapi(p.judul || p.teks || p.tr || ''));
    $('awas').textContent = h.penuh ? 'Tulisannya terlalu panjang untuk ukuran ini, jadi ada yang terpotong. Ringkas isinya, pilih ukuran 9:16, atau pilih isi lain.' : '';
    $('nav').hidden = st.hal.length < 2; $('pos').textContent = $('pos2').textContent = st.i + 1 + ' dari ' + st.hal.length; $('nav2').hidden = $('nav').hidden; $('sumber').textContent = $('nama').textContent; $('sumber').hidden = !$('nama').textContent; segarMini(); $('hapus').hidden = st.hal.length < 3;
    $('unduh').textContent = st.hal.length > 1 ? 'Unduh semua (' + st.hal.length + ' gambar PNG)' : 'Unduh PNG'; $('satu').hidden = st.hal.length < 2;
    document.querySelectorAll('#po-model button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === modelnya(p).id)); clearTimeout(jedaMini); jedaMini = setTimeout(mini, tunda ? 700 : 60);
  }
  /* gambar mini dilukis sedikit demi sedikit, hanya yang terlihat, supaya HP tetap lancar */
  let tandaMini = ''; const terlihat = new Set(), antre = new Set();
  const jaga = 'IntersectionObserver' in window ? new IntersectionObserver(l => { l.forEach(e => { if (e.isIntersecting) { terlihat.add(e.target); antre.add(e.target); } else { terlihat.delete(e.target); antre.delete(e.target); } }); jalan(); }, { rootMargin: '250px' }) : null;
  let berjalan = 0; function jalan() { if (berjalan) return; berjalan = 1; const langkah = () => { const mulai = performance.now(); for (const b of antre) { antre.delete(b); if (b.dataset.t !== tandaMini) { const [W, H] = UK[st.ukuran]; if (kini()) gambar(b.firstChild, SEMUA.find(m => m.id === b.dataset.m), kini(), W, H, ...urutan(st.i), 200 / W, '', 1); b.dataset.t = tandaMini; } if (performance.now() - mulai > 14) break; } if (antre.size) requestAnimationFrame(langkah); else berjalan = 0; }; requestAnimationFrame(langkah); }
  let cap = 0; function mini() { tandaMini = String(++cap); (jaga ? terlihat : document.querySelectorAll('#po-model button')).forEach(b => antre.add(b)); jalan(); }
  const KOLOM = { sampul: [['label', 'Label'], ['judul', 'Judul'], ['sub', 'Anak judul'], ['oleh', 'Nama']], kutipan: [['teks', 'Kutipan', 4], ['oleh', 'Sumber']], dalil: [['label', 'Label'], ['ar', 'Teks Arab', 3], ['tr', 'Terjemah', 4], ['src', 'Rujukan', 2]], isi: [['judul', 'Judul'], ['teks', 'Isi', 5]], poin: [['judul', 'Judul'], ['butir', 'Poin (satu baris satu poin)', 6]], kajian: [['label', 'Ajakan'], ['judul', 'Judul kajian'], ['oleh', 'Pemateri'], ['hari', 'Hari dan tanggal'], ['jam', 'Jam', 2], ['tempat', 'Tempat']], jadwal: [['label', 'Label'], ['judul', 'Judul'], ['sub', 'Tanggal'], ['daftar', 'Daftar kajian (pisahkan tiap kajian dengan satu baris kosong)', 10]], ucapan: [['label', 'Ucapan'], ['untuk', 'Untuk'], ['pesan', 'Pesan', 3], ['dari', 'Dari'], ['ar', 'Doa dalam bahasa Arab', 3], ['tr', 'Terjemah', 3], ['src', 'Rujukan', 2]], penutup: [['judul', 'Judul'], ['teks', 'Keterangan', 2]] };
  function kolom() { const p = kini(); $('kolom').replaceChildren(...(p.j === 'dalil' && bahasa(p) === 'ar' ? (lengkapiAr(p), [['labelAr', 'Label'], ['ar', 'Teks Arab', 4], ['srcAr', 'Rujukan']]) : KOLOM[p.j]).flatMap(([k, l, b]) => { const e = document.createElement(b ? 'textarea' : 'input'), t = document.createElement('label'); if (b) e.rows = b; else e.type = 'text'; e.id = 'po-k-' + k; t.htmlFor = e.id; t.textContent = l; e.value = p[k] || ''; if (k === 'ar' || k === 'labelAr' || k === 'srcAr') { e.className = 'ar'; e.lang = 'ar'; } e.oninput = () => { p[k] = e.value; lukis(1); }; return [t, e]; })); }
  const ringkas = p => { const t = p._nama ? p._nama : p.j === 'jadwal' ? 'Semua kajian sepekan dalam satu poster' : p.j === 'ucapan' ? p.label : p.j === 'kajian' ? (p._kosong ? 'Tulis info kajian sendiri' : p.judul + ' · ' + p.hari + ' · ' + p.oleh) : p.j === 'poin' ? p.judul + ' (' + p.butir.split('\n').length + ' poin)' : p.j === 'dalil' ? p.label + (p.src ? ', ' + p.src.replace(/\n/g, ' · ') : '') + ': ' + (p.tr || p.ar) : p.teks; return t.length > 150 ? t.slice(0, 147).replace(/\s\S*$/, '') + '…' : t; };
  function daftar() {
    const d = st.data, l = st.jenis === 'kajian' ? JADWAL : st.jenis === 'ucapan' ? UCAPAN : st.jenis === 'paket' ? st.hal : d ? d[st.jenis] : null; $('bhs-k').hidden = st.jenis !== 'dalil' && st.jenis !== 'korsel'; $('jkabar').hidden = st.jenis !== 'kajian'; document.querySelectorAll('#po-jenis button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.j === st.jenis); const x = b.dataset.j; b.disabled = x !== 'kajian' && x !== 'ucapan' && (!d || (d[x] && !d[x].length) || (x === 'korsel' && !d.urut.length)); });
    $('isi').hidden = !(l && l.length > 1); if (l) $('isi').replaceChildren(...l.map((p, i) => { const a = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = ringkas(p); b.setAttribute('aria-pressed', i === (st.jenis === 'paket' ? st.i : st.pilih)); b.onclick = () => { if (st.jenis === 'paket') { st.i = i; pindah(0); return; } st.pilih = i; susun(1); }; a.append(b); return a; }));
  }
  function susun(diam) { const d = st.data; st.i = 0; st.hal = st.jenis === 'kajian' ? ((JADWAL[st.pilih] || JADWAL[0])._hal || [JADWAL[st.pilih] || JADWAL[0]]).map(x => Object.assign({}, x)) : st.jenis === 'ucapan' ? [Object.assign({}, UCAPAN[st.pilih])] : st.jenis === 'paket' ? d.paket.map(x => Object.assign({}, x)) : st.jenis === 'korsel' ? korsel(d, st.art) : [Object.assign({}, d[st.jenis][st.pilih])]; st.hal.forEach(p => { p._asli = kunciP(p); }); const s = $('isi').scrollTop; $('nama').textContent = st.jenis === 'kajian' ? (st.hal[0]._kosong ? 'Info kajian' : st.hal[0].judul) : st.jenis === 'ucapan' ? 'Kartu ucapan: ' + st.hal[0].label : st.art.judul; daftar(); if (diam) $('isi').scrollTop = s; if (st.jenis === 'ucapan') { const x = UCAPAN[st.pilih]; st.m = SEMUA.find(m => m.id === x._gm); st.warna = x._gw; H.isi = 'oto'; if (H.jenis === 'tanpa') H.jenis = 'ikon'; segarSemua(); if (diam) lengkapiUcapan(); } kolom(); lukis(); takarir(); }
  const jenis = j => { st.jenis = j; st.pilih = 0; susun(); if (j === 'kajian') jadwal(); if (j === 'ucapan') lengkapiUcapan(); };
  /* kartu ucapan: doa dari ayat dan hadis, nama serta pesan diisi sendiri */
  const UCAPAN = [{"j": "ucapan", "label": "Selamat atas pernikahan", "ar": "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ", "tr": "“Semoga Allah memberkahimu, memberkahi atasmu, dan mengumpulkan kalian berdua dalam kebaikan.”", "src": "Diriwayatkan oleh Ahmad dan empat imam\nBulughul Maram no. 972, sahih (Mahir Yasin al-Fahl)", "untuk": "Nama Kedua Mempelai", "pesan": "Semoga menjadi keluarga yang sakinah, mawadah, dan rahmah.", "dari": "Nama pengirim", "_ikon": "jabat", "_gm": "daun", "_gw": "mawar", "_rj": ""}, {"j": "ucapan", "label": "Selamat atas kelahiran", "ar": "", "tr": "", "src": "", "untuk": "Nama Buah Hati", "pesan": "Semoga Allah menjadikannya anak yang saleh dan penyejuk mata kedua orang tuanya.", "dari": "Nama pengirim", "_ikon": "bunga", "_gm": "krem", "_gw": "", "_rj": "25:74"}, {"j": "ucapan", "label": "Turut berduka cita", "ar": "إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى وَكُلٌّ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ", "tr": "“Sesungguhnya milik Allah apa yang Dia ambil dan milik-Nya apa yang Dia beri, dan segala sesuatu di sisi-Nya memiliki ajal yang ditentukan. Maka hendaklah ia bersabar dan mengharap pahala.”", "src": "HR. Bukhari no. 1284", "untuk": "Nama Almarhum", "pesan": "Semoga Allah mengampuninya, merahmatinya, dan memberi kesabaran kepada keluarga yang ditinggalkan.", "dari": "Keluarga besar atau lembaga", "_ikon": "daun", "_gm": "emas", "_gw": "hitam", "_rj": ""}, {"j": "ucapan", "label": "Semoga lekas sembuh", "ar": "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ", "tr": "“Aku memohon kepada Allah Yang Mahaagung, Rabb 'Arsy yang agung, agar Dia menyembuhkanmu.”", "src": "HR. Abu Dawud no. 3106, sahih (Al-Albani)", "untuk": "Nama Saudara Kita", "pesan": "Semoga sakitnya menjadi penghapus dosa dan Allah segera menyembuhkannya.", "dari": "Nama pengirim", "_ikon": "hati", "_gm": "daun", "_gw": "tosca", "_rj": ""}, {"j": "ucapan", "label": "Selamat Idulfitri", "ar": "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكَ", "tr": "“Semoga Allah menerima (amal) dari kami dan darimu.”", "src": "Ucapan para sahabat pada hari raya\nSanadnya dinilai hasan oleh Ibnu Hajar (Fathul Bari)", "untuk": "Nama Keluarga", "pesan": "Semoga hari raya ini membawa kebahagiaan dan keberkahan.", "dari": "Nama pengirim", "_ikon": "hadiah", "_gm": "rozet", "_gw": "zamrud", "_rj": ""}, {"j": "ucapan", "label": "Selamat Iduladha", "ar": "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكَ", "tr": "“Semoga Allah menerima (amal) dari kami dan darimu.”", "src": "Ucapan para sahabat pada hari raya\nSanadnya dinilai hasan oleh Ibnu Hajar (Fathul Bari)", "untuk": "Nama Keluarga", "pesan": "Semoga hari raya ini membawa kebahagiaan dan keberkahan.", "dari": "Nama pengirim", "_ikon": "kabah", "_gm": "gerbang", "_gw": "marun", "_rj": ""}, {"j": "ucapan", "label": "Selamat menyambut Ramadan", "ar": "إِذَا دَخَلَ شَهْرُ رَمَضَانَ فُتِّحَتْ أَبْوَابُ السَّمَاءِ، وَغُلِّقَتْ أَبْوَابُ جَهَنَّمَ، وَسُلْسِلَتِ الشَّيَاطِينُ", "tr": "“Apabila bulan Ramadhan masuk, pintu-pintu langit dibuka, pintu-pintu Jahanam ditutup, dan setan-setan dibelenggu.”", "src": "HR. Bukhari no. 1899", "untuk": "Nama Keluarga", "pesan": "Semoga Allah memudahkan kita berpuasa, salat malam, dan membaca Al-Qur’an.", "dari": "Nama pengirim", "_ikon": "lentera", "_gm": "lentera", "_gw": "", "_rj": ""}, {"j": "ucapan", "label": "Selamat jalan", "ar": "أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ", "tr": "“Aku menitipkan kepada Allah agamamu, amanahmu, dan penutup-penutup amalmu.”", "src": "HR. Tirmidzi no. 3443, sahih (Al-Albani)", "untuk": "Nama Musafir atau Jamaah", "pesan": "Semoga perjalanannya lancar, ibadahnya diterima, dan pulang dengan selamat.", "dari": "Nama pengirim", "_ikon": "ombak", "_gm": "laut", "_gw": "", "_rj": ""}, {"j": "ucapan", "label": "Selamat atas kelulusan", "ar": "«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا، يُفَقِّهْهُ فِي الدِّينِ»", "tr": "“Barangsiapa Allah menghendaki kebaikan baginya, Dia memahamkannya dalam agama.”", "src": "Diriwayatkan oleh al-Bukhari dan Muslim\nBulughul Maram no. 1522", "untuk": "Nama Lulusan", "pesan": "Semoga ilmunya bermanfaat dan penuh berkah.", "dari": "Nama pengirim", "_ikon": "buku", "_gm": "buku", "_gw": "biru", "_rj": ""}, {"j": "ucapan", "label": "Terima kasih", "ar": "جَزَاكَ اللَّهُ خَيْرًا", "tr": "“Semoga Allah membalasmu dengan kebaikan.”", "src": "Dari hadis Usamah bin Zaid\nBulughul Maram no. 1369, sahih (Mahir Yasin al-Fahl)", "untuk": "Nama Donatur atau Panitia", "pesan": "Semoga Allah memberkahi harta, waktu, dan tenaga yang telah diberikan.", "dari": "Nama pengirim", "_ikon": "bintang", "_gm": "mihrab", "_gw": "", "_rj": ""}];
  async function lengkapiUcapan() { const p = kini(), x = UCAPAN[st.pilih]; if (x._rj && !x.ar) { try { const [s, a] = x._rj.split(':').map(Number), y = await MIDalil.ayat(s, a); if (y) { Object.assign(x, { ar: y.ar, tr: y.tr, src: y.src }); if (kini() === p && !p.ar) { Object.assign(p, { ar: y.ar, tr: y.tr, src: y.src }); kolom(); lukis(); } } } catch (e) { /* kartu tetap bisa dipakai tanpa ayat */ } } }
  /* info kajian diambil dari laman Jadwal; yang sudah lewat tidak ditampilkan */
  let minta = '';
  /* semua kajian tujuh hari ke depan, termasuk kajian rutin selama masih berlaku di laman Jadwal */
  function pekan(D, h, l, hari) {
    const akhir = new Date(hari + 'T00:00:00Z'); akhir.setUTCDate(akhir.getUTCDate() + 6); const sd = akhir.toISOString().slice(0, 10), z = (e, q) => rapi((e.querySelector(q) || {}).textContent), tgl = (s, o) => new Intl.DateTimeFormat('id-ID', Object.assign({ timeZone: 'UTC' }, o)).format(new Date(s + 'T00:00:00Z')).replace(/^Minggu/, 'Ahad');
    const a = l.filter(x => sd >= x._t.slice(0, 10)).map(x => ({ t: x._t, judul: x.judul, oleh: x.oleh, jam: x.jam.replace('\n', ' · ') })), batas = (h.match(/'(\d{4}-\d\d-\d\d)'\s*>=\s*date/) || [])[1];
    if (batas) D.querySelectorAll('.mi-weekly-event').forEach(e => { const nama = z(e, '.mi-date strong').toLowerCase(), jam = z(e, '.mi-time small').split(' · '); for (let i = 0; i < 7; i++) { const d = new Date(hari + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + i); const s = d.toISOString().slice(0, 10); if (batas >= s && tgl(s, { weekday: 'long' }).toLowerCase() === nama) a.push({ t: s + e.dataset.was, judul: z(e, '.mi-detail h4'), oleh: z(e, '.mi-detail p'), jam: jam.slice(1).concat(jam[0]).join(' · ') }); } });
    if (!a.length) return null; a.sort((x, y) => x.t.localeCompare(y.t)); const muat = a.length > 5 ? Math.ceil(a.length / Math.ceil(a.length / 5)) : 5, hal = [], sub = tgl(hari, { day: 'numeric', month: 'long' }) + ' sampai ' + tgl(sd, { day: 'numeric', month: 'long', year: 'numeric' });
    for (let i = 0; i < a.length; i += muat) hal.push({ j: 'jadwal', label: 'Markaz Inayah', judul: 'Jadwal Kajian Sepekan', sub, daftar: a.slice(i, i + muat).map(x => [tgl(x.t.slice(0, 10), { weekday: 'long', day: 'numeric', month: 'long' }), x.judul, x.oleh, x.jam].join('\n')).join('\n\n'), _url: 'https://markazinayah.com/jadwal/', _ikon: 'kalender' });
    return Object.assign({ _hal: hal }, hal[0]);
  }
  let sudahJadwal = 0; async function jadwal() {
    if (sudahJadwal || DEMO && !window.MP_JADWAL) return; sudahJadwal = 1; $('jkabar').textContent = 'Mengambil jadwal kajian…';
    try {
      const h = DEMO ? window.MP_JADWAL : await (await fetch('/jadwal/', { credentials: 'omit' })).text(), D = new DOMParser().parseFromString(h, 'text/html'), kini0 = new Date(Date.now() - 36e5 * 1), hari = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(kini0), z = (e, q) => rapi((e.querySelector(q) || {}).textContent), l = [];
      D.querySelectorAll('.mi-event[data-date]').forEach(e => { if (hari > e.dataset.date) return; const jam = z(e, '.mi-time small').split(' · '), was = jam.filter(x => /WAS/.test(x)), lain = jam.filter(x => !/WAS/.test(x)), hij = z(e, '.mi-date strong'); l.push({ j: 'kajian', label: 'Hadirilah Kajian Islam', judul: z(e, '.mi-detail h4'), oleh: z(e, '.mi-detail p'), hari: z(e, '.mi-date span') + (hij ? ' · ' + hij : ''), jam: lain.length === 3 && was.length ? lain.slice(0, 2).join(' · ') + '\n' + lain[2] + ' · ' + was[0] : jam.join(' · '), tempat: 'Zoom dan YouTube Markaz Inayah', _t: e.dataset.date + e.dataset.was, _url: 'https://markazinayah.com/jadwal/' }); });
      l.sort((a, b) => a._t.localeCompare(b._t)); const bersih = l.filter((x, i) => x.judul && l.findIndex(y => y._t + y.judul === x._t + x.judul) === i).slice(0, 25); bersih.forEach((x, i) => JADWAL.splice(i, 0, x));
      const sp = pekan(D, h, bersih, hari); if (sp) JADWAL.unshift(sp);
      $('jkabar').textContent = l.length ? 'Diambil dari laman Jadwal Markaz Inayah. Ketuk kajian yang diinginkan.' : 'Belum ada kajian mendatang di laman Jadwal.';
      if (st.jenis === 'kajian' && JADWAL.length > 1) { const p = kini(), asli = Object.keys(KAJIAN).every(k => p[k] === KAJIAN[k]); const mau = minta === 'sepekan' ? 0 : minta ? JADWAL.findIndex(x => x._t === minta) : -1; st.pilih = mau >= 0 ? mau : !asli ? JADWAL.length - 1 : JADWAL[0]._hal ? 1 : 0; if (asli || mau >= 0) susun(); else daftar(); minta = ''; }
    } catch (e) { sudahJadwal = 0; $('jkabar').textContent = 'Jadwal belum bisa diambil. Info kajian tetap bisa ditulis sendiri.'; }
  }
  function takarir() { const p = st.jenis === 'paket' ? kini() : st.hal[0], u = p._url || (st.art && st.jenis !== 'kajian' && st.jenis !== 'ucapan' ? st.art.url : ''), sah = ID.resmi(), ekorT = p.j === 'kajian' || p.j === 'jadwal' ? 'Jadwal lengkap' : p.j === 'dalil' && !(st.art && st.art.id) ? 'Lihat di Maktabah Hadis' : 'Baca selengkapnya', inti = p.j === 'sampul' ? rapi(st.art.judul) + '\n\nGeser untuk membaca ringkasannya.' : p.j === 'kutipan' ? rapi(p.teks) : p.j === 'dalil' ? (bahasa(p) === 'ar' ? rapi(p.ar) + (p.srcAr ? '\n(' + p.srcAr + ')' : '') : rapi(p.tr) + (p.src ? '\n(' + p.src.replace(/\n/g, ' · ') + ')' : '')) : p.j === 'poin' ? rapi(p.judul) + '\n\n' + p.butir.split('\n').filter(rapi).map((x, i) => i + 1 + '. ' + rapi(x)).join('\n') : p.j === 'jadwal' ? p.judul + '\n' + p.sub + '\n\n' + st.hal.map(x => x.daftar).join('\n\n') : p.j === 'ucapan' ? [p.label, p.untuk, p.pesan, p.ar, p.tr && (p.tr + (p.src ? ' (' + p.src.replace(/\n/g, ', ') + ')' : '')), p.dari].map(rapi).filter(Boolean).join('\n\n') : [p.label, p.judul, p.oleh, p.hari, (p.jam || '').replace(/\s*\n\s*/g, ' · '), p.tempat].map(rapi).filter(Boolean).join('\n'); const ekor = sah ? (u ? '\n\n' + ekorT + ':\n' + u : '') + '\n\n#MarkazInayah' : ''; return (inti.length + ekor.length > 495 && st.art && st.art.id ? rapi(st.art.judul) : inti) + ekor; }
  function pasang(art, html) {
    const d = olah(html, art); st.art = art; st.data = d; const j = ['dalil', 'kutipan', 'poin'].find(k => d[k].length); $('nama').textContent = art.judul;
    if (!j) { st.data = null; jenis('kajian'); return false; } jenis(st.jenis !== 'kajian' && (st.jenis === 'korsel' || (d[st.jenis] || []).length) ? st.jenis : j); return true;
  }
  const halus = e => e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }), gulir = () => halus($('jenis').closest('.kotak'));
  /* bilah kecil di atas layar: hasil tetap terlihat dan mengikuti selama mengatur, poster utama ada di akhir */
  const BM = document.createElement('div'); BM.id = 'mi-poster-mini'; BM.hidden = true; BM.setAttribute('role', 'region'); BM.setAttribute('aria-label', 'Pratinjau kecil'); BM.innerHTML = '<canvas aria-hidden="true"></canvas><div><span></span><button type="button" class="lj" hidden>Lanjut ›</button><button type="button" class="ud">Lihat dan unduh</button></div>'; document.body.append(BM);
  const keHasil = () => { halus($('hasilp')); $('hasilp').focus({ preventScroll: true }); }; BM.querySelector('.ud').onclick = BM.firstChild.onclick = keHasil; BM.querySelector('.lj').onclick = () => $('maju').click();
  const segarMini = () => { const a = $('kanvas'), c = BM.firstChild, k = 2 * Math.min(128 / a.width, 132 / a.height); c.width = Math.round(a.width * k); c.height = Math.round(a.height * k); c.style.width = c.width / 2 + 'px'; c.getContext('2d').drawImage(a, 0, 0, c.width, c.height); const t = $('awas').textContent ? 'Ada tulisan yang terpotong' : st.hal.length > 1 ? 'Slide ' + (st.i + 1) + '/' + st.hal.length : 'Hasil poster', q = BM.querySelector('span'); if (q.textContent !== t) q.textContent = t; BM.querySelector('.lj').hidden = st.hal.length < 2; };
  /* letak dihitung tiap kali laman bergeser atau berubah tinggi, jadi tidak terlewat walau digulir cepat */
  let letakNanti = 0; const letak = () => { letakNanti = 0; const bar = document.getElementById('wpadminbar'), nav = document.querySelector('.fixed-nav'); let a = 0; [nav, bar].forEach(e => { if (e) if (getComputedStyle(e).position === 'fixed') { const r = e.getBoundingClientRect(); if (r.top < 60) a = Math.max(a, r.bottom); } }); BM.style.top = a + 'px'; const h = $('hasilp').getBoundingClientRect(); BM.hidden = matchMedia('(min-width:860px)').matches ? h.bottom > a + 160 : !($('jenis').closest('.kotak').getBoundingClientRect().top < innerHeight * .45) || h.top < innerHeight * .55; }, jadwalLetak = () => { if (!letakNanti) letakNanti = requestAnimationFrame(letak); };
  addEventListener('scroll', jadwalLetak, { passive: true }); addEventListener('resize', jadwalLetak); if (window.ResizeObserver) new ResizeObserver(jadwalLetak).observe($('hasilp').closest('.kerja')); jadwalLetak();

  /* ---------- ambil artikel ---------- */
  async function buka(id, diam) {
    $('ckabar').textContent = 'Membuka artikel…';
    try { let a; if (DEMO) a = DEMO.find(x => x.id === id); else { const r = await fetch(API + '/' + id + '?_fields=id,title,link,content'); if (!r.ok) throw 0; const p = await r.json(); a = { id, judul: bersih(p.title.rendered), url: p.link, html: p.content.rendered }; }
      const ok = pasang({ id, judul: a.judul, url: a.url }, a.html); const th = st.art && st.art.id === id && st.data ? st.data.tahan : 0; $('ckabar').textContent = !ok ? 'Artikel ini tidak memuat kutipan yang bisa dijadikan poster. Silakan pilih artikel lain.' : th ? th + ' hadis atau riwayat dari artikel ini tidak ditawarkan sebagai poster, karena derajatnya dikritik atau sedang dibahas di artikelnya.' : ''; if (ok && !diam) { gulir(); if (!DEMO) history.replaceState(history.state, '', '#artikel-' + id); }
    } catch (e) { $('ckabar').textContent = 'Artikel belum bisa dibuka. Periksa jaringan, lalu coba lagi.'; }
  }
  let urut = 0, jeda; const tampil = l => { $('hasil').replaceChildren(...l.map(p => { const a = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = p.judul; b.onclick = () => buka(p.id); a.append(b); return a; })); $('hasil').hidden = !l.length; };
  let awal = [];
  async function cari() {
    const q = $('cari').value.trim(), no = ++urut; if (q.length < 3) { tampil(awal); $('ckabar').textContent = ''; return; }
    if (DEMO) { const l = DEMO.filter(a => q.toLowerCase().split(/\s+/).every(k => a.judul.toLowerCase().includes(k))); tampil(l); $('ckabar').textContent = l.length ? '' : 'Di demo ini hanya ada ' + DEMO.length + ' artikel contoh.'; return; }
    try { const t = q.match(/markazinayah\.com\/([\w%-]+)/i); const j = await (await fetch(API + (t ? '?slug=' + t[1] : '?search=' + encodeURIComponent(q) + '&per_page=12') + '&_fields=id,title')).json(); if (no !== urut) return; if (t && j.length) return buka(j[0].id); tampil(j.map(p => ({ id: p.id, judul: bersih(p.title.rendered) }))); $('ckabar').textContent = j.length ? '' : 'Tidak ada artikel yang cocok. Coba kata lain.'; } catch (e) { $('ckabar').textContent = 'Pencarian belum berhasil. Periksa jaringan, lalu coba lagi.'; }
  }
  function tulis() {
    const t = $('teks').value.trim(); if (t.length < 5) { $('tkabar').textContent = 'Tulis dulu isinya.'; return; }
    const baris = t.split(/\n+/).map(rapi).filter(Boolean), arab = x => (x.match(/[\u0620-\u064A]/g) || []).length > (x.match(/[a-z]/gi) || []).length, art = { judul: 'Tulisan sendiri', url: '', sendiri: 1 }; let d = { kutipan: [], dalil: [], poin: [], urut: [] };
    const ar = baris.filter(arab), lt = baris.filter(x => !arab(x));
    if (ar.length && t.length < 1200) { const i = lt.findIndex((x, n) => n && /^\(?\s*(QS|HR|Q\.S|H\.R|Muttafaq)/i.test(x)), src = i > 0 ? sumber(lt.splice(i, 1)[0]) : ''; d.dalil.push({ j: 'dalil', label: /^QS|^Q\.S/i.test(src) ? 'Al-Qur’an' : src ? 'Hadis' : '', ar: ar.join('\n'), tr: lt.join('\n'), src }); }
    if (ar.length && !lt.length && baris.length > 2 && /\n\s*([\d٠-٩]{1,2}[.)-]|[-•*])\s*/.test(t)) d.poin.push({ j: 'poin', judul: baris[0].replace(/:$/, ''), butir: baris.slice(1, 8).map(x => x.replace(/^\s*([\d٠-٩]{1,2}[.)-]|[-•*])\s*/, '')).join('\n') });
    if (!ar.length && t.length > 700) { const h = MIPilah.dariTeks ? MIPilah.dariTeks(t) : null; if (h && h.html) { art.judul = h.judul || art.judul; d = olah(h.html, art); } }
    if (!d.kutipan.length && !ar.length) { d.kutipan.push({ j: 'kutipan', teks: t.length > 420 ? baris[0] : baris.join('\n'), oleh: '' }); if (baris.length > 2) d.poin.push({ j: 'poin', judul: baris[0].replace(/:$/, ''), butir: baris.slice(1, 8).map(x => x.replace(/^\s*(\d{1,2}[.)]|[-•*])\s*/, '')).join('\n') }); }
    st.art = art; st.data = d; $('nama').textContent = art.judul; $('tkabar').textContent = ''; jenis(d.poin.length && /\n\s*([\d٠-٩]{1,2}[.)-]|[-•*])\s/.test(t) ? 'poin' : ['kutipan', 'dalil', 'poin'].find(k => d[k].length)); gulir();
  }

  /* ---------- keluaran ---------- */
  /* mutu gambar: tulisan dan hiasan digambar ulang pada ukuran itu, bukan diperbesar */
  const MUTU = { fhd: ['Full HD', 1], '2k': ['2K', 4 / 3], '4k': ['4K Ultra HD', 2] }; let mutu = 'fhd'; try { mutu = localStorage.getItem('mi-poster-mutu') || mutu; } catch (e) { /* tidak apa-apa */ } if (!MUTU[mutu]) mutu = 'fhd';
  const lukisPada = async (i, k) => { const p = st.hal[i], [W, H] = UK[st.ukuran], c = document.createElement('canvas'); await siapHuruf(p); gambar(c, modelnya(p), p, W, H, ...urutan(i), k); const b = await new Promise(r => c.toBlob(r, 'image/png')); c.width = c.height = 1; return b; };
  let turunMutu = 0; const berkas = async i => { const k = MUTU[mutu][1]; let b = null; turunMutu = 0; try { b = await lukisPada(i, k); } catch (e) { if (k === 1) throw e; } if (!b && k > 1) { turunMutu = 1; b = await lukisPada(i, 1); } if (!b) throw new Error('gambar'); return b; };
  const ketMutu = () => { const [W, H] = UK[st.ukuran], k = MUTU[mutu][1]; $('mutu-k').textContent = W * k + ' × ' + H * k + ' piksel. ' + (mutu === 'fhd' ? 'Pas untuk Instagram, Facebook, dan status WhatsApp.' : mutu === '2k' ? 'Lebih tajam saat diperbesar, ukuran berkasnya sedang.' : 'Paling tajam, cocok untuk dicetak atau layar besar. Berkasnya lebih besar, dan di WhatsApp sebaiknya dikirim sebagai dokumen.'); };
  const namaB = i => ((st.jenis === 'paket' ? st.hal[i]._tgl + ' ' + st.hal[i]._nama.split(': ').pop() : st.jenis === 'ucapan' ? 'kartu ' + st.hal[0].label : st.jenis === 'kajian' ? rapi(st.hal[0].judul) : st.art.judul).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'poster') + (st.hal.length > 1 ? '-' + String(i + 1).padStart(2, '0') : '-' + st.jenis) + (mutu === 'fhd' ? '' : '-' + mutu) + '.png';
  let simpanDemo = null; if (DEMO && window.claude && claude.use) claude.use('downloads').then(d => { simpanDemo = d; }).catch(() => 0);
  async function simpan(b, n) { if (simpanDemo) return simpanDemo.save({ filename: n, data: b }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); }
  async function unduh(l) { $('unduh').disabled = $('satu').disabled = true; try { for (let k = 0; k < l.length; k++) { $('kabar').textContent = l.length > 1 ? 'Menyimpan gambar ' + (k + 1) + ' dari ' + l.length + '…' : 'Menyimpan…'; await simpan(await berkas(l[k]), namaB(l[k])); if (l.length > 1) await new Promise(r => setTimeout(r, 450)); } $('kabar').textContent = turunMutu ? 'Selesai, tetapi dalam Full HD karena memori HP ini tidak cukup untuk mutu itu.' : 'Selesai. Periksa folder Unduhan.'; } catch (e) { $('kabar').textContent = 'Unduhan tidak jadi disimpan.'; } $('unduh').disabled = $('satu').disabled = false; }
  const coba = new File(['x'], 'x.png', { type: 'image/png' }), bisaBagi = !DEMO && navigator.canShare && navigator.canShare({ files: [coba] }); $('bagi').hidden = !bisaBagi;
  $('bagi').onclick = async () => { try { $('kabar').textContent = 'Menyiapkan gambar…'; const f = []; for (let i = 0; i < st.hal.length; i++) f.push(new File([await berkas(i)], namaB(i), { type: 'image/png' })); await navigator.share({ files: f, text: takarir() }); $('kabar').textContent = ''; } catch (e) { $('kabar').textContent = e.name === 'AbortError' ? '' : 'Belum bisa dibagikan langsung. Unduh dulu gambarnya.'; } };
  $('unduh').onclick = () => unduh(st.hal.map((_, i) => i)); $('satu').onclick = () => unduh([st.i]);
  $('salin').onclick = async () => { try { await navigator.clipboard.writeText(takarir()); $('kabar').textContent = 'Caption sudah disalin.'; } catch (e) { $('kabar').textContent = 'Caption belum bisa disalin di peramban ini.'; } };


  /* ---------- poster bergerak: direkam di perangkat, tanpa server dan tanpa musik ---------- */
  const JV = window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? ['video/mp4;codecs=avc1.42E01F', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) : '';
  let merekam = 0, videoB = null, videoU = '';
  async function gerak() {
    if (merekam) return; const K = $('vkabar'); if (!JV) { K.textContent = 'Peramban ini belum bisa membuat video. Coba lewat Chrome atau Safari terbaru.'; return; }
    merekam = 1; $('vbuat').disabled = true; $('vhasil').hidden = true; const p = Object.assign({}, kini()), m = modelnya(kini()), w = warnanya(kini());
    try {
      const [W, Hh] = UK[st.ukuran], k = 720 / W, U = urutan(st.i), buat = l => { const c = document.createElement('canvas'), r = gambar(c, m, p, W, Hh, U[0], U[1], k, w, 0, l); return [c, r]; };
      await siapHuruf(p, m); const [bg, R] = buat({ latar: 1 }), lap = R.blok.map((b, i) => { const [c] = buat({ k: i }), y = Math.max(0, Math.floor((b.y - 40) * k)), h = Math.min(c.height - y, Math.ceil((b.h + 80) * k)), d = document.createElement('canvas'); d.width = c.width; d.height = h; d.getContext('2d').drawImage(c, 0, -y); c.width = c.height = 1; return { c: d, y }; });
      const huruf = [p.ar, p.tr, p.teks, p.butir, p.daftar, p.pesan].join('').length, D = Math.max(9, Math.min(16, 7 + huruf / 60)), jeda = Math.min(.6, 3.2 / lap.length), c = document.createElement('canvas'), g = c.getContext('2d'), A = (WR[w] || WR[m.w])[m.isi === 'gelap' ? 'a' : 'b']; c.width = bg.width; c.height = bg.height;
      let s = 5; const acak = () => (s = (s * 16807) % 2147483647) / 2147483647, titik = Array.from({ length: 26 }, () => ({ x: acak(), y: acak(), r: 2 + acak() * 5, v: .02 + acak() * .04, f: acak() * 6 }));
      const bingkai = t => { g.globalAlpha = 1; g.drawImage(bg, 0, 0); g.fillStyle = A; titik.forEach(q => { const y = ((q.y - t * q.v) % 1 + 1) % 1; g.globalAlpha = Math.max(0, .22 + .2 * Math.sin(t * 1.6 + q.f)); g.beginPath(); g.arc((q.x + Math.sin(t * .5 + q.f) * .012) * c.width, y * c.height, q.r, 0, TAU); g.fill(); }); /* gambar pertama sudah lengkap supaya jadi sampul video, lalu tulisannya muncul satu per satu */ lap.forEach((l, i) => { const e = Math.max(0, Math.min(1, (t - 1 - i * jeda) / .75)), z = t < 1 ? Math.max(0, Math.min(1, (.95 - t) / .25)) : 1 - Math.pow(1 - e, 3); if (!z) return; g.globalAlpha = z; g.drawImage(l.c, 0, l.y + (t < 1 ? 0 : (1 - z) * 30)); }); g.globalAlpha = 1; };
      bingkai(0); const rek = new MediaRecorder(c.captureStream(30), { mimeType: JV, videoBitsPerSecond: 5e6 }), pot = []; rek.ondataavailable = e => { if (e.data.size) pot.push(e.data); }; const usai = new Promise(y => { rek.onstop = y; }), T0 = performance.now(), layar = $('kanvas').getContext('2d'); rek.start(500);
      await new Promise(y => { let detik = -1; const langkah = () => { const t = (performance.now() - T0) / 1000; bingkai(Math.min(t, D)); layar.setTransform(1, 0, 0, 1, 0, 0); layar.drawImage(c, 0, 0, $('kanvas').width, $('kanvas').height); const sisa = Math.ceil(D - t); if (sisa !== detik) { detik = sisa; K.textContent = 'Merekam, ' + Math.max(0, sisa) + ' detik lagi. Biarkan laman ini terbuka.'; } if (t > D + .2) y(); else requestAnimationFrame(langkah); }; requestAnimationFrame(langkah); });
      rek.stop(); await usai; const jn = JV.split(';')[0]; videoB = new File(pot, namaB(st.i).replace(/(-2k|-4k)?\.png$/, jn === 'video/mp4' ? '.mp4' : '.webm'), { type: jn }); if (videoU) URL.revokeObjectURL(videoU); videoU = URL.createObjectURL(videoB); $('video').src = videoU; $('vhasil').hidden = false; $('vbagi').hidden = DEMO || !(navigator.canShare && navigator.canShare({ files: [videoB] }));
      K.textContent = jn === 'video/mp4' ? 'Videonya jadi.' : 'Videonya jadi dalam format WebM. Bila WhatsApp menolaknya, buat lewat Chrome atau Safari versi terbaru.';
    } catch (e) { K.textContent = 'Videonya belum berhasil dibuat. Coba lagi, atau pakai unduhan PNG.'; }
    merekam = 0; $('vbuat').disabled = false; lukis();
  }
  $('vbuat').onclick = gerak; $('vunduh').onclick = () => { if (videoB) simpan(videoB, videoB.name); };
  $('vbagi').onclick = async () => { try { await navigator.share({ files: [videoB], text: takarir() }); } catch (e) { if (e.name !== 'AbortError') $('vkabar').textContent = 'Belum bisa dibagikan langsung. Unduh dulu videonya.'; } };

  /* ---------- tombol ---------- */
  Object.keys(JN).forEach(j => { const b = document.createElement('button'); b.type = 'button'; b.dataset.j = j; b.textContent = JN[j]; b.onclick = () => jenis(j); $('jenis').append(b); });
  [['4x5', '4:5 Feed'], ['3x4', '3:4 Feed baru'], ['1x1', '1:1 Persegi'], ['9x16', '9:16 Story']].forEach(([k, n]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.u = k; b.textContent = n; b.setAttribute('aria-pressed', k === st.ukuran); b.onclick = () => { st.ukuran = k; [...$('ukuran').children].forEach(c => c.setAttribute('aria-pressed', c === b)); ketMutu(); lukis(); }; $('ukuran').append(b); });
  const SEMUA = [...M, ...FOTO], pilih = (kot, isi, ambil, taruh) => { isi.forEach(([k, n, tandai]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = k; if (tandai) b.append(tandai); b.append(n); b.setAttribute('aria-pressed', k === ambil()); b.onclick = () => { taruh(k); segar(kot, ambil()); }; $(kot).append(b); }); }, segar = (kot, v) => [...$(kot).children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
  function daftarModel() { terlihat.clear(); antre.clear(); if (jaga) jaga.disconnect(); $('model').replaceChildren(...SEMUA.filter(m => st.kat === 'semua' || m.k === st.kat).map(m => { const b = document.createElement('button'), c = document.createElement('canvas'), s = document.createElement('span'); c.width = 200; c.height = 250; s.textContent = m.nama; b.type = 'button'; b.dataset.m = m.id; b.setAttribute('aria-pressed', m === st.m); b.append(c, s); b.onclick = () => ganti(m); if (jaga) jaga.observe(b); return b; })); $('gfoto').hidden = st.kat !== 'foto' && st.m.k !== 'foto'; if (!jaga) mini(); }
  function ganti(m) { setModel(m); $('gfoto').hidden = m.k !== 'foto' && st.kat !== 'foto'; if (m.k === 'foto') { isiLatar(); if (!st.foto) return pakaiLatar('fajar'); } lukis(); }
  pilih('kat', KAT.map(([k, n]) => [k, n + (k === 'semua' ? ' (' + SEMUA.length + ')' : '')]), () => st.kat, k => { st.kat = k; daftarModel(); if (k === 'foto') { isiLatar(); if (!st.foto) pakaiLatar('fajar', 1); } });
  /* latar siap pakai */
  const segarLatar = () => [...$('latar').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.latar));
  async function pakaiLatar(k, diam) { try { $('fkabar').textContent = MILatar.lukis.includes(k) ? '' : 'Memuat latar…'; const c = await MILatar.ambil(k); st.foto = c; st.latar = k; if (st.m.k !== 'foto' && !diam) st.m = FOTO[0]; $('fkabar').textContent = ''; $('gfoto').hidden = st.kat !== 'foto' && st.m.k !== 'foto'; segarLatar(); lukis(); } catch (e) { $('fkabar').textContent = 'Latar belum bisa dimuat. Pilih latar lain.'; } }
  let latarJadi = 0; function isiLatar() { if (latarJadi) return; latarJadi = 1; const l = MILatar.daftar.filter(x => !DEMO || MILatar.lukis.includes(x[0])); $('latar').replaceChildren(...l.map(([k, n]) => { const b = document.createElement('button'), c = document.createElement('canvas'), s = document.createElement('span'); c.width = 144; c.height = 192; b.type = 'button'; b.dataset.v = k; s.textContent = n; b.append(c, s); b.onclick = () => pakaiLatar(k); return b; })); segarLatar();
    (async () => { for (const b of [...$('latar').children]) { try { const i = await MILatar.ambil(b.dataset.v), c = b.firstChild, s = Math.max(c.width / i.width, c.height / i.height); c.getContext('2d').drawImage(i, (c.width - i.width * s) / 2, (c.height - i.height * s) / 2, i.width * s, i.height * s); } catch (e) { b.hidden = true; } await new Promise(y => setTimeout(y, 20)); } })(); }
  const warnaTanda = p => { const i = document.createElement('i'); i.style.background = p ? 'linear-gradient(135deg,' + p.t + ' 0 38%,' + p.s + ' 38% 68%,' + p.a + ' 68%)' : 'conic-gradient(#0c7257,#1490a8,#6a4aa6,#c0678a,#c0593a,#eac978,#0c7257)'; return i; };
  pilih('warna', [['', 'Asli', warnaTanda()], ...Object.keys(WR).map(k => [k, WR[k].n, warnaTanda(WR[k])])], () => st.warna, k => { setWarna(k); lukis(); });
  pilih('mutu', Object.keys(MUTU).map(k => [k, MUTU[k][0]]), () => mutu, k => { mutu = k; try { localStorage.setItem('mi-poster-mutu', k); } catch (e) { /* tidak apa-apa */ } ketMutu(); }); ketMutu();
  pilih('huruf', Object.entries(HRF), () => st.huruf, k => { st.huruf = k; lukis(); }); pilih('arab', Object.keys(HAR).map(k => [k, HAR[k][1]]), () => st.arab, k => { st.arab = k; lukis(); });
  pilih('rata', [['oto', 'Sesuai model'], ['tengah', 'Tengah'], ['kiri', 'Kiri']], () => st.rata, k => { st.rata = k; lukis(); });
  $('acak').onclick = () => { const a = l => l[Math.floor(Math.random() * l.length)], l = M.filter(m => m !== st.m && (st.kat === 'semua' || st.kat === 'foto' || m.k === st.kat)); setModel(a(l)); setWarna(a(['', ...Object.keys(WR)])); segar('warna', warnanya(kini())); $('gfoto').hidden = st.kat !== 'foto'; lukis(); };

  /* ---------- hiasan ikon dan emoji ---------- */
  const H = st.hias, bukaHias = () => { $('hias-k').hidden = H.jenis === 'tanpa'; if (H.jenis === 'tanpa') return; const l = H.jenis === 'ikon' ? Object.keys(MIHias.I) : MIHias.E; if (H.isi !== 'oto' && !l.includes(H.isi)) H.isi = 'oto';
    $('hias-i').replaceChildren(...['oto', ...l].map(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = k; if (k === 'oto') { b.textContent = 'Sesuai isi'; b.className = 'oto'; } else if (H.jenis === 'ikon') { b.setAttribute('aria-label', MIHias.I[k][0]); b.title = MIHias.I[k][0]; b.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="' + MIHias.I[k][1] + '"/></svg>'; } else b.textContent = k; b.setAttribute('aria-pressed', k === H.isi); b.onclick = () => { H.isi = k; segar('hias-i', k); lukis(); }; return b; })); };
  pilih('hias-j', [['tanpa', 'Tanpa'], ['ikon', 'Ikon'], ['emoji', 'Emoji']], () => H.jenis, k => { H.jenis = k; bukaHias(); lukis(); });
  pilih('hias-l', [['atas', 'Di atas tulisan'], ['tabur', 'Tabur halus'], ['besar', 'Besar di latar']], () => H.letak, k => { H.letak = k; lukis(); });
  pilih('bhs', [['dua', 'Arab dan Indonesia'], ['ar', 'Arab saja'], ['id', 'Indonesia saja']], () => st.bhs, k => { st.bhs = k; kolom(); lukis(); });
  const segarSemua = () => { segar('warna', st.warna); segar('huruf', st.huruf); segar('arab', st.arab); segar('rata', st.rata); segar('bhs', st.bhs); segar('hias-j', H.jenis); segar('hias-l', H.letak); bukaHias(); [...$('ukuran').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.u === st.ukuran)); ketMutu(); $('besar').value = Math.round(st.besar * 100); $('gelap').value = st.gelap; $('gfoto').hidden = st.m.k !== 'foto' && st.kat !== 'foto'; };

  /* ---------- gaya simpanan (di perangkat ini saja) ---------- */
  const KG = 'mi-poster-gaya'; let gaya = []; try { gaya = JSON.parse(localStorage.getItem(KG)) || []; } catch (e) { gaya = []; } if (!Array.isArray(gaya)) gaya = [];
  const catat = () => { try { localStorage.setItem(KG, JSON.stringify(gaya)); return true; } catch (e) { return false; } };
  function pakaiGaya(x) { st.m = SEMUA.find(m => m.id === x.m) || st.m; ['warna', 'huruf', 'arab', 'rata', 'ukuran', 'besar', 'gelap', 'bhs'].forEach(k => { if (x[k] !== undefined) st[k] = x[k]; }); if (!UK[st.ukuran]) st.ukuran = '4x5'; Object.assign(H, x.hias || {}); segarSemua(); kolom(); if (st.m.k === 'foto') { isiLatar(); if (x.latar || !st.foto) return pakaiLatar(x.latar || 'fajar'); } lukis(); }
  function daftarGaya() { $('gaya').replaceChildren(...gaya.map((x, i) => { const d = document.createElement('div'), b = document.createElement('button'), h = document.createElement('button'); d.className = 'gy'; b.type = h.type = 'button'; b.textContent = x.n; b.onclick = () => pakaiGaya(x); h.textContent = '×'; h.setAttribute('aria-label', 'Hapus gaya ' + x.n); h.onclick = () => { gaya.splice(i, 1); catat(); daftarGaya(); }; d.append(b, h); return d; })); $('gaya').hidden = !gaya.length; }
  $('gsimpan').onclick = () => { const w = st.warna ? WR[st.warna].n : 'Asli'; let n = st.m.nama + ', ' + w, k = 2; const d = n; while (gaya.some(x => x.n === n)) n = d + ' ' + k++; gaya.unshift({ n, m: st.m.id, warna: st.warna, huruf: st.huruf, arab: st.arab, rata: st.rata, ukuran: st.ukuran, besar: st.besar, gelap: st.gelap, bhs: st.bhs, latar: st.latar, hias: Object.assign({}, H) }); gaya = gaya.slice(0, 12); $('gkabar').textContent = catat() ? 'Gaya tersimpan di perangkat ini.' : 'Peramban ini tidak mengizinkan penyimpanan.'; daftarGaya(); };
  daftarGaya();

  /* ---------- ayat, hadis, dan momen ---------- */
  function pakaiDalil(l, nama, url, tahan) { st.art = { judul: nama, url: url || '' }; st.data = { kutipan: [], dalil: l, poin: [], urut: [] }; $('nama').textContent = nama; jenis('dalil'); if (!tahan) gulir(); }
  let cari2 = 0; const barisD = (l, k) => { const a = document.createElement('li'), b = document.createElement('button'), t = document.createElement('strong'), s = document.createElement('span'), p = l[0]; b.type = 'button'; t.textContent = p.src.replace(/\n/g, ' · '); s.textContent = p.tr.length > 170 ? p.tr.slice(0, 165).replace(/\s\S*$/, '') + '…' : p.tr; b.append(t, s); if (p._lemah || (p._dj && k)) { const e = document.createElement('em'); e.textContent = (p._lemah ? 'Perhatian, derajatnya: ' : 'Derajat: ') + p._dj; if (p._lemah) e.className = 'lemah'; b.append(e); } b.onclick = () => pakaiDalil(l, p.src.split('\n')[/^Diriwayatkan/.test(p.src) ? 1 : 0], p._url); a.append(b); return a; };
  const judulD = t => { const a = document.createElement('li'); a.className = 'jd'; a.textContent = t; return a; };
  async function cariDalil() {
    const q = $('dcari').value.trim(), no = ++cari2, K = $('dkabar'), O = $('dhasil'); O.replaceChildren(); O.hidden = true; if (q.length < 3) { K.textContent = 'Tulis paling sedikit tiga huruf.'; return; }
    const tambah = (j, l) => { if (no !== cari2 || !l.length) return; O.append(judulD(j), ...l); O.hidden = false; };
    try {
      const rh = MIDalil.rujukHadis(q), ra = rh ? null : MIDalil.rujukAyat(q); K.textContent = 'Mencari…';
      if (rh) { const l = await MIDalil.hadis(rh[0], rh[1]); if (no !== cari2) return; K.textContent = l ? '' : 'Nomor hadis itu tidak ditemukan.'; if (l) tambah('Hadis', [barisD(l, 1)]); return; }
      if (ra) { const p = await MIDalil.ayat(ra[0], ra[1], ra[2]); if (no !== cari2) return; K.textContent = p ? '' : 'Nomor ayat itu tidak ada di surah tersebut.'; if (p) tambah('Al-Qur’an', [barisD([p])]); return; }
      let ada = 0, gagal = 0; const satu = async (j, f) => { try { const l = await f(); if (l.length) { ada = 1; tambah(j, l); } } catch (e) { gagal++; } };
      await Promise.all([satu('Al-Qur’an', async () => (await Promise.all((await MIDalil.cariAyat(q, 8)).map(([s, a]) => MIDalil.ayat(s, a)))).filter(Boolean).map(p => barisD([p]))), satu('Hadis', async () => (await MIDalil.cariHadis(q, 14)).map(l => barisD(l)))]);
      if (no === cari2) O.append(barisEnam(q, no)), O.hidden = false;
      if (no === cari2) K.textContent = ada ? '' : gagal ? 'Pencarian belum berhasil. Periksa jaringan, lalu coba lagi.' : 'Tidak ditemukan. Coba satu kata pokok, misalnya “sabar”.';
    } catch (e) { if (no === cari2) K.textContent = 'Pencarian belum berhasil. Periksa jaringan, lalu coba lagi.'; }
  }
  function barisEnam(q, no) {
    const a = document.createElement('li'), b = document.createElement('button'), t = document.createElement('strong'), s = document.createElement('span'); a.className = 'enam'; b.type = 'button'; t.textContent = 'Cari juga di enam kitab hadis'; s.textContent = 'Bukhari, Muslim, Abu Dawud, Tirmidzi, Nasa’i, Ibnu Majah. Sekitar 3 MB, cukup sekali unduh.'; b.append(t, s); a.append(b);
    b.onclick = async () => {
      b.disabled = true; let ada = 0, gagal = 0; for (const k of MIDalil.ENAM) { s.textContent = 'Mencari di ' + MIDalil.NAMA[k] + '…'; try { const l = await MIDalil.cariKitab(k, q, 5); if (no !== cari2) return; if (l.length) { ada = 1; a.before(judulD(MIDalil.NAMA[k]), ...l.map(barisK)); } } catch (e) { gagal++; } }
      if (no !== cari2) return; if (gagal) { b.disabled = false; s.textContent = 'Sebagian kitab belum bisa dimuat. Ketuk untuk mencoba lagi.'; if (!ada) return; } else a.replaceChildren(document.createTextNode(ada ? 'Selesai mencari di enam kitab.' : 'Tidak ada yang cocok di enam kitab.')), a.className = 'jd';
    }; return a;
  }
  function barisK(x) { const a = document.createElement('li'), b = document.createElement('button'), t = document.createElement('strong'), s = document.createElement('span'); b.type = 'button'; t.textContent = x.judul; const isi = x.teks.replace(/^.*?(?=(Rasulullah|Nabi) ?ﷺ)/s, '…'); s.textContent = isi.length > 190 ? isi.slice(0, 185).replace(/\s\S*$/, '') + '…' : isi; b.append(t, s); if (x.lemah) { const e = document.createElement('em'); e.className = 'lemah'; e.textContent = 'Perhatian, ada ulama yang melemahkannya. Rinciannya tertulis di poster.'; b.append(e); } b.onclick = async () => { const K = $('dkabar'); K.textContent = 'Membuka ' + x.judul + '…'; try { const l = await MIDalil.hadis(x.k, x.n); K.textContent = l ? '' : 'Hadis ini belum bisa dibuka.'; if (l) pakaiDalil(l, x.judul, l[0]._url); } catch (e) { K.textContent = 'Hadis belum bisa dibuka. Periksa jaringan, lalu coba lagi.'; } }; a.append(b); return a; }
  $('dtombol').onclick = cariDalil; $('dcari').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); cariDalil(); } };

  /* tiap momen: nama, model, warna, ikon, lalu rujukan dalilnya */
  const MOMEN = {
    jumat: ['Hari Jumat', 'zellij', 'zamrud', 'masjid', '33:56', '62:9', 'umdah 142', 'bulugh 114'], senin: ['Puasa Senin dan Kamis', 'fajar', '', 'bulan', 'tirmidhi 747', 'bulugh 682', 'bulugh 680'], bidh: ['Puasa tengah bulan', 'malam', 'biru', 'bulan', 'bulugh 684', 'bukhari 1178'],
    ramadan: ['Ramadan', 'lentera', 'zamrud', 'lentera', '2:183', 'bukhari 1901', 'bulugh 697', '2:185', 'bulugh 660', 'bulugh 658', 'bukhari 1903'], qadar: ['Sepuluh malam terakhir', 'malam', 'ungu', 'bintang', '97:1-5', 'umdah 210', 'bulugh 698'], fitri: ['Idulfitri dan Syawal', 'rozet', 'tosca', 'hadiah', '87:14-15', 'bulugh 487', 'bulugh 681'],
    dzulhijjah: ['Awal Dzulhijjah dan Arafah', 'gurun', 'terakota', 'kabah', '22:28', 'bulugh 680', 'bukhari 969'], adha: ['Iduladha dan kurban', 'gerbang', 'marun', 'kabah', '108:1-2', '22:37', 'umdah 392'], muharam: ['Muharam dan Asyura', 'bintang', 'hitam', 'kalender', 'muslim 1163.01', '9:36', 'bulugh 680'], syaban: ['Syakban', 'gradasi', 'tosca', 'bulan', 'bulugh 683'],
    hujan: ['Saat hujan', 'hujan', '', 'hujan', 'bulugh 520', 'bulugh 519', '7:57'], safar: ['Bepergian', 'laut', '', 'ombak', '43:13-14'], nikah: ['Pernikahan', 'daun', 'mawar', 'jabat', '30:21', 'bulugh 972'], sakit: ['Sakit', 'bersih', 'tosca', 'hati', '26:80', 'bukhari 5641'], duka: ['Duka dan takziah', 'emas', 'hitam', 'daun', '2:155-156', 'bulugh 925'],
    ilmu: ['Menuntut ilmu', 'buku', 'zamrud', 'buku', 'bulugh 1522', '58:11'], ortu: ['Berbakti kepada orang tua', 'kebun', '', 'hati', '17:23', '31:14'], sedekah: ['Sedekah', 'kurma', '', 'koin', '2:261', 'bukhari 1442', 'bulugh 1462'], zikir: ['Zikir', 'mihrab', 'zamrud', 'tasbih', '13:28', 'bulugh 1568', 'bukhari 6407'], doa: ['Doa', 'cahaya', '', 'lentera', '2:186', 'bukhari 1145', 'bulugh 1562', '40:60'],
    tobat: ['Tobat', 'mushaf', 'biru', 'tetes', '39:53', 'bukhari 6307'], sabar: ['Sabar dan ujian', 'gunung', '', 'gunung', '2:153', '94:5-6', 'muslim 2999'], syukur: ['Syukur', 'kaca', 'zaitun', 'matahari', '14:7', 'muslim 2734.01'], akhlak: ['Akhlak', 'krem', '', 'bunga', 'arbain 13', 'arbain 15', 'bulugh 1481', 'bulugh 1463', '3:134'], amal: ['Muhasabah dan amal', 'majalah', '', 'jam', '59:18', 'bulugh 1466', '16:97']
  };
  const ambilRujuk = t => { const m = t.match(/^(\d+):(\d+)(?:-(\d+))?$/); return m ? MIDalil.ayat(+m[1], +m[2], m[3] ? +m[3] : 0).then(p => p && [p]) : MIDalil.hadis(...t.split(' ')); };
  let mno = 0; async function momen(k, o) {
    o = o || {}; const x = MOMEN[k], no = ++mno, K = $('mkabar'); K.textContent = 'Menyiapkan ' + x[0] + '…';
    const rj = x.slice(4), g = o.geser ? o.geser % rj.length : 0, l = (await Promise.all([...rj.slice(g), ...rj.slice(0, g)].map(t => ambilRujuk(t).catch(() => null)))).filter(Boolean).map(z => z[0]); if (no !== mno) return;
    if (!l.length) { K.textContent = 'Dalilnya belum bisa dimuat. Periksa jaringan, lalu coba lagi.'; return; } K.textContent = '';
    st.m = SEMUA.find(m => m.id === (o.model || x[1])); st.warna = o.model ? '' : x[2]; Object.assign(H, { jenis: H.jenis === 'emoji' ? 'emoji' : 'ikon', isi: 'oto', letak: 'atas' }); l.forEach(d => { d._ikon = x[3]; }); segarSemua(); pakaiDalil(l, (o.awalan || '') + x[0]);
  }
  function pilihHari(d) {
    const h = {}; try { new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric' }).formatToParts(d).forEach(p => { h[p.type] = parseInt(p.value, 10); }); } catch (e) { h.month = 0; }
    const w = d.getDay(), n = Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5), B = h.month, T = h.day, U = ['akhlak', 'ilmu', 'zikir', 'doa', 'sabar', 'tobat', 'sedekah', 'syukur', 'ortu', 'amal'];
    const k = B === 9 ? (T > 19 ? 'qadar' : 'ramadan') : B === 10 && 4 > T ? 'fitri' : B === 12 && 10 > T ? 'dzulhijjah' : B === 12 && 14 > T ? 'adha' : B === 1 && 11 > T ? 'muharam' : w === 5 ? 'jumat' : T > 11 && 15 > T && B !== 12 ? 'bidh' : w === 0 || w === 3 ? 'senin' : U[n % U.length];
    const M1 = M.filter(m => !['tebal', 'pesan', 'memo'].includes(m.id)); return { k, geser: k === 'senin' ? 0 : Math.floor(n / (U.includes(k) ? U.length : 1)), model: M1[n % M1.length].id };
  }
  function hariIni() { const x = pilihHari(new Date()); return momen(x.k, { geser: x.geser, model: x.model, awalan: 'Hari ini: ' }); }
  /* tujuh poster untuk tujuh hari, sekali unduh */
  async function sepekan() {
    const K = $('mkabar'), no = ++mno, o = [], pakai = {}, dipakai = new Set(); K.textContent = 'Menyiapkan tujuh poster…';
    const hr = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); const x = pilihHari(d); pakai[x.k] = (pakai[x.k] || 0) + 1; return Object.assign(x, { d, ke: pakai[x.k] - 1 }); });
    const isi = await Promise.all(hr.map(async x => { const r = MOMEN[x.k].slice(4), g = (x.geser + (x.k === 'senin' ? x.ke : 0)) % r.length, l = (await Promise.all([...r.slice(g), ...r.slice(0, g)].map(t => ambilRujuk(t).catch(() => null)))).filter(Boolean).map(z => z[0]); return [...l.filter(z => 640 > z.ar.length + z.tr.length), ...l]; })); if (no !== mno) return;
    hr.forEach((x, i) => { const p = isi[i].find(z => !dipakai.has(z.src)) || isi[i][0]; if (!p) return; dipakai.add(p.src); const t = new Date(x.d.getTime() - x.d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); o.push(Object.assign({}, p, { _m: x.model, _w: '', _ikon: MOMEN[x.k][3], _tgl: t, _nama: new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(x.d).replace(/^Minggu/, 'Ahad') + ': ' + MOMEN[x.k][0] })); });
    if (!o.length) { K.textContent = 'Dalilnya belum bisa dimuat. Periksa jaringan, lalu coba lagi.'; return; } K.textContent = '';
    Object.assign(H, { jenis: H.jenis === 'emoji' ? 'emoji' : 'ikon', isi: 'oto', letak: 'atas' }); segarSemua(); st.art = { judul: 'Poster sepekan', url: '' }; st.data = { kutipan: [], dalil: [], poin: [], urut: [], paket: o }; jenis('paket'); gulir();
  }
  $('sepekan').onclick = sepekan;
  $('momen').replaceChildren(...Object.keys(MOMEN).map(k => { const b = document.createElement('button'); b.type = 'button'; b.textContent = MOMEN[k][0]; b.onclick = () => momen(k); return b; })); $('hariini').onclick = hariIni;

  /* logo dan tulisan bawah */
  const muatLogo = async () => { ID_GB = null; if (ID.gb) { const i = new Image(); i.src = ID.gb; await i.decode().catch(() => 0); if (i.width) ID_GB = i; } lukis(); };
  ID.panel($('identitas'), muatLogo); if (ID.gb) muatLogo();
  $('berkas').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const i = new Image(); i.onload = () => { const k = Math.min(1, 2160 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); st.foto = c; st.latar = ''; segarLatar(); URL.revokeObjectURL(i.src); if (st.m.k !== 'foto') st.m = FOTO[0]; $('gfoto').hidden = false; isiLatar(); lukis(); }; i.onerror = () => { $('fkabar').textContent = 'Gambarnya tidak bisa dibuka. Pilih JPG atau PNG.'; }; i.src = URL.createObjectURL(f); }; $('gfile').onclick = () => $('berkas').click();
  daftarModel();
  $('gelap').oninput = e => { st.gelap = +e.target.value; lukis(1); }; $('besar').oninput = e => { st.besar = e.target.value / 100; lukis(1); }; $('qr').onchange = e => { st.qr = e.target.checked; lukis(); };
  const pindah = d => { st.i = (st.i + d + st.hal.length) % st.hal.length; if (st.jenis === 'paket') daftar(); segar('warna', warnanya(kini())); kolom(); lukis(); }; $('mundur').onclick = () => pindah(-1); $('maju').onclick = () => pindah(1); $('mundur2').onclick = $('mundur').onclick; $('maju2').onclick = $('maju').onclick;
  $('hapus').onclick = () => { st.hal.splice(st.i, 1); st.i = Math.min(st.i, st.hal.length - 1); kolom(); lukis(); }; $('ulang').onclick = () => susun(1);
  const tab = [...document.querySelectorAll('#po-tab button')]; tab.forEach(b => { b.onclick = () => { tab.forEach(c => c.setAttribute('aria-pressed', c === b)); ['p-artikel', 'p-dalil', 'p-momen', 'p-tulis'].forEach((x, i) => { $(x).hidden = b !== tab[i]; }); }; });
  $('cari').oninput = () => { clearTimeout(jeda); jeda = setTimeout(cari, 350); }; $('jadikan').onclick = tulis;
  const dari = +(location.hash.match(/^#artikel-(\d+)$/) || [])[1] || 0;
  if (DEMO) { awal = DEMO; tampil(awal); buka(DEMO[0].id, 1); }
  else { fetch('/wp-json/mi/v1/ppt-populer', { credentials: 'omit' }).then(r => r.json()).then(r => { awal = (r.isi || []).filter(p => p.id && !/^d?zikir/i.test(p.judul)); if (!$('cari').value) tampil(awal); }).catch(() => 0); const tuju = location.hash.match(/^#(hadis|kajian)-(.+)$/); if (location.hash === '#hari-ini') { tab[2].click(); hariIni(); } else if (location.hash === '#sepekan') { tab[2].click(); sepekan(); }
    else if (location.hash === '#jadwal-sepekan' || tuju && tuju[1] === 'kajian') { st.art = { judul: 'Info kajian', url: '' }; minta = tuju ? tuju[2].replace(/-(\d\d)(\d\d)$/, '$1:$2') : 'sepekan'; jenis('kajian'); setTimeout(gulir, 600); }
    else if (tuju && /^[a-z]+-\d+(-\d+)?$/.test(tuju[2])) { tab[1].click(); const [k, a, b] = tuju[2].split('-'), n = a + (b ? '.' + b : ''); $('dcari').value = k + ' ' + n; $('nama').textContent = 'Membuka hadis…'; MIDalil.hadis(k, n).then(l => { if (!l) throw 0; pakaiDalil(l, l[0].src.split('\n')[0], l[0]._url); }).catch(() => { buka(902306, 1); $('dkabar').textContent = 'Hadis itu belum bisa dibuka. Coba lewat kotak pencarian.'; }); }
    else buka(dari || 902306, 1); }
  if (!window.qrcode) { const q = document.createElement('script'); q.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'; q.onload = () => lukis(); document.head.append(q); }
  if (window.MP_UJI) window.MPuji = { st, buka, jenis, M, FOTO, UK, gambar, siapHuruf, lukis, WR, pakaiDalil, momen, MOMEN, hariIni, sepekan, UCAPAN, gerak, segarSemua, takarir };
})();

