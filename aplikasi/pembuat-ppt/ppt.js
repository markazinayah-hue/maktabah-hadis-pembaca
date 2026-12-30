/* Pembuat PPT Markaz Inayah (markazinayah.com/materi-ppt/). Jangan disunting langsung. */
/* Logo dan tulisan bawah pilihan pengunjung. Dipakai bersama Pembuat PPT, PDF, dan Poster (kunci mi-identitas); hanya disimpan di perangkat pengunjung. */
window.MIIdentitas = window.MIIdentitas || (function () {
  const KUNCI = 'mi-identitas', ASLI = 'markazinayah.com', q = { logo: 'markaz', kaki: ASLI, gb: '', r: 1, ASLI };
  try { const o = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (o) { if (typeof o.kaki === 'string') q.kaki = o.kaki.slice(0, 80); if (/^data:image\/png;base64,/.test(o.gb || '')) { q.gb = o.gb; q.r = +o.r || 1; } if (o.logo === 'tanpa' || (o.logo === 'sendiri' && q.gb)) q.logo = o.logo; } } catch (e) { /* setelan rusak atau penyimpanan dimatikan: pakai bawaan */ }
  q.bawaan = () => q.logo === 'markaz' && q.kaki === ASLI;
  q.simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify({ logo: q.logo, kaki: q.kaki, gb: q.gb, r: q.r })); } catch (e) { /* penuh: tetap berlaku sampai laman ditutup */ } };
  q.unggah = f => new Promise((y, t) => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const k = Math.min(1, 660 / i.width, 300 / i.height), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); q.gb = c.toDataURL('image/png'); q.r = c.width / c.height; q.logo = 'sendiri'; URL.revokeObjectURL(u); q.simpan(); y(); }; i.onerror = () => { URL.revokeObjectURL(u); t(new Error('logo')); }; i.src = u; });
  /* ukuran logo sendiri di dalam kotak w x h */
  q.muat = (w, h) => { const l = Math.min(w, h * q.r); return [l, l / q.r]; };
  /* kotak pilihan */
  q.panel = (wadah, ubah) => {
    const el = (t, o) => Object.assign(document.createElement(t), o), baris = el('div', { className: 'mi-id-b' }), berkas = el('input', { type: 'file', accept: 'image/*', hidden: true }), ganti = el('button', { type: 'button', textContent: 'Ganti berkas logo', className: 'mi-id-g' }), kabar = el('p', { className: 'mi-id-k' }), lb = el('label', { textContent: 'Tulisan di bagian bawah' }), tulis = el('input', { type: 'text', maxLength: 80, value: q.kaki, placeholder: 'Nama masjid, akun, atau kosongkan', id: wadah.id + '-kaki' }), dua = el('div', { className: 'mi-id-b' });
    kabar.setAttribute('role', 'status'); berkas.setAttribute('aria-label', 'Pilih berkas logo'); lb.htmlFor = tulis.id; baris.setAttribute('role', 'group'); baris.setAttribute('aria-label', 'Logo'); let jeda;
    const segar = () => { [...baris.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === q.logo)); ganti.hidden = q.logo !== 'sendiri'; }, selesai = () => { segar(); q.simpan(); ubah(); };
    [['markaz', 'Logo Markaz'], ['tanpa', 'Tanpa logo'], ['sendiri', 'Logo sendiri']].forEach(([v, n]) => { const b = el('button', { type: 'button', textContent: n }); b.dataset.v = v; b.onclick = () => { if (v === 'sendiri' && !q.gb) return berkas.click(); q.logo = v; selesai(); }; baris.append(b); });
    ganti.onclick = () => berkas.click(); berkas.onchange = async () => { const f = berkas.files[0]; berkas.value = ''; if (!f) return; try { await q.unggah(f); kabar.textContent = ''; selesai(); } catch (e) { kabar.textContent = 'Logonya tidak bisa dibuka. Pilih PNG atau JPG.'; } };
    tulis.oninput = () => { q.kaki = tulis.value.trim(); q.simpan(); clearTimeout(jeda); jeda = setTimeout(ubah, 450); };
    [['Tulisan asli', ASLI], ['Kosongkan', '']].forEach(([n, v]) => { const b = el('button', { type: 'button', textContent: n }); b.onclick = () => { q.kaki = tulis.value = v; selesai(); }; dua.append(b); });
    wadah.append(baris, ganti, berkas, kabar, lb, tulis, dua, el('p', { className: 'mi-id-c', textContent: 'Pilihan ini diingat di perangkat Anda dan berlaku juga di Pembuat PPT, PDF, dan Poster. Logo PNG berlatar bening hasilnya paling rapi.' })); segar();
  };
  return q;
})();

window.MILogo={"putih": "data:image/png;base64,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", "warna": "data:image/png;base64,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"};
/* Latar 10 model, semuanya digambar dengan kode (SVG 1280x720). Tanpa gambar unduhan, tanpa makhluk bernyawa. */
window.MILatar = (function () {
  const W = 1280, H = 720, r1 = n => Math.round(n * 10) / 10;
  const acak = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const titik = (cx, cy, r, n, dalam, putar) => { const o = []; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n + (putar || 0), q = i % 2 ? r * dalam : r; o.push(r1(cx + q * Math.sin(a)) + ',' + r1(cy - q * Math.cos(a))); } return o.join(' '); };
  const b8 = (cx, cy, r, a) => `<polygon points="${titik(cx, cy, r, 8, .765)}" ${a}/>`;
  const pola = (id, s, warna, op, tebal) => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><g fill="none" stroke="${warna}" stroke-opacity="${op}" stroke-width="${tebal || 1.4}">${b8(s / 2, s / 2, s / 2, '')}${b8(s / 2, s / 2, s * .33, '')}<circle cx="${s / 2}" cy="${s / 2}" r="${s * .13}"/>${b8(0, 0, s * .16, '')}${b8(s, 0, s * .16, '')}${b8(0, s, s * .16, '')}${b8(s, s, s * .16, '')}</g></pattern>`;
  const mihrab = (x, y, w, h) => `M${x} ${y + h}V${y + h * .4}C${x} ${y + h * .2} ${x + w * .28} ${y + h * .17} ${x + w / 2} ${y}C${x + w * .72} ${y + h * .17} ${x + w} ${y + h * .2} ${x + w} ${y + h * .4}V${y + h}Z`;
  const sabit = (cx, cy, r, f) => `<path d="M${cx + r * .35} ${cy - r * .94}A${r} ${r} 0 1 0 ${cx + r * .94} ${cy + r * .35}A${r * .78} ${r * .78} 0 1 1 ${cx + r * .35} ${cy - r * .94}Z" fill="${f}"/>`;
  const lentera = (x, p, s, c, nyala) => `<g transform="translate(${x} ${p}) scale(${s})"><path d="M0 ${-p / s}V-46" stroke="${c}" stroke-width="2"/><circle cy="-48" r="6" fill="none" stroke="${c}" stroke-width="3"/><path d="M-9-40H9L22-20H-22Z" fill="${c}"/><path d="M-22-18H22L28 14 16 44H-16L-28 14Z" fill="${nyala}" stroke="${c}" stroke-width="3"/><path d="M0-18V44M-11-18-14 14-8 44M11-18 14 14 8 44M-28 14H28" stroke="${c}" stroke-width="2" fill="none"/><path d="M-18 46H18L10 56H-10Z" fill="${c}"/><path d="M0 56V72" stroke="${c}" stroke-width="3"/><circle cy="76" r="4" fill="${c}"/></g>`;
  const kubah = (x, y, r) => `<path d="M${x - r} ${y}C${x - r * 1.25} ${y - r * .75} ${x - r * .35} ${y - r * 1.05} ${x} ${y - r * 1.6}C${x + r * .35} ${y - r * 1.05} ${x + r * 1.25} ${y - r * .75} ${x + r} ${y}Z"/><path d="M${x} ${y - r * 1.55}V${y - r * 1.95}" stroke-width="${r * .07}"/>`;
  const menara = (x, y, h, w) => `<path d="M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z"/><path d="M${x - w * .85} ${y - h * .72}H${x + w * .85}V${y - h * .69}H${x - w * .85}Z"/><path d="M${x - w * .85} ${y - h}H${x + w * .85}V${y - h * .97}H${x - w * .85}Z"/>${kubah(x, y - h, w * .5)}`;
  const masjid = (x, y, s, f, jendela) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${f}"><path d="M-190 0V-92H190V0Z" stroke="none"/>${kubah(0, -92, 78)}${kubah(-126, -92, 38)}${kubah(126, -92, 38)}${menara(-226, 0, 240, 26)}${menara(226, 0, 240, 26)}<g fill="${jendela}" stroke="none"><path d="${mihrab(-26, -76, 52, 76)}"/>${[-150, -106, -62, 62, 106, 150].map(q => `<path d="${mihrab(q - 11, -62, 22, 38)}"/>`).join('')}</g></g>`;
  const bukit = (y, a, n, geser, f) => { let d = `M0 ${H}V${y}`; const l = W / n; for (let i = 0; i < n; i++) { const t = (i + geser) % 2 < 1 ? -a : a; d += `Q${r1(l * (i + .5))} ${y + t} ${r1(l * (i + 1))} ${y}`; } return `<path d="${d}V${H}Z" fill="${f}"/>`; };
  const awan = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><circle cx="-46" r="28"/><circle cx="-10" cy="-20" r="38"/><circle cx="34" cy="-8" r="32"/><circle cx="66" cy="6" r="22"/><rect x="-74" y="0" width="162" height="28" rx="14"/></g>`;
  const bintang = (n, sd, y2, f, bx) => { const g = acak(sd); let o = ''; for (let i = 0; i < n; i++) { const x = r1(g() * W), y = r1(g() * y2), q = g(); if (bx && bx(x, y)) continue; o += q > .86 ? `<polygon points="${titik(x, y, 5 + q * 5, 4, .28)}" fill="${f}" fill-opacity="${r1(.5 + q * .5)}"/>` : `<circle cx="${x}" cy="${y}" r="${r1(.8 + q * 1.5)}" fill="${f}" fill-opacity="${r1(.3 + q * .6)}"/>`; } return o; };
  const syamsah = (x, y, r, c, c2, op) => { let o = `<g opacity="${op || 1}" fill="none" stroke="${c}">`; for (let i = 0; i < 24; i++) o += `<path transform="rotate(${i * 15} ${x} ${y})" d="M${x} ${y - r}C${x + r * .1} ${y - r * .86} ${x + r * .1} ${y - r * .76} ${x} ${y - r * .68}C${x - r * .1} ${y - r * .76} ${x - r * .1} ${y - r * .86} ${x} ${y - r}Z" stroke-width="${r1(r * .012)}" fill="${i % 2 ? c2 : 'none'}" fill-opacity=".5"/>`; o += `<g stroke-width="${r1(r * .014)}"><circle cx="${x}" cy="${y}" r="${r * .66}"/><circle cx="${x}" cy="${y}" r="${r * .62}"/>`; for (let i = 0; i < 8; i++) o += `<ellipse transform="rotate(${i * 45} ${x} ${y})" cx="${x}" cy="${y - r * .36}" rx="${r * .13}" ry="${r * .25}"/>`; return o + `${b8(x, y, r * .6, '')}${b8(x, y, r * .3, `fill="${c2}" fill-opacity=".45"`)}<circle cx="${x}" cy="${y}" r="${r * .12}" fill="${c}"/></g></g>`; };
  const sudut = (x, y, sx, sy, s, c) => `<g transform="translate(${x} ${y}) scale(${sx * s} ${sy * s})" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M4 120C4 60 20 30 54 34 78 37 80 66 60 68 46 69 44 54 54 52"/><path d="M120 4C60 4 30 20 34 54 37 78 66 80 68 60"/><path d="M4 4 40 40"/><path d="M14 92C30 92 34 80 30 70M92 14C92 30 80 34 70 30" /><g fill="${c}" stroke="none"><circle cx="10" cy="10" r="6"/><path d="M84 40C96 34 108 38 112 48 100 54 90 52 84 40ZM40 84C34 96 38 108 48 112 54 100 52 90 40 84Z"/><circle cx="4" cy="132" r="4"/><circle cx="132" cy="4" r="4"/></g></g>`;
  const kertas = (n, sd, c) => { const g = acak(sd); let o = ''; for (let i = 0; i < n; i++) { const x = r1(g() * W), y = r1(g() * H), l = 4 + g() * 14, a = g() * 6.3; o += `<path d="M${x} ${y}l${r1(l * Math.cos(a))} ${r1(l * Math.sin(a))}" stroke="${c}" stroke-opacity="${r1(.08 + g() * .16)}" stroke-width="1"/>`; } return o; };
  const selotip = (x, y, w, h, a, c, c2) => `<g transform="rotate(${a} ${x} ${y})"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${c}" fill-opacity=".92"/>${[...Array(Math.floor(w / 22))].map((_, i) => b8(x - w / 2 + 12 + i * 22, y, 7, `fill="${c2}"`)).join('')}</g>`;
  const bungkus = (isi, defs) => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs>${defs || ''}</defs>${isi}</svg>`;
  const lg = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="${c ? .55 : 1}" stop-color="${b}"/>${c ? `<stop offset="1" stop-color="${c}"/>` : ''}</linearGradient>`;
  const rg = (id, x, y, r, a, b) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const penuh = f => `<rect width="1280" height="720" fill="${f}"/>`;

  /* tiap model: v = sampul | isi | dalil | tutup */
  const M = {
    zamrud(v) {
      const d = rg('g', v === 'dalil' ? 640 : 1000, 300, 900, '#1f6a53', '#0a2f25') + pola('p', 96, '#dfb76c', .15) + pola('p2', 60, '#dfb76c', .55) + lg('e', '#f0d493', '#b98a3a');
      let s = penuh('url(#g)') + penuh('url(#p)');
      if (v === 'sampul') s += `<path d="${mihrab(806, 70, 400, 700)}" fill="#08271f"/><path d="${mihrab(806, 70, 400, 700)}" fill="url(#p2)" opacity=".5"/><path d="${mihrab(806, 70, 400, 700)}" fill="none" stroke="url(#e)" stroke-width="7"/><path d="${mihrab(830, 108, 352, 670)}" fill="none" stroke="#dfb76c" stroke-width="2"/>${masjid(1006, 720, .72, '#dfb76c', '#08271f')}${lentera(1006, 300, 1.25, '#e9c988', '#fff1c4')}${lentera(906, 236, .7, '#dfb76c', '#f7dd9a')}${lentera(1106, 236, .7, '#dfb76c', '#f7dd9a')}`;
      if (v === 'isi') s += `<rect x="1120" width="160" height="720" fill="#08271f"/><rect x="1120" width="160" height="720" fill="url(#p2)"/><rect x="1112" width="6" height="720" fill="url(#e)"/><rect x="1104" width="2" height="720" fill="#dfb76c"/>${syamsah(1200, 360, 74, '#f0d493', '#dfb76c')}`;
      if (v === 'dalil') s += `<rect x="60" y="44" width="1160" height="632" rx="10" fill="#08271f" fill-opacity=".62" stroke="url(#e)" stroke-width="4"/><rect x="74" y="58" width="1132" height="604" rx="6" fill="none" stroke="#dfb76c" stroke-width="1.5"/>${sudut(88, 72, 1, 1, .8, '#dfb76c')}${sudut(1192, 72, -1, 1, .8, '#dfb76c')}${sudut(88, 648, 1, -1, .8, '#dfb76c')}${sudut(1192, 648, -1, -1, .8, '#dfb76c')}`;
      return bungkus(s + (v === 'tutup' ? '' : `<rect y="712" width="1280" height="8" fill="url(#e)"/>`), d);
    },
    naskah(v) {
      const d = rg('g', 640, 340, 820, '#fffaf0', '#ecd9ae') + pola('p', 44, '#8a6420', .6, 1.6) + lg('e', '#d9ad55', '#8d6219');
      const b = v === 'sampul' ? 46 : 30;
      let s = penuh('url(#g)') + kertas(420, 77, '#7a5a20');
      s += `<rect x="18" y="18" width="1244" height="684" fill="none" stroke="#1d4d5e" stroke-width="3"/><path fill-rule="evenodd" d="M26 26H1254V694H26ZM${26 + b} ${26 + b}V${694 - b}H${1254 - b}V${26 + b}Z" fill="#f3dfae"/><path fill-rule="evenodd" d="M26 26H1254V694H26ZM${26 + b} ${26 + b}V${694 - b}H${1254 - b}V${26 + b}Z" fill="url(#p)"/><rect x="26" y="26" width="1228" height="668" fill="none" stroke="url(#e)" stroke-width="4"/><rect x="${26 + b}" y="${26 + b}" width="${1228 - 2 * b}" height="${668 - 2 * b}" fill="none" stroke="url(#e)" stroke-width="4"/><rect x="${36 + b}" y="${36 + b}" width="${1208 - 2 * b}" height="${648 - 2 * b}" fill="none" stroke="#1d4d5e" stroke-width="1.5"/>`;
      const o = 44 + b, k = v === 'sampul' ? 1.15 : .8;
      s += sudut(o, o, 1, 1, k, '#a87a2a') + sudut(W - o, o, -1, 1, k, '#a87a2a') + sudut(o, H - o, 1, -1, k, '#a87a2a') + sudut(W - o, H - o, -1, -1, k, '#a87a2a');
      if (v === 'sampul') s += syamsah(640, 210, 104, '#a87a2a', '#1d4d5e');
      if (v === 'isi') s += syamsah(640, 390, 250, '#c39a4a', '#c39a4a', .13);
      if (v === 'dalil') s += syamsah(120, 360, 62, '#a87a2a', '#1d4d5e') + syamsah(1160, 360, 62, '#a87a2a', '#1d4d5e');
      return bungkus(s, d);
    },
    papan(v) {
      const g = acak(41); let kabur = '';
      for (let i = 0; i < 26; i++) { const x = g() * 1280, y = g() * 680, w = 160 + g() * 360; kabur += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(w)}" ry="${r1(16 + g() * 46)}" transform="rotate(${r1(-16 + g() * 12)} ${r1(x)} ${r1(y)})" fill="#fff" fill-opacity=".018"/>`; }
      const kpr = (isi, c, w) => `<g fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".88" stroke-dasharray="26 1.5 40 2">${isi}</g>`;
      const garisMasjid = `<path d="M905 610V420H1165V610M905 610H1165M940 420C920 350 1000 330 1035 268 1070 330 1150 350 1130 420M1035 268V232M1000 610V520C1000 492 1022 486 1035 466 1048 486 1070 492 1070 520V610"/><path d="M860 610V300H888V610M1182 610V300H1210V610M854 300H894M1176 300H1216M860 300C858 274 868 268 874 244 880 268 890 274 888 300M1182 300C1180 274 1190 268 1196 244 1202 268 1212 274 1210 300M854 372H894M1176 372H1216"/><path d="M930 560V490C930 474 940 470 948 458 956 470 966 474 966 490V560ZM1104 560V490C1104 474 1114 470 1122 458 1130 470 1140 474 1140 490V560Z"/>`;
      const buku = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-24-16-58-16-84-8V46C-58 38-24 38 0 54 24 38 58 38 84 46V-8C58-16 24-16 0 0V54M-68 8C-50 4-32 6-14 14M-68 22C-50 18-32 20-14 28M68 8C50 4 32 6 14 14M68 22C50 18 32 20 14 28"/></g>`;
      let s = `<rect width="1280" height="720" fill="url(#k)"/><rect x="22" y="22" width="1236" height="676" fill="url(#g)"/>${kabur}<g stroke="#3a2412" stroke-opacity=".35" fill="none"><path d="M0 7H1280M0 14H1280M0 706H1280M0 713H1280M7 22V698M14 22V698M1266 22V698M1273 22V698"/></g><rect x="22" y="22" width="1236" height="676" fill="none" stroke="#2a190b" stroke-width="4"/><path d="M0 0 24 24M1280 0 1256 24M0 720 24 696M1280 720 1256 696" stroke="#4a2f16" stroke-width="2"/>`;
      if (v === 'sampul') s += kpr(garisMasjid, '#f3efe2', 4) + kpr(`<path d="M1130 150A44 44 0 1 0 1166 206 36 36 0 1 1 1130 150Z"/>`, '#f7df7d', 4) + kpr(`<polygon points="${titik(890, 150, 20, 5, .42)}"/><polygon points="${titik(970, 110, 13, 5, .42)}"/><polygon points="${titik(1210, 120, 14, 5, .42)}"/>`, '#9fd8e8', 3);
      if (v === 'isi') s += kpr(buku(1150, 110, .8), '#9fd8e8', 3) + kpr(`<polygon points="${titik(1040, 90, 12, 5, .42)}"/>`, '#f7df7d') + kpr('<path d="M1080 640C1120 620 1160 660 1210 632"/>', '#f2a9a0');
      if (v === 'dalil') s += kpr(`<rect x="70" y="62" width="1140" height="596" rx="26"/>`, '#f7df7d', 4) + kpr([[70, 62], [1210, 62], [70, 658], [1210, 658]].map(q => `<polygon points="${titik(q[0], q[1], 26, 8, .765)}" fill="#22382f"/>`).join(''), '#f7df7d', 4);
      if (v !== 'tutup') s += `<rect x="520" y="690" width="240" height="10" rx="3" fill="#6d4722"/><rect x="560" y="683" width="52" height="8" rx="4" fill="#f6f3ea"/><rect x="624" y="683" width="34" height="8" rx="4" fill="#f7df7d"/><rect x="672" y="683" width="44" height="8" rx="4" fill="#9fd8e8"/>`;
      return bungkus(s, rg('g', 520, 280, 900, '#355a4c', '#1b3028') + lg('k', '#a8733c', '#7c4f24', '#93622f'));
    },
    tempel(v) {
      const tk = `<pattern id="t" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.6" fill="#b7a987"/></pattern>` + pola('p', 54, '#ffffff', .55) + `<filter id="b"><feGaussianBlur stdDeviation="7"/></filter>`;
      const sobek = (y, f, sd) => { const g = acak(sd); let d = `M0 ${H}V${y}`; for (let x = 0; x <= W; x += 16) d += `L${x} ${r1(y + g() * 13 - 6)}`; return `<path d="${d}L1280 720Z" fill="${f}"/>`; };
      let s = penuh('#f6efdd') + penuh('url(#t)');
      if (v === 'sampul') s += `${sobek(520, '#ffffff', 5)}${sobek(530, '#1f6b5a', 9)}<path d="M0 548H1280V720H0Z" fill="url(#p)"/><rect x="128" y="94" width="1024" height="470" fill="#5b4a22" fill-opacity=".28" filter="url(#b)" transform="rotate(-1 640 330)"/><rect x="120" y="84" width="1040" height="470" fill="#fffdf7" transform="rotate(-1 640 330)"/>${selotip(210, 92, 200, 38, -20, '#d9a441', '#fff3d2')}${selotip(1078, 78, 200, 38, 16, '#c4573f', '#ffe1d5')}${selotip(1100, 548, 170, 34, -14, '#1f6b5a', '#cfe9df')}`;
      if (v === 'isi' || v === 'tutup') s += `${sobek(668, '#ffffff', 5)}${sobek(676, '#1f6b5a', 9)}<path d="M0 690H1280V720H0Z" fill="url(#p)"/>`;
      if (v === 'isi') s += selotip(1178, 60, 190, 34, 24, '#d9a441', '#fff3d2');
      if (v === 'dalil') s += `${sobek(560, '#ffffff', 5)}${sobek(570, '#c4573f', 9)}<path d="M0 588H1280V720H0Z" fill="url(#p)"/><rect x="94" y="62" width="1100" height="600" fill="#5b4a22" fill-opacity=".28" filter="url(#b)"/><rect x="86" y="52" width="1108" height="604" fill="#fffdf7"/>${selotip(640, 52, 230, 38, -2, '#1f6b5a', '#cfe9df')}${selotip(104, 640, 130, 32, 42, '#d9a441', '#fff3d2')}${selotip(1176, 640, 130, 32, -42, '#d9a441', '#fff3d2')}`;
      return bungkus(s, tk);
    },
    malam(v) {
      const bx = v === 'sampul' ? (x, y) => (x > 890 && x < 1170 && y > 60 && y < 340) || (x > 80 && x < 760 && y > 240) : (x, y) => x > 56 && x < 1224 && y > 34 && y < 660;
      let s = penuh('url(#g)') + bintang(v === 'sampul' ? 230 : 420, 97, v === 'sampul' ? 460 : 690, '#fff', bx);
      if (v === 'sampul') s += `<circle cx="1030" cy="200" r="230" fill="url(#h)"/>${sabit(1030, 200, 104, '#ffe9ae')}${bukit(560, 34, 4, 0, '#1b2f5e')}${masjid(960, 610, .92, '#0b1733', '#ffd97a')}${bukit(612, 26, 5, 1, '#0b1733')}${lentera(90, 150, .9, '#e2b95c', '#ffe9a8')}${lentera(170, 96, .6, '#e2b95c', '#ffe9a8')}`;
      if (v === 'isi') s += `<circle cx="1180" cy="96" r="120" fill="url(#h2)"/>${sabit(1180, 96, 42, '#ffe9ae')}${bukit(680, 20, 4, 0, '#142650')}${masjid(1110, 706, .34, '#0b1733', '#ffd97a')}${bukit(704, 10, 5, 1, '#0b1733')}`;
      if (v === 'dalil') s += `<circle cx="640" cy="300" r="560" fill="url(#h3)"/>${lentera(92, 210, 1.1, '#e2b95c', '#ffe9a8')}${lentera(1188, 210, 1.1, '#e2b95c', '#ffe9a8')}${lentera(168, 110, .6, '#e2b95c', '#ffe9a8')}${lentera(1112, 110, .6, '#e2b95c', '#ffe9a8')}${bukit(684, 18, 4, 0, '#142650')}${bukit(702, 12, 5, 1, '#0b1733')}`;
      return bungkus(s, lg('g', '#0a1430', '#17305f', v === 'sampul' ? '#5a5a8c' : '#223f74') + rg('h', 1030, 200, 230, 'rgba(255,233,174,.42)', 'rgba(255,233,174,0)') + rg('h2', 1180, 96, 120, 'rgba(255,233,174,.35)', 'rgba(255,233,174,0)') + rg('h3', 640, 300, 560, 'rgba(120,150,220,.32)', 'rgba(120,150,220,0)'));
    },
    bersih(v) {
      const d = pola('p', 120, '#154c3c', .13, 1.6) + `<linearGradient id="m"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
      let s = penuh('#ffffff');
      if (v === 'sampul') s += `<rect x="700" width="580" height="720" fill="url(#p)"/><rect x="700" width="380" height="720" fill="url(#m)"/>${syamsah(1130, 560, 250, '#154c3c', '#dfb76c', .9)}<rect width="14" height="720" fill="#154c3c"/>`;
      if (v === 'isi') s += `<rect width="430" height="720" fill="#f3f6f4"/><rect width="430" height="720" fill="url(#p)"/><rect width="14" height="720" fill="#154c3c"/>`;
      if (v === 'dalil') s += `${syamsah(0, 720, 260, '#154c3c', '#dfb76c', .5)}${syamsah(1280, 0, 260, '#154c3c', '#dfb76c', .5)}<rect width="14" height="720" fill="#dfb76c"/>`;
      if (v === 'tutup') s += `<rect width="1280" height="720" fill="url(#p)"/>`;
      return bungkus(s, d);
    },
    kartu(v) {
      const d = pola('p', 72, '#ffffff', .5) + lg('g', '#d8ebe6', '#bfe0d9') + lg('a', '#0f6b6b', '#0b4a52');
      let s = penuh('url(#g)');
      if (v === 'sampul') s += penuh('url(#a)') + penuh('url(#p)').replace('/>', ' opacity=".28"/>') + `<circle cx="1120" cy="120" r="260" fill="#f3b34c"/><circle cx="1120" cy="120" r="260" fill="url(#p)"/><circle cx="1230" cy="640" r="190" fill="#e4775b"/><circle cx="1230" cy="640" r="190" fill="url(#p)" opacity=".8"/><rect x="70" y="150" width="860" height="440" rx="30" fill="#073a40" fill-opacity=".35"/><rect x="60" y="138" width="860" height="440" rx="30" fill="#ffffff"/>`;
      else { s += penuh('url(#p)'); s += `<circle cx="1210" cy="40" r="150" fill="#f3b34c" fill-opacity=".85"/><circle cx="0" cy="${v === 'isi' ? 750 : 700}" r="${v === 'isi' ? 84 : 130}" fill="#e4775b" fill-opacity=".8"/>`; }
      if (v === 'isi') s += `<path d="M0 0H1280V128C1000 176 420 96 0 150Z" fill="url(#a)"/><path d="M0 0H1280V128C1000 176 420 96 0 150Z" fill="url(#p)" opacity=".25"/><circle cx="1210" cy="30" r="110" fill="#f3b34c"/>`;
      if (v === 'dalil') s += `<rect x="86" y="62" width="1120" height="608" rx="34" fill="#0b4a52" fill-opacity=".22"/><rect x="76" y="50" width="1120" height="608" rx="34" fill="#ffffff"/><path d="M110 50H1162A34 34 0 0 1 1196 84V96H76V84A34 34 0 0 1 110 50Z" fill="url(#a)"/>`;
      return bungkus(s, d);
    },
    alur(v) {
      const s0 = v === 'sampul';
      let s = penuh('url(#g)');
      if (s0) s += `<circle cx="960" cy="250" r="120" fill="#fff1cf"/><circle cx="960" cy="250" r="168" fill="#fff1cf" fill-opacity=".3"/>${bukit(430, 60, 3, 0, '#e2a06d')}${bukit(500, 54, 4, 1, '#cd7a4c')}${masjid(1060, 512, .5, '#7c3a22', '#ffd48a')}${bukit(560, 44, 3, 0, '#a9502f')}${bukit(640, 30, 4, 1, '#7c3a22')}<path d="M1060 512C1010 560 1120 580 1010 624 930 656 1010 690 940 720" fill="none" stroke="#ffe7bd" stroke-width="9" stroke-dasharray="2 20" stroke-linecap="round"/>`;
      if (v === 'isi') s += `${bukit(560, 34, 4, 0, '#f0d2ae')}${bukit(620, 30, 3, 1, '#e2a06d')}${bukit(672, 18, 4, 0, '#a9502f')}`;
      if (v === 'dalil') s += `<circle cx="640" cy="330" r="420" fill="#fff" fill-opacity=".38"/><circle cx="640" cy="330" r="320" fill="#fff" fill-opacity=".38"/>${bukit(650, 26, 4, 0, '#e2a06d')}${bukit(684, 16, 3, 1, '#a9502f')}`;
      if (v === 'tutup') s += `${bukit(600, 34, 4, 0, '#f0d2ae')}${bukit(690, 16, 3, 1, '#cd7a4c')}`;
      return bungkus(s, s0 ? lg('g', '#f6c98c', '#f9e2b8') : lg('g', '#fff6e6', '#fbe6cb'));
    },
    belah(v) {
      const d = lg('g', '#7d2440', '#4c1023') + pola('p', 84, '#f1c987', .2) + lg('e', '#f3d08d', '#b98439') + rg('w', 860, 320, 700, '#fffdf8', '#f6ead9');
      let s = penuh('url(#w)');
      if (v === 'sampul') s += `<path d="M0 0H760L640 720H0Z" fill="url(#g)"/><path d="M0 0H760L640 720H0Z" fill="url(#p)"/><path d="M770 0 650 720" stroke="url(#e)" stroke-width="8"/><path d="M786 0 666 720" stroke="#b98439" stroke-width="2"/><path d="${mihrab(880, 120, 300, 480)}" fill="#7d2440" fill-opacity=".08" stroke="url(#e)" stroke-width="6"/>${syamsah(1030, 380, 118, '#7d2440', '#d9a857')}<path d="M860 600H1200M850 612H1210" stroke="#b98439" stroke-width="4"/>`;
      if (v === 'isi') s += `<rect width="440" height="720" fill="url(#g)"/><rect width="440" height="720" fill="url(#p)"/><rect x="440" width="7" height="720" fill="url(#e)"/><path d="${mihrab(44, 60, 352, 600)}" fill="#3c0c1b" fill-opacity=".55" stroke="url(#e)" stroke-width="4"/><path d="${mihrab(58, 84, 324, 562)}" fill="none" stroke="#f1c987" stroke-width="1.4"/>`;
      if (v === 'dalil') s += `<rect width="1280" height="88" fill="url(#g)"/><rect width="1280" height="88" fill="url(#p)"/><rect y="88" width="1280" height="6" fill="url(#e)"/><rect y="640" width="1280" height="80" fill="url(#g)"/><rect y="640" width="1280" height="80" fill="url(#p)"/><rect y="634" width="1280" height="6" fill="url(#e)"/>`;
      if (v === 'tutup') s = penuh('url(#g)') + penuh('url(#p)');
      return bungkus(s, d);
    },
    ceria(v) {
      const balon = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="26" ry="32" fill="${c}"/><ellipse cx="-9" cy="-12" rx="5" ry="9" fill="#fff" fill-opacity=".55"/><path d="M0 32-5 40H5Z" fill="${c}"/><path d="M0 40C12 60-12 80 2 108" fill="none" stroke="#5a6d7a" stroke-width="2"/></g>`;
      const layang = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-46 30 0 0 50-30 0Z" fill="#ff8a5c"/><path d="M0-46 30 0H-30Z" fill="#ffd34f"/><path d="M0-46V50M-30 0H30" stroke="#fff" stroke-width="3"/><path d="M0 50C20 76-14 96 8 130" fill="none" stroke="#5a6d7a" stroke-width="2.5"/></g>`;
      const pelangi = (x, y, r, w) => ['#f58a7e', '#ffc65c', '#fff07a', '#8fdc9b', '#7cc8ee', '#b9a3ea'].map((c, i) => `<circle cx="${x}" cy="${y}" r="${r - i * w}" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('');
      const bunga = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V34" stroke="#3f9a57" stroke-width="4"/>${[0, 72, 144, 216, 288].map(q => `<ellipse rx="6" ry="10" cy="-10" transform="rotate(${q})" fill="${c}"/>`).join('')}<circle r="6" fill="#ffd34f"/></g>`;
      let s = penuh('url(#g)');
      const tanah = (y) => `${bukit(y, 26, 3, 0, '#a5e08c')}${bukit(y + 34, 22, 4, 1, '#6fc873')}`;
      if (v === 'sampul') s += `${pelangi(980, 610, 380, 24)}<circle cx="120" cy="110" r="62" fill="#ffd34f"/><circle cx="120" cy="110" r="86" fill="#ffd34f" fill-opacity=".3"/>${awan(360, 96, 1, '#fff')}${awan(1160, 120, 1.1, '#fff')}${tanah(590)}${masjid(980, 624, .82, '#2aa5a0', '#fff3b8')}${balon(690, 200, '#f58a7e', 1)}${balon(740, 250, '#b9a3ea', .85)}${layang(1190, 300, 20)}${[60, 190, 330, 520, 650, 1230].map((x, i) => bunga(x, 668 - i % 2 * 14, ['#ff7f9c', '#fff', '#b9a3ea'][i % 3], 1)).join('')}`;
      if (v === 'isi') s += `<circle cx="1190" cy="90" r="50" fill="#ffd34f"/><circle cx="1190" cy="90" r="70" fill="#ffd34f" fill-opacity=".3"/>${awan(1060, 120, .7, '#fff')}${tanah(650)}${[40, 1130, 1210].map((x, i) => bunga(x, 670, ['#ff7f9c', '#fff', '#b9a3ea'][i], .9)).join('')}`;
      if (v === 'dalil') s += `${pelangi(640, 760, 700, 26)}<rect x="96" y="62" width="1088" height="574" rx="42" fill="#fff" fill-opacity=".95" stroke="#2aa5a0" stroke-width="6"/>${tanah(676)}${awan(120, 70, .8, '#fff')}${awan(1150, 76, .8, '#fff')}`;
      if (v === 'tutup') s += `${tanah(664)}${awan(200, 40, .6, '#fff')}${awan(1120, 44, .6, '#fff')}`;
      return bungkus(s, lg('g', '#a9e2f7', '#e9f9ff'));
    }
  };
  const simpan = {};
  function gambar(m, v, lebar, balik) {
    const k = m + v + (lebar || 1280) + (balik ? 'b' : '');
    return simpan[k] || (simpan[k] = new Promise((ya, tidak) => {
      const i = new Image(), u = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(M[m](v));
      i.onload = () => { const c = document.createElement('canvas'); c.width = lebar || 1280; c.height = c.width * 9 / 16; const g = c.getContext('2d'); if (balik) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(i, 0, 0, c.width, c.height); ya(c.toDataURL('image/jpeg', .9)); };
      i.onerror = () => tidak(new Error('latar ' + k)); i.src = u;
    }));
  }
  return { gambar, svg: (m, v) => M[m](v), titik };
})();

/* Hiasan slide: benda dan tokoh tanpa wajah, digambar dengan kode (300x320). Pilihan pengunjung, bawaannya tanpa hiasan. */
window.MIHiasan = (function () {
  const H = '#1f6b5a', H2 = '#154c3c', E = '#dfb76c', E2 = '#b98a3a', K = '#fdf6e6', K2 = '#e9dcbd', M = '#c4573f', B = '#3f7fa6', B2 = '#8cc3df', KL = '#d9a57c', KL2 = '#c48f66', HT = '#26302d', KY = '#8a5a34', KY2 = '#6d4425';
  const bt = (cx, cy, r, f, n, d) => { const o = []; n = n || 8; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n, q = i % 2 ? r * (d || .765) : r; o.push((cx + q * Math.sin(a)).toFixed(1) + ',' + (cy - q * Math.cos(a)).toFixed(1)); } return `<polygon points="${o.join(' ')}" fill="${f}"/>`; };
  const cermin = s => `<g>${s}</g><g transform="translate(300 0) scale(-1 1)">${s}</g>`;
  const mihrab = (x, y, w, h) => `M${x} ${y + h}V${y + h * .42}C${x} ${y + h * .2} ${x + w * .28} ${y + h * .17} ${x + w / 2} ${y}C${x + w * .72} ${y + h * .17} ${x + w} ${y + h * .2} ${x + w} ${y + h * .42}V${y + h}Z`;
  const tetes = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-14C8-2 10 4 10 8A10 10 0 0 1-10 8C-10 4-8-2 0-14Z" fill="${f || B2}"/>`;
  const awan = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><circle cx="-38" r="24"/><circle cx="-6" cy="-16" r="32"/><circle cx="34" cy="-4" r="26"/><rect x="-62" y="0" width="122" height="24" rx="12"/></g>`;
  const kubah = (x, y, r, f) => `<path d="M${x - r} ${y}C${x - r * 1.25} ${y - r * .75} ${x - r * .35} ${y - r * 1.05} ${x} ${y - r * 1.6}C${x + r * .35} ${y - r * 1.05} ${x + r * 1.25} ${y - r * .75} ${x + r} ${y}Z" fill="${f}"/>`;
  const bukuBuka = (x, y, s, sampul) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 12C-34-10-72-10-106 2V84C-72 72-34 74 0 96 34 74 72 72 106 84V2C72-10 34-10 0 12Z" fill="${sampul}"/><path d="M0 4C-32-16-66-16-98-6V72C-66 62-32 64 0 84 32 64 66 62 98 72V-6C66-16 32-16 0 4Z" fill="${K}"/><path d="M0 4V84" stroke="${K2}" stroke-width="4"/><g stroke="${E2}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-82 10C-58 4-36 6-16 16M-82 26C-58 20-36 22-16 32M-82 42C-58 36-36 38-16 48M82 10C58 4 36 6 16 16M82 26C58 20 36 22 16 32M82 42C58 36 36 38 16 48"/></g></g>`;

  const BENDA = {
    mushaf: () => cermin(`<path d="M52 286 172 168 192 186 82 300Z" fill="${KY}"/><path d="M82 300 192 186 196 194 96 304Z" fill="${KY2}"/>`) + bukuBuka(150, 104, 1.18, H) + bt(150, 62, 16, E),
    lentera: () => `<path d="M150 8V44" stroke="${E2}" stroke-width="5"/><circle cx="150" cy="40" r="13" fill="none" stroke="${E2}" stroke-width="7"/><path d="M130 58H170L204 104H96Z" fill="${E}"/><path d="M100 108H200L216 190 188 262H112L84 190Z" fill="#fff0bd"/><circle cx="150" cy="190" r="42" fill="#ffd97a"/><path d="M150 158C166 182 168 194 168 202A18 18 0 0 1 132 202C132 194 134 182 150 158Z" fill="#f29b3a"/><path d="M100 108H200L216 190 188 262H112L84 190ZM150 108V262M124 108 112 190 128 262M176 108 188 190 172 262M84 190H216" fill="none" stroke="${E2}" stroke-width="6" stroke-linejoin="round"/><path d="M106 264H194L180 290H120Z" fill="${E}"/><path d="M150 290V306" stroke="${E2}" stroke-width="5"/><circle cx="150" cy="310" r="6" fill="${E2}"/>`,
    sajadah: () => `<g transform="rotate(-9 150 160)"><rect x="76" y="26" width="148" height="262" rx="4" fill="${M}"/><g stroke="${E}" stroke-width="4">${[...Array(13)].map((_, i) => `<path d="M${82 + i * 11.4} 26V10M${82 + i * 11.4} 288V304"/>`).join('')}</g><rect x="88" y="38" width="124" height="238" fill="none" stroke="${E}" stroke-width="4"/><path d="${mihrab(102, 58, 96, 206)}" fill="${H2}"/><path d="${mihrab(110, 74, 80, 190)}" fill="none" stroke="${E}" stroke-width="3"/><path d="M150 76V118" stroke="${E}" stroke-width="3"/><path d="M138 118H162L168 140H132Z" fill="${E}"/>${bt(150, 206, 28, E)}${bt(150, 206, 15, H2)}</g>`,
    payung: () => `${awan(214, 58, .95, '#b9cbd3')}${awan(84, 40, .7, '#d3dfe4')}<path d="M150 112V268C150 296 188 296 188 268" fill="none" stroke="${KY}" stroke-width="9" stroke-linecap="round"/><path d="M30 196A120 112 0 0 1 270 196C256 178 226 178 210 196 194 178 166 178 150 196 134 178 106 178 90 196 74 178 44 178 30 196Z" fill="${H}"/><path d="M90 196C92 140 118 100 150 84 182 100 208 140 210 196 194 178 166 178 150 196 134 178 106 178 90 196Z" fill="${E}"/><path d="M150 84V70" stroke="${KY}" stroke-width="7" stroke-linecap="round"/>${[[46, 232], [80, 268], [112, 236], [222, 236], [252, 270], [230, 300], [60, 304]].map(q => tetes(q[0], q[1], .85)).join('')}`,
    masjid: () => `${kubah(150, 172, 66, E)}<path d="M150 70V48" stroke="${E}" stroke-width="5"/>${kubah(62, 192, 24, E)}${kubah(238, 192, 24, E)}<path d="M44 190H256V296H44Z" fill="${K}"/><path d="M80 170H220V192H80Z" fill="${K2}"/><path d="M14 120H40V296H14ZM260 120H286V296H260Z" fill="${H}"/><path d="M8 116H46V126H8ZM254 116H292V126H254ZM8 200H46V208H8ZM254 200H292V208H254Z" fill="${E}"/>${kubah(27, 116, 15, H2)}${kubah(273, 116, 15, H2)}<path d="${mihrab(120, 206, 60, 90)}" fill="${H}"/><path d="${mihrab(70, 222, 30, 52)}" fill="${B2}"/><path d="${mihrab(200, 222, 30, 52)}" fill="${B2}"/><path d="M0 296H300V306H0Z" fill="${H2}"/>`,
    kitab: () => `<g><rect x="50" y="244" width="200" height="46" rx="6" fill="${H}"/><path d="M62 252H250V282H62Z" fill="${K}"/><path d="M62 260H250M62 267H250M62 274H250" stroke="${K2}" stroke-width="2"/><rect x="70" y="198" width="176" height="46" rx="6" fill="${M}"/><path d="M70 206H234V236H70Z" fill="${K}"/><path d="M70 214H234M70 221H234M70 228H234" stroke="${K2}" stroke-width="2"/><rect x="56" y="154" width="184" height="44" rx="6" fill="${B}"/><path d="M68 162H240V190H68Z" fill="${K}"/><path d="M68 170H240M68 177H240M68 184H240" stroke="${K2}" stroke-width="2"/></g><g transform="rotate(-8 150 90)"><rect x="98" y="16" width="108" height="136" rx="6" fill="${H2}"/><rect x="108" y="26" width="88" height="116" fill="none" stroke="${E}" stroke-width="3"/>${bt(152, 84, 30, E)}${bt(152, 84, 16, H2)}<path d="M98 22V146" stroke="${E}" stroke-width="5"/></g>`,
    jam: () => `<path d="M88 262 66 296M212 262 234 296" stroke="${KY2}" stroke-width="14" stroke-linecap="round"/><circle cx="82" cy="66" r="32" fill="${E}"/><circle cx="218" cy="66" r="32" fill="${E}"/><circle cx="150" cy="170" r="116" fill="${H}"/><circle cx="150" cy="170" r="94" fill="${K}"/>${[...Array(12)].map((_, i) => `<path transform="rotate(${i * 30} 150 170)" d="M150 86V${i % 3 ? 96 : 104}" stroke="${H2}" stroke-width="${i % 3 ? 4 : 8}" stroke-linecap="round"/>`).join('')}<path d="M150 170V112M150 170 192 194" stroke="${M}" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="170" r="11" fill="${E2}"/>`,
    kabah: () => `<ellipse cx="150" cy="272" rx="140" ry="26" fill="${K2}"/><path d="M52 92 176 104V280L52 256Z" fill="#23282a"/><path d="M176 104 256 86V250L176 280Z" fill="#15191a"/><path d="M52 92 134 76 256 86 176 104Z" fill="#3a4144"/><path d="M52 128 176 142V166L52 150ZM176 142 256 122V146L176 166Z" fill="${E}"/><path d="M60 138 168 150M184 152 250 135" stroke="${E2}" stroke-width="4" stroke-dasharray="9 5"/><path d="M118 182 154 187V262L118 256Z" fill="${E}"/><path d="M126 194 146 197V248L126 245Z" fill="${E2}"/>`,
    kurma: () => { const k = (x, y, a, f) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="34" ry="19" fill="${f}"/><path d="M-20-6C-8-12 8-12 20-7" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="33" r="5" fill="${E}"/></g>`; return `<path d="M150 104C146 60 168 30 206 20 190 44 182 70 164 104Z" fill="${H}"/><path d="M148 104C136 66 110 48 76 48 100 62 118 82 132 106Z" fill="#2f8a72"/>${k(96, 150, -24, '#6b3218')}${k(150, 132, 8, '#7d3d1e')}${k(206, 150, 30, '#6b3218')}${k(122, 172, 12, '#8a4524')}${k(180, 174, -14, '#7d3d1e')}<path d="M34 182H266C266 244 218 282 150 282S34 244 34 182Z" fill="${B}"/><path d="M34 182H266V200H34Z" fill="${B2}"/><path d="M112 282H188V298H112Z" fill="#2c5f7f"/>${[80, 115, 150, 185, 220].map(x => bt(x, 228, 13, B2)).join('')}`; },
    infak: () => `<rect x="52" y="146" width="196" height="150" rx="10" fill="${H}"/><rect x="42" y="124" width="216" height="36" rx="8" fill="${H2}"/><rect x="112" y="136" width="76" height="11" rx="5" fill="#0b2a21"/>${bt(150, 226, 44, E)}${bt(150, 226, 24, H)}${[[150, 88], [96, 52], [204, 40]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="28" fill="${E2}"/><circle cx="${q[0] - 3}" cy="${q[1] - 3}" r="26" fill="${E}"/>${bt(q[0] - 3, q[1] - 3, 13, '#f7e3b2')}`).join('')}`,
    timbangan: () => `<path d="M144 60H156V268H144Z" fill="${E2}"/><path d="M96 268H204L218 296H82Z" fill="${H}"/><circle cx="150" cy="54" r="18" fill="${E}"/><path d="M48 92C90 72 210 72 252 92" stroke="${E2}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M50 94 16 190M50 94 84 190M250 94 216 190M250 94 284 190" stroke="${KY}" stroke-width="3"/><path d="M8 190H92C90 220 72 234 50 234S10 220 8 190ZM208 190H292C290 220 272 234 250 234S210 220 208 190Z" fill="${E}"/>`,
    wudu: () => `<path d="M104 104H196C230 132 238 178 226 220 218 250 196 270 150 270S82 250 74 220C62 178 70 132 104 104Z" fill="${B}"/><path d="M222 142C262 134 276 172 250 200 242 208 234 212 226 214" fill="none" stroke="${B}" stroke-width="14"/><path d="M76 176C44 168 40 128 18 114L30 100C64 114 66 140 88 146Z" fill="${B}"/><path d="M112 66H188L196 106H104Z" fill="#2c5f7f"/><path d="M104 60H196V72H104Z" fill="${E}"/><path d="M130 44C130 26 170 26 170 44V60H130Z" fill="${E}"/><path d="M110 270H190L200 294H100Z" fill="#2c5f7f"/>${bt(150, 186, 40, B2)}${bt(150, 186, 22, B)}${tetes(20, 146, .9)}${tetes(12, 186, .75)}${tetes(28, 218, .9)}`,
    koper: () => `<path d="M112 92V58C112 48 118 42 128 42H172C182 42 188 48 188 58V92" fill="none" stroke="${KY2}" stroke-width="12"/><rect x="34" y="88" width="232" height="184" rx="20" fill="${H}"/><path d="M76 88H98V272H76ZM202 88H224V272H202Z" fill="${E}"/>${bt(150, 180, 36, K)}${bt(150, 180, 20, M)}<circle cx="76" cy="284" r="11" fill="${HT}"/><circle cx="224" cy="284" r="11" fill="${HT}"/>`,
    ponsel: () => `<rect x="82" y="20" width="136" height="272" rx="22" fill="${HT}"/><rect x="92" y="44" width="116" height="216" rx="4" fill="${K}"/><circle cx="150" cy="276" r="8" fill="#5b6a65"/><path d="M104 62H172A8 8 0 0 1 180 70V92A8 8 0 0 1 172 100H124L108 114V100A8 8 0 0 1 100 92V68Z" fill="${H}"/><path d="M196 126H130A8 8 0 0 0 122 134V158A8 8 0 0 0 130 166H178L194 180V166A8 8 0 0 0 200 158V132Z" fill="${E}"/><path d="M114 76H164M114 87H148" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M136 140H186M136 152H170" stroke="${H2}" stroke-width="5" stroke-linecap="round"/>${bt(150, 218, 22, M)}`,
    rumah: () => `<path d="M150 46 276 152H24Z" fill="${M}"/><path d="M52 150H248V290H52Z" fill="${K}"/><path d="M200 60H226V104L200 84Z" fill="${KY2}"/><path d="${mihrab(122, 186, 56, 104)}" fill="${H}"/><circle cx="168" cy="244" r="4" fill="${E}"/><rect x="70" y="190" width="36" height="42" fill="${B2}" stroke="${E2}" stroke-width="5"/><rect x="194" y="190" width="36" height="42" fill="${B2}" stroke="${E2}" stroke-width="5"/><path d="M10 290H290V300H10Z" fill="#6fae73"/><circle cx="34" cy="272" r="22" fill="#6fae73"/><circle cx="270" cy="270" r="24" fill="#5c9a61"/>`,
    hati: () => `<path d="M150 276C60 214 26 164 34 112 42 62 112 50 150 104 188 50 258 62 266 112 274 164 240 214 150 276Z" fill="${M}"/><path d="M62 118C64 92 84 80 104 84" stroke="#fff" stroke-opacity=".5" stroke-width="10" fill="none" stroke-linecap="round"/>${bt(150, 166, 40, E)}${bt(150, 166, 22, M)}`,
    perisai: () => `<path d="M150 22C186 46 226 56 258 56 262 164 232 248 150 298 68 248 38 164 42 56 74 56 114 46 150 22Z" fill="${E2}"/><path d="M150 44C182 62 214 72 240 73 242 162 216 232 150 276 84 232 58 162 60 73 86 72 118 62 150 44Z" fill="${H}"/><path d="M150 44C182 62 214 72 240 73 242 162 216 232 150 276Z" fill="${H2}"/>${bt(150, 156, 56, E)}${bt(150, 156, 32, H)}`,
    bulan: () => `<path d="M182 34A118 118 0 1 0 268 196 96 96 0 1 1 182 34Z" fill="${E}"/>${bt(212, 108, 24, E, 5, .42)}${bt(262, 62, 13, '#f6dfa3', 5, .42)}${bt(256, 146, 10, '#f6dfa3', 5, .42)}${awan(96, 264, .95, '#c9dbe4')}`,
    pena: () => `<g transform="rotate(-6 150 160)"><rect x="54" y="30" width="170" height="236" rx="6" fill="${K}" stroke="${K2}" stroke-width="4"/><path d="M78 74H200M78 104H200M78 134H188M78 164H196M78 194H150" stroke="${E2}" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(206 196) rotate(38)"><path d="M-14-130H14V44H-14Z" fill="${H}"/><path d="M-14-130H14V-104H-14Z" fill="${E}"/><path d="M-14 44H14L0 84Z" fill="${KL}"/><path d="M-5 70H5L0 84Z" fill="${HT}"/></g>`,
    pohon: () => `<path d="M138 178H162L172 296H128Z" fill="${KY}"/><path d="M150 210 108 172M150 196 196 160" stroke="${KY}" stroke-width="11" stroke-linecap="round"/><circle cx="92" cy="128" r="56" fill="#2f8a72"/><circle cx="210" cy="122" r="58" fill="#2f8a72"/><circle cx="150" cy="82" r="66" fill="${H}"/><circle cx="150" cy="142" r="52" fill="${H}"/>${[[96, 112], [140, 66], [196, 98], [168, 140], [118, 154], [222, 140]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${E}"/>`).join('')}<ellipse cx="150" cy="298" rx="110" ry="12" fill="#6fae73"/>`
  };

  /* tokoh tanpa wajah */
  const lengan = (d, f, w) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w || 26}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tangan = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 11}" fill="${KL}"/>`;
  const kepala = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 22H13V52H-13Z" fill="${KL2}"/><circle cx="-35" cy="4" r="7" fill="${KL2}"/><circle cx="35" cy="4" r="7" fill="${KL2}"/><path d="M-34-6C-34-34 34-34 34-6V8C34 30 16 42 0 42S-34 30-34 8Z" fill="${KL}"/>${o.jenggot ? `<path d="M-34 2C-30 16-20 19 0 19S30 16 34 2V12C34 38 16 54 0 54S-34 38-34 12Z" fill="${HT}"/>` : ''}<path d="M-37-6C-38-38-30-48 0-48S38-38 37-6C22-13-22-13-37-6Z" fill="${o.peci || HT}"/>${o.garis ? `<path d="M-37-9C-22-17 22-17 37-9" stroke="${o.garis}" stroke-width="5" fill="none"/>` : ''}</g>`;
  const kerah = (x, y, f) => `<path d="M${x - 14} ${y}L${x} ${y + 16}L${x + 14} ${y}" fill="none" stroke="${f}" stroke-width="5"/><path d="M${x} ${y + 16}V${y + 62}" stroke="${f}" stroke-width="4"/>`;
  const ORANG = {
    mengajar: () => `<path d="M88 320V204C88 166 118 150 150 150S212 166 212 204V320Z" fill="${K}"/><path d="M150 150C182 150 212 166 212 204V320H186V204Z" fill="${K2}"/>${kerah(150, 152, E2)}${lengan('M200 186 246 178 250 126', K)}${tangan(251, 110, 12)}<path d="M251 104V82" stroke="${KL}" stroke-width="8" stroke-linecap="round"/>${lengan('M100 190 78 236 112 250', K2)}${tangan(122, 250)}${kepala(150, 98, 1, { jenggot: 1, peci: '#ffffff', garis: E })}<path d="M62 248H226L214 320H74Z" fill="${KY}"/><path d="M52 236H236V252H52Z" fill="${KY2}"/>${bt(144, 288, 24, E)}${bt(144, 288, 13, KY)}<path d="M196 238C196 214 186 204 172 196" stroke="${HT}" stroke-width="4" fill="none"/><circle cx="169" cy="193" r="8" fill="${HT}"/>`,
    membaca: () => `<ellipse cx="150" cy="306" rx="136" ry="13" fill="#000" fill-opacity=".1"/><path d="M26 288C30 252 84 236 150 236S270 252 274 288C276 312 236 314 150 314S24 312 26 288Z" fill="${H}"/><path d="M52 270C96 254 204 254 248 270M44 290C96 274 204 274 256 290" stroke="${E}" stroke-width="4" fill="none" stroke-dasharray="14 7"/><path d="M92 262V196C92 162 118 148 150 148S208 162 208 196V262Z" fill="#7fb7c9"/><path d="M150 148C182 148 208 162 208 196V262H186V198Z" fill="#69a3b6"/>${kerah(150, 150, K)}${kepala(150, 96, 1, { peci: HT, garis: E })}${lengan('M102 186 80 232 108 246', '#7fb7c9')}${lengan('M198 186 220 232 192 246', '#69a3b6')}${bukuBuka(150, 210, .62, M)}${tangan(92, 246)}${tangan(208, 246)}`,
    berdoa: () => `<path d="M96 316 104 190C106 160 124 148 150 148S194 160 196 190L204 316Z" fill="${H}"/><path d="M96 316 99 270H201L204 316Z" fill="${E}"/><path d="M98 284H202M97 300H203" stroke="${E2}" stroke-width="3"/>${kerah(150, 150, E)}${kepala(150, 96, 1, { peci: '#ffffff', garis: E })}${lengan('M108 182 78 232 118 226', '#2f8a72')}${lengan('M192 182 222 232 182 226', '#2f8a72')}<path d="M112 232C104 212 106 188 114 172 124 168 132 172 134 182L138 222C136 236 120 240 112 232Z" fill="${KL}"/><path d="M188 232C196 212 194 188 186 172 176 168 168 172 166 182L162 222C164 236 180 240 188 232Z" fill="${KL}"/>`,
    payung: () => `${awan(238, 40, .6, '#b9cbd3')}<path d="M196 74V246" stroke="${KY}" stroke-width="7"/><path d="M62 112A134 92 0 0 1 296 112C280 98 256 98 238 112 222 98 194 98 178 112 162 98 136 98 120 112 104 98 78 98 62 112Z" fill="${M}"/><path d="M120 112C124 66 150 34 178 24 206 34 234 66 238 112 222 98 194 98 178 112 162 98 136 98 120 112Z" fill="${E}"/><path d="M112 298H132V312H98C98 304 104 300 112 298ZM156 298H176C182 300 188 304 190 312H156Z" fill="${HT}"/><path d="M86 300 98 222C100 196 118 184 140 184S182 196 184 222L196 300Z" fill="#5b87a8"/><path d="M90 276H192L196 300H86Z" fill="${H2}"/>${kerah(140, 186, K)}${kepala(140, 146, .78, { peci: HT, garis: E })}${lengan('M174 214 206 236 198 206', '#4c7695', 21)}${tangan(197, 200, 10)}${lengan('M106 214 90 246 100 268', '#5b87a8', 21)}${tangan(101, 274, 9)}${[[34, 160], [54, 206], [28, 246], [268, 160], [246, 210], [276, 250]].map(q => tetes(q[0], q[1], .75)).join('')}`,
    salat: () => `<path d="M20 316 58 238H242L280 316Z" fill="${M}"/><path d="M36 308 68 246H232L264 308Z" fill="none" stroke="${E}" stroke-width="4"/><path d="M72 288C70 252 106 240 150 240S230 252 228 288C228 304 72 304 72 288Z" fill="${E2}"/><path d="M106 296C106 286 126 284 146 288V300H112ZM154 288C174 284 194 286 194 296L188 300H154Z" fill="${KL}"/><path d="M88 272V186C88 152 116 138 150 138S212 152 212 186V272C212 284 88 284 88 272Z" fill="${K}"/><path d="M150 150V276" stroke="${K2}" stroke-width="4"/>${lengan('M100 178 84 230 96 256', K2)}${lengan('M200 178 216 230 204 256', K2)}<path d="M136 112H164V146H136Z" fill="${KL2}"/><circle cx="115" cy="92" r="7" fill="${KL2}"/><circle cx="185" cy="92" r="7" fill="${KL2}"/><path d="M116 84C116 60 184 60 184 84V96C184 118 168 128 150 128S116 118 116 96Z" fill="${HT}"/><path d="M113 86C112 52 120 40 150 40S188 52 187 86C172 92 128 92 113 86Z" fill="${H}"/><path d="M113 84C128 90 172 90 187 84" stroke="${E}" stroke-width="5" fill="none"/>`,
    santri: () => { const anak = (x, baju, sar, pc) => `<g transform="translate(${x} 0)"><path d="M-34 300H-6V314H-46C-46 306-42 302-34 300ZM6 300H34C42 302 46 306 46 314H6Z" fill="${HT}"/><path d="M-44 304-38 214H38L44 304Z" fill="${sar}"/><path d="M-41 256H41M-43 278H43" stroke="#fff" stroke-opacity=".4" stroke-width="4"/><path d="M-42 230V188C-42 162-22 152 0 152S42 162 42 188V230Z" fill="${baju}"/>${kepala(0, 108, .92, { peci: pc, garis: E })}</g>`; return anak(88, K, H, HT) + anak(212, '#9fd0c2', M, '#ffffff') + lengan('M54 186 44 220 78 232', K2, 20) + lengan('M122 186 132 220 98 232', K2, 20) + `<rect x="66" y="196" width="46" height="56" rx="4" fill="${B}"/><rect x="72" y="202" width="34" height="44" fill="none" stroke="${E}" stroke-width="2.5"/>${bt(89, 224, 9, E)}` + tangan(68, 236, 9) + tangan(110, 236, 9) + lengan('M178 186 164 214', '#83bbab', 20) + tangan(162, 224, 9) + lengan('M246 186 268 160 266 132', '#83bbab', 20) + tangan(266, 120, 10); }
  };
  const TOPIK = [
    [/hujan|banjir|cuaca|musim/i, ['payung', 'wudu'], ['payung']], [/haji|umrah|tawaf|ka.?bah|sa.?i\b|manasik|ihram|makkah/i, ['kabah', 'koper'], ['berdoa']], [/ramadan|puasa|sahur|buka puasa|tarawih|id(ul)? ?fitri/i, ['kurma', 'bulan', 'lentera'], ['membaca']],
    [/wudu|bersuci|taharah|najis|mandi|tayamum/i, ['wudu'], ['santri']], [/zakat|sedekah|infak|wakaf|riba|jual|dagang|harta|utang|muamalah|nafkah/i, ['infak', 'timbangan'], ['mengajar']], [/waktu|jadwal|menunda|umur|syarat|kapan/i, ['jam'], ['mengajar']],
    [/safar|perjalanan|musafir|qasar/i, ['koper', 'jam'], ['payung']], [/salat|sholat|shalat|sujud|jamaah|imam|masjid|azan|jumat/i, ['sajadah', 'masjid'], ['salat']], [/doa|zikir|dzikir|tasbih|istigfar|taubat|tobat/i, ['lentera', 'mushaf'], ['berdoa']],
    [/al-?qur.?an|tadabur|tafsir|ayat|tilawah/i, ['mushaf'], ['membaca']], [/mazhab|pandangan|perbedaan|hukum|adil|fatwa/i, ['timbangan', 'kitab'], ['mengajar']], [/ilmu|kitab|dalil|hadis|sunnah|ulama|belajar|definisi|makna|cakupan|sahabat|praktik/i, ['kitab', 'mushaf', 'pena'], ['membaca', 'mengajar']],
    [/anak|orang ?tua|keluarga|suami|istri|nikah|rumah|walidain/i, ['rumah', 'hati'], ['santri']], [/media|digital|internet|konten|berita|ponsel|komentar/i, ['ponsel'], ['mengajar']], [/iman|akidah|tauhid|malaikat|syirik|sihir|perlindungan|keamanan/i, ['perisai', 'bulan'], ['mengajar']],
    [/hati|sabar|syukur|ikhlas|akhlak|adab|cinta|ukhuwah/i, ['hati', 'pohon'], ['santri']], [/kematian|kubur|akhirat|surga|dunia/i, ['pohon', 'lentera'], ['berdoa']], [/penutup|nasihat|faedah|kesimpulan|dibahas/i, ['lentera', 'pena'], ['mengajar']]
  ];
  TOPIK.forEach(q => { q[0] = new RegExp('\\b(?:' + q[0].source + ')', 'i'); });
  /* tokoh orang tidak dipakai bila bahasannya Nabi, sahabat, atau malaikat */
  const JAGA = /nabi|rasul|malaikat|jibril|sahabat|khalifah|\babu\b|\bumar\b|\butsman\b|\bibnu\b|khadijah|aisyah|sirah|isra|mi.raj|\badam\b|\bmusa\b|\bisa\b|\bibrahim\b|\byusuf\b|prophet|messenger|companion|angel|gabriel|\b(abraham|moses|jesus|joseph|adam|aisha|umar|ali)\b|نبي|رسول|رسل|أنبياء|صحاب|ملائك|ملك|جبريل|ﷺ|عليه السلام|عليهم|رضي الله|أبو |أبي |ابن |عمر|عثمان|علي |عائشة|خديجة|فاطمة|مريم|سيرة|إسراء|معراج|آدم|نوح|موسى|عيسى|إبراهيم|يوسف/i;
  function pilih(slide, jenis, judulArtikel) {
    if (jenis !== 'benda' && jenis !== 'orang') return slide;
    const jaga = JAGA.test(judulArtikel); let lalu = '', hit = {};
    slide.forEach((d, n) => {
      if (d.j !== 'isi' && d.j !== 'daftar') return;
      const cari = t => TOPIK.filter(q => q[0].test(t)), isi = (d.poin || []).map(p => p.p).join(' '), k = [...cari(d.judul), ...cari(isi), ...cari(judulArtikel)];
      const orang = jenis === 'orang' && !jaga && !JAGA.test(d.judul + ' ' + isi + ' ' + (d.poin || []).map(p => p.sub).join(' ')) && n % 2 === 0;
      let c = k.flatMap(q => q[orang ? 2 : 1]); if (!c.length) c = orang ? ['mengajar', 'membaca'] : ['kitab', 'lentera', 'mushaf'];
      const kunci = x => (orang ? 'o' : 'b') + x, u = [...new Set(c)].sort((a, b) => (hit[kunci(a)] || 0) - (hit[kunci(b)] || 0)), g = u.find(x => kunci(x) !== lalu) || u[0];
      lalu = kunci(g); hit[lalu] = (hit[lalu] || 0) + 1; d.hiasan = lalu;
    });
    return slide;
  }
  const svg = k => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 300 320">${(k[0] === 'o' ? ORANG : BENDA)[k.slice(1)]()}</svg>`;
  const simpan = {};
  function siapkan(slide) { return Promise.all([...new Set(slide.map(d => d.hiasan).filter(Boolean))].map(k => simpan[k] ? 0 : new Promise((y, t) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 640; c.getContext('2d').drawImage(i, 0, 0, 600, 640); simpan[k] = c.toDataURL('image/png'); y(); }; i.onerror = t; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(k)); }))); }
  return { pilih, siapkan, gambar: k => simpan[k], svg, semua: () => [...Object.keys(BENDA).map(k => 'b' + k), ...Object.keys(ORANG).map(k => 'o' + k)] };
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
  /* Penjaga dalil: riwayat yang sedang dikritik di artikelnya diberi label peringatan, supaya slide itu tidak disangka sandaran. */
  const RIW = '(hadi[ts]s?|hadis|sanad|riwayat|atsar|perawi|rawi|derajat|status(nya)?|lafaz|redaksi)', CACAT = '(lemah|cacat|bermasalah|terputus|gugur|tertolak|ditolak|diingkari|tidak kuat|tidak benar|tidak valid|tidak (dapat|bisa) (dijadikan|diterima|dipakai)|tidak berdasar)', LEMAH = new RegExp("\\bd[h]?a.?[ie]+f\\b|\\bdla.?if|\\bma[uw]d[hl]?u|\\b(hadi[ts]s?|riwayat|kisah|dialog)[^.]{0,40}\\bpalsu|dipalsukan|pemalsu|pendusta|\\bm[uo]n[gk]+ar\\b(?= (al|hadi|menurut|dan|\\())|\\bmatruk|\\bbatil\\b|\\bsya?[dz]{1,2}\\b|mursal|munqa[th]+i|tidak (ada yang )?s[h]?ahih|tidak ada (satu pun )?(asal|dasar|sanad|hadi)|tidak memiliki (asal|dasar|sanad)|tidak (ditemukan|dijumpai)|l[aā] a[sṣ]h?la|" + RIW + '[^.]{0,90}' + CACAT + '|' + CACAT + '[^.]{0,60}' + RIW, 'i'), KRITIK = /takhrij|tashih|meneliti|benarkah|benar(-| )?tidakkah|kesahihan|kritik|derajat hadi|status hadi|hadi[ts]s?(-hadi[ts]s?)? (yang )?(lemah|palsu|da.?if|dha.?if|maudhu|populer|tidak)|(lemah|palsu|da.?if|dha.?if)|koreksi|meluruskan/i, KUAT = { test: s => /Bukhari|Muslim|Muttafaq/i.test(s) && !/Adab|Tarikh|Muqad+imah|Dhu.?afa/i.test(s) && !LEMAH.test(s) };
  const isiBlok = x => [x.teks, x.p, x.sub, x.penuh, x.tr, x.src].filter(Boolean).join(' '), PERINGATAN = 'Riwayat yang diteliti, belum tentu sahih', PENILAIAN = /^[“"'‘\s]*(hadi[ts]s? (ini|itu|yang disebutkan|batil|palsu|lemah|munkar|daif)|riwayat ini|sanad|dalam sanad|diriwayatkan oleh|tidak (ada|terdapat)|di dalam(nya)? )/i;
  function tandai(bab, judul) {
    if (BHS !== 'id') return; const seluruh = bab.map(b => b.judul + ' . ' + b.isi.map(isiBlok).join(' . ')).join(' . ');
    bab.forEach(b => b.isi.forEach((x, i) => {
      if (x.t !== 'dalil' || x.jenis === LB.quran || /^\(?\s*(QS|Q\.S)/i.test(x.src || '') || /^و?الله( تعالى)? ا?أ?علم/.test(tanpaHarakat(x.ar || '').trim())) return;
      let t = [b.judul, x.src || '', i ? isiBlok(b.isi[i - 1]) : ''].join(' . '); for (let n = i + 1; n < b.isi.length && b.isi[n].t !== 'dalil'; n++) t += ' . ' + isiBlok(b.isi[n]);
      if (KUAT.test(x.src || '') || !(LEMAH.test(t) || KRITIK.test(judul) || (!x.src && LEMAH.test(seluruh)))) return; x.jenis = PENILAIAN.test(x.tr || '') || LEMAH.test(x.tr || '') ? LB.ulama : PERINGATAN;
    }));
  }
  function susun(html, meta, opsi) {
    const semua = bagian(html); tandai(semua.bab, meta.judul || ''); const bab = semua.bab.filter((b, i) => !opsi.lewati || !opsi.lewati.includes(i)), { terkait, rapi: berbab } = semua, L = !!opsi.lengkap, s = [], nb = bab.length;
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

/* Tata letak 10 model. Satu susunan dipakai untuk pratinjau web dan berkas PPTX. Satuan: piksel pada kanvas 1280x720. */
window.MIModel = (function () {
  const PENGGANTI = { Georgia: 'Gelasio', Cambria: 'Caladea', Calibri: 'Carlito', 'Comic Sans MS': '"Comic Neue"', 'Trebuchet MS': '"Fira Sans"' };
  const AR = 'Traditional Arabic';
  const css = f => f === AR ? 'Amiri,"Traditional Arabic",serif' : `${PENGGANTI[f] || f},"${f}",Amiri,sans-serif`;
  const ctx = document.createElement('canvas').getContext('2d');
  function baris(t, f, tebal, s, w, pas) {
    ctx.font = `${tebal ? 700 : 400} ${s}px ${css(f)}`;
    let n = 1, l = 0; const sp = ctx.measureText(' ').width, k = pas ? 1 : f === AR ? KA : f === 'Comic Sans MS' ? 1.25 : f === 'Trebuchet MS' ? 1.06 : 1.018;
    for (const q of String(t).split(/ +/)) { const m = ctx.measureText(q).width * k; if (m > w) n += 3; if (l && l + sp + m > w) { n++; l = m; } else l += (l ? sp : 0) + m; }
    return n;
  }
  let LH = 1.27, KA = 1.36, SK = 1, L = MIBahasa.L.id; const LHA = 1.75; /* berubah sementara saat menyusun slide berbahasa Arab */
  const tinggi = (t, f, b, s, w, lh) => t ? baris(t, f, b, s, w) * s * (SK > 1 ? Math.max(lh || LH, LH) : lh || LH) : 0;
  function muat(t, f, b, w, h, maks, min, lh, maksBaris) { if (SK > 1) { maks = Math.round(maks * 1.32); if (lh < LH) lh = LH; } let s = maks; while (s > min && (tinggi(t, f, b, s, w, lh) > h || (maksBaris && baris(t, f, b, s, w) > maksBaris))) s--; for (let q = s; f !== AR && q > Math.max(min, s * .86); q--) if (baris(t, f, b, q, w) === baris(t, f, b, q, w, 1)) return q; return s; }

  /* unsur dasar; a = urutan muncul (0 = langsung ada) */
  const T = (x, y, w, h, t, o) => Object.assign({ t: 'teks', x, y, w, h, teks: t, al: 'left', va: 'top', lh: LH }, o);
  const K = (x, y, w, h, fill, o) => Object.assign({ t: 'kotak', x, y, w, h, fill }, o);
  const B = (cx, cy, r, fill, o) => Object.assign({ t: 'bulat', x: cx - r, y: cy - r, w: r * 2, h: r * 2, fill }, o);
  const S = (cx, cy, r, fill, o) => Object.assign({ t: 'bintang', x: cx - r, y: cy - r, w: r * 2, h: r * 2, fill }, o);
  const G = (x, y, w, h, img, alt, o) => Object.assign({ t: 'gambar', x, y, w, h, img, alt }, o);

  /* susun poin ke bawah; ukuran huruf mengecil sampai muat */
  function tumpuk(poin, f, w, h, o) {
    o = Object.assign({ maks: 31, min: 17, r: .84, jp: 7, jg: 26, pad: 0 }, o);
    o.maks = Math.round(o.maks * SK); if (poin.length === 1) o.maks += 7; else if (poin.length === 2) o.maks += 2;
    for (let s = o.maks; ; s--) {
      const r = Math.max(15, Math.round(s * o.r)), b = poin.map(p => { const a = tinggi(p.p, f, 1, s, w), c = tinggi(p.sub, f, 0, r, w); return { hp: a, hs: c, h: a + (c ? o.jp + c : 0) + o.pad * 2 }; });
      const jg = Math.max(12, Math.min(o.jg * 1.7, (h - b.reduce((q, z) => q + z.h, 0)) / Math.max(1, poin.length))), tot = b.reduce((q, z) => q + z.h, 0) + jg * (poin.length - 1);
      if (tot <= h || s <= o.min) { let y = Math.max(0, (h - tot) * (o.tengah ? .5 : .28)); b.forEach(z => { z.y = y; y += z.h + jg; }); return { s, r, b, jg, tot }; }
    }
  }
  const poinTeks = (z, p, s, r, x, y, w, m, a, o) => { const e = [T(x, y + (o && o.pad || 0), w, z.hp, p.p, Object.assign({ s, f: m.f.b, b: 1, c: m.w.kuat, a, nama: 'Poin' }, o))]; if (p.sub) e.push(T(x, y + (o && o.pad || 0) + z.hp + 7, w, z.hs, p.sub, Object.assign({ s: r, f: m.f.b, c: m.w.isi, a: a + 1, nama: 'Sub-poin' }, o))); return e; };

  const nomor = (d, i) => d.total === 1 ? '' : String((d.mulai || 0) + i + 1);
  const ISI = {
    /* 1 */ butir(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 56, h); return d.poin.flatMap((p, i) => [S(x + 16, y + u.b[i].y + u.s * .66, 15, m.w.aks, { a: i * 2 + 1 }), ...poinTeks(u.b[i], p, u.s, u.r, x + 56, y + u.b[i].y, w - 56, m, i * 2 + 1)]); },
    /* 2 */ tengah(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w, h, { tengah: 1, jg: 34 }); return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y; return [...(i ? [K(x + w / 2 - 130, yy - u.jg / 2 - 1, 100, 1.5, m.w.aks, { a }), S(x + w / 2, yy - u.jg / 2, 8, m.w.aks, { a }), K(x + w / 2 + 30, yy - u.jg / 2 - 1, 100, 1.5, m.w.aks, { a })] : []), ...poinTeks(u.b[i], p, u.s, u.r, x, yy, w, m, a, { al: 'center' })]; }); },
    /* 3 */ kapur(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 78, h, { maks: 29 }), c = ['#f7df7d', '#9fd8e8', '#f2a9a0']; return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y; return [B(x + 26, yy + 22, 25, null, { garis: c[i % 3], tebal: 3, a }), T(x, yy - 3, 52, 50, nomor(d, i), { s: 27, f: m.f.j, b: 1, c: c[i % 3], al: 'center', va: 'middle', a, nama: 'Nomor' }), ...poinTeks(u.b[i], p, u.s, u.r, x + 78, yy, w - 78, m, a, {}).map((e, j) => j ? e : Object.assign(e, { c: c[i % 3] }))]; }); },
    /* 4 */ kertas(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 110, h, { pad: 16, maks: 28, tengah: 1 }), c = ['#1f6b5a', '#c4573f', '#d9a441']; return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y, z = u.b[i], g = i % 2 ? 26 : 0; return [K(x + g + 5, yy + 6, w - 26, z.h, '#d9ceb0', { a }), K(x + g, yy, w - 26, z.h, '#fffdf7', { garis: '#d8cba9', tebal: 1, a }), K(x + g, yy, 14, z.h, c[i % 3], { a }), K(x + g + w - 150, yy - 11, 84, 22, c[(i + 1) % 3], { a, op: .85 }), ...poinTeks(z, p, u.s, u.r, x + g + 44, yy, w - 110, m, a, { pad: 16 }).map((e, j) => j ? e : Object.assign(e, { c: i % 3 === 2 ? '#8a5f10' : c[i % 3] }))]; }); },
    /* 5 */ kaca(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 130, h, { pad: 15, maks: 28, tengah: 1 }); return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y, z = u.b[i]; return [K(x + 30, yy, w - 30, z.h, '#ffffff', { op: .11, r: 20, garis: '#8fa8dc', tebal: 1, a }), B(x + 30, yy + z.h / 2, 28, '#ffe9ae', { a }), T(x + 2, yy + z.h / 2 - 28, 56, 56, nomor(d, i), { s: 27, f: m.f.j, b: 1, c: '#13233f', al: 'center', va: 'middle', a, nama: 'Nomor' }), ...poinTeks(z, p, u.s, u.r, x + 84, yy, w - 130, m, a, { pad: 15 })]; }); },
    /* 6 */ angka(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 100, h, { jg: 40, tengah: 1 }); return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y; return [...(i ? [K(x, yy - u.jg / 2, w, 1.5, '#c9d5cf', { a })] : []), T(x, yy - 8, 80, 84, nomor(d, i), { s: 66, f: m.f.j, c: '#b98a3a', a, nama: 'Nomor', lh: 1.1 }), ...poinTeks(u.b[i], p, u.s, u.r, x + 100, yy, w - 100, m, a)]; }); },
    /* 7 */ kartu(m, d) { return kolom(m, d, (x, y, w, h, i, a) => [K(x + 5, y + 7, w, h, '#0b4a52', { op: .16, r: 22, a }), K(x, y, w, h, '#ffffff', { r: 22, a }), B(x + 44, y + 6, 30, ['#e4775b', '#0f6b6b', '#f3b34c'][i % 3], { a, garis: '#ffffff', tebal: 4 }), T(x + 14, y - 24, 60, 60, nomor(d, i), { s: 28, f: m.f.j, b: 1, c: i % 3 === 2 ? '#4a3208' : '#ffffff', al: 'center', va: 'middle', a, nama: 'Nomor' })], 26, 50); },
    /* 8 */ alur(m, d) { const [x, y, w] = m.isi, n = d.poin.length, lb = (w - 34 * (n - 1)) / n; return [K(x, y + 21, w, 6, '#d9925f', { a: 1 }), ...kolom(m, d, (cx, cy, cw, ch, i, a) => [B(cx + 26, cy + 24, 26, '#a9502f', { a, garis: '#fff1d6', tebal: 5 }), T(cx, cy - 2, 52, 52, nomor(d, i), { s: 25, f: m.f.j, b: 1, c: '#ffffff', al: 'center', va: 'middle', a, nama: 'Nomor' })], 0, 72)]; },
    /* 9 */ bar(m, d) { const [x, y, w, h] = m.isi, u = tumpuk(d.poin, m.f.b, w - 34, h, { tengah: 1, jg: 38 }); return d.poin.flatMap((p, i) => { const a = i * 2 + 1, yy = y + u.b[i].y; return [K(x, yy + 4, 7, u.b[i].h - 6, i % 2 ? '#7d2440' : '#c9974a', { a }), ...poinTeks(u.b[i], p, u.s, u.r, x + 34, yy, w - 34, m, a)]; }); },
    /* 10 */ gelembung(m, d) { const [x, y, w, h] = m.isi, c = [['#fff3b8', '#6b4a00'], ['#ffd9d2', '#8a2c1c'], ['#d6f3dc', '#1c5b33']], u = tumpuk(d.poin, m.f.b, w - 170, h, { pad: 15, maks: 28, tengah: 1 }); return d.poin.flatMap((p, i) => { const a = i * 2 + 1, z = u.b[i], yy = y + z.y, g = i % 2 ? 60 : 0, q = c[i % 3]; return [K(x + g, yy, w - 60, z.h, q[0], { r: 28, garis: '#ffffff', tebal: 5, a }), S(x + g + 46, yy + z.h / 2, 25, '#ffffff', { a }), T(x + g + 16, yy + z.h / 2 - 28, 60, 56, nomor(d, i), { s: 24, f: m.f.j, b: 1, c: q[1], al: 'center', va: 'middle', a, nama: 'Nomor' }), ...poinTeks(z, p, u.s, u.r, x + g + 88, yy, w - 170, m, a, { pad: 15 }).map((e, j) => j ? e : Object.assign(e, { c: q[1] }))]; }); }
  };
  function kolom(m, d, hias, pad, atas) {
    const [x, y, w, h] = m.isi, n = d.poin.length, jg = 34, lb = n === 1 ? w : (w - jg * (n - 1)) / n, dl = lb - pad * 2;
    let s = Math.round([36, 31, 28][n - 1] * SK), r, tp, hs; for (; ; s--) { r = Math.max(15, Math.round(s * .84)); hs = d.poin.map(p => tinggi(p.p, m.f.b, 1, s, dl) + (p.sub ? 10 + tinggi(p.sub, m.f.b, 0, r, dl) : 0)); tp = Math.max(...hs); if (tp + atas + pad <= h || s <= 16) break; }
    const hh = Math.min(h, tp + atas + pad), oy = pad ? Math.max(0, (h - hh) * .35) : Math.max(0, (h - hh) * .22);
    if (!pad) m = Object.assign({}, m);
    return d.poin.flatMap((p, i) => { const a = i * 2 + 1, cx = x + i * (lb + jg), z = { hp: tinggi(p.p, m.f.b, 1, s, dl), hs: tinggi(p.sub, m.f.b, 0, r, dl) }; return [...hias(cx, y + (pad ? oy : 0), lb, hh, i, a), ...poinTeks(z, p, s, r, cx + pad, y + (pad ? oy : 0) + atas, dl, m, a)]; });
  }

  /* w: warna — jdl judul, kuat poin, isi sub-poin, aks aksen, kaki; t = warna slide penutup */
  const MODEL = [
    { id: 'zamrud', nama: 'Zamrud klasik', ket: 'Resmi, khas Markaz', f: { j: 'Georgia', b: 'Calibri' }, logo: 'putih', w: { jdl: '#f0d493', kuat: '#fff6dc', isi: '#d9e8df', aks: '#dfb76c', kaki: '#a9c7ba', ar: '#fff3cf', sj: '#ffffff', ss: '#f0d493' },
      sampul: [84, 236, 660, 300], logoS: [84, 66, 130], judul: [84, 52, 970, 96], isi: [84, 176, 970, 470], dalil: [150, 86, 980, 548], gaya: 'butir', gerak: 'naik', pindah: 'pintu',
      t: { a: '#fffef8', ai: '#154c3c', b: '#0f5238', bg: '#dfb76c', bj: '#f0d98f', bi: '#ffffff', n: '#cfe0d8' } },
    { id: 'naskah', nama: 'Bingkai naskah', ket: 'Kuno, cocok untuk dalil', f: { j: 'Cambria', b: 'Cambria' }, logo: 'warna', w: { jdl: '#1d4d5e', kuat: '#5b3d0e', isi: '#4b4030', aks: '#a87a2a', kaki: '#8d6a2c', ar: '#1d3d4a', sj: '#1d4d5e', ss: '#8a6420' },
      sampul: [190, 316, 900, 236], al: 'center', logoS: [480, 556, 50], judul: [190, 78, 900, 88], alj: 'center', isi: [170, 186, 940, 440], dalil: [205, 96, 870, 528], gaya: 'tengah', gerak: 'kata', pindah: 'lembar',
      t: { a: '#fffaf0', ai: '#5b3d0e', b: '#1d4d5e', bg: '#c39a4a', bj: '#f3dfae', bi: '#ffffff', n: '#7a5a20', mx: 110 } },
    { id: 'papan', nama: 'Papan tulis', ket: 'Kelas dan halaqah', f: { j: 'Comic Sans MS', b: 'Trebuchet MS' }, logo: 'putih', w: { jdl: '#ffffff', kuat: '#f7df7d', isi: '#e9efe9', aks: '#f7df7d', kaki: '#a9bdb2', ar: '#ffffff', sj: '#ffffff', ss: '#f7df7d' },
      sampul: [90, 216, 700, 300], logoS: [90, 60, 116], judul: [84, 56, 900, 96], garisJ: '#f2a9a0', isi: [84, 186, 1090, 458], dalil: [140, 96, 1000, 528], gaya: 'kapur', gerak: 'ketik', pindah: 'usap',
      t: { a: '#f6f3ea', ai: '#22382f', b: '#16291f', bg: '#f7df7d', bj: '#f7df7d', bi: '#ffffff', n: '#dfe9e2' } },
    { id: 'tempel', nama: 'Lembar tempel', ket: 'Kertas dan selotip', f: { j: 'Georgia', b: 'Calibri' }, logo: 'warna', w: { jdl: '#1f4a40', kuat: '#1f6b5a', isi: '#453d2c', aks: '#c4573f', kaki: '#efe6cf', ar: '#1f3d36', sj: '#1f4a40', ss: '#a8432d' },
      sampul: [190, 200, 900, 260], logoS: [190, 128, 50], judul: [84, 40, 960, 92], isi: [84, 152, 1100, 496], dalil: [140, 96, 1000, 536], gaya: 'kertas', gerak: 'geser', pindah: 'tumpuk',
      t: { a: '#fffdf7', ai: '#1f4a40', b: '#1f6b5a', bg: '#d9a441', bj: '#ffe6a8', bi: '#ffffff', n: '#5d5338' } },
    { id: 'malam', nama: 'Malam', ket: 'Ramadan, kajian malam', f: { j: 'Cambria', b: 'Calibri' }, logo: 'putih', w: { jdl: '#ffe9ae', kuat: '#ffffff', isi: '#d3def5', aks: '#ffe9ae', kaki: '#9fb2dc', ar: '#fff5d8', sj: '#ffffff', ss: '#ffe9ae' },
      sampul: [90, 250, 700, 270], logoS: [240, 62, 130], judul: [84, 46, 950, 92], isi: [80, 158, 1100, 470], dalil: [220, 70, 840, 570], gaya: 'kaca', gerak: 'pudar', pindah: 'lingkar',
      t: { a: '#f7f3e4', ai: '#13233f', b: '#0c1a3a', bg: '#e2b95c', bj: '#ffe9ae', bi: '#ffffff', n: '#c2cfec' } },
    { id: 'bersih', nama: 'Putih bersih', ket: 'Hemat tinta saat dicetak', f: { j: 'Calibri', b: 'Calibri' }, logo: 'warna', w: { jdl: '#154c3c', kuat: '#12211c', isi: '#44534d', aks: '#b98a3a', kaki: '#6c7d76', ar: '#12211c', sj: '#12211c', ss: '#8f6418' },
      sampul: [96, 210, 780, 300], logoS: [96, 80, 56], judul: [52, 90, 340, 420], isi: [490, 64, 710, 590], dalil: [190, 70, 900, 576], gaya: 'angka', gerak: 'usap', pindah: 'pudar',
      t: { a: '#ffffff', ai: '#154c3c', b: '#154c3c', bg: '#dfb76c', bj: '#f0d98f', bi: '#ffffff', n: '#5e6f68' } },
    { id: 'kartu', nama: 'Kartu', ket: 'Tiap poin satu kotak', f: { j: 'Trebuchet MS', b: 'Calibri' }, logo: 'warna', w: { jdl: '#ffffff', kuat: '#0b4a52', isi: '#3b5054', aks: '#e4775b', kaki: '#3f6d70', ar: '#0b3f46', sj: '#0b4a52', ss: '#b04a30', dj: '#0f6b6b' },
      sampul: [110, 260, 760, 270], logoS: [110, 178, 50], judul: [70, 22, 980, 88], isi: [84, 192, 1112, 456], dalil: [136, 116, 1000, 520], gaya: 'kartu', gerak: 'zum', pindah: 'galeri',
      t: { a: '#ffffff', ai: '#0b4a52', b: '#0b4a52', bg: '#f3b34c', bj: '#ffd489', bi: '#ffffff', n: '#2f5a5e' } },
    { id: 'alur', nama: 'Alur gurun', ket: 'Tata cara dan sirah', f: { j: 'Georgia', b: 'Calibri' }, logo: 'warna', w: { jdl: '#7c3a22', kuat: '#6b2f1a', isi: '#5a4636', aks: '#c4662f', kaki: '#fbe6cb', ar: '#5f2a17', sj: '#5f2a17', ss: '#8a3d1c' },
      sampul: [90, 112, 700, 284], logoS: [90, 32, 50], judul: [84, 48, 1110, 96], isi: [84, 176, 1112, 390], dalil: [190, 48, 900, 578], gaya: 'alur', gerak: 'naik', pindah: 'dorong',
      t: { a: '#fffaf0', ai: '#7c3a22', b: '#7c3a22', bg: '#e2a06d', bj: '#ffd9a0', bi: '#ffffff', n: '#6b4a35' } },
    { id: 'belah', nama: 'Belah dua', ket: 'Marun, judul di kiri', f: { j: 'Georgia', b: 'Georgia' }, logo: 'putih', w: { jdl: '#f8dfab', kuat: '#6b1f33', isi: '#4d3b3b', aks: '#c9974a', kaki: '#8d6a55', ar: '#4c1023', sj: '#ffffff', ss: '#f3d08d', dj: '#7d2440', sd: '#8a5a1c' },
      sampul: [72, 232, 560, 330], logoS: [72, 66, 126], judul: [84, 210, 272, 380], alj: 'center', isi: [506, 60, 700, 596], dalil: [140, 116, 1000, 500], gaya: 'bar', gerak: 'geser', pindah: 'belah',
      t: { a: '#fffaf0', ai: '#6b1f33', b: '#3c0c1b', bg: '#d9a857', bj: '#f3d08d', bi: '#ffffff', n: '#ecd2c0' } },
    { id: 'ceria', nama: 'Ceria', ket: 'Anak-anak dan TPA', f: { j: 'Comic Sans MS', b: 'Trebuchet MS' }, logo: 'warna', w: { jdl: '#0b5f73', kuat: '#0b5f73', isi: '#37474f', aks: '#e4664c', kaki: '#1d5c2b', ar: '#0b4f60', sj: '#0b5f73', ss: '#a5361f' },
      sampul: [70, 250, 560, 270], logoS: [230, 172, 50], judul: [70, 36, 960, 88], isi: [70, 142, 1130, 496], dalil: [160, 92, 960, 520], gaya: 'gelembung', gerak: 'zum', pindah: 'kubus',
      t: { a: '#ffffff', ai: '#0b5f73', b: '#0f7c86', bg: '#ffd34f', bj: '#fff0a8', bi: '#ffffff', n: '#1f5560' } }
  ];

  const logo = (m, x, y, h) => { const q = MIIdentitas, w = h * (m.logo === 'putih' ? 520 / 324 : 520 / 81); if (q.logo === 'tanpa') return null; if (q.logo === 'sendiri' && q.gb) { const t = m.logo === 'putih' ? h : h * 1.4, [a, b] = q.muat(w, t); return G(x, y + (h - b) / 2, a, b, q.gb, 'Logo'); } return G(x, y, w, h, MILogo[m.logo], 'Logo Markaz Inayah'); };
  function kaki(m, i, n) { const kiri = m.id === 'bersih' ? 490 : m.id === 'belah' ? 506 : m.id === 'papan' ? 60 : m.id === 'naskah' ? 0 : 84; if (m.id === 'naskah') return []; const y = m.id === 'papan' ? 662 : 680; const tk = MIIdentitas.kaki; return [...(tk ? [T(kiri, y, 590, 24, tk, { s: tk.length > 60 ? 11 : 15, f: m.f.b, c: m.w.kaki, nama: 'Tulisan bawah' })] : []), T({ zamrud: 960, malam: 900, ceria: 1006 }[m.id] || 1100, y, 96, 24, i + ' / ' + n, { s: 15, f: m.f.b, c: m.w.kaki, al: 'right', nama: 'Nomor slide' })]; }

  /* hiasan: lingkaran warna dan gambar di pojok, teks menyesuaikan lebarnya */
  const CAKRAM = { zamrud: '#2b7a62', naskah: '#f1dca8', papan: '#3f6b5a', tempel: '#ead9b0', malam: '#2c4a86', bersih: '#dfe9e4', kartu: '#ffffff', alur: '#ffe7c4', belah: '#74273e', ceria: '#ffffff' };
  /* materi Arab: disusun dengan huruf Arab, lalu seluruh letaknya dicerminkan (kanan ke kiri) */
  function slide(m, d, i, n) {
    L = MIBahasa.ambil(d.bhs); if (d.bhs !== 'ar') return slideBiasa(m, d, i, n);
    [LH, KA, SK] = [1.5, 1.2, 1.42]; let q; try { q = slideBiasa(Object.assign({}, m, { f: { j: AR, b: AR } }), d, i, n); } finally { [LH, KA, SK] = [1.27, 1.36, 1]; }
    q.cermin = 1; q.el.forEach(e => { e.x = W - e.x - e.w; if (e.t !== 'teks') return; e.al = { left: 'right', right: 'left' }[e.al] || e.al; if (/[\u0620-\u064A]/.test(e.teks)) e.rtl = 1; if (/^Nomor/.test(e.nama || '')) { e.teks = MIBahasa.angka(e.teks); e.rtl = 1; } if (e.rtl) e.lh = Math.max(e.lh, 1.5); if (/^(Keterangan|Terjemah hadis|Ajakan|Tombol|Catatan|Nomor slide|Jenis dalil|Baca di situs)$/.test(e.nama || '')) e.s = Math.round(e.s * (e.nama === 'Tombol' ? 1.15 : 1.3)); });
    return q;
  }
  function slideBiasa(m, d, i, n) {
    const g = d.hiasan && window.MIHiasan && MIHiasan.gambar(d.hiasan); if (!g) return susunSlide(m, d, i, n);
    let q = m, x, y, l; const [ix, iy, iw, ih] = m.isi;
    if (m.id === 'bersih') { l = 236; x = 104; y = 414; }
    else if (m.id === 'belah') { l = 188; x = 126; y = 436; q = Object.assign({}, m, { judul: [84, 176, 272, 236] }); }
    else { l = 238; x = ix + iw - l; y = iy + ih - l * 16 / 15 + (m.id === 'alur' ? 30 : 0); q = Object.assign({}, m, { isi: [ix, iy, iw - l - 22, ih] }); }
    const r = susunSlide(q, d, i, n), t = l * 16 / 15;
    r.el.splice(1, 0, B(x + l / 2, y + t / 2 + 4, l * .53, CAKRAM[m.id], { a: 1 }), G(x + l * .06, y + t * .06, l * .88, t * .88, g, 'Hiasan ' + d.hiasan.slice(1), { a: 1, nama: 'Hiasan' }));
    return r;
  }
  function susunSlide(m, d, i, n) {
    if (d.j === 'sampul') {
      const [x, y, w, h] = m.sampul, al = m.al || 'left', ekor = [d.penulis || '', d.pemateri ? L.bersama + d.pemateri : '', d.acara].filter(Boolean), hs = d.sub ? 34 : 0, he = ekor.length * 34;
      const s = muat(d.judul, m.f.j, 1, w, h - (d.sub ? 84 : 20) - he, 66, 30, 1.16, 4), hj = tinggi(d.judul, m.f.j, 1, s, w, 1.16), r = d.sub ? muat(d.sub, m.f.b, 0, w, 74, 30, 20) : 0, ht = tinggi(d.sub, m.f.b, 0, r, w);
      let yy = y + Math.max(0, (h - hj - 30 - ht - he - 12) * .4); const e = [logo(m, ...m.logoS), T(x, yy, w, hj, d.judul, { s, f: m.f.j, b: 1, c: m.w.sj, al, lh: 1.16, a: 1, nama: 'Judul' })].filter(Boolean);
      if (m.al && e[0].t === 'gambar') e[0].x = 640 - e[0].w / 2; yy += hj + 14;
      e.push(K(al === 'center' ? x + w / 2 - 60 : x, yy, 120, 5, m.w.aks, { a: 2 })); yy += 18;
      if (d.sub) { e.push(T(x, yy, w, ht, d.sub, { s: r, f: m.f.b, c: m.w.ss, al, a: 2, nama: 'Anak judul' })); yy += ht + 14; }
      ekor.forEach((q, k) => { e.push(T(x, yy, w, 32, q, { s: 24, f: m.f.b, b: !k, c: m.w.sj, al, a: 3, nama: 'Keterangan' })); yy += 34; });
      return { latar: 'sampul', el: e };
    }
    const jud = (t, bag) => { const [x, y, w, h] = m.judul, penuh = t + (bag ? '  (' + bag + ')' : ''), s = muat(penuh, m.f.j, 1, w, h, 42, 24, 1.18, h > 200 ? 9 : 2), hj = tinggi(penuh, m.f.j, 1, s, w, 1.18), yy = h > 200 ? y + (h - hj) * (m.id === 'belah' ? .5 : .1) : y + (h - hj) / 2; const e = [T(x, yy, w, hj, penuh, { s, f: m.f.j, b: 1, c: m.w.jdl, al: m.alj || 'left', lh: 1.18, nama: 'Judul' })]; if (m.garisJ) e.push(K(x, y + h + 6, 300, 4, m.garisJ)); if (m.id === 'zamrud') e.push(K(x, y + h + 8, 130, 4, m.w.aks)); if (m.id === 'bersih') e.push(K(x, yy + hj + 18, 90, 5, m.w.aks)); if (m.id === 'tempel') e.push(K(x, y + h + 2, 170, 5, m.w.aks)); return e; };
    if (d.j === 'daftar') {
      const [x, y, w, h] = m.isi, k = d.butir.length > 4 && w > 800 ? 2 : 1, br = Math.ceil(d.butir.length / k), jg = 40, lb = (w - jg * (k - 1)) / k, tb = Math.min(108, h / br), e = jud(d.judul); let s = Math.round(28 * SK); while (s > 15 && d.butir.some(t => tinggi(t, m.f.b, 1, s, lb - 74) > tb - 14)) s--;
      const oy = Math.max(0, (h - tb * br) * .3);
      d.butir.forEach((t, q) => { const cx = x + Math.floor(q / br) * (lb + jg), cy = y + oy + (q % br) * tb + tb / 2, a = q + 1; e.push(m.id === 'zamrud' || m.id === 'naskah' || m.id === 'ceria' ? S(cx + 26, cy, 27, m.w.aks, { a }) : B(cx + 26, cy, 25, m.w.aks, { a }), T(cx, cy - 26, 52, 52, d.ulang ? '?' : String((d.mulai || 0) + q + 1), { s: 24, f: m.f.j, b: 1, c: /papan|malam|zamrud/.test(m.id) ? '#1b2b26' : '#ffffff', al: 'center', va: 'middle', a, nama: 'Nomor' }), T(cx + 72, cy - tb / 2 + 4, lb - 74, tb - 8, t, { s, f: m.f.b, b: 1, c: m.w.kuat, va: 'middle', a, nama: 'Bahasan' })); });
      return { latar: 'isi', el: e.concat(kaki(m, i, n)) };
    }
    if (d.j === 'isi') return { latar: 'isi', el: [...jud(d.judul, d.bag), ...ISI[m.gaya](m, d), ...kaki(m, i, n)] };
    if (d.j === 'dalil') {
      const [x, y, w, h] = m.dalil,  warnaJ = m.w.dj || m.w.jdl, faedah = d.jenis === 'Faedah', lbl = faedah ? d.judul : d.jenis + (d.bag ? '  (' + d.bag + ')' : '');
      let sa = SK > 1 ? 64 : 50, st = d.ar ? 29 : 38, ss = SK > 1 ? 27 : 19, ha, ht, hs; const hl = 46, tr = d.tr;
      for (; ;) { ha = d.ar ? tinggi(d.ar, AR, 0, sa, w, LHA) : 0; ht = tr ? tinggi(tr, m.f.b, 0, st, w, 1.32) : 0; hs = tinggi(d.src, m.f.b, 0, ss, w); if (hl + 18 + ha + 16 + ht + 18 + hs <= h || (sa <= 26 && st <= 18)) break; if (sa > 26 && (sa > st * 1.55 || st <= 18)) sa--; else st--; if (st < 22) ss = 16; }
      const tot = hl + 18 + ha + (ha ? 16 : 0) + ht + (hs ? 18 : 0) + hs; let yy = y + Math.max(0, (h - tot) / 2);
      const e = [T(x, yy, w, hl, lbl, { s: faedah ? 34 : 29, f: m.f.j, b: 1, c: warnaJ, al: 'center', va: 'middle', nama: 'Jenis dalil' }), K(x + w / 2 - 45, yy + hl + 4, 90, 4, m.w.aks)]; yy += hl + 18;
      if (d.ar) { e.push(T(x, yy, w, ha, d.ar, { s: sa, f: AR, c: m.w.ar, al: 'center', va: 'middle', rtl: 1, lh: LHA, a: 1, nama: 'Teks Arab' })); yy += ha + 16; }
      if (tr) e.push(T(x, yy, w, ht, tr, { s: st, f: m.f.b, c: m.id === 'zamrud' ? '#eaf3ee' : m.w.isi, al: 'center', lh: 1.32, a: 2, nama: 'Terjemah' })); yy += ht + 18;
      if (d.src) e.push(T(x, yy, w, hs, d.src, { s: ss, f: m.f.b, b: 1, c: m.w.sd || m.w.ss, al: 'center', a: 3, nama: 'Sumber' }));
      return { latar: 'dalil', el: e };
    }
    /* penutup: bacaan terkait, ajakan menyebarkan, QR dan tombol */
    const q = m.t, mx = q.mx || 84, lb = W - mx * 2, y0 = q.mx ? 84 : 50, jg = 22, kw = Math.round((lb - jg) * .55), kh = lb - jg - kw, h1 = q.mx ? 290 : 322, y1 = y0 + h1 + jg, h2 = 206, e = [], ada = d.terkait.length, xk = ada ? mx + kw + jg : mx, wk = ada ? kh : lb;
    if (ada) {
      e.push(K(mx, y0, kw, h1, q.a, { r: 14, garis: q.bg, tebal: 2, a: 1 }), T(mx + 28, y0 + 18, kw - 56, 42, L.terkait, { s: 29, f: m.f.j, b: 1, c: q.ai, a: 1, nama: 'Bacaan Terkait' }));
      const tb = (h1 - 84) / ada; let s = 22; while (s > 14 && d.terkait.some(t => tinggi(t.judul, m.f.b, 0, s, kw - 92) > tb - 6)) s--;
      d.terkait.forEach((t, k) => { const yy = y0 + 68 + k * tb; if (k) e.push(K(mx + 28, yy, kw - 56, 1.5, q.bg, { op: .6, a: 1 })); e.push(S(mx + 40, yy + tb / 2, 9, q.bg, { a: 1 }), T(mx + 62, yy + 3, kw - 92, tb - 6, t.judul, { s, f: m.f.b, c: q.ai, va: 'middle', tautan: t.url, a: 1, nama: 'Tautan' })); });
    }
    e.push(K(xk, y0, wk, h1, q.b, { r: 14, a: 2 }), K(xk + 14, y0 + h1 - 7, wk - 28, 7, q.bg, { a: 2 }),
      T(xk + 24, y0 + 20, wk - 48, 84, 'مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ', { s: muat('مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ', AR, 0, wk - 48, 84, 42, 24, 1.7, 1), f: AR, c: q.bj, al: 'center', va: 'middle', rtl: 1, lh: 1.7, a: 2, nama: 'Hadis' }),
      T(xk + 34, y0 + 112, wk - 68, 100, L.had, { s: 22, f: m.f.b, c: q.bi, al: 'center', va: 'middle', a: 2, nama: 'Terjemah hadis' }),
      T(xk + 34, y0 + h1 - 92, wk - 68, 70, L.sebar, { s: 22, f: m.f.b, b: 1, c: q.bj, al: 'center', va: 'middle', a: 2, nama: 'Ajakan' }));
    const link = d.url.replace(/^https?:\/\//, ''), sl = muat(link, m.f.b, 0, lb - 250, 54, 21, 14);
    e.push(K(mx, y1, lb, h2, q.b, { r: 14, a: 3 }), K(mx + 14, y1 + h2 - 7, lb - 28, 7, q.bg, { a: 3 }), K(mx + 24, y1 + 20, 160, 160, '#ffffff', { r: 8, a: 3 }), G(mx + 32, y1 + 28, 144, 144, qr(d.url), 'Kode QR menuju artikel', { a: 3 }),
      T(mx + 212, y1 + 18, lb - 240, 38, d.sendiri ? L.buat : L.baca, { s: 27, f: m.f.j, b: 1, c: q.bj, a: 3, nama: 'Baca di situs' }), T(mx + 212, y1 + 58, lb - 240, 56, link, { s: sl, f: m.f.b, c: q.bi, tautan: d.url, a: 3, nama: 'Alamat artikel' }));
    [[L.ustadz, 'https://markazinayah.com/tanya-fatwa/'], [L.medsos, 'https://markazinayah.com/medsos-markaz-inayah/']].forEach((b, k) => { const bx = mx + 212 + k * 210; e.push(K(bx, y1 + 128, 192, 48, q.b, { r: 24, garis: q.bg, tebal: 2, a: 3 }), T(bx, y1 + 128, 192, 48, b[0], { s: 21, f: m.f.b, b: 1, c: q.bj, al: 'center', va: 'middle', tautan: b[1], a: 3, nama: 'Tombol' })); });
    e.push(T(mx, y1 + h2 + 8, lb, 26, L.jaga, { s: 17, f: m.f.b, i: 1, c: q.n, al: 'center', nama: 'Catatan' }));
    return { latar: 'tutup', el: e };
  }
  const W = 1280, qrSimpan = {};
  function qr(u) { if (qrSimpan[u]) return qrSimpan[u]; const q = qrcode(0, 'M'); q.addData(u); q.make(); const n = q.getModuleCount(), k = 8, c = document.createElement('canvas'); c.width = c.height = n * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n * k, n * k); g.fillStyle = '#111'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(x * k, y * k, k, k); return qrSimpan[u] = c.toDataURL(); }

  /* pratinjau web */
  function html(e) {
    const o = document.createElement(e.tautan ? 'a' : 'div'), z = o.style; o.className = 'u'; if (e.tautan) { o.href = e.tautan; o.target = '_blank'; o.rel = 'noopener'; }
    z.cssText = `position:absolute;left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;text-decoration:none`; o.dataset.a = e.a || 0;
    if (e.t === 'teks') { z.cssText += `;display:flex;flex-direction:column;justify-content:${{ top: 'flex-start', middle: 'center' }[e.va]};font:${e.i ? 'italic ' : ''}${e.b ? 700 : 400} ${e.s}px/${e.lh} ${css(e.f)};color:${e.c};text-align:${e.al}`; const p = document.createElement('div'); p.textContent = e.teks; if (e.rtl) p.dir = 'rtl'; o.append(p); }
    else if (e.t === 'gambar') { const i = new Image(); i.src = e.img; i.alt = e.alt; i.style.cssText = 'width:100%;height:100%;display:block'; o.append(i); }
    else if (e.t === 'bintang') o.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block"><polygon points="${MILatar.titik(50, 50, 50, 8, .75)}" fill="${e.fill}"/></svg>`;
    else { const wr = e.fill ? (e.op ? e.fill + Math.round(e.op * 255).toString(16).padStart(2, '0') : e.fill) : 'transparent'; z.background = wr; z.boxSizing = 'border-box'; if (e.garis) z.border = `${e.tebal}px solid ${e.garis}`; z.borderRadius = e.t === 'bulat' ? '50%' : (e.r || 0) + 'px'; }
    return o;
  }
  return { MODEL, slide, html, css, qr, AR, W, FONT: PENGGANTI };
})();

/* Gerak tulisan dan perpindahan slide: satu daftar, dipakai pratinjau web dan animasi asli PowerPoint. */
window.MIGerak = (function () {
  const TEKS = { naik: 'Naik lembut', kata: 'Kata demi kata', ketik: 'Seperti diketik', geser: 'Masuk dari kiri', pudar: 'Memudar masuk', usap: 'Tersapu', zum: 'Membesar', tanpa: 'Tanpa gerak' };
  const SLIDE = { pintu: 'Pintu terbuka', lembar: 'Buka lembar buku', usap: 'Usap', tumpuk: 'Menumpuk', lingkar: 'Lingkaran', pudar: 'Memudar', galeri: 'Galeri', dorong: 'Dorong', belah: 'Terbelah', kubus: 'Kubus', tanpa: 'Tanpa gerak' };
  const JEDA = { naik: 420, kata: 380, ketik: 420, geser: 420, pudar: 500, usap: 520, zum: 380 };

  /* ---------- PowerPoint ---------- */
  const tgt = i => `<p:tgtEl><p:spTgt spid="${i}"/></p:tgtEl>`;
  function efek(k, sp, id, teks) {
    const n = () => id.n++, set = d => `<p:set><p:cBhvr><p:cTn id="${n()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt(sp)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
    const fil = (f, d) => `<p:animEffect transition="in" filter="${f}"><p:cBhvr><p:cTn id="${n()}" dur="${d}"/>${tgt(sp)}</p:cBhvr></p:animEffect>`;
    const an = (at, a, b, d) => `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="${n()}" dur="${d}" fill="hold"/>${tgt(sp)}<p:attrNameLst><p:attrName>${at}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val>${a}</p:val></p:tav><p:tav tm="100000"><p:val>${b}</p:val></p:tav></p:tavLst></p:anim>`;
    const v = s => `<p:strVal val="${s}"/>`;
    if (!teks && (k === 'kata' || k === 'ketik')) k = 'pudar';
    const it = (t, ms) => `<p:iterate type="${t}"><p:tmAbs val="${ms}"/></p:iterate>`;
    switch (k) {
      case 'naik': return { p: 42, s: 0, i: '', x: set() + fil('fade', 700) + an('ppt_x', v('#ppt_x'), v('#ppt_x'), 700) + an('ppt_y', v('#ppt_y+.06'), v('#ppt_y'), 700) };
      case 'kata': return { p: 10, s: 0, i: it('wd', Math.max(15, Math.min(60, Math.round(900 / Math.max(1, teks.split(' ').length))))), x: set() + fil('fade', 250) };
      case 'ketik': return { p: 1, s: 0, i: it('lt', Math.max(4, Math.min(22, Math.round(1100 / teks.length)))), x: set() };
      case 'geser': return { p: 2, s: 8, i: '', x: set() + an('ppt_x', v('0-#ppt_w/2'), v('#ppt_x'), 550) + an('ppt_y', v('#ppt_y'), v('#ppt_y'), 550) };
      case 'usap': return { p: 22, s: 8, i: '', x: set() + fil('wipe(left)', 650) };
      case 'zum': return { p: 53, s: 16, i: '', x: set() + an('ppt_w', '<p:fltVal val="0"/>', v('#ppt_w'), 450) + an('ppt_h', '<p:fltVal val="0"/>', v('#ppt_h'), 450) + fil('fade', 450) };
      default: return { p: 10, s: 0, i: '', x: set() + fil('fade', 600) };
    }
  }
  /* langkah = [[{sp, teks, gambar, kotak}], ...] berurutan */
  function timing(langkah, k, ketuk) {
    if (k === 'tanpa' || !langkah.length) return '';
    const id = { n: 3 }, jd = JEDA[k]; let luar = '', dalam = '', tunda = 0;
    const satu = (l, jenis, d) => l.map((o, j) => { const cid = id.n++, e = efek(k, o.sp, id, o.teks), node = j ? 'withEffect' : jenis; return `<p:par><p:cTn id="${cid}" presetID="${e.p}" presetClass="entr" presetSubtype="${e.s}" fill="hold"${o.gambar ? '' : ' grpId="0"'} nodeType="${node}"><p:stCondLst><p:cond delay="${d}"/></p:stCondLst>${e.i}<p:childTnLst>${e.x}</p:childTnLst></p:cTn></p:par>`; }).join('');
    const grup = (isi, oto) => { const a = id.n++, b = id.n++; return `<p:par><p:cTn id="${a}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>${oto ? '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>' : ''}</p:stCondLst><p:childTnLst><p:par><p:cTn id="${b}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${isi}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`; };
    if (ketuk) luar = langkah.map(l => grup(satu(l, 'clickEffect', 0))).join('');
    else { langkah.forEach((l, i) => { dalam += satu(l, i ? 'withEffect' : 'afterEffect', tunda); tunda += jd; }); luar = grup(dalam, 1); }
    const bld = langkah.flat().filter(o => !o.gambar).map(o => `<p:bldP spid="${o.sp}" grpId="0"${o.kotak ? ' animBg="1"' : ''}/>`).join('');
    return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${luar}</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>${bld ? `<p:bldLst>${bld}</p:bldLst>` : ''}</p:timing>`;
  }
  function transisi(k) {
    const biasa = x => `<p:transition spd="med">${x}</p:transition>`, MC = 'http://schemas.openxmlformats.org/markup-compatibility/2006', P14 = 'http://schemas.microsoft.com/office/powerpoint/2010/main', P15 = 'http://schemas.microsoft.com/office/powerpoint/2012/main';
    const baru = (x, d, q) => `<mc:AlternateContent xmlns:mc="${MC}"><mc:Choice xmlns:${q || 'p14'}="${q ? P15 : P14}" Requires="${q || 'p14'}"><p:transition spd="slow"${q ? ` xmlns:p14="${P14}"` : ''} p14:dur="${d}">${x}</p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>`;
    return { pintu: baru('<p14:doors dir="vert"/>', 1400), lembar: baru('<p15:prstTrans prst="pageCurlDouble"/>', 1250, 'p15'), usap: biasa('<p:wipe dir="r"/>'), tumpuk: biasa('<p:cover dir="l"/>'), lingkar: biasa('<p:circle/>'), pudar: biasa('<p:fade/>'), galeri: baru('<p14:gallery dir="l"/>', 1200), dorong: biasa('<p:push dir="l"/>'), belah: biasa('<p:split orient="vert" dir="out"/>'), kubus: baru('<p14:prism/>', 1200), tanpa: '' }[k] || '';
  }

  /* ---------- pratinjau web ---------- */
  const E = 'cubic-bezier(.2,.7,.2,1)';
  function mainkan(kotak, k, ketuk) {
    const ada = [...kotak.querySelectorAll('.u')].filter(u => +u.dataset.a), no = [...new Set(ada.map(u => +u.dataset.a))].sort((a, b) => a - b);
    if (k === 'tanpa' || matchMedia('(prefers-reduced-motion:reduce)').matches) return { maju: () => false };
    ada.forEach(u => u.style.opacity = 0);
    const muncul = (u, tunda) => {
      const p = u.querySelector(':scope>div'), o = d => ({ duration: d, delay: tunda, easing: E, fill: 'both' }); let kk = k;
      if (!p && (k === 'kata' || k === 'ketik')) kk = 'pudar';
      const j = (f, d) => u.animate(f, o(d));
      if (kk === 'kata' || (kk === 'ketik')) {
        const t = p.textContent, ar = p.dir === 'rtl' || kk === 'kata', b = ar ? t.split(/(\s+)/) : [...t], ms = ar ? Math.max(30, Math.min(100, 1600 / b.length * 2)) : Math.max(6, Math.min(28, 1500 / b.length));
        u.style.opacity = 1; p.textContent = ''; let n = 0;
        (ar ? b : t.split(/(\s+)/)).forEach(q => { const w = document.createElement('span'); if (/^\s+$/.test(q)) { p.append(' '); n += ar ? 0 : 1; return; } if (ar) { w.textContent = q; w.animate([{ opacity: 0 }, { opacity: 1 }], { duration: kk === 'kata' ? 450 : 1, delay: tunda + n++ * ms, fill: 'both' }); } else { w.style.whiteSpace = 'nowrap'; [...q].forEach(h => { const s = document.createElement('span'); s.textContent = h; s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: tunda + n++ * ms, fill: 'both' }); w.append(s); }); } p.append(w); });
      }
      else if (kk === 'naik') j([{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], 700);
      else if (kk === 'geser') j([{ opacity: 1, transform: 'translateX(-1280px)' }, { opacity: 1, transform: 'none' }], 550);
      else if (kk === 'usap') j([{ opacity: 1, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(-10% -5% -10% -5%)' }], 650);
      else if (kk === 'zum') j([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'none' }], 450);
      else j([{ opacity: 0 }, { opacity: 1 }], 600);
    };
    let i = 0; const awal = 450, maju = () => { if (i >= no.length) return false; ada.filter(u => +u.dataset.a === no[i]).forEach(u => muncul(u, 0)); i++; return true; };
    if (!ketuk) { no.forEach((a, q) => ada.filter(u => +u.dataset.a === a).forEach(u => muncul(u, awal + q * JEDA[k]))); i = no.length; }
    return { maju };
  }
  function pindah(lama, baru, k) {
    if (!lama || k === 'tanpa' || matchMedia('(prefers-reduced-motion:reduce)').matches) { if (lama) lama.remove(); return; }
    const d = { duration: 850, easing: 'cubic-bezier(.5,.05,.2,1)', fill: 'both' }, P = 'perspective(1800px) ', f = {
      pudar: [[{ opacity: 0 }, { opacity: 1 }]], usap: [[{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }]], tumpuk: [[{ transform: 'translateX(100%)' }, { transform: 'none' }]], lingkar: [[{ clipPath: 'circle(0 at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }]],
      belah: [[{ clipPath: 'inset(0 50%)' }, { clipPath: 'inset(0)' }]], dorong: [[{ transform: 'translateX(100%)' }, { transform: 'none' }], [{ transform: 'none' }, { transform: 'translateX(-100%)' }]],
      galeri: [[{ transform: 'translateX(105%) scale(.8)' }, { transform: 'translateX(0) scale(.8)', offset: .65 }, { transform: 'none' }], [{ transform: 'none' }, { transform: 'scale(.8)', offset: .3 }, { transform: 'translateX(-105%) scale(.8)' }]],
      kubus: [[{ transform: P + 'translateX(50%) rotateY(90deg)', opacity: .4 }, { transform: P + 'translateX(0) rotateY(0deg)', opacity: 1 }], [{ transform: P + 'translateX(0) rotateY(0deg)', opacity: 1 }, { transform: P + 'translateX(-50%) rotateY(-90deg)', opacity: .4 }]],
      pintu: [[{ transform: 'scale(.72)', opacity: .3 }, { transform: 'none', opacity: 1 }]], lembar: [null, [{ transform: P + 'rotateY(0)', opacity: 1 }, { transform: P + 'rotateY(-115deg)', opacity: 1, offset: .9 }, { transform: P + 'rotateY(-120deg)', opacity: 0 }]] }[k];
    if (k === 'pintu') { [['0 50% 0 0', '-100%', 'left'], ['0 0 0 50%', '100%', 'right']].forEach(q => { const c = lama.cloneNode(true); c.style.zIndex = 3; c.style.clipPath = `inset(${q[0]})`; lama.parentNode.append(c); c.animate([{ translate: '0' }, { translate: q[1] === '100%' ? '50%' : '-50%' }], d).finished.then(() => c.remove()); }); lama.remove(); baru.animate(f[0], d); return; }
    if (k === 'lembar') { lama.style.zIndex = 3; lama.style.transformOrigin = '0 50%'; }
    if (f[0]) baru.animate(f[0], d);
    const g = f[1] ? lama.animate(f[1], d) : lama.animate([{ opacity: 1 }, { opacity: 1 }], d); g.finished.then(() => lama.remove(), () => lama.remove());
  }
  return { TEKS, SLIDE, timing, transisi, mainkan, pindah };
})();

/* Pembuat berkas PPTX: semua tulisan dan bentuk asli PowerPoint (bisa diedit), latar disimpan di layout. */
window.MIPptx = (function () {
  const IN = 96, h = c => c.replace('#', '').toUpperCase();
  /* Arab di tengah kalimat Indonesia: potongan sendiri, berfont Arab, tidak terpecah baris, spasi kanan-kiri dijaga penanda arah */
  const HRF = '\u0610-\u061A\u0620-\u065F\u066E-\u06D3\u06D5-\u06ED\uFB50-\uFDCF\uFE70-\uFEFC', RX = new RegExp('[' + HRF + ']+(?:[ \u060C]+[' + HRF + ']+)*', 'g'), LRM = '\u200E';
  function potong(t, r) {
    t = t.replace(/\uFDFA/g, '\uFDFA' + LRM); const o = []; let i = 0;
    for (const m of t.matchAll(RX)) { if (m.index > i) o.push({ text: t.slice(i, m.index) + LRM, options: Object.assign({}, r) }); const k = m[0].split(' ').length <= 5 ? m[0].replace(/ /g, '\u00A0') : m[0]; o.push({ text: k, options: Object.assign({}, r, { lang: 'ar-SA', fontFace: MIModel.AR, fontSize: Math.round(r.fontSize * 1.12 * 10) / 10 }) }); t = t.slice(0, m.index + m[0].length) + LRM + t.slice(m.index + m[0].length); i = m.index + m[0].length; break; }
    if (!o.length) return [{ text: t, options: r }];
    return o.concat(potong(t.slice(i), r));
  }
  async function buat(m, data, o) {
    const cermin = data[0].bhs === 'ar', LB = MIBahasa.ambil(data[0].bhs);
    const P = new PptxGenJS(); P.defineLayout({ name: 'MI', width: 1280 / IN, height: 720 / IN }); P.layout = 'MI';
    P.title = o.judul; P.author = 'Markaz Inayah'; P.company = 'markazinayah.com'; P.theme = cermin ? { headFontFace: MIModel.AR, bodyFontFace: MIModel.AR } : { headFontFace: m.f.j, bodyFontFace: m.f.b }; if (cermin) P.rtlMode = true;
    for (const v of ['sampul', 'isi', 'dalil', 'tutup']) P.defineSlideMaster({ title: 'MI ' + v, background: { data: await MILatar.gambar(m.id, v, 1600, cermin) } });
    await MIHiasan.siapkan(data);
    const susunan = [];
    data.forEach((d, i) => {
      const q = MIModel.slide(m, d, i + 1, data.length), s = P.addSlide({ masterName: 'MI ' + q.latar }), daftar = [];
      q.el.forEach((e, k) => {
        const nama = (e.nama || { kotak: 'Kotak', bulat: 'Bulatan', bintang: 'Bintang', gambar: 'Gambar' }[e.t]) + ' ' + (k + 1), pos = { x: e.x / IN, y: e.y / IN, w: e.w / IN, h: e.h / IN, objectName: nama };
        daftar.push({ nama, rtl: e.rtl, a: e.a || 0, teks: e.t === 'teks' ? e.teks : '', gambar: e.t === 'gambar', kotak: e.t !== 'teks' && e.t !== 'gambar' });
        if (e.t === 'gambar') return s.addImage(Object.assign(pos, { data: e.img, altText: e.alt }));
        if (e.t === 'teks') {
          const r = { fontFace: e.f, fontSize: Math.round(e.s * 7.5) / 10, bold: !!e.b, italic: !!e.i, color: h(e.c), lang: e.rtl ? 'ar-SA' : data[0].bhs === 'en' ? 'en-US' : 'id-ID' };
          if (e.tautan) { r.hyperlink = { url: e.tautan }; r.underline = { style: 'none' }; }
          return s.addText(e.rtl ? [{ text: e.teks.replace(/ ([\u06D6-\u06DC])/g, '$1'), options: r }] : potong(e.teks, r), Object.assign(pos, { margin: 0, align: e.al, valign: e.va, rtlMode: !!e.rtl, lineSpacing: Math.round(e.s * e.lh * 7.5) / 10, wrap: true, fit: 'none', isTextBox: true }));
        }
        const b = Object.assign(pos, {}); if (e.fill) b.fill = { color: h(e.fill), transparency: e.op ? Math.round(100 - e.op * 100) : 0 }; if (e.garis) b.line = { color: h(e.garis), width: e.tebal * .75 };
        if (e.r) b.rectRadius = Math.min(e.r, e.w / 2, e.h / 2) / IN;
        s.addShape(e.t === 'bulat' ? 'ellipse' : e.t === 'bintang' ? 'star8' : e.r ? 'roundRect' : 'rect', b);
      });
      if (d.catatan) s.addNotes(d.catatan + '\n\n' + LB.dari + o.url);
      susunan.push(daftar);
    });
    const Z = await JSZip.loadAsync(await P.write({ outputType: 'arraybuffer' }));
    for (let i = 0; i < data.length; i++) {
      const f = `ppt/slides/slide${i + 1}.xml`; let x = await Z.file(f).async('string'); const id = {};
      const kanan = new Set(susunan[i].filter(q => q.rtl).map(q => q.nama)); x.replace(/<p:cNvPr id="(\d+)" name="([^"]*)"/g, (_, n, a) => { id[a] = n; });
      x = x.replace(/<p:sp>[\s\S]*?<\/p:sp>/g, b => {
        if (kanan.has((b.match(/name="([^"]*)"/) || [])[1])) b = b.replace(/<a:pPr (?![^>]*rtl=)/, '<a:pPr rtl="1" ');
        const t = b.match(/<a:hlinkClick r:id="(rId\d+)"/); /* tautan dipasang pada kotaknya agar tulisan tidak bergaris bawah */
        if (t) b = b.replace(/<a:hlinkClick[^>]*\/>|<a:hlinkClick[\s\S]*?<\/a:hlinkClick>/g, '').replace(/(<p:cNvPr id="\d+" name="[^"]*")\s*(?:\/>|><\/p:cNvPr>)/, `$1><a:hlinkClick r:id="${t[1]}"/></p:cNvPr>`);
        return b;
      });
      const no = [...new Set(susunan[i].map(q => q.a).filter(Boolean))].sort((a, b) => a - b), langkah = no.map(a => susunan[i].filter(q => q.a === a).map(q => ({ sp: id[q.nama], teks: q.teks, gambar: q.gambar, kotak: q.kotak })));
      x = x.replace('</p:sld>', MIGerak.transisi(o.pindah) + MIGerak.timing(langkah, o.gerak, o.ketuk) + '</p:sld>');
      Z.file(f, x);
    }
    Object.keys(Z.files).forEach(k => { if (Z.files[k].dir) delete Z.files[k]; });
    return Z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
  }
  return { buat };
})();

/* Pembaca berkas di perangkat pengunjung (tidak dikirim ke mana pun): Word .docx, PowerPoint .pptx, OpenDocument .odt, PDF, HTML, RTF, dan teks. Hasilnya teks bertanda: "# " judul bagian, "- " butir. */
window.MIBerkas = (function () {
  const CDN = 'https://cdn.jsdelivr.net/npm/', X = t => new DOMParser().parseFromString(t, 'application/xml'), rapi = t => t.replace(/[ \t\u00a0]+/g, ' ').trim(), adaAr = /[\u0620-\u064A]/;
  const anak = (e, n) => [...e.getElementsByTagName(n)], galat = p => Object.assign(new Error(p), { ramah: 1 });
  async function zip(b, muat) { if (!window.JSZip) await muat(CDN + 'jszip@3.10.1/dist/jszip.min.js'); try { return await JSZip.loadAsync(b); } catch (e) { throw galat('Berkasnya rusak atau terkunci kata sandi.'); } }
  /* judul bergaya Heading menjadi "# ", paragraf pendek yang seluruhnya tebal menjadi *tebal* */
  async function docx(b, muat) {
    const Z = await zip(b, muat), f = Z.file('word/document.xml'); if (!f) throw galat('Berkas Word ini tidak bisa dibaca. Simpan ulang sebagai .docx.');
    const gaya = {}, S = Z.file('word/styles.xml'); if (S) anak(X(await S.async('string')), 'w:style').forEach(s => { const n = s.getElementsByTagName('w:name')[0], o = s.getElementsByTagName('w:outlineLvl')[0]; gaya[s.getAttribute('w:styleId')] = [(n ? n.getAttribute('w:val') : '').toLowerCase(), o ? +o.getAttribute('w:val') : 9]; });
    const o = [];
    anak(X(await f.async('string')), 'w:p').forEach(p => {
      if (p.closest && p.closest('txbxContent')) return; let t = '', tb = 0, tt = 0;
      anak(p, 'w:r').forEach(r => { let q = ''; [...r.childNodes].forEach(c => { if (c.nodeName === 'w:t') q += c.textContent; else if (c.nodeName === 'w:tab') q += ' '; else if (c.nodeName === 'w:br' || c.nodeName === 'w:cr') q += '\n'; }); t += q; const l = q.trim().length, z = r.getElementsByTagName('w:b')[0] || r.getElementsByTagName('w:bCs')[0]; tt += l; if (z && !/^(0|false)$/.test(z.getAttribute('w:val') || '')) tb += l; });
      const pr = p.getElementsByTagName('w:pPr')[0], sg = pr && pr.getElementsByTagName('w:pStyle')[0], g = gaya[sg ? sg.getAttribute('w:val') : ''] || ['', 9], ol = pr && pr.getElementsByTagName('w:outlineLvl')[0], h = g[0].match(/^(?:heading|judul|عنوان) ?(\d)/), lv = h ? +h[1] : ol ? +ol.getAttribute('w:val') + 1 : g[1] < 9 ? g[1] + 1 : 0, daftar = (pr && pr.getElementsByTagName('w:numPr')[0]) || /^(list|daftar) (bullet|number|butir|nomor)/.test(g[0]);
      t.split('\n').map(rapi).filter(Boolean).forEach(q => { if (/^toc/.test(g[0])) return; if (/^title$/.test(g[0])) o.push({ t: q, j: 'judul' }); else if (lv > 0 && lv < 5 && q.length < 160) o.push({ t: q, j: 'h', lv }); else if (tt && tb >= tt * .95 && q.length <= 100 && !/[.;,]$/.test(q)) o.push({ t: q, j: 'tebal' }); else o.push({ t: q, j: daftar ? 'li' : '' }); });
    });
    return tulis(o);
  }
  function tulis(o) {
    const h = o.some(x => x.j === 'h'), i = o.findIndex(x => x.j === 'judul'), jd = i >= 0 && i < 6 ? o.splice(i, 1)[0].t : '', dasar = Math.min(9, ...o.filter(x => x.j === 'h').map(x => x.lv));
    return (jd ? jd + '\n' : '') + o.map(x => x.j === 'h' ? '\n' + (x.lv > dasar ? '## ' : '# ') + x.t : x.j === 'tebal' && !h ? '\n*' + x.t + '*' : x.j === 'li' ? '- ' + x.t : x.t).join('\n').trim();
  }
  async function pptx(b, muat) {
    const Z = await zip(b, muat), n = Object.keys(Z.files).map(k => (k.match(/^ppt\/slides\/slide(\d+)\.xml$/) || [])[1]).filter(Boolean).map(Number).sort((x, y) => x - y); if (!n.length) throw galat('Berkas PowerPoint ini tidak bisa dibaca.');
    const o = []; let lalu = '', awal = [], hit = {};
    for (const k of n) { awal.push(o.length); const d = X(await Z.file(`ppt/slides/slide${k}.xml`).async('string')); anak(d, 'p:sp').forEach(s => { const ph = s.getElementsByTagName('p:ph')[0], j = ph && /title/i.test(ph.getAttribute('type') || ''); if (ph && /sldNum|ftr|dt/.test(ph.getAttribute('type') || '')) return; anak(s, 'a:p').forEach(p => { const t = rapi(anak(p, 'a:t').map(x => x.textContent).join('')); if (t.length < 2) return; if (j) { if (t === lalu) return; lalu = t; o.push(o.length ? { t, j: 'h', lv: 1 } : { t, j: 'judul' }); } else o.push({ t, j: 'li' }); }); }); }
    /* kaki slide yang berulang dibuang; tanpa kotak judul, tulisan pertama tiap slide dianggap judul */
    const kunci = t => t.replace(/[\d٠-٩]+/g, '#'), sah = o.map(x => { hit[kunci(x.t)] = (hit[kunci(x.t)] || 0) + 1; return x; }) && (x => x.j !== 'li' || !(hit[kunci(x.t)] > 2 && hit[kunci(x.t)] >= n.length * .4));
    if (!o.some(x => x.j === 'h')) { let sblm = ''; awal.forEach((i, q) => { const x = o[i]; if (!x) return; if (!q) x.j = 'judul'; else { const j = x.t.replace(/\s*\(\d+\/\d+\)$/, ''); if (j === sblm) x.t = ''; else { x.t = sblm = j; x.j = 'h'; x.lv = 1; } } }); }
    return tulis(o.filter(x => x.t && sah(x)));
  }
  async function odt(b, muat) { const Z = await zip(b, muat), f = Z.file('content.xml'); if (!f) throw galat('Berkas ini tidak bisa dibaca.'); const o = []; (function jalan(e) { [...e.children].forEach(c => { const t = rapi(c.textContent); if (c.nodeName === 'text:h') o.push({ t, j: 'h', lv: +c.getAttribute('text:outline-level') || 1 }); else if (c.nodeName === 'text:p') { if (t) o.push({ t, j: c.closest('list-item') ? 'li' : '' }); } else jalan(c); }); })(X(await f.async('string')).documentElement); return tulis(o.filter(x => x.t)); }
  function html(t) { const d = new DOMParser().parseFromString(t, 'text/html'), o = []; d.querySelectorAll('script,style,nav,header nav,footer,form,button').forEach(e => e.remove()); d.body.querySelectorAll('h1,h2,h3,h4,p,li,blockquote').forEach(e => { if (e.querySelector('p,li,h2,h3')) return; const q = rapi(e.textContent.replace(/\s+/g, ' ')); if (!q) return; const g = e.tagName; o.push(g === 'H1' ? { t: q, j: 'judul' } : /^H/.test(g) ? { t: q, j: 'h', lv: +g[1] } : { t: q, j: g === 'LI' ? 'li' : '' }); }); return o.length ? tulis(o) : d.body.textContent; }
  const rtf = t => t.replace(/\{\\\*[^{}]*\}|\{\\(fonttbl|colortbl|stylesheet|info)[\s\S]*?\}\}/g, '').replace(/\\u(-?\d+)\s?\??/g, (_, n) => String.fromCharCode((+n + 65536) % 65536)).replace(/\\par[d]?\b ?/g, '\n').replace(/\\'([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '');

  /* bentuk sajian huruf Arab dikembalikan ke huruf biasa; lambang seperti ﷺ dibiarkan */
  const baku = t => t.replace(/[\uFB50-\uFDF1\uFE70-\uFEFC\uFB00-\uFB06]/g, h => h.normalize('NFKC')).replace(/\u0640/g, '');
  async function pdf(b, muat, kabar) {
    if (!window.pdfjsLib) { await muat(CDN + 'pdfjs-dist@3.11.174/build/pdf.min.js'); pdfjsLib.GlobalWorkerOptions.workerSrc = CDN + 'pdfjs-dist@3.11.174/build/pdf.worker.min.js'; }
    let D; try { D = await pdfjsLib.getDocument({ data: b, isEvalSupported: false, cMapUrl: CDN + 'pdfjs-dist@3.11.174/cmaps/', cMapPacked: true }).promise; } catch (e) { throw galat(e.name === 'PasswordException' ? 'PDF ini terkunci kata sandi.' : 'PDF ini tidak bisa dibaca.'); }
    const n = Math.min(D.numPages, 80), hal = [], ukur = {};
    for (let i = 1; i <= n; i++) {
      kabar('Membaca halaman ' + i + ' dari ' + n + '…'); const P = await D.getPage(i), H = P.getViewport({ scale: 1 }).height, W = P.getViewport({ scale: 1 }).width, c = await P.getTextContent({ disableNormalization: true }), br = [];
      c.items.forEach(x => { if (!x.str) return; const spasi = !x.str.trim(); if (spasi && !x.width) return; const s = Math.abs(x.transform[3]) || Math.abs(x.transform[1]) || x.height, y = x.transform[5], xx = x.transform[4]; let r = br.find(q => Math.abs(q.y - y) < Math.max(2, Math.min(q.s, s) * .45)); if (!r && spasi) return; if (!r) br.push(r = { y, s, k: [] }); r.s = Math.max(r.s, s); r.k.push({ x: xx, w: x.width, t: baku(x.str), ar: adaAr.test(baku(x.str)), b: /bold|black|heavy/i.test(x.fontName + ((c.styles[x.fontName] || {}).fontFamily || '')) }); });
      br.sort((p, q) => q.y - p.y); br.forEach(r => {
        const ar = r.k.reduce((z, q) => z + (q.t.match(/[\u0610-\u061A\u0620-\u065F\u0670-\u06D3]/g) || []).length - (q.t.match(/[A-Za-zÀ-ž]/g) || []).length, 0) > 0; r.k.sort((p, q) => ar ? q.x - p.x : p.x - q.x); r.t = '';
        r.k.forEach((q, j) => { const p = r.k[j - 1]; if (p) { const jarak = ar ? p.x - (q.x + q.w) : q.x - (p.x + p.w); if (jarak > r.s * (ar ? .32 : .14) && !/\s$/.test(r.t)) r.t += ' '; } r.t += q.t; }); r.t = rapi(r.t); r.kiri = Math.min(...r.k.map(q => q.x)); r.kanan = Math.max(...r.k.map(q => q.x + q.w)); r.ar = ar; r.tepi = r.y > H * .93 || r.y < H * .07; r.hk = (r.t.match(/[\u064B-\u0652\u0670]/g) || []).length; r.W = W; const u = Math.round(r.s); ukur[u] = (ukur[u] || 0) + r.t.length;
      }); hal.push(br.filter(r => r.t));
    }
    /* teks Arab berharakat hampir selalu rusak susunannya di PDF: dibuang, tidak ditebak, supaya ayat dan hadis tidak salah tulis */
    const arab = hal.flat().filter(r => r.ar && r.t.length > 3), rusak = r => r.ar && r.hk > 2, nr = arab.filter(rusak).length; if (nr && nr > hal.flat().length * .45) throw galat('PDF ini penuh teks Arab berharakat, dan susunannya mudah rusak bila diambil dari PDF. Pakai berkas Word, atau salin teksnya ke kotak di atas.');
    for (let i = 0; i < hal.length; i++) hal[i] = hal[i].filter(r => !rusak(r) && !(r.t.replace(/[^\p{L}\p{N}]/gu, '').length < 1));
    const semua = hal.flat(), huruf = semua.reduce((z, r) => z + r.t.length, 0); if (huruf < 40) throw galat('PDF ini berupa gambar hasil pindai, jadi tulisannya tidak bisa diambil.');
    /* kepala dan kaki yang berulang di banyak halaman, serta nomor halaman, dibuang */
    const kunci = r => r.t.replace(/[\d٠-٩]+/g, '#'), hit = {}; hal.forEach(h => new Set(h.map(kunci)).forEach(k => { hit[k] = (hit[k] || 0) + 1; }));
    const isi = +Object.entries(ukur).sort((p, q) => q[1] - p[1])[0][0], o = [];
    hal.forEach(h => { h = h.filter(r => !(hit[kunci(r)] >= 3 && hit[kunci(r)] >= n * .4) && !(r.tepi && r.s < isi * .82) && !(r.tepi && /^[\s\-–|]*[\d٠-٩]{1,4}[\s\-–|]*$/.test(r.t))); const kn = Math.max(0, ...h.map(r => r.kanan)), kr = Math.min(9999, ...h.map(r => r.kiri));
      h.forEach((r, i) => { const l = i ? h[i - 1] : null, z = o[o.length - 1], besar = r.s > isi * 1.14 && r.t.length < 140, butir = /^([•▪◾●➢✓*-]|\d{1,2}[.)]|[٠-٩]{1,2}\s*[-.)ـ])\s*\S/.test(r.t); const penuh = l && (r.ar ? l.kiri < kr + (kn - kr) * .18 : l.kanan > kr + (kn - kr) * .8);
        const lanjut = z && !butir && z.besar === besar && z.ar === r.ar && (besar ? l && l.y - r.y < r.s * 1.9 && Math.abs(l.s - r.s) < 1 : l ? l.y - r.y < Math.max(r.s, l.s) * 2.1 && penuh : !/[.!?؟:”»]$/.test(z.t)); if (lanjut) z.t = /[a-z]-$/.test(z.t) && /^[a-z]/.test(r.t) ? z.t.slice(0, -1) + r.t : z.t + ' ' + r.t; else o.push({ t: r.t, besar, s: r.s, ar: r.ar }); }); });
    const uk = [...new Set(o.filter(x => x.besar).map(x => Math.round(x.s)))].sort((p, q) => q - p), q = o.map(x => { if (!x.besar) return { t: x.t.replace(/^[•▪◾●➢✓]\s*/, '- '), j: '' }; const k = uk.indexOf(Math.round(x.s)); return uk.length > 1 && k === 0 && o.filter(y => y.besar && Math.round(y.s) === uk[0]).length === 1 ? { t: x.t, j: 'judul' } : { t: x.t, j: 'h', lv: Math.max(1, k) }; });
    return { teks: tulis(q), arab: semua.some(r => adaAr.test(r.t)), buang: nr, potong: D.numPages > n };
  }
  async function baca(f, muat, kabar) {
    const e = (f.name.match(/\.(\w+)$/) || ['', ''])[1].toLowerCase(); if (f.size > 25 * 1048576) throw galat('Berkasnya lebih dari 25 MB.');
    const b = await f.arrayBuffer(), teks = () => { try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (x) { return new TextDecoder(/[\u00c0-\u00ff]{4}/.test(new TextDecoder('windows-1252').decode(b).slice(0, 2000)) ? 'windows-1256' : 'windows-1252').decode(b); } };
    if (e === 'docx') return { teks: await docx(b, muat) }; if (e === 'pptx') return { teks: await pptx(b, muat) }; if (e === 'odt') return { teks: await odt(b, muat) };
    if (e === 'pdf') { const r = await pdf(b, muat, kabar); return { teks: r.teks, catatan: (r.buang ? 'Teks Arab berharakat di PDF tidak diikutkan supaya tidak salah tulis. Pakai berkas Word kalau ingin ikut. ' : '') + (r.arab ? 'Cocokkan teks Arabnya dengan berkas asli. ' : '') + (r.potong ? 'Hanya 80 halaman pertama yang dibaca. ' : '') }; }
    if (/^html?$/.test(e)) return { teks: html(teks()) }; if (e === 'rtf') return { teks: rtf(teks()) }; if (/^(txt|md|csv|text)$/.test(e) || /^text\//.test(f.type)) return { teks: teks() };
    throw galat(/^(doc|ppt)$/.test(e) ? 'Format lama .' + e + ' belum bisa dibaca. Buka di Word atau PowerPoint, lalu simpan sebagai .' + e + 'x.' : 'Berkas jenis ini belum bisa dibaca. Pakai Word, PDF, PowerPoint, atau teks.');
  }
  /* laman web lain: cari wadah dengan paragraf terbanyak, buang menu, iklan, dan komentar, lalu jadikan teks bertanda */
  function laman(t) {
    const d = new DOMParser().parseFromString(t, 'text/html'), meta = n => { const e = d.querySelector(`meta[property="${n}"],meta[name="${n}"]`); return e ? rapi(e.getAttribute('content') || '') : ''; }, h1 = [...d.querySelectorAll('h1')].map(e => rapi(e.textContent.replace(/\s+/g, ' '))).find(x => x.length > 5) || '', situs = meta('og:site_name');
    let j = meta('og:title') || rapi(d.title) || h1; if (h1.length > 9 && j.includes(h1)) j = h1; if (situs) j = j.split(/\s+[|–—-]\s+/).filter((x, i) => !i || x.toLowerCase() !== situs.toLowerCase()).join(' - '); j = j.replace(/\s+[|]\s+[^|]*$/, '').trim();
    const B = /(^|[\s_-])(nav|menu|sidebar|widget|footer|comment|komentar|share|sosial|social|related|terkait|breadcrumb|advert|ads|iklan|promo|newsletter|subscribe|author-box|popup|cookie|tags?|meta|toc|pagination)s?([\s_-]|$)/i;
    d.querySelectorAll('nav,footer,aside,form,button,select,figure figcaption,[hidden],[aria-hidden=true]').forEach(e => e.remove()); const total = d.body.textContent.length;
    d.body.querySelectorAll('div,section,ul,ol,p,span').forEach(e => { if (B.test((e.className || '') + ' ' + e.id) && e.textContent.length < total * .35 && !e.querySelector('article')) e.remove(); });
    /* tulisan yang hanya dipisah <br> dijadikan paragraf */
    d.body.querySelectorAll('div,td,article,section').forEach(e => { if (e.querySelector('div,table,article,section') || ![...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim().length > 25)) return; const g = []; let p = null; [...e.childNodes].forEach(c => { if (c.nodeType === 1 && /^(P|H[1-6]|UL|OL|BLOCKQUOTE)$/.test(c.tagName)) { p = null; g.push(c); } else if (c.nodeName === 'BR') p = null; else { if (!p) g.push(p = d.createElement('p')); p.append(c); } }); e.replaceChildren(...g.filter(x => x.textContent.trim())); }); d.body.querySelectorAll('br').forEach(e => e.replaceWith('\n'));
    const nilai = new Map(); d.body.querySelectorAll('p,blockquote,li').forEach(p => { const l = p.textContent.trim().length; if (l < 40) return; const tl = [...p.querySelectorAll('a')].reduce((z, a) => z + a.textContent.length, 0); if (tl > l * .6) return; let e = p.parentElement, b = l; for (let i = 0; e && i < 4; i++, b *= .7) { nilai.set(e, (nilai.get(e) || 0) + b); e = e.parentElement; } });
    const w = [...nilai].sort((a, b) => b[1] - a[1])[0]; if (!w) return { judul: j, teks: '' }; const k = w[0], o = [];
    k.querySelectorAll('h1,h2,h3,h4,p,li,blockquote').forEach(e => { if (e.querySelector('p,li,h2,h3,h4,blockquote')) return; const g = e.tagName, q = rapi(e.textContent.replace(/[ \t]+/g, ' ')); if (!q || g === 'H1') return; const at = [...e.querySelectorAll('a')].reduce((z, a) => z + a.textContent.trim().length, 0); if (at > q.length * .8) return;
      if (/^(Baca juga|Lihat juga|Simak juga|Read also|See also|اقرأ أيض|Referensi\s*:?$|Sumber\s*:?\s*http)/i.test(q)) return;
      q.split(/\n+/).map(rapi).filter(Boolean).forEach(x => { const tb = [...e.querySelectorAll('b,strong')].reduce((z, a) => z + a.textContent.trim().length, 0) >= x.length * .95 && x.length <= 100 && !/[.;,:]$/.test(x); o.push(/^H/.test(g) ? { t: x, j: 'h', lv: +g[1] } : { t: x, j: g === 'LI' ? 'li' : tb ? 'tebal' : '' }); }); });
    return { judul: j, teks: tulis(o) };
  }
  return { baca, laman };
})();

/* Unduhan selain PPT, semuanya dibuat di perangkat pengunjung: PDF (satu slide satu halaman), Word (tulisan lengkap), dan gambar. */
window.MIEkspor = (function () {
  const W = 1600, H = 900, K = W / 1280, gbr = {};
  const muatGambar = u => gbr[u] || (gbr[u] = new Promise((y, t) => { const i = new Image(); i.onload = () => y(i); i.onerror = () => t(new Error('gambar')); i.src = u; }));
  function kotak(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  async function lukis(m, d, i, n) {
    const q = MIModel.slide(m, d, i + 1, n), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.drawImage(await muatGambar(await MILatar.gambar(m.id, q.latar, W, q.cermin)), 0, 0, W, H); g.scale(K, K);
    for (const e of q.el) {
      if (e.t === 'gambar') { g.drawImage(await muatGambar(e.img), e.x, e.y, e.w, e.h); continue; }
      if (e.t === 'bintang') { g.fillStyle = e.fill; g.beginPath(); MILatar.titik(50, 50, 50, 8, .75).trim().split(/\s+/).forEach((p, k) => { const [a, b] = p.split(',').map(Number); g[k ? 'lineTo' : 'moveTo'](e.x + a * e.w / 100, e.y + b * e.h / 100); }); g.closePath(); g.fill(); continue; }
      if (e.t !== 'teks') { const s = e.garis ? e.tebal / 2 : 0; kotak(g, e.x + s, e.y + s, e.w - s * 2, e.h - s * 2, e.t === 'bulat' ? 9999 : Math.max(0, (e.r || 0) - s)); if (e.fill) { g.globalAlpha = e.op || 1; g.fillStyle = e.fill; g.fill(); g.globalAlpha = 1; } if (e.garis) { g.strokeStyle = e.garis; g.lineWidth = e.tebal; g.stroke(); } continue; }
      g.font = `${e.i ? 'italic ' : ''}${e.b ? 700 : 400} ${e.s}px ${MIModel.css(e.f)}`; g.fillStyle = e.c; g.direction = e.rtl ? 'rtl' : 'ltr'; g.textBaseline = 'alphabetic'; g.textAlign = e.al;
      const br = ['']; e.teks.split(/ +/).forEach(k => { const t = br[br.length - 1] ? br[br.length - 1] + ' ' + k : k; if (br[br.length - 1] && g.measureText(t).width > e.w + .5) br.push(k); else br[br.length - 1] = t; });
      const z = g.measureText('x'), a = z.fontBoundingBoxAscent || e.s * .95, b = z.fontBoundingBoxDescent || e.s * .25, t = e.s * e.lh, y0 = e.va === 'middle' ? e.y + (e.h - t * br.length) / 2 : e.y, x = e.al === 'center' ? e.x + e.w / 2 : e.al === 'right' ? e.x + e.w : e.x;
      br.forEach((k, j) => g.fillText(k, x, y0 + j * t + (t - a - b) / 2 + a));
    }
    return { c, tautan: q.el.filter(e => e.tautan) };
  }
  const jpg = c => new Promise(y => c.toBlob(b => y(b), 'image/jpeg', .8));

  /* PDF ditulis langsung tanpa pustaka: satu gambar per halaman, tautannya tetap bisa diketuk */
  async function tulisPdf(N, PW, PH, judul, halaman) {
    const E = new TextEncoder(), bag = [], ofs = []; let pj = 0; const tulis = x => { const b = typeof x === 'string' ? E.encode(x) : x; bag.push(b); pj += b.length; }, objek = (n, x) => { ofs[n] = pj; tulis(n + ' 0 obj\n'); (Array.isArray(x) ? x : [x]).forEach(tulis); tulis('\nendobj\n'); };
    tulis('%PDF-1.5\n%\u00e2\u00e3\n'); let no = 3 + N * 3; const hex = t => '<FEFF' + [...Array(t.length).keys()].map(i => t.charCodeAt(i).toString(16).padStart(4, '0')).join('') + '>';
    objek(1, '<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</DisplayDocTitle true>>>>'); objek(2, `<</Type/Pages/Count ${N}/Kids[${[...Array(N).keys()].map(i => 3 + i * 3 + ' 0 R').join(' ')}]>>`);
    for (let i = 0; i < N; i++) {
      const { c, tautan, S } = await halaman(i), W = c.width, H = c.height, b = new Uint8Array(await (await jpg(c)).arrayBuffer()), p = 3 + i * 3, an = []; c.width = 1;
      tautan.forEach(e => { if (an.some(q => q.u === e.tautan && q.y === e.y)) return; an.push({ u: e.tautan, y: e.y, s: `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${[e.x * S, PH - (e.y + e.h) * S, (e.x + e.w) * S, PH - e.y * S].map(v => v.toFixed(1)).join(' ')}]/A<</S/URI/URI(${encodeURI(decodeURI(e.tautan)).replace(/[()\\]/g, '\\$&')})>>>>` }); });
      const isi = `q ${PW} 0 0 ${PH} 0 0 cm /G Do Q`;
      objek(p, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</XObject<</G ${p + 1} 0 R>>>>/Contents ${p + 2} 0 R${an.length ? '/Annots[' + an.map(q => q.s).join('') + ']' : ''}>>`);
      objek(p + 1, [`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>stream\n`, b, '\nendstream']); objek(p + 2, `<</Length ${isi.length}>>stream\n${isi}\nendstream`);
    }
    objek(no, `<</Title${hex(judul)}/Author${hex('Markaz Inayah')}/Creator${hex('markazinayah.com/materi-ppt')}>>`); const x = pj;
    tulis(`xref\n0 ${no + 1}\n0000000000 65535 f \n` + [...Array(no).keys()].map(i => String(ofs[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${no + 1}/Root 1 0 R/Info ${no} 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(bag, { type: 'application/pdf' });
  }
  const pdf = (m, data, judul, kabar) => tulisPdf(data.length, 960, 540, judul, async i => { kabar('Menyusun PDF, halaman ' + (i + 1) + ' dari ' + data.length + '…'); return Object.assign(await lukis(m, data[i], i, data.length), { S: 960 / 1280 }); });
  async function gambar(m, data, kabar) { const Z = new JSZip(); for (let i = 0; i < data.length; i++) { kabar('Menyusun gambar ' + (i + 1) + ' dari ' + data.length + '…'); const { c } = await lukis(m, data[i], i, data.length); Z.file('Slide ' + String(i + 1).padStart(2, '0') + '.jpg', await jpg(c)); c.width = 1; } return Z.generateAsync({ type: 'blob', mimeType: 'application/zip' }); }

  /* Word: tulisan lengkap per bagian, bukan ringkasan slide */
  async function word(art, o) {
    const s = MIPilah.bagian(art.html), LB = MIBahasa.ambil(s.bhs), ar = s.bhs === 'ar', AR = /[\u0620-\u064A\uFDF0-\uFDFF]/, a = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
    const lari = (t, p) => (p.utuh ? [t] : t.split(/([\u0610-\u061A\u0620-\u065F\u066E-\u06D3\u06D5-\u06ED\uFD3E\uFD3F\uFDF0-\uFDFF]+(?:[ \u060C]+[\u0610-\u061A\u0620-\u065F\u066E-\u06D3\u06D5-\u06ED\uFD3E\uFD3F]+)*)/)).filter(Boolean).map(x => { const r = ar || p.utuh || AR.test(x); return `<w:r><w:rPr>${r ? '<w:rFonts w:ascii="Traditional Arabic" w:hAnsi="Traditional Arabic" w:cs="Traditional Arabic"/>' : ''}${p.b ? '<w:b/><w:bCs/>' : ''}${p.i && !r ? '<w:i/>' : ''}${p.c ? `<w:color w:val="${p.c}"/>` : ''}${p.s ? `<w:sz w:val="${p.s}"/>` : ''}<w:szCs w:val="${p.sc || 32}"/>${r ? '<w:rtl/><w:lang w:bidi="ar-SA"/>' : ''}</w:rPr><w:t xml:space="preserve">${a(x)}</w:t></w:r>`; }).join('');
    const par = (rs, q) => `<w:p><w:pPr>${q.gaya ? `<w:pStyle w:val="${q.gaya}"/>` : ''}${q.jaga ? '<w:keepNext/>' : ''}${q.li ? '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>' : ''}${q.rtl || ar ? '<w:bidi/>' : ''}${q.rtl ? '<w:spacing w:before="60" w:after="120" w:line="245" w:lineRule="auto"/>' : q.jaga ? '<w:spacing w:before="200" w:after="80"/>' : ''}${q.al ? `<w:jc w:val="${q.al}"/>` : ''}</w:pPr>${rs}</w:p>`, b = [];
    /* judul bagian diberi penanda supaya daftar isi bisa diklik; nomor halaman muncul setelah daftar diperbarui di Word */
    const dft = [], kepala = (t, lv) => { const n = 1000 + dft.length, nm = '_Toc' + (260000 + n); dft.push({ t, lv, nm }); return par(`<w:bookmarkStart w:id="${n}" w:name="${nm}"/>` + lari(t, lv === 1 ? { b: 1, s: 28, sc: 36, c: '154C3C' } : { b: 1, c: '8F6418' }) + `<w:bookmarkEnd w:id="${n}"/>`, { gaya: 'Heading' + lv }); };
    b.push(par(lari(art.judul, { b: 1, s: 40, sc: 48, c: '154C3C' }), { gaya: 'Title', al: 'center' })); [(art.penulis || '').replace(/^(Penulis|Penyusun): /, x => s.bhs === 'id' ? x : LB.penulis), o.pemateri && LB.bersama + o.pemateri, o.acara].filter(Boolean).forEach(t => b.push(par(lari(t, { s: 22, c: '8F6418' }), { al: 'center' })));
    const tempat = b.length; s.bab.forEach((h, n) => { if (o.lewati.includes(n)) return; b.push(kepala(h.judul, 1)); let kel = '';
      h.isi.forEach((x, i) => {
        const nx = h.isi[i + 1]; if (x.t === 'sub') { kel = ''; b.push(kepala(x.teks, 2)); return; }
        if (x.tj) { b.push(par(lari(x.penuh, {}), { al: 'both' })); return; }
        if (x.t === 'butir' && !x.kel && !x.sub && !x.penuh && x.p.length <= 110 && !/[.;]$/.test(x.p) && nx && nx.t !== 'butir') { kel = ''; b.push(kepala(x.p, 2)); return; }
        if (x.t === 'butir') { if (x.kel && x.kel !== kel) b.push(par(lari(x.kel + ':', {}), { al: 'both' })); kel = x.kel; const k = x.penuh || x.sub; b.push(par(lari(x.p + (k && !/[.:!?؟]$/.test(x.p) ? ': ' : k ? ' ' : ''), { b: k ? 1 : 0 }) + (k ? lari(k, {}) : ''), { li: 1, al: 'both' })); return; }
        kel = ''; if (x.t === 'dalil') { b.push(par(lari(x.ar, { sc: 44, s: 44, utuh: 1 }), { rtl: 1, al: 'center' })); if (x.tr) b.push(par(lari(x.tr, { i: 1 }), { al: 'both' })); if (x.src) b.push(par(lari('(' + x.src.replace(/^\(|\)\.?$/g, '') + ')', { b: 1, s: 20, sc: 28, c: '8F6418' }), { al: x.tr ? 'both' : 'center' })); return; }
        b.push(par(lari(x.teks, {}), { al: 'both' })); }); });
    const dalam = dft.length <= 26 ? 2 : 1, di = dft.filter(x => x.lv <= dalam), fc = t => `<w:r><w:fldChar w:fldCharType="${t}"/></w:r>`;
    if (di.length > 2) b.splice(tempat, 0, par(lari(LB.isi, { b: 1, s: 26, sc: 34, c: '154C3C' }), { jaga: 1 }), ...di.map((x, i) => par((i ? '' : fc('begin') + `<w:r><w:instrText xml:space="preserve"> TOC \\o "1-${dalam}" \\h \\z \\u </w:instrText></w:r>` + fc('separate')) + `<w:hyperlink w:anchor="${x.nm}" w:history="1">${lari(x.t, {})}</w:hyperlink>` + (i === di.length - 1 ? fc('end') : ''), { gaya: 'TOC' + x.lv })));
    b.push(par(lari(LB.dari + art.url, { s: 18, c: '6C7D76', sc: 22 }), { al: 'center' }));
    const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.', Z = new JSZip();
    Z.file('[Content_Types].xml', X + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${CT}document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${CT}styles+xml"/><Override PartName="/word/numbering.xml" ContentType="${CT}numbering+xml"/></Types>`);
    Z.file('_rels/.rels', X + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="word/document.xml"/></Relationships>`);
    Z.file('word/_rels/document.xml.rels', X + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${R}/numbering" Target="numbering.xml"/></Relationships>`);
    Z.file('word/styles.xml', X + `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Traditional Arabic"/><w:sz w:val="24"/><w:szCs w:val="32"/><w:lang w:val="${s.bhs === 'en' ? 'en-US' : 'id-ID'}" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="288" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="80"/></w:pPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="320" w:after="100"/><w:outlineLvl w:val="0"/></w:pPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr></w:style>${[1, 2].map(n => `<w:style w:type="paragraph" w:styleId="TOC${n}"><w:name w:val="toc ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="39"/><w:pPr><w:tabs><w:tab w:val="right" w:leader="dot" w:pos="9298"/></w:tabs><w:spacing w:after="50" w:line="252" w:lineRule="auto"/>${n > 1 ? '<w:ind w:left="284"/>' : ''}</w:pPr></w:style>`).join('')}</w:styles>`);
    Z.file('word/numbering.xml', X + `<w:numbering ${NS}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="454" w:hanging="284"/></w:pPr><w:rPr><w:color w:val="B98A3A"/></w:rPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`);
    Z.file('word/document.xml', X + `<w:document ${NS}><w:body>${b.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1304" w:right="1304" w:bottom="1304" w:left="1304" w:header="708" w:footer="708" w:gutter="0"/>${ar ? '<w:bidi/>' : ''}</w:sectPr></w:body></w:document>`);
    return Z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  return { pdf, gambar, word, lukis, tulisPdf, muatGambar };
})();

/* Lembar jamaah: ringkasan A4 satu lembar (paling banyak dua halaman, bolak-balik) dari slide yang sedang dibuka. */
window.MILembar = (function () {
  /* satuan: titik (pt). A4 = 595 x 842 */
  const PW = 595, PH = 842, X = 45, L = PW - X * 2, Z = 3.1, KAKI = 100, HJ = '#154c3c', EM = '#b98a3a', TX = '#1d2925', ARAB = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const uk = document.createElement('canvas').getContext('2d'), hur = (f, s, b, i) => `${i ? 'italic ' : ''}${b ? 700 : 400} ${s}px ${f === 'j' ? 'Lora,Georgia,Amiri,serif' : f === 'a' ? 'Amiri,"Traditional Arabic",serif' : 'Carlito,Calibri,Amiri,sans-serif'}`;
  /* pecah baris; potongan boleh tebal (untuk poin yang diikuti penjelasan) */
  function baris(pot, s, w, f) {
    const br = [[]]; let l = 0; pot.forEach(p => String(p.t).split(/\s+/).filter(Boolean).forEach(k => { uk.font = hur(f, s, p.b, p.i); const m = uk.measureText(k).width, sp = uk.measureText(' ').width, akhir = br[br.length - 1]; if (akhir.length && l + sp + m > w) { br.push([{ k, m, p }]); l = m; } else { akhir.push({ k, m, p }); l += (l ? sp : 0) + m; } })); return br.filter(b => b.length);
  }
  /* hasil: daftar balok { h, gambar(g, y) } */
  const teks = (pot, o) => {
    const s = o.s, w = o.w || L, x = o.x || X, f = o.f || 'b', lh = s * (o.lh || 1.36), br = baris(pot, s, w, f);
    return { h: lh * br.length + (o.bawah || 0), jaga: o.jaga, gambar(g, y) {
      br.forEach((b, n) => {
        const yy = y + lh * n + lh / 2 + s * .32, arab = b.map(q => ARAB.test(q.k)), utuh = b.reduce((a, q) => a + q.m, 0), sela = (w - utuh) / Math.max(1, b.length - 1), rata = o.al === 'both' && n < br.length - 1 && sela < s * .75, campur = !o.rtl && arab.some((v, i) => v && arab[i + 1]) || o.rtl && arab.some((v, i) => !v && arab[i + 1] === false);
        g.fillStyle = o.c || TX; g.textBaseline = 'alphabetic'; g.direction = o.rtl ? 'rtl' : 'ltr';
        uk.font = hur(f, s, 0); const sp = rata && !campur ? sela : uk.measureText(' ').width;
        if (campur || o.al === 'center') { g.font = hur(f, s, b[0].p.b, b[0].p.i); g.textAlign = o.al === 'center' ? 'center' : o.rtl ? 'right' : 'left'; g.fillText(b.map(q => q.k).join(' '), o.al === 'center' ? x + w / 2 : o.rtl ? x + w : x, yy); return; }
        g.textAlign = o.rtl ? 'right' : 'left'; let cx = o.rtl ? x + w : x; b.forEach(q => { g.font = hur(f, s, q.p.b, q.p.i); g.fillText(q.k, cx, yy); cx += (q.m + sp) * (o.rtl ? -1 : 1); });
      });
    } };
  };
  /* kumpulkan isi dari slide: bagian, poin, dalil */
  function kumpul(data) {
    const o = []; let b = null; const buka = j => { if (!b || b.judul !== j) { b = { judul: j, isi: [] }; o.push(b); } }; const cari = d => d.bn === undefined ? null : [...o].reverse().find(q => q.bn === d.bn);
    data.forEach(d => {
      if (d.j === 'isi') { buka(d.judul); b.bn = d.bn; d.poin.forEach(p => { if (p.p || p.sub) b.isi.push({ p: p.p, sub: p.sub }); }); }
      if (d.j === 'dalil') { if (d.jenis === 'Faedah') { buka(d.judul); b.isi.push({ p: d.tr, sub: '' }); return; } const c = cari(d); if (c) b = c; else { buka(d.judul); b.bn = d.bn; } const k = b.isi[b.isi.length - 1]; if (k && k.dalil && k.grup === d.grup && d.bag && !/^1\//.test(d.bag)) { k.ar = (k.ar + ' ' + (d.ar || '')).trim(); k.tr = (k.tr + ' ' + (d.tr || '')).trim(); k.src = d.src || k.src; } else b.isi.push({ dalil: 1, grup: d.grup, jenis: d.jenis, ar: d.ar || '', tr: d.tr || '', src: d.src || '' }); }
    }); return o.filter(q => q.isi.length);
  }
  /* tingkat: makin tinggi makin ringkas. Poin tidak pernah dipotong supaya maknanya tidak timpang; yang dikurangi penjelasan dan dalil keduanya */
  const TINGKAT = [{ s: 11.5, sub: 1, hal: 1 }, { s: 11, sub: 1, hal: 1 }, { s: 11.5, sub: 0, hal: 1 }, { s: 11, sub: 0, hal: 1 }, { s: 11.5, sub: 1, hal: 2 }, { s: 11, sub: 1, hal: 2, ar: 15.5 }, { s: 11, sub: 0, hal: 2, ar: 15.5 }, { s: 11, sub: 0, hal: 2, ar: 15.5, dalil: 1 }, { s: 11, sub: 0, hal: 99, ar: 15.5, dalil: 1 }];
  function balok(bab, t, bhs) {
    const ar = bhs === 'ar', o = [], s = t.s * (ar ? 1.22 : 1), f = ar ? 'a' : 'b', lh = ar ? 1.62 : 1.36, sela = h => ({ h, sela: 1, gambar() { /* jarak */ } });
    bab.forEach((b, n) => {
      if (n) o.push(sela(7)); const jd = teks([{ t: b.judul || '-', b: 1 }], { s: s * 1.14, w: L - 24, x: ar ? X : X + 24, f: ar ? 'a' : 'j', c: HJ, rtl: ar, lh: ar ? 1.5 : 1.3, bawah: 3 });
      o.push({ h: jd.h, jaga: 1, gambar(g, y) { const cx = ar ? X + L - 8 : X + 8, cy = y + s * .78; g.fillStyle = HJ; g.beginPath(); g.arc(cx, cy, 8.5, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = hur('b', 9.5, 1); g.textAlign = 'center'; g.direction = 'ltr'; g.fillText(String(n + 1), cx, cy + 3.3); jd.gambar(g, y); } });
      let nd = 0; b.isi.forEach(x => {
        if (!x.dalil) {
          const sb = x.sub && (t.sub || !x.p || (x.p.length < 48 && !/[.!?؟]$/.test(x.p))) ? x.sub : '', k = teks([{ t: x.p + (sb && !/[.:!?؟،]$/.test(x.p) ? ':' : ''), b: sb ? 1 : 0 }, ...(sb ? [{ t: x.sub }] : [])].filter(q => q.t), { s, w: L - 38, x: ar ? X : X + 38, f, rtl: ar, lh, al: 'both', bawah: 3 });
          o.push({ h: k.h, gambar(g, y) { g.fillStyle = EM; g.beginPath(); g.arc(ar ? X + L - 28 : X + 28, y + s * lh / 2 + .5, 2.1, 0, 7); g.fill(); k.gambar(g, y); } }); return;
        }
        if (t.dalil !== undefined && ++nd > t.dalil) return; if (t.buang && t.buang.has(x)) return;
        const w = L - 24 - 28, x0 = (ar ? X : X + 24) + 14, bg = []; if (x.ar) bg.push(teks([{ t: x.ar }], { s: t.ar || 17, w, x: x0, f: 'a', rtl: 1, lh: 1.7, al: 'center', c: '#123a30' })); if (x.tr) bg.push(teks([{ t: x.tr, i: 1 }], { s: s * .96, w, x: x0, f, rtl: ar, lh, al: 'both' })); if (x.src) bg.push(teks([{ t: x.src, b: 1 }], { s: s * .88, w, x: x0, f, rtl: ar, al: x.tr ? '' : 'center', c: '#8f6418' }));
        const h = bg.reduce((a, q) => a + q.h, 0) + 14; o.push({ h: h + 6, gambar(g, y) { g.fillStyle = '#f3f7f4'; g.fillRect(x0 - 14, y, w + 28, h); g.fillStyle = EM; g.fillRect(ar ? x0 + w + 12 : x0 - 14, y, 2.4, h); let yy = y + 8; bg.forEach(q => { q.gambar(g, yy); yy += q.h; }); } });
      });
    }); return o;
  }
  /* bagi ke halaman; judul bagian tidak ditinggal sendirian di bawah */
  function halaman(bl, tinggi) { const h = [[]]; let y = 0; bl.forEach((b, i) => { const pg = () => tinggi[Math.min(h.length - 1, 1)], butuh = b.h + (b.jaga && bl[i + 1] ? bl[i + 1].h : 0); if (y && y + butuh > pg()) { h.push([]); y = 0; if (b.sela) return; } h[h.length - 1].push({ b, y }); y += b.h; }); h.sisa = tinggi[Math.min(h.length - 1, 1)] - y; return h; }

  async function buat(art, data, o) {
    const bhs = data[0].bhs, ar = bhs === 'ar', LB = MIBahasa.ambil(bhs), d0 = data[0], ID = MIIdentitas, logo = ID.logo === 'tanpa' ? null : await MIEkspor.muatGambar(ID.logo === 'sendiri' && ID.gb ? ID.gb : MILogo.warna), adaQr = !art.sendiri || art.luar, bab = kumpul(data);
    await Promise.all(['700 20px Lora', '400 20px Carlito', '700 20px Carlito', 'italic 400 20px Carlito', '400 20px Amiri', '700 20px Amiri'].map(f => document.fonts.load(f, 'aسم').catch(() => 0)));
    const jd = teks([{ t: d0.judul || art.judul, b: 1 }], { s: ar ? 25 : (d0.judul || '').length > 70 ? 18 : 21, f: ar ? 'a' : 'j', al: 'center', c: HJ, rtl: ar, lh: ar ? 1.45 : 1.24 }), ket = [d0.sub, [d0.pemateri && LB.bersama + d0.pemateri, d0.acara].filter(Boolean).join('  •  '), d0.penulis].filter(Boolean).map(t => teks([{ t }], { s: ar ? 13.5 : 11.5, f: ar ? 'a' : 'b', al: 'center', c: '#8f6418', rtl: ar, lh: ar ? 1.5 : 1.35 }));
    const atas = 84 + jd.h + ket.reduce((a, q) => a + q.h, 0) + 12, tinggi = [PH - KAKI - atas, PH - KAKI - 46]; let hal, t; for (t of TINGKAT) {
      hal = halaman(balok(bab, t, bhs), tinggi); if (hal.length <= t.hal) break; if (t.dalil !== 1) continue;
      /* sedikit lagi muat: sisihkan dalil yang paling panjang satu per satu */
      const pj = bab.map(b => b.isi.find(x => x.dalil)).filter(Boolean).sort((a, b) => b.ar.length + b.tr.length - a.ar.length - a.tr.length); let cukup = 0; for (let n = 1; n <= pj.length && !cukup; n++) { const q = Object.assign({}, t, { buang: new Set(pj.slice(0, n)) }), h = halaman(balok(bab, q, bhs), tinggi); if (h.length <= 2) { hal = h; t = q; cukup = 1; } } if (cukup) break;
    } const N = hal.length;
    const lukis = i => {
      const c = document.createElement('canvas'); c.width = Math.round(PW * Z); c.height = Math.round(PH * Z); const g = c.getContext('2d'), tautan = []; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.scale(c.width / PW, c.height / PH); g.fillStyle = HJ; g.fillRect(0, 0, PW, 7); g.fillStyle = EM; g.fillRect(0, 7, PW, 2.2);
      let y = 34; const kecil = (tx, x, yy, s, al, p) => { p = p || {}; g.font = hur(ar && !p.lt ? 'a' : 'b', ar && !p.lt ? s * 1.2 : s, p.b); g.fillStyle = p.c || '#54695f'; g.textAlign = al; g.direction = ar && !p.lt ? 'rtl' : 'ltr'; g.fillText(tx, x, yy); };
      if (!i) { if (logo) { const [lw, lt] = ID.logo === 'sendiri' ? ID.muat(170, 36) : [26 * 520 / 81, 26]; g.drawImage(logo, ar ? X + L - lw : X, 41 - lt / 2, lw, lt); } kecil(LB.lembar, ar ? X : X + L, 46, 12, ar ? 'left' : 'right', { b: 1, c: '#8f6418' }); y = 72; jd.gambar(g, y); y += jd.h; ket.forEach(q => { q.gambar(g, y); y += q.h; }); g.fillStyle = EM; g.fillRect(PW / 2 - 30, y + 5, 60, 1.6); y = atas; }
      hal[i].forEach(q => q.b.gambar(g, y + q.y));
      /* sisa ruang dipakai untuk catatan jamaah */
      if (i === N - 1 && hal.sisa > 64) { let yy = y + tinggi[Math.min(i, 1)] - hal.sisa + 20; kecil(LB.catat, ar ? X + L : X, yy + 4, 12, ar ? 'right' : 'left', { b: 1, c: HJ }); g.strokeStyle = '#b9c7bf'; g.lineWidth = .6; g.setLineDash([1.5, 2.5]); for (let k = (yy += 26, 0); yy < PH - KAKI - 4 && k < 14; yy += 24, k++) { g.beginPath(); g.moveTo(X, yy); g.lineTo(X + L, yy); g.stroke(); } g.setLineDash([]); }
      const ky = PH - KAKI + 12; g.fillStyle = '#d5ddd6'; g.fillRect(X, ky, L, .8);
      if (i === N - 1 && adaQr) { const q = 60, qx = ar ? X + L - q : X; g.imageSmoothingEnabled = false; g.drawImage(o.qr, qx, ky + 9, q, q); g.imageSmoothingEnabled = true; const tx = ar ? X + L - q - 12 : X + q + 12, al = ar ? 'right' : 'left', alamat = decodeURI(art.url.replace(/^https?:\/\/(www\.)?/, '')); kecil(LB.penuh, tx, ky + 23, 12, al, { b: 1, c: HJ }); kecil(LB.pindai, tx, ky + 38, 10.5, al); kecil(alamat.length > 82 ? alamat.slice(0, 80) + '…' : alamat, tx, ky + 53, 10, al, { lt: 1, c: '#8f6418' }); kecil(LB.ringkas, tx, ky + 68, 10, al); tautan.push({ tautan: art.url, x: X, y: ky + 6, w: L, h: 52 }); }
      else { kecil(LB.ringkas, PW / 2, ky + 24, 10.5, 'center'); if (ID.kaki) kecil(ID.kaki, PW / 2, ky + 40, 10.5, 'center', { lt: 1, b: 1, c: '#8f6418' }); if (ID.kaki === ID.ASLI) tautan.push({ tautan: 'https://markazinayah.com/', x: PW / 2 - 60, y: ky + 28, w: 120, h: 18 }); }
      if (N > 1) kecil((i + 1) + ' / ' + N, ar ? X : X + L, PH - 14, 10, ar ? 'left' : 'right', { lt: 1 });
      return { c, tautan, S: 1 };
    };
    const f = await MIEkspor.tulisPdf(N, PW, PH, art.judul, async i => lukis(i)); return { f, N, t };
  }
  return { buat, kumpul };
})();

/* Sunting langsung: ubah tulisan slide, hapus, geser, tambah. Suntingan tetap terbawa saat model atau pengaturan diganti. */
window.MISunting = function (o) {
  /* o: panel, data(), pasang(data, n, diam), nomor(), segar(n) */
  let hapus = new Set(), ubah = new Map(), jejak = [], aktif = false, kali = 0, terakhir = null;
  const buat = (t, p, ...a) => { const e = document.createElement(t); Object.assign(e, p); e.append(...a); return e; }, salin = x => JSON.parse(JSON.stringify(x));
  const rapat = t => String(t || '').replace(/\s+/g, ' ').trim();
  /* setiap slide diberi kunci dari isi aslinya, supaya suntingannya bisa dipasang lagi setelah slide disusun ulang */
  function kunci(s) {
    const ada = {}; let g = 0;
    s.forEach(d => {
      let k = d.j === 'sampul' || d.j === 'tutup' ? d.j : [d.j, d.judul, d.ar, d.tr, ...(d.butir || []), ...(d.poin || []).map(p => p.p)].join('|'); ada[k] = (ada[k] || 0) + 1; if (ada[k] > 1) k += '#' + ada[k]; d.k = k; (d.poin || []).forEach(p => { p.a = p.p; p.b = p.sub; });
      if (!d.bag || /^1\//.test(d.bag)) g++; d.grup = d.j + g;
    }); return s;
  }
  /* nomor poin dan keterangan 1/2, 2/2 dihitung lagi setelah ada yang dihapus atau digeser */
  function nomori(s) {
    const q = {}; s.forEach(d => { if (d.j === 'isi' || d.j === 'dalil') (q[d.grup] = q[d.grup] || []).push(d); });
    Object.values(q).forEach(b => { let n = 0; const tot = b.reduce((a, d) => a + (d.poin ? d.poin.length : 0), 0); b.forEach((d, i) => { d.bag = b.length > 1 ? (i + 1) + '/' + b.length : ''; if (d.poin) { d.mulai = n; d.total = tot; n += d.poin.length; } }); }); return s;
  }
  function gabung(s) {
    kunci(s); if (!aktif) return s; jejak = []; const lama = o.data(), peta = new Map(s.filter(d => !hapus.has(d.k)).map(d => [d.k, d])), urut = lama.filter(d => peta.has(d.k)).map(d => d.k), ada = new Set(urut); let t = 0;
    const tg = new Map(); ubah.forEach(u => (u.poin || []).forEach(p => { if (p.a && p.a !== p.p) tg.set(p.a, p.p); if (p.b && p.b !== p.sub) tg.set(p.b, p.sub); }));
    peta.forEach(d => { if (!ubah.has(d.k)) (d.poin || []).forEach(p => { if (tg.has(p.a)) p.p = tg.get(p.a); if (tg.has(p.b)) p.sub = tg.get(p.b); }); });
    const h = [...peta.values()].map(d => ada.has(d.k) ? peta.get(urut[t++]) : d).map(d => Object.assign(d, ubah.has(d.k) ? salin(ubah.get(d.k)) : {}));
    lama.forEach((d, n) => { if (!d.baru) return; let q = n - 1, p = -1; while (q >= 0 && p < 0) { const k = lama[q--].k; p = h.findIndex(x => x.k === k); } h.splice(p + 1, 0, d); }); return nomori(h);
  }
  const catat = () => { jejak.push(salin({ data: [...o.data()], hapus: [...hapus], ubah: [...ubah], aktif })); if (jejak.length > 40) jejak.shift(); aktif = true; };
  const ulang = () => { jejak = []; hapus = new Set(); ubah = new Map(); aktif = false; terakhir = null; };
  const simpan = d => { if (d.baru) return; const u = {}; ['judul', 'sub', 'penulis', 'butir', 'poin', 'ar', 'tr', 'src'].forEach(k => { if (d[k] !== undefined) u[k] = d[k]; }); ubah.set(d.k, salin(u)); };
  function urung() { const j = jejak.pop(); if (!j) return; hapus = new Set(j.hapus); ubah = new Map(j.ubah); aktif = j.aktif; terakhir = null; o.pasang(j.data, Math.min(o.nomor(), j.data.length - 1)); tampil(); }

  /* daftar isian menurut jenis slide */
  function isian(d) {
    const f = (l, k, p) => Object.assign({ l, baca: () => d[k] || '', tulis: v => { d[k] = v; } }, p);
    if (d.j === 'sampul') return [f('Judul', 'judul'), f('Anak judul', 'sub'), f('Penulis atau sumber', 'penulis')];
    if (d.j === 'daftar') return [f('Judul', 'judul'), ...d.butir.map((_, n) => ({ l: 'Baris ' + (n + 1), baca: () => d.butir[n], tulis: v => { d.butir[n] = v; }, buang: d.butir.length > 1 ? () => d.butir.splice(n, 1) : 0 }))];
    if (d.j === 'isi') return [f('Judul', 'judul'), ...d.poin.flatMap((p, n) => [{ l: 'Poin ' + (n + 1), baca: () => p.p, tulis: v => { p.p = v; }, buang: d.poin.length > 1 ? () => d.poin.splice(n, 1) : 0 }, { l: 'Penjelasan poin ' + (n + 1), kecil: 1, baca: () => p.sub || '', tulis: v => { p.sub = v; } }])];
    if (d.j === 'dalil') return [...(d.jenis === 'Faedah' ? [f('Judul', 'judul')] : []), ...(d.ar || d.bhs !== 'ar' && d.jenis !== 'Faedah' ? [f('Teks Arab', 'ar', { ar: 1 })] : []), f(d.jenis === 'Faedah' ? 'Isi' : 'Terjemah', 'tr'), f('Sumber', 'src')];
    return [];
  }
  const tinggi = e => { e.style.height = 'auto'; e.style.height = Math.min(320, e.scrollHeight + 4) + 'px'; };
  const tb = (t, p, fn) => { const b = buat('button', Object.assign({ type: 'button', textContent: t }, p)); b.onclick = fn; return b; };
  const buka = () => !o.panel.hidden;
  let peringatan = null;
  function tampil() {
    if (!buka()) return; const s = o.data(), n = o.nomor(), d = s[n], P = o.panel; if (!d) return; const tetap = d.j === 'sampul' || d.j === 'tutup';
    const kep = buat('div', { className: 'ek' }, buat('b', { textContent: 'Edit slide ' + (n + 1) + ' dari ' + s.length }), tb('Selesai', { className: 'tm' }, () => { P.hidden = true; o.tutup(); }));
    const isi = isian(d).map((f, q) => {
      const id = 'mp-e' + q, e = buat('textarea', { id, rows: 1, value: f.baca() }); if (f.ar || d.bhs === 'ar') e.dir = 'rtl'; if (f.ar) e.className = 'ea';
      e.oninput = () => { if (terakhir !== e) { catat(); terakhir = e; atur(); } f.tulis(e.value.replace(/\s*\n\s*/g, ' ')); simpan(d); tinggi(e); o.ketik(); };
      const l = buat('label', { htmlFor: id, textContent: f.l }), brs = buat('div', { className: 'el' }, l); if (f.buang) brs.append(tb('Hapus ' + f.l.toLowerCase(), {}, () => { catat(); f.buang(); simpan(d); nomori(s); terakhir = null; o.pasang(s, n); tampil(); }));
      return buat('div', { className: f.kecil ? 'ei kc2' : 'ei' }, brs, e);
    });
    if (d.j === 'tutup') isi.push(buat('p', { className: 'kt', textContent: 'Slide penutup dibuat otomatis supaya sumber artikelnya tetap tercantum.' }));
    if (d.j === 'dalil' && d.jenis !== 'Faedah') isi.push(buat('p', { className: 'kt', textContent: 'Bila mengubah ayat atau hadis, cocokkan lagi dengan mushaf atau kitabnya.' }));
    if (d.j === 'isi' && d.poin.length < 3) isi.push(tb('Tambah poin', { className: 'ep' }, () => { catat(); d.poin.push({ p: '', sub: '' }); simpan(d); nomori(s); terakhir = null; o.pasang(s, n); tampil(); const e = P.querySelectorAll('textarea'); e[e.length - 2].focus(); }));
    const geser = k => () => { catat(); const [x] = s.splice(n, 1); s.splice(n + k, 0, x); nomori(s); terakhir = null; o.pasang(s, n + k); tampil(); };
    peringatan = buat('p', { className: 'ew', textContent: '' }); peringatan.setAttribute('role', 'status');
    const bw = buat('div', { className: 'eb' },
      tb('Geser ke depan', { disabled: tetap || n < 2 }, geser(-1)), tb('Geser ke belakang', { disabled: tetap || n > s.length - 3 }, geser(1)),
      tb('Tambah slide', {}, () => { catat(); const p = d.j === 'tutup' ? n : n + 1, x = { j: 'isi', k: 'baru' + Date.now() + ++kali, grup: 'baru' + kali, baru: 1, judul: '', poin: [{ p: '', sub: '' }], mulai: 0, total: 1, bag: '', catatan: '', bhs: d.bhs }; s.splice(p, 0, x); terakhir = null; o.pasang(s, p); tampil(); P.querySelector('textarea').focus(); }),
      tb('Hapus slide ini', { className: 'eh', disabled: tetap }, () => { catat(); hapus.add(d.k); s.splice(n, 1); nomori(s); terakhir = null; o.pasang(s, Math.min(n, s.length - 1)); tampil(); }),
      tb('Urungkan', { className: 'eu' }, urung), tb('Kembalikan ke asli', { className: 'eu' }, () => { catat(); const j = jejak; ulang(); jejak = j; o.segar(0).then(tampil); }));
    P.replaceChildren(kep, ...isi, peringatan, bw); P.querySelectorAll('textarea').forEach(tinggi); atur(); o.ukur();
  }
  function atur() { const b = o.panel.querySelectorAll('.eu'); if (b.length) { b[0].disabled = !jejak.length; b[1].disabled = !aktif; } }
  /* tulisan yang diketuk di slide langsung terbuka isiannya */
  function ketuk(teks) { o.panel.hidden = false; tampil(); const t = rapat(teks), e = [...o.panel.querySelectorAll('textarea')], x = t && (e.find(q => rapat(q.value) === t) || e.find(q => q.value && t.startsWith(rapat(q.value)))); if (x) { x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center', behavior: 'smooth' }); x.setSelectionRange(x.value.length, x.value.length); } else o.panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  return { gabung, tampil, ketuk, ulang, buka, pindah: () => { terakhir = null; tampil(); }, ada: () => aktif, lupa: k => { const u = ubah.get(k); if (u) delete u.judul; }, ingatkan: t => { if (peringatan) peringatan.textContent = t; } };
};

(function () {
  const MATERI = []; /* Materi asatidzah: { judul: '...', oleh: '...', url: 'tautan Google Drive' }. Tab muncul sendiri bila ada isinya. */
  const $ = i => document.getElementById('mp-' + i), M = MIModel.MODEL, CONTOH = 917284;
  let art = null, data = [], m = M[0], i = 0, putar = { maju: () => false }, penuh = false, lewati = [];
  document.body.append(document.getElementById('mi-ppt-layar'));
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Caladea:wght@400;700&family=Carlito:wght@400;700&family=Comic+Neue:wght@400;700&family=Fira+Sans:wght@400;700&family=Gelasio:wght@400;700&family=Lora:wght@700&display=swap'; document.head.append(css);
  const siapCss = new Promise(r => { css.onload = r; css.onerror = r; setTimeout(r, 6000); }), hurufSiap = {};
  const huruf = mm => hurufSiap[mm.id] || (hurufSiap[mm.id] = siapCss.then(() => Promise.race([Promise.all(['Amiri', ...[mm.f.j, mm.f.b].map(f => (MIModel.FONT[f] || f).replace(/"/g, ''))].flatMap(f => [400, 700].map(w => document.fonts.load(w + ' 20px "' + f + '"', 'aبسم').catch(() => 0)))), new Promise(r => setTimeout(r, 4000))])));
  const pilih = (el, o) => el.replaceChildren(...[['', 'Bawaan model'], ...Object.entries(o)].map(([v, t]) => new Option(t, v)));
  pilih($('gerak'), MIGerak.TEKS); pilih($('pindah'), MIGerak.SLIDE);
  const gerak = () => $('gerak').value || m.gerak, pindah = () => $('pindah').value || m.pindah;
  const skala = k => { const s = k.clientWidth / 1280; k.querySelectorAll('.kanvas').forEach(c => { c.style.transform = 'scale(' + s + ')'; }); };
  const pengamat = new ResizeObserver(e => e.forEach(x => skala(x.target)));
  async function gambarSlide(mm, d, n, total) {
    await huruf(mm); const q = MIModel.slide(mm, d, n + 1, total), s = document.createElement('div'), k = document.createElement('div');
    s.className = 'slide'; k.className = 'kanvas'; s.style.backgroundImage = 'url(' + await MILatar.gambar(mm.id, q.latar, 0, q.cermin) + ')'; k.append(...q.el.map(MIModel.html)); s.append(k); return s;
  }
  /* sunting langsung di laman */
  let tundaKetik = 0, terunduh = true;
  const gantiSampul = () => { data = data.slice(); kotak.forEach(mini); };
  const sunting = MISunting({
    panel: $('edit'), data: () => data, nomor: () => i, segar: n => segar(n),
    pasang: (s, n) => { data = [...s]; terunduh = false; MIHiasan.pilih(data, $('hiasan').value, art.judul); MIHiasan.siapkan(data).then(() => { tampil(n, 'diam'); kotak.forEach(mini); }); i = n; },
    ketik: () => { terunduh = false; clearTimeout(tundaKetik); tundaKetik = setTimeout(() => { tampil(i, 'diam'); if (data[i].j === 'sampul') gantiSampul(); }, 220); },
    tutup: () => { $('sunting').setAttribute('aria-expanded', 'false'); $('nama').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, ukur: () => $('sunting').setAttribute('aria-expanded', 'true')
  });
  /* isi yang melewati batas bawah slide diberi tahu */
  function kepanjangan() {
    const d = data[i], q = MIModel.slide(m, d, i + 1, data.length).el, b = d.j === 'dalil' ? m.dalil : m.isi; if (d.j !== 'isi') if (d.j !== 'dalil') return '';
    const y = Math.max(...q.filter(e => /^(Poin|Sub-poin|Terjemah|Sumber|Teks Arab)$/.test(e.nama)).map(e => e.y + e.h)); return y > b[1] + b[3] + 16 ? 'Tulisannya terlalu panjang untuk satu slide. Ringkaskan, atau pindahkan sebagian ke slide baru.' : '';
  }
  $('sunting').onclick = () => { const p = $('edit'); if (!p.hidden) { p.hidden = true; $('sunting').setAttribute('aria-expanded', 'false'); return; } if (!data.length) return; p.hidden = false; sunting.tampil(); };
  $('panggung').onclick = e => { if (!data.length || e.target.closest('a')) return; const u = e.target.closest('.u'); sunting.ketuk(u ? u.textContent : ''); };
  addEventListener('beforeunload', e => { if (sunting.ada()) if (!terunduh) e.preventDefault(); });
  let antre = 0;
  async function tampil(n, cara) {
    const no = ++antre; i = Math.max(0, Math.min(data.length - 1, n)); const s = await gambarSlide(m, data[i], i, data.length); if (no !== antre) return;
    const w = penuh ? $('bingkai') : $('panggung'), lama = w.lastElementChild; [...w.children].forEach(c => { if (c !== lama) c.remove(); });
    w.append(s); skala(w); putar = cara === 'diam' ? { maju: () => false } : MIGerak.mainkan(s, gerak(), !!$('ketuk').value); MIGerak.pindah(lama, s, cara === 'maju' ? pindah() : 'tanpa'); $('posisi').textContent = 'Slide ' + (i + 1) + ' dari ' + data.length; $('pos2').textContent = 'Slide ' + (i + 1) + '/' + data.length; kecil(cara); if (sunting.buka()) if (cara !== 'diam') sunting.pindah(); if (sunting.buka()) sunting.ingatkan(kepanjangan());
  }
  /* pratinjau kecil: menempel di atas selama pratinjau besar tidak terlihat */
  let miniAda = false, miniIsi = '';
  async function kecil(cara) {
    if (!miniAda || penuh || !data.length) { miniIsi = ''; return; } const no = antre, s = await gambarSlide(m, data[i], i, data.length); if (no !== antre) return;
    const w = $('mini'), lama = w.lastElementChild; [...w.children].forEach(c => { if (c !== lama) c.remove(); }); w.append(s); skala(w); miniIsi = 'ada'; if (cara !== 'diam') MIGerak.mainkan(s, gerak(), false); MIGerak.pindah(lama, s, cara === 'maju' ? pindah() : 'tanpa');
  }
  function letak() {
    const nav = document.querySelector('.fixed-nav'), bar = document.getElementById('wpadminbar'); let a = 0; [nav, bar].forEach(e => { if (e) { const c = getComputedStyle(e), r = e.getBoundingClientRect(); if (c.position === 'fixed') if (r.top < 60) a = Math.max(a, r.bottom); } });
    const p = $('panggung').getBoundingClientRect(), k = document.getElementById('mi-ppt').getBoundingClientRect(), z = $('kecil'), ada = p.bottom < a + ($('edit').hidden ? 40 : p.height * .6) && k.bottom > a + 170;
    z.style.top = a + 'px'; z.style.left = k.left + 'px'; z.style.width = k.width + 'px'; if (ada === miniAda) return; miniAda = ada; z.classList.toggle('ada', ada); z.inert = !ada; if (ada) kecil();
  }
  let tertunda = 0; const jadwal = () => { if (tertunda) return; tertunda = requestAnimationFrame(() => { tertunda = 0; letak(); }); };
  addEventListener('scroll', jadwal, { passive: true }); addEventListener('resize', jadwal); setTimeout(letak, 800);
  $('mini').onclick = () => $('nama').scrollIntoView({ behavior: 'smooth', block: 'center' });
  const maju = () => { if (putar.maju()) return; if (i < data.length - 1) tampil(i + 1, 'maju'); }, mundur = () => tampil(i - 1);
  const kotak = [];
  const lihat = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { const k = kotak.find(q => q.el === x.target); k.tampak = true; mini(k); } }), { rootMargin: '200px' });
  async function mini(k) { if (!k.tampak || !data.length || k.versi === data) return; k.versi = data; const s = await gambarSlide(k.m, data[0], 0, data.length); k.el.replaceChildren(s); skala(k.el); }
  M.forEach((mm, n) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<div class="mini"></div><b>' + (n + 1) + '. ' + mm.nama + '</b><small>' + mm.ket + '</small>'; b.setAttribute('aria-pressed', mm === m); b.onclick = () => { m = mm; [...$('model').children].forEach(c => c.setAttribute('aria-pressed', c === b)); tampil(i); }; $('model').append(b); const el = b.querySelector('.mini'); kotak.push({ el, m: mm }); pengamat.observe(el); lihat.observe(el); });
  pengamat.observe($('panggung'));
  async function segar(n) {
    if (!art) return; data = sunting.gabung(MIPilah.susun(art.html, art, { sumber: 'skrip', lengkap: !!$('panjang').value, pemateri: $('pemateri').value.trim(), acara: $('acara').value.trim(), lewati }));
    MIHiasan.pilih(data, $('hiasan').value, art.judul); await MIHiasan.siapkan(data); $('nama').textContent = art.judul; $('asli').hidden = !art.id; if (art.id) $('asli').firstElementChild.href = art.url; await tampil(n || 0); kotak.forEach(mini);
  }
  function pasang(a, x) {
    art = a; sunting.ulang(); $('edit').hidden = true; $('sunting').setAttribute('aria-expanded', 'false'); terunduh = true; $('kjudul').hidden = !a.sendiri; $('judul').value = a.sendiri ? a.judul : ''; const s = MIPilah.susun(a.html, a, { sumber: 'skrip' }), bab = s.bab, lewat = (x || []).filter(n => n < bab.length); lewati = lewat.length < bab.length ? lewat : [];
    $('bab').replaceChildren(...bab.map((j, n) => { const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.checked = true; c.onchange = () => { const k = [...$('bab').querySelectorAll('input')].map((x, q) => x.checked ? -1 : q).filter(q => q >= 0); if (k.length === bab.length) { c.checked = true; return; } lewati = k; segar(1); }; if (lewat.includes(n)) c.checked = false; l.append(c, document.createTextNode(j)); return l; }));
    $('bagian').hidden = bab.length < 2; $('kabar').textContent = s.filter(d => d.j === 'isi').length ? (s.length > 30 ? 'Artikel ini panjang, hasilnya ' + s.length + ' slide. Kurangi lewat "Pilih bagian yang dimasukkan" di bawah.' : s.berbab || a.sendiri ? '' : 'Artikel ini tidak bersubjudul, jadi pembagian slidenya perlu diperiksa dulu.') : 'Tulisan ini tidak memuat poin yang bisa dijadikan slide. Silakan pilih artikel lain.'; return segar(0);
  }
  const API = '/wp-json/wp/v2/posts', bersih = h => { const t = document.createElement('textarea'); t.innerHTML = h; return t.value; };
  async function buka(id, o) {
    $('hasil').hidden = true; const lewat = o ? terap(o) : []; $('nama').textContent = 'Membuka artikel…';
    try {
      const r = await fetch(API + '/' + id + '?_fields=id,title,link,content,categories,yoast_head_json.author'); if (!r.ok) throw 0; const p = await r.json(), nama = (p.yoast_head_json || {}).author || '', judul = bersih(p.title.rendered), khutbah = p.categories.includes(177) || /^khutbah/i.test(judul);
      await pasang({ id: p.id, judul, url: p.link, html: p.content.rendered, penulis: nama ? (khutbah ? 'Penyusun: ' : 'Penulis: ') + nama : '' }, lewat); if (o) $('nama').scrollIntoView({ block: 'start' });
      const h = '#artikel-' + id; if (dariAlamat() !== id) history.replaceState(null, '', id === CONTOH ? location.pathname : h);
    } catch (e) { $('nama').textContent = 'Artikel belum bisa dibuka. Periksa jaringan, lalu coba lagi.'; }
  }
  let jeda, urut = 0;
  /* artikel yang paling banyak dibaca; bila gagal diambil, kotak cari tetap berjalan seperti biasa */
  let adaPopuler = false;
  (async () => { try { const r = await (await fetch('/wp-json/mi/v1/ppt-populer', { credentials: 'omit' })).json(); if (!r.isi || !r.isi.length) return; if (r.dari !== 'populer') $('pjudul').textContent = 'Artikel terbaru'; $('populer').querySelector('ul').append(...r.isi.filter(p => !/^d?zikir/i.test(p.judul)).map(p => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = p.judul; b.onclick = async () => { await buka(p.id); $('nama').scrollIntoView({ behavior: 'smooth' }); }; l.append(b); return l; })); adaPopuler = true; $('populer').hidden = $('cari').value.trim().length > 2; } catch (e) { /* diamkan */ } })();
  async function cari() {
    const q = $('cari').value.trim(), h = $('hasil'), no = ++urut; $('populer').hidden = q.length > 2 || !adaPopuler; if (q.length < 3) { h.hidden = true; return; }
    try {
      const u = await dariUrl(q); if (u) { $('cari').value = ''; return buka(u); }
      const r = await (await fetch(API + '?per_page=12&orderby=relevance&search=' + encodeURIComponent(q) + '&_fields=id,title')).json(); if (no !== urut) return;
      h.replaceChildren(...(r.length ? r : [{ id: 0, title: { rendered: 'Tidak ditemukan. Coba kata lain.' } }]).map(p => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = bersih(p.title.rendered); b.disabled = !p.id; b.onclick = () => buka(p.id); l.append(b); return l; })); h.hidden = false;
    } catch (e) { h.hidden = true; }
  }
  $('cari').oninput = () => { clearTimeout(jeda); jeda = setTimeout(cari, 350); }; $('cari').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(jeda); cari(); } };
  const tab = [...document.querySelectorAll('#mi-ppt .tab button')]; tab.forEach(b => { b.onclick = () => { tab.forEach(c => c.setAttribute('aria-pressed', c === b)); document.querySelectorAll('#mi-ppt .pn').forEach(p => { p.hidden = p.dataset.p !== b.dataset.pn; }); }; });
  if (MATERI.length) { tab[2].hidden = false; $('materi').replaceChildren(...MATERI.map(q => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = q.judul + (q.oleh ? ' (' + q.oleh + ')' : ''); b.onclick = () => window.open(q.url, '_blank', 'noopener'); l.append(b); return l; })); }
  /* tautan artikel situs yang ditempel langsung dibuka */
  const dariUrl = async t => { const h = t.trim().match(/^(?:https?:\/\/)?(?:www\.)?markazinayah\.com\/([\w%-]+)\/?(?:[?#]\S*)?$/i); if (!h) return 0; const j = await (await fetch(API + '?slug=' + h[1] + '&_fields=id')).json(); return j.length ? j[0].id : 0; };
  const kabarUrl = t => { $('ukabar').textContent = t; };
  async function dariTautan() {
    let u = $('url').value.trim(); const b = $('ambil'), c = u.match(/https?:\/\/\S+/); if (c) u = c[0]; else if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(u)) u = 'https://' + u; else { $('url').focus(); return kabarUrl('Tempel dulu tautan artikelnya.'); } if (b.disabled) return;
    try { const q = new URL(u); if (q.pathname.length < 2 && !q.search) return kabarUrl('Itu halaman depan webnya. Buka dulu artikelnya, lalu salin tautannya.'); } catch (e) { return kabarUrl('Tautannya tidak dikenali.'); }
    $('url').value = u; b.disabled = true; kabarUrl('Mengambil artikelnya…');
    try {
      const id = await dariUrl(u); if (id) { await buka(id); kabarUrl(''); b.disabled = false; return gulir(); }
      const r = await fetch('/wp-json/mi/v1/ppt-tautan', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: u }) }), j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.message), { ramah: j.code === 'mi_ppt' });
      const a = MIBerkas.laman(j.html); if (a.teks.length < 250) throw Object.assign(new Error('Artikelnya tidak bisa diambil dari web itu. Salin tulisannya, lalu pakai tab "Tulis atau tempel".'), { ramah: 1 });
      const s = MIPilah.dariTempelan(a.teks, a.judul), asal = new URL(u).hostname.replace(/^www\./, ''); $('teks').value = s.judul + '\n' + a.teks;
      await pasang({ judul: s.judul, auto: s.judul, url: u, sendiri: 1, luar: 1, html: s.html, penulis: (s.bhs === 'ar' ? 'المصدر: ' : s.bhs === 'en' ? 'Source: ' : 'Sumber: ') + asal }); kabarUrl('');
      $('kabar').textContent = 'Diambil dari ' + asal + '. Periksa dulu isinya, terutama ayat, hadis, dan hukumnya. Tulisannya bisa disunting di tab "Tulis atau tempel".'; gulir();
    } catch (e) { kabarUrl(e.ramah ? e.message : 'Belum berhasil. Salin tulisannya, lalu pakai tab "Tulis atau tempel".'); }
    b.disabled = false;
  }
  $('ambil').onclick = dariTautan; $('url').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); dariTautan(); } };
  $('tempel').onclick = async () => { try { const t = await navigator.clipboard.readText(); if (t) { $('url').value = t.trim().slice(0, 1500); return dariTautan(); } } catch (e) { /* izin ditolak */ } $('url').focus(); kabarUrl('Tekan lama di kotak, lalu pilih Tempel.'); };
  const pesan = t => { $('tkabar').textContent = t; };
  async function jadikan(catatan) {
    const t = $('teks').value.trim(), huruf2 = x => x.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
    if (t.length < 20) { $('teks').focus(); return pesan('Tulis atau tempel materinya dulu, atau pilih berkas.'); }
    const r = MIPilah.dariTempelan(t, '');
    try {
      let id = await dariUrl(t);
      if (!id && r.situs && r.asli) { const c = await (await fetch(API + '?per_page=10&orderby=relevance&search=' + encodeURIComponent(r.asli) + '&_fields=id,title')).json(), x = c.find(p => huruf2(bersih(p.title.rendered)) === huruf2(r.asli)); if (x) id = x.id; }
      if (id) { await buka(id); pesan('Ini artikel dari situs kita, jadi slidenya diambil langsung dari artikelnya.'); return gulir(); }
    } catch (e) { /* jaringan putus: pakai teks yang ada */ }
    await pasang({ judul: r.judul, auto: r.judul, url: 'https://markazinayah.com/materi-ppt/', sendiri: 1, html: r.html, penulis: r.penulis ? 'Penulis: ' + r.penulis : '' });
    if (data.some(d => d.j === 'isi' || d.j === 'dalil')) $('kabar').textContent = (r.dipilihkan ? 'Judulnya kami pilihkan dari isi. Gantilah di "Tulisan di sampul" bila kurang tepat. ' : '') + (catatan || (r.situs ? 'Menu dan tombol dari laman aslinya sudah dibuang. ' : '')) + 'Periksa dulu pembagian slidenya.'; pesan(''); gulir();
  }
  const gulir = () => $('nama').scrollIntoView({ behavior: 'smooth' });
  $('pakai').onclick = () => jadikan('');
  $('pilih').onclick = () => $('berkas').click();
  $('berkas').onchange = async () => {
    const f = $('berkas').files[0], b = $('pilih'); if (!f || b.disabled) return; b.disabled = $('pakai').disabled = true; pesan('Membaca ' + f.name + '…');
    try { const r = await MIBerkas.baca(f, muat, pesan), t = (r.teks || '').trim(); if (t.length < 20) pesan('Tidak ada tulisan yang bisa diambil dari berkas ini.'); else { $('teks').value = t; await jadikan(r.catatan || ''); } }
    catch (e) { pesan(e.ramah ? e.message : 'Berkasnya belum bisa dibaca. Periksa jaringan, lalu coba lagi, atau tempel tulisannya.'); }
    b.disabled = $('pakai').disabled = false; $('berkas').value = '';
  };
  $('judul').oninput = () => { clearTimeout(jeda); jeda = setTimeout(() => { if (!art || !art.sendiri) return; art.judul = $('judul').value.trim() || art.auto; sunting.lupa('sampul'); segar(0); }, 500); };
  document.querySelectorAll('#mi-ppt .cp').forEach(g => { const s = $(g.dataset.u), t = () => [...g.children].forEach((b, n) => b.setAttribute('aria-pressed', s.selectedIndex === n)); g.append(...[...s.options].map(o => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o.text; b.onclick = () => { if (s.value === o.value) return; s.value = o.value; t(); s.onchange(); }; return b; })); t(); s.addEventListener('samakan', t); });
  $('lanjut').onclick = () => { if (i < data.length - 1) tampil(i + 1, 'maju'); else tampil(0); };
  $('maju').onclick = maju; $('mundur').onclick = mundur; $('ulang').onclick = () => tampil(i);
  $('panjang').onchange = () => segar(0); $('hiasan').onchange = async () => { await segar(i || 1); if ($('hiasan').value) if (!data[i].hiasan) { const n = data.findIndex((d, q) => q > i ? d.hiasan : 0); if (n > 0) tampil(n); } }; $('gerak').onchange = $('ketuk').onchange = () => tampil(i); $('pindah').onchange = () => i < data.length - 1 ? tampil(i + 1, 'maju') : tampil(i);
  MIIdentitas.panel(document.getElementById('mp-identitas'), () => segar(0));
  $('pemateri').oninput = $('acara').oninput = () => { clearTimeout(jeda); jeda = setTimeout(() => segar(0), 500); };
  const layar = document.getElementById('mi-ppt-layar');
  function ukur() { const W = innerWidth, H = innerHeight, tg = H > W, a = tg ? H : W, b = tg ? W : H, l = Math.min(a, b * 16 / 9), z = $('bingkai').style; z.width = l + 'px'; z.height = l * 9 / 16 + 'px'; z.transform = 'translate(-50%,-50%) rotate(' + (tg ? 90 : 0) + 'deg)'; skala($('bingkai')); }
  $('tayang').onclick = () => { if (!data.length) return; penuh = true; layar.classList.add('buka'); ukur(); if (layar.requestFullscreen) layar.requestFullscreen().catch(() => {}); $('bingkai').replaceChildren(); tampil(i); };
  const tutup = () => { if (!penuh) return; penuh = false; layar.classList.remove('buka'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); $('panggung').replaceChildren(); tampil(i); };
  $('tutup').onclick = tutup; document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) tutup(); });
  $('bingkai').onclick = e => { if (e.target.closest('a')) return; const r = $('bingkai').getBoundingClientRect(), t = innerHeight > innerWidth ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; if (t < .3) mundur(); else maju(); };
  addEventListener('resize', () => { if (penuh) ukur(); });
  addEventListener('keydown', e => { if (!penuh) return; if (/^(ArrowRight|PageDown| |Enter)$/.test(e.key)) { e.preventDefault(); maju(); } if (/^(ArrowLeft|PageUp)$/.test(e.key)) mundur(); if (e.key === 'Escape') tutup(); });
  const muat = u => new Promise((y, t) => { const s = document.createElement('script'); s.src = u; s.onload = y; s.onerror = () => t(new Error('jaringan terputus')); document.head.append(s); });
  const namaBerkas = () => (MIIdentitas.logo === 'markaz' ? 'Markaz Inayah - ' : '') + art.judul.replace(/[^\p{L}\p{N}\p{M} _-]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60).trim();
  const simpan = (f, n) => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  /* unduhan lain dibuat dari slide yang sama */
  document.querySelectorAll('#mi-ppt .lain button').forEach(b => { b.onclick = async () => {
    const k = $('kabar'), kb = t => { k.textContent = t; }, semua = [...document.querySelectorAll('#mi-ppt .lain button')]; if (!data.length || b.disabled) return; semua.forEach(x => { x.disabled = true; }); kb('Menyiapkan…');
    try {
      const j = b.dataset.f; await huruf(m); if (data[0].bhs === 'ar') await document.fonts.load('700 20px Amiri', 'سم'); if (j === 'word' || j === 'gambar') if (!window.JSZip) await muat('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'); await MIHiasan.siapkan(data); if (j !== 'word') terunduh = true;
      if (j === 'jamaah') { const r = await MILembar.buat(art, data, { qr: await MIEkspor.muatGambar(MIModel.qr(art.url)) }); simpan(r.f, namaBerkas() + ' - Lembar jamaah.pdf'); kb('Lembar jamaah sudah diunduh, ' + (r.N < 2 ? 'satu halaman A4.' : r.N < 3 ? 'dua halaman. Cetaklah bolak-balik supaya cukup satu lembar.' : r.N + ' halaman karena materinya panjang. Supaya lebih ringkas, kurangi lewat "Pilih bagian yang dimasukkan".') + (r.t.dalil === undefined ? '' : ' Tidak semua dalil masuk di lembar ini.')); }
      if (j === 'pdf') { simpan(await MIEkspor.pdf(m, data, art.judul, kb), namaBerkas() + ' - ' + m.nama + '.pdf'); kb('PDF sudah diunduh. Satu slide menjadi satu halaman.'); }
      if (j === 'word') { simpan(await MIEkspor.word(art, { lewati, pemateri: $('pemateri').value.trim(), acara: $('acara').value.trim() }), namaBerkas() + '.docx'); kb('Word sudah diunduh. Isinya tulisan lengkap, bukan ringkasan slide.' + (sunting.ada() ? ' Suntingan slide tidak ikut di dalamnya.' : '')); }
      if (j === 'gambar') { simpan(await MIEkspor.gambar(m, data, kb), namaBerkas() + ' - gambar.zip'); kb('Gambar semua slide sudah diunduh dalam satu berkas ZIP.'); }
    } catch (e) { kb('Belum berhasil. Periksa jaringan, lalu coba lagi.'); }
    semua.forEach(x => { x.disabled = false; });
  }; });
  $('unduh').onclick = async () => {
    const b = $('unduh'), k = $('kabar'); if (b.dataset.sibuk || !data.length) return; b.dataset.sibuk = 1; b.textContent = 'Menyusun PPT…'; k.textContent = '';
    try {
      if (!window.JSZip) await muat('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'); if (!window.PptxGenJS) await muat('https://cdn.jsdelivr.net/npm/pptxgenjs@4.0.1/dist/pptxgen.min.js');
      const f = await MIPptx.buat(m, data, { judul: art.judul, url: art.url, gerak: gerak(), pindah: pindah(), ketuk: !!$('ketuk').value });
      simpan(f, namaBerkas() + ' - ' + m.nama + '.pptx'); terunduh = true;
      fetch('/wp-json/mi/v1/ppt-unduh', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit', keepalive: true, body: JSON.stringify({ model: m.id, artikel: art.id || 0 }) }).catch(() => 0); /* hanya menambah hitungan, tanpa data pribadi */
      k.textContent = 'PPT sudah diunduh. Bukalah dengan PowerPoint atau WPS agar geraknya ikut tampil.';
    } catch (e) { k.textContent = 'PPT belum jadi: ' + (e.message || 'ada kendala') + '. Silakan coba lagi.'; }
    delete b.dataset.sibuk; b.textContent = 'Unduh PPT';
  };
  /* tautan yang dibagikan membawa model, pemateri, acara, dan pilihan lain */
  const KUNCI = { g: 'gerak', p: 'pindah', h: 'hiasan', l: 'panjang', k: 'ketuk', o: 'pemateri', a: 'acara' };
  function dariAlamat() { const h = location.hash.match(/^#artikel-(\d+)(\?|$)/); return h ? +h[1] : 0; }
  const opsi = () => { const n = location.hash.indexOf('?'); return n < 0 ? null : new URLSearchParams(location.hash.slice(n + 1)); };
  function terap(o) {
    const mm = M.find(x => x.id === o.get('m')); if (mm) { m = mm; [...$('model').children].forEach((c, n) => c.setAttribute('aria-pressed', M[n] === m)); }
    Object.entries(KUNCI).forEach(([k, id]) => { const e = $(id), v = o.get(k) || ''; if (e.options) { if ([...e.options].some(q => q.value === v)) e.value = v; e.dispatchEvent(new Event('samakan')); } else e.value = v.slice(0, e.maxLength); });
    return (o.get('x') || '').split('.').filter(Boolean).map(Number);
  }
  function tautan() { const o = new URLSearchParams(); Object.entries(KUNCI).forEach(([k, id]) => { const v = $(id).value.trim(); if (v) o.set(k, v); }); if (lewati.length) o.set('x', lewati.join('.')); o.set('m', m.id); return 'https://markazinayah.com/materi-ppt/#artikel-' + art.id + '?' + o; }
  async function salin(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(x); x.select(); const y = document.execCommand('copy'); x.remove(); return y; } }
  $('bagi').onclick = async () => {
    const k = $('kabar'); if (!art) return; if (!art.id) { k.textContent = 'Materi yang ditulis sendiri tidak punya tautan. Unduh PPT-nya, lalu kirim berkasnya.'; return; }
    const u = tautan(), o = $('pemateri').value.trim(), a = $('acara').value.trim(), t = 'Pembuat PPT: ' + art.judul + (o ? '\nPemateri: ' + o : '') + (a ? '\nAcara: ' + a : '');
    if (navigator.share) if (matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: art.judul, text: t, url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    k.textContent = await salin(t + '\n' + u) ? 'Tautan sudah disalin. Tempelkan di grup atau di obrolan Zoom.' + (sunting.ada() ? ' Suntingan Anda tidak ikut dalam tautan. Untuk membagikannya, unduh lalu kirim berkasnya.' : '') : 'Salin tautan ini: ' + u;
  };
  addEventListener('hashchange', () => { const n = dariAlamat(); if (n) buka(n, opsi()); }); buka(dariAlamat() || CONTOH, dariAlamat() ? opsi() : null);
})();

