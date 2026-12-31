/* Pembuat PDF Markaz Inayah (markazinayah.com/pembuat-pdf/). Dipindah dari laman 923324 pada 31 Des 2026. */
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

(function app(models){
'use strict';
const ID=window.MIIdentitas;const root=document.getElementById('mi-pdf');if(!root||root.dataset.ready)return;root.dataset.ready='1';const handheld=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>0&&(Math.min(screen.width,screen.height)<=1100||matchMedia('(any-pointer: coarse)').matches));
const $=id=>document.getElementById('mpdf-'+id), q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const status=t=>$('status').textContent=t, out=t=>$('output').textContent=t;
const site=location.origin, API=site+'/wp-json/wp/v2/posts', ar=/[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]/;
const fields=['size','fitpaper','orientation','font','arabic','fontSize','lineHeight','paragraph','align','columns','color','top','bottom','left','right','cover','coverStyle','coverBg','coverTypeface','coverTitleScale','coverTitleEffect','artKind','artObject','artGender','artAge','artSkin','artHat','artHair','artOutfit','artHijab','artNiqab','artColor','toc','images','source','header','numbers','footer','notes','qr','mono','breaks','watermark','brand','mark'];
const booleanFields=new Set(['fitpaper','cover','toc','images','source','header','numbers','footer','notes','qr','mono','breaks','watermark']);
const dims={A4:[210,297],A5:[148,210],A6:[105,148],B5:[176,250],Letter:[215.9,279.4],Legal:[215.9,355.6]};
let docs=[],model=models[0][0],editing=false,renderTimer,searchSeq=0,loadSeq=0,qrCache=new Map(),pendingQR=new Set(),failedQR=new Set(),touched=new Set(),savedConfig,selectedEditable=null,coverLocalImage='',coverLocalName='',coverLocalSeq=0;const coverMediaCache=new Map(),coverMediaPending=new Map();
const set=(id,value)=>{const n=$(id);if(!n||value===undefined)return;if(n.type==='checkbox')n.checked=value===true||value==='1'||value===1;else if(n.tagName==='SELECT'){if([...n.options].some(o=>o.value===String(value)))n.value=String(value)}else if(n.type==='color'){if(/^#[0-9a-f]{6}$/i.test(String(value)))n.value=value}else if(n.type==='number'){const v=Number(value);if(Number.isFinite(v))n.value=Math.max(Number(n.min),Math.min(Number(n.max),v))}else n.value=String(value).slice(0,n.maxLength>0?n.maxLength:250)};
const get=id=>$(id).type==='checkbox'?$(id).checked:$(id).value;
const textHTML=s=>{const t=document.createElement('template');t.innerHTML=String(s||'');return t.content.textContent.trim()};
const safeURL=(v,base,images=false)=>{try{if(images&&/^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(v)&&v.length<8000000)return v; if(!v)return '';const u=new URL(v,base||site);if(u.protocol!=='http:'&&u.protocol!=='https:')return '';if(u.username||u.password)return '';return u.href}catch{return ''}};
const allowed=new Set(['P','DIV','SECTION','ARTICLE','H1','H2','H3','H4','H5','H6','BLOCKQUOTE','FIGURE','FIGCAPTION','UL','OL','LI','DL','DT','DD','TABLE','CAPTION','THEAD','TBODY','TFOOT','TR','TD','TH','A','IMG','BR','HR','B','STRONG','I','EM','U','S','DEL','INS','SUB','SUP','SPAN','SMALL','CODE','PRE','MARK','ABBR','CITE','Q','ASIDE']);
const excluded=new Set(['SCRIPT','STYLE','NOSCRIPT','IFRAME','OBJECT','EMBED','SVG','MATH','FORM','INPUT','TEXTAREA','BUTTON','SELECT','NAV','VIDEO','AUDIO','CANVAS','LINK','META']);
const skipSelector='.mi-bacaan-terkait,.mi-js-panel,.mi-title,.mi-share,.mi-tools,.mi-controls,.mi-progress,.mi-toc,.mi-download,.screen-reader-text,[data-nopdf],.sharedaddy,.jp-relatedposts,.related-posts,.post-footer,.wp-block-embed,.wp-block-buttons,.wp-block-button,.mi-article-tools,.mi-pdf-tools,.mi-ppt-tools,.adsbygoogle,.wp-block-search';
function pdfLanguage(s){
 const ar=(String(s).match(/[\u0620-\u063f\u0641-\u064a\u066e-\u066f\u0671-\u06d3\u06fa-\u06fc\u0750-\u077f\u08a0-\u08c9]/g)||[]).length;
 const lat=(String(s).match(/\p{Script=Latin}/gu)||[]).length;
 return ar>0&&ar>=lat*1.2?'ar':lat>0?'latin':'neutral';
}
function normalizePdfText(target){
 const blocks='p,div,blockquote,li,dd,dt,td,th,h1,h2,h3,h4,h5,h6';
 const childBlocks='p,div,section,article,blockquote,li,ul,ol,dl,table,pre,h1,h2,h3,h4,h5,h6';
 const mark=/^[ \t]*>+[ \t]+/;
 function applyLanguage(n){
  const kind=pdfLanguage(n.textContent);
  if(kind==='neutral')return;
  if(kind==='ar'){
   n.dir='rtl';n.lang='ar';n.classList.add('pdf-arabic');n.classList.remove('pdf-latin');
  }else{
   n.dir='ltr';if(!n.lang||/^ar(?:-|$)/i.test(n.lang))n.lang='id';
   n.classList.remove('pdf-arabic');n.classList.add('pdf-latin');
  }
 }
 // Split only structurally simple paragraphs at their explicit line breaks.
 // Rich inline HTML is left intact rather than risking lost links or formatting.
 for(const n of Array.from(target.querySelectorAll('p'))){
  if(!Array.from(n.childNodes).every(x=>x.nodeType===3||x.nodeType===1&&x.tagName==='BR'))continue;
  const original=Array.from(n.childNodes).map(x=>x.nodeType===3?x.nodeValue:'\n').join('').replace(/\r\n?/g,'\n');
  const groups=[];let current=null,changed=false;
  for(const line of original.split('\n')){
   const isQuote=mark.test(line),kind=pdfLanguage(line),value=isQuote?line.replace(mark,''):line;
   if(isQuote)changed=true;
   if(!current||isQuote&&current.lines.some(x=>x.trim())||kind!=='neutral'&&current.kind!=='neutral'&&kind!==current.kind){
    current={kind,quote:isQuote,lines:[]};groups.push(current);
   }else if(current.kind==='neutral'&&kind!=='neutral')current.kind=kind;
   if(isQuote)current.quote=true;
   current.lines.push(value);
  }
  if(groups.length===1&&!changed)continue;
  const fragments=groups.filter(g=>g.lines.some(x=>x.trim())).map((g,i)=>{
   const p=n.cloneNode(false);if(i)p.removeAttribute('id');
   p.textContent=g.lines.join('\n').trim();
   if(g.quote)p.classList.add('pdf-quote');
   applyLanguage(p);return p;
  });
  if(fragments.length)n.replaceWith(...fragments);
 }
 // Clear misleading direction on mixed-language containers; then classify leaf
 // blocks individually. Short Arabic expressions inside Indonesian stay LTR.
 for(const n of Array.from(target.querySelectorAll(blocks))){
  if(n.querySelector(childBlocks)){
   if(n.classList.contains('pdf-arabic')||n.dir==='rtl'||/^ar(?:-|$)/i.test(n.lang)){
    const children=Array.from(n.querySelectorAll('p,li,td,th,h1,h2,h3,h4,h5,h6')).filter(x=>!x.querySelector(childBlocks));
    if(children.some(x=>pdfLanguage(x.textContent)==='latin')){
     n.classList.remove('pdf-arabic');n.removeAttribute('dir');if(/^ar(?:-|$)/i.test(n.lang))n.removeAttribute('lang');
    }
   }
   continue;
  }
  if(!n.textContent.trim())continue;
  // Remove a literal Markdown quote marker at the first text node only.
  if(n.tagName==='P'&&n.firstChild?.nodeType===3&&mark.test(n.firstChild.nodeValue)){
   n.firstChild.nodeValue=n.firstChild.nodeValue.replace(mark,'');n.classList.add('pdf-quote');
  }
  applyLanguage(n);
 }
}
function sanitize(html,base,article=false){
 const raw=String(html||'');if(raw.length>1500000)throw Error('Materi terlalu panjang untuk dimasukkan sekaligus. Pilih bagian yang lebih kecil.');const t=document.createElement('template');t.innerHTML=raw;
 let src=t.content;if(article){const known=t.content.querySelectorAll('.mi-body');if(known.length===1&&known[0].textContent.trim().length>50&&!t.content.querySelector('.footnotes,.mi-footnotes,.wp-block-footnotes,[role=doc-endnotes]')&&![...t.content.querySelectorAll('p,li,td,blockquote')].some(n=>!known[0].contains(n)&&!n.closest('.mi-bacaan-terkait,.mi-share,.mi-js-panel,.mi-author,.mi-number')&&n.textContent.trim()))src=known[0];else{const a=t.content.querySelector('main article,article .entry-content,.entry-content,main article,main');if(a&&a.textContent.trim().length>120)src=a}}
 const target=document.createElement('div');
 function visit(node,dest){
  if(node.nodeType===3){dest.append(document.createTextNode(node.nodeValue));return}
  if(node.nodeType!==1)return;
  const tag=node.tagName.toUpperCase();
  if(excluded.has(tag)||node.matches(skipSelector)||(node.getAttribute('hidden')!==null&&!(tag==='IMG'&&node.getAttribute('data-pdf-src')))||node.getAttribute('aria-hidden')==='true')return;
  if(!allowed.has(tag)){[...node.childNodes].forEach(x=>visit(x,dest));return}
  const n=el(tag.toLowerCase());
  if(tag==='A'){const h=node.getAttribute('href')||'';if(h.startsWith('#'))n.setAttribute('href','#pdfref-'+h.slice(1).replace(/^pdfref-/,'').replace(/[^\w-]/g,''));else{const u=safeURL(h,base);if(u)n.href=u}}
  if(tag==='IMG'){
   let u=safeURL(node.getAttribute('data-pdf-src')||node.getAttribute('data-src')||node.getAttribute('src'),base,true);if(!u)return;
   n.setAttribute('data-pdf-src',u);n.alt=(node.getAttribute('alt')||'').slice(0,300);
  }
  if(['TD','TH'].includes(tag)){for(const k of ['colspan','rowspan']){let v=Number(node.getAttribute(k));if(v>1&&v<=40)n.setAttribute(k,String(v))}}
  if(tag==='OL'){const v=Number(node.getAttribute('start'));if(v>0&&v<10000)n.start=v}
  const dir=node.getAttribute('dir');if(['rtl','ltr','auto'].includes(dir))n.dir=dir;
  const lang=node.getAttribute('lang');if(lang&&/^[a-z-]{2,15}$/i.test(lang))n.lang=lang;
  if(node.id&&/^[\w-]+$/.test(node.id))n.id='pdfref-'+node.id.replace(/^pdfref-/,'');
  if(node.classList.contains('mi-arabic')||node.classList.contains('arabic')){n.classList.add('pdf-arabic');n.dir='rtl';n.lang='ar'}
  if(node.classList.contains('mi-quote')||node.classList.contains('mi-hadith')||node.classList.contains('mi-scholar')||node.classList.contains('mi-quran'))n.classList.add('pdf-quote');
  if(node.classList.contains('pdf-quote'))n.classList.add('pdf-quote');
  if(node.classList.contains('pdf-pagebreak'))n.classList.add('pdf-pagebreak');
  if(tag==='IMG')dest.append(n);else{[...node.childNodes].forEach(x=>visit(x,n));dest.append(n)}
 }
 if(article&&src!==t.content&&!src.querySelector('.mi-number')){const number=t.content.querySelector('.mi-number');if(number&&number.textContent.trim())target.append(el('p',number.textContent.trim()));}
 [...src.childNodes].forEach(n=>visit(n,target));
 normalizePdfText(target);
 return target.innerHTML;
}
function markdown(text){const lines=String(text).replace(/\r\n/g,'\n').split('\n'), d=el('div');let p=[],list=null;function flush(){if(p.length){d.append(el('p',p.join('\n')));p=[]}list=null}
 for(const line of lines){const m=line.match(/^(#{1,6})\s+(.+)$/),l=line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
 if(m){flush();d.append(el('h'+Math.min(6,m[1].length+1),m[2]))}else if(l){if(p.length)flush();const tag=/\d/.test(l[1])?'OL':'UL';if(!list||list.tagName!==tag){list=el(tag.toLowerCase());d.append(list)}list.append(el('li',l[2]))}else if(!line.trim()){flush()}else{if(list)list=null;p.push(line)}}
 flush();return sanitize(d.innerHTML,site);
}
function htmlFile(raw,base){const p=new DOMParser().parseFromString(raw,'text/html'),title=p.querySelector('title,h1')?.textContent?.trim()||'';const section=p.querySelector('main article,article .entry-content,.entry-content,article,main')||p.body;return {title,html:sanitize(section.innerHTML,base,true)}}
function cfgAsli(){const o={model};fields.forEach(k=>o[k]=get(k));o.touched=[...touched];return o}
/* nama Markaz hanya untuk isi asli artikel situs yang tidak diubah */
ID.asli=()=>docs.length>0&&docs.every(d=>d.id&&d.html===d.original)&&(docs.length===1?['',docs[0].title.trim()]:['','Kumpulan Materi','Kumpulan Materi Markaz Inayah']).includes(get('title').trim())&&get('author').trim()===(docs.length===1?String(docs[0].author||'').trim():'')&&!(get('cover')&&get('coverBg')==='custom'&&coverLocalImage);
ID.bersih=()=>!get('event').trim()&&['','Markaz Inayah · markazinayah.com',ID.ASLI].includes(get('brand').trim())&&(!get('watermark')||['','Markaz Inayah'].includes(get('mark').trim()));
function cfg(){const o=cfgAsli();if(!ID.resmi()){if(ID.MEREK.test(o.brand))o.brand='';if(!o.mark||ID.MEREK.test(o.mark)){o.mark='';o.watermark=false}}return o}
function save(){try{localStorage.setItem('mi-pdf-v2',JSON.stringify(cfgAsli()))}catch{}}
function applyConfig(o){if(!o||typeof o!=='object')return;if(Array.isArray(o.touched))touched=new Set(o.touched.filter(k=>fields.includes(k)));if(models.some(m=>m[0]===o.model)){model=o.model;qa('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===model)))}fields.forEach(k=>set(k,o[k]))}
function useModel(id){const m=models.find(x=>x[0]===id);if(!m)return;model=id;qa('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===id)));const pset=(k,v)=>{if(!touched.has(k))set(k,v)};
 pset('color','#'+m[3]);pset('font',m[4]);pset('size',m[5]);pset('columns',m[6]);pset('cover',m[7]);if(!root.dataset.fontChosen)pset('fontSize',id==='khutbah'?'18':id==='klasik'?'14':id==='mobile'?'13':id==='hemat'||['berita','masjid'].includes(id)?'10':['bilingual','kitab'].includes(id)?'14':id==='majalah'?'11':'12');pset('lineHeight',id==='khutbah'?'1.85':id==='hemat'||['berita','masjid','majalah','jurnal','standar','ebook','ilmiah'].includes(id)?'1.45':'1.65');pset('paragraph',id==='hemat'||['berita','masjid','majalah','standar','ebook','ilmiah'].includes(id)?'4':'8');pset('orientation','portrait');pset('mono',id==='hemat');pset('toc',['ilmiah','ebook','modul','kitab','klasik'].includes(id));pset('notes',id==='modul');pset('header',id!=='hemat');pset('footer',id!=='hemat');pset('align','justify');pset('images',id!=='hemat');if(id==='klasik'){pset('arabic','amiri');pset('qr',true);pset('numbers',true);pset('source',true)}
 ['top','bottom','left','right'].forEach(k=>pset(k,id==='mobile'?'10':id==='klasik'?'20':['hemat','berita','masjid','majalah'].includes(id)?'12':'16'));schedule();
}
const coverDesigns=[["emerald","Royal Islami","#124536","#fff3d6","#d6ac60","royal"],["ivory","Turats Manuskrip","#f7ecd5","#453323","#9d733f","paper"],["navy","Akademik Modern","#122d4a","#f6f9fc","#7dd5df","left"],["onyx","Onyx Gold Premium","#151a20","#fff4d9","#d3aa5c","premium"],["sand","Arabia Panorama","#e4c69a","#50331f","#a2643b","landscape"],["burgundy","Heritage Maroon","#62283b","#fff2dd","#e8b67c","heritage"],["sage","Sage Botani","#e7eddf","#233d31","#60815d","botanical"],["teal","Toska Urban","#094951","#fff9ed","#ffc66a","poster"],["indigo","Indigo Geometris","#283365","#fbf6ff","#c3b7f3","geo"],["editorial","Swiss Editorial","#f5f4ef","#17252d","#d84f34","editorial"],["terra","Terra Literasi","#b64f3e","#fff4e0","#f4cf91","terra"],["mono","Monokrom Bold","#181818","#fff","#fff","mono"],["aurora","Aurora Digital","#20204c","#fffaff","#a9f0e5","aurora"],["nusantara","Nusantara Vintage","#164b57","#faebcb","#d3a455","woven"],["pustaka","Pustaka Klasik","#eee0c6","#213b4e","#b28549","library"],["ocean","Ocean Calm","#abd7d8","#143b4f","#28798a","ocean"],["ceria","Anak Ceria","#f7e8bf","#243c51","#db633c","kids"],["lavender","Ruang Cahaya","#eee9f7","#3b3457","#8a71b8","light"],["magazine","Majalah & Flyer","#f1eadf","#211e1c","#ad342b","magazine"],["beachglow","Pantai Senja","#ecd8ad","#25424a","#b98143","scene"],["mistforest","Hutan Pegunungan","#244b40","#fff8e6","#c8dcb4","scene"],["rosewater","Feminin Floral","#f7dedb","#6c3547","#a96d7b","scene"],["ginkgogold","Ginkgo Royal","#132c39","#fff0c5","#d7ab50","scene"],["botanicalivory","Botani Ivory","#eee9d9","#2d5140","#6e8861","scene"],["dunegold","Gurun Keemasan","#dcb27d","#482e24","#ab6c35","scene"],["lavenderlake","Danau Lavender","#504b76","#fff2ee","#d8b9e0","scene"],["terracottaarch","Floral Heritage","#d8a281","#542f24","#8c4c32","scene"],["aerialsea","Laut Tropis","#136b76","#fff9e8","#f2ce8e","scene"],["grandlibrary","Perpustakaan Klasik","#37271d","#fff3d8","#c6a16b","scene"],["workdesk","Ruang Kerja Modern","#bca992","#2d3b30","#587666","scene"],["loungebooks","Ruang Baca Elegan","#44301f","#fff6df","#d5bc8c","scene"],["gardenpath","Taman Asri","#d3e1c4","#2e4931","#6f8952","scene"],["mosquecourt","Serambi Islami","#e6d8be","#354838","#af8e55","scene"],["raincity","Kota di Kala Hujan","#1f2b39","#f6f2e8","#e0b474","scene"],["cozydesk","Meja Baca Nyaman","#d8c6ac","#3d3127","#9b7648","scene"],["minimalroom","Interior Minimalis","#e4cfad","#3f3428","#8c7454","scene"],["nightlibrary","Pustaka Malam","#28241e","#fff5d7","#d2a96d","scene"]];
const coverScenes={"beachglow":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"light","layout":"scenic","font":"Georgia, 'Palatino Linotype', serif","col":0,"row":0},"mistforest":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"dark","layout":"scenic","font":"Georgia, 'Palatino Linotype', serif","col":1,"row":0},"rosewater":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"light","layout":"floral","font":"'Palatino Linotype', Georgia, serif","col":2,"row":0},"ginkgogold":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"dark","layout":"luxury","font":"Georgia, 'Baskerville', serif","col":0,"row":1},"botanicalivory":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"light","layout":"floral","font":"Georgia, 'Palatino Linotype', serif","col":1,"row":1},"dunegold":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"light","layout":"scenic","font":"Georgia, 'Times New Roman', serif","col":2,"row":1},"lavenderlake":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"dark","layout":"scenic","font":"'Palatino Linotype', Georgia, serif","col":0,"row":2},"terracottaarch":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"light","layout":"floral","font":"Georgia, 'Book Antiqua', serif","col":1,"row":2},"aerialsea":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-alam-feminin.webp","tone":"dark","layout":"scenic","font":"Arial, Helvetica, sans-serif","col":2,"row":2},"grandlibrary":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"dark","layout":"luxury","font":"Georgia, 'Palatino Linotype', serif","col":0,"row":0},"workdesk":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"light","layout":"interior","font":"Arial, Helvetica, sans-serif","col":1,"row":0},"loungebooks":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"dark","layout":"luxury","font":"Georgia, 'Baskerville', serif","col":2,"row":0},"gardenpath":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"light","layout":"scenic","font":"Georgia, 'Palatino Linotype', serif","col":0,"row":1},"mosquecourt":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"light","layout":"interior","font":"Georgia, 'Times New Roman', serif","col":1,"row":1},"raincity":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"dark","layout":"urban","font":"Arial, Helvetica, sans-serif","col":2,"row":1},"cozydesk":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"light","layout":"interior","font":"Georgia, 'Palatino Linotype', serif","col":0,"row":2},"minimalroom":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"light","layout":"floral","font":"'Palatino Linotype', Georgia, serif","col":1,"row":2},"nightlibrary":{"url":"https://markazinayah.com/wp-content/uploads/2026/12/markaz-sampul-perpustakaan-ruang.webp","tone":"dark","layout":"luxury","font":"Georgia, 'Times New Roman', serif","col":2,"row":2}};
function documentTitle(){const t=get('title').trim()||docs[0]?.title||'Dokumen';return t==='Kumpulan Materi Markaz Inayah'&&!ID.resmi()?'Kumpulan Materi':t}
function styles(c,print=false){
 const flags=c.mono, color=flags?'#242424':c.color;
 const ps=dims[c.size]||dims.A4, width=c.orientation==='landscape'?ps[1]:ps[0], height=c.orientation==='landscape'?ps[0]:ps[1];
 const latin={serif:'Georgia,"Times New Roman",serif',sans:'Arial,system-ui,sans-serif',formal:'"Times New Roman",Cambria,serif'}[c.font]||'Georgia,serif';
 const arabic={naskh:'"Noto Naskh Arabic","MI PDF Amiri","Traditional Arabic",Tahoma,serif',amiri:'"MI PDF Amiri","Noto Naskh Arabic","Traditional Arabic",Tahoma,serif',traditional:'"Traditional Arabic","MI PDF Amiri","Noto Naskh Arabic",Tahoma,serif'}[c.arabic];
 const mm=k=>Math.max(5,Math.min(30,Number(c[k])||16)),top=mm('top'),bottom=mm('bottom'),left=mm('left'),right=mm('right');
 const classic=c.model==='klasik'&&c.cover,variant=!!(c.cover&&c.coverStyle&&c.coverStyle!=='auto'),fullCover=classic||variant,coverFont=width<130?19:width<170?24:30,coverInset=width<130?5:8,coverPad=width<130?11:18;
const hexRgb=h=>{const n=parseInt(String(h).replace('#',''),16);return [n>>16&255,n>>8&255,n&255]};
const mixHex=(a,b,f)=>'#'+hexRgb(a).map((v,i)=>Math.round(v+(hexRgb(b)[i]-v)*f).toString(16).padStart(2,'0')).join('');
const lumHex=h=>{const c=hexRgb(h).map(v=>{v=v/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]};
const crHex=(a,b)=>{const x=lumHex(a),y=lumHex(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
const closeBg=c.model==='klasik'?'#154d39':color;
const closeText=crHex(closeBg,'#fff9e7')>=4.5?'#fff9e7':'#1d2620';
let closeAccent=mixHex(closeBg,closeText,0.55);
for(let f=0.55;f<0.98;f+=0.07){closeAccent=mixHex(closeBg,closeText,f);if(crHex(closeAccent,closeBg)>=4.6)break}
let closeSoft=mixHex(closeBg,closeText,0.82);
for(let f=0.82;f<0.99;f+=0.05){closeSoft=mixHex(closeBg,closeText,f);if(crHex(closeSoft,closeBg)>=4.6)break}
const closeBorder=mixHex(closeBg,closeText,0.45);
if(c.model==='klasik'){closeAccent='#dbb877';closeSoft='#e8cf8f'}
 const foot=String(c.brand||'').replace(/[\u0000-\u001f]/g,' ').replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/</g,'\\3c ');
 const docTitle=String(documentTitle()||'').replace(/[\u0000-\u001f]/g,' ').replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/</g,'\\3c ');
 const pageHeader=classic?(c.header?'@top-left{content:"'+docTitle+'";font:9pt Georgia,serif;color:#47665a;vertical-align:bottom;padding-bottom:5pt;border-bottom:.6pt solid #bba169;}@top-center{content:"";border-bottom:.6pt solid #bba169;vertical-align:bottom;padding-bottom:5pt;}@top-right{content:"'+(ID.logo==='markaz'?'Markaz Inayah':'')+'";font:700 9pt Georgia,serif;color:#a8842c;vertical-align:bottom;padding-bottom:5pt;border-bottom:.6pt solid #bba169;}':''):(c.header?'@top-center{content:"'+foot+'";font:9pt Arial;color:#66746b;}':'');
 const footText=classic&&c.brand&&c.brand!=='Markaz Inayah · markazinayah.com'?foot:ID.kaki===ID.ASLI?'www.markazinayah.com':cssTeks(ID.kaki);const pageFoot=classic?(c.footer?'@bottom-left{content:"'+footText+'";font:9pt Georgia,serif;color:#7a8a80;vertical-align:top;padding-top:5pt;}':''):(c.footer?'@bottom-left{content:"'+foot+'";font:8pt Arial;color:#66746b;}':'');
 const pageNum=c.numbers?(classic?'@bottom-right{content:counter(page);font:9pt Georgia,serif;color:#7a8a80;vertical-align:top;padding-top:5pt;}':'@bottom-right{content:counter(page);font:9pt Arial;color:#66746b;}'):'';
 const fitPaper=c.fitpaper&&!fullCover;
 return `@font-face{font-family:"MI PDF Amiri";font-weight:400;font-style:normal;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/amiri@5.3.1/files/amiri-arabic-400-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FEFC}@font-face{font-family:"MI PDF Amiri";font-weight:700;font-style:normal;font-display:swap;src:url(https://cdn.jsdelivr.net/npm/@fontsource/amiri@5.3.1/files/amiri-arabic-700-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FEFC}.pdf-doc{--pdf-ink:${color};--pdf-close-bg:${closeBg};--pdf-close-text:${closeText};--pdf-close-accent:${closeAccent};--pdf-close-soft:${closeSoft};--pdf-close-border:${c.model==='klasik'?'#bba169':closeBorder};--pdf-font:${latin};--pdf-arabic:${arabic};font-family:var(--pdf-font);font-size:${c.fontSize}pt!important;line-height:${c.lineHeight};color:#232723;background:white;overflow-wrap:anywhere;position:relative;text-align:${c.align};font-weight:400}.pdf-doc *{box-sizing:border-box;color:inherit}.pdf-doc p,.pdf-doc li,.pdf-doc dd{margin:0 0 ${c.paragraph}pt;text-align:inherit;white-space:pre-line}.pdf-doc h1,.pdf-doc h2,.pdf-doc h3,.pdf-doc h4,.pdf-doc h5,.pdf-doc h6{font-family:inherit;line-height:1.28;break-after:avoid;page-break-after:avoid;orphans:2;widows:2;color:var(--pdf-ink);margin:1em 0 .45em;font-weight:700;text-align:start}.pdf-doc h1{font-size:1.85em}.pdf-doc h2{font-size:1.38em}.pdf-doc h3{font-size:1.18em}.pdf-doc h4,.pdf-doc h5,.pdf-doc h6{font-size:1.08em}.pdf-doc .pdf-heading{text-align:center;text-wrap:balance;font-size:${c.size==='A6'?'1.35':c.size==='A5'?'1.65':'1.85'}em;margin:.25em 0 .3em;line-height:1.17}.pdf-doc .pdf-meta,.pdf-doc .pdf-source,.pdf-doc .pdf-brand{font-family:Arial,sans-serif;font-size:.91em;line-height:1.45;text-align:center;color:#516057;margin:0 0 1em;overflow-wrap:anywhere}.pdf-doc .pdf-brand{font-size:.76em;letter-spacing:.02em}.pdf-doc .pdf-divider{height:3px;border:0;background:var(--pdf-ink);margin:1em 0 1.4em}.pdf-doc .pdf-section{margin:0 0 1em}.pdf-doc .pdf-body{column-count:${width<130||c.columns!=='2'?'auto':'2'};column-gap:1.8em;column-rule:${c.columns==='2'?'1px solid #d3ddd4':'none'};text-align:${c.align};min-height:20px;overflow-wrap:break-word}.pdf-doc .pdf-body h1,.pdf-doc .pdf-body h2,.pdf-doc .pdf-body h3{break-after:avoid}.pdf-doc .pdf-body p,.pdf-doc li{orphans:3;widows:3;hyphens:auto}.pdf-doc .pdf-arabic,.pdf-doc [lang=ar],.pdf-doc [dir=rtl]{font-family:var(--pdf-arabic);direction:rtl;unicode-bidi:isolate;line-height:1.9;text-align:right;text-align-last:right;font-size:1.2em}.pdf-doc h1[dir=rtl],.pdf-doc h2[dir=rtl]{text-align:center;text-align-last:center}.pdf-doc blockquote,.pdf-doc .pdf-quote{background:#f4f7f3;border-inline-start:3px solid var(--pdf-ink);padding:.7em .9em;margin:1em 0;break-inside:auto;page-break-inside:auto}.pdf-doc .pdf-quote-short{break-inside:avoid;page-break-inside:avoid}.pdf-doc blockquote p:last-child,.pdf-doc .pdf-quote p:last-child{margin-bottom:0}.pdf-doc img{max-width:100%;height:auto;display:block;margin:.6em auto;break-inside:avoid;${c.mono?'filter:grayscale(1);':''}}.pdf-doc figure{max-width:100%;margin:.6em 0;break-inside:avoid}.pdf-doc figcaption{font-size:.82em;text-align:center}.pdf-doc table{width:100%;border-collapse:collapse;table-layout:fixed;margin:.8em 0;font-size:.9em}.pdf-doc thead{display:table-header-group}.pdf-doc th,.pdf-doc td{border:1px solid #becac0;padding:.35em .5em;vertical-align:top;overflow-wrap:anywhere}.pdf-doc th{background:#edf2ec}.pdf-doc tr{break-inside:avoid}.pdf-doc .pdf-body table.pdf-wide-table{column-span:all}.pdf-doc .pdf-body table:not(.pdf-wide-table){break-inside:avoid}.pdf-doc pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:.86em}.pdf-doc ul,.pdf-doc ol{margin:.5em 0 .8em;padding-inline-start:1.6em}.pdf-doc a{color:var(--pdf-ink);text-decoration:underline}.pdf-doc .pdf-cover{min-height:${print?Math.max(65,height-top-bottom-5)+'mm':'420px'};display:flex;flex-direction:column;justify-content:space-between;gap:1em;border:2px solid var(--pdf-ink);padding:1.5em 1.4em;text-align:center;break-after:page;page-break-after:always;margin-bottom:1.5em;background:#f7f8f4}.pdf-doc .pdf-cover-logo{width:190px;max-width:65%;height:auto;display:block;margin:0 auto .8em}.pdf-doc .pdf-cover-top{padding-top:1.1em}.pdf-doc .pdf-cover-main{margin:auto 0;padding:1em 0;border-top:1.5px solid currentColor;border-bottom:1.5px solid currentColor}.pdf-doc .pdf-cover-bottom{font:500 .82em/1.5 Arial,sans-serif;text-align:center;padding-bottom:.8em;letter-spacing:.035em}.pdf-doc .pdf-cover .pdf-meta{margin:.8em 0 0}.pdf-doc .pdf-cover .pdf-brand{margin:.4em 0 .6em}.pdf-doc .pdf-cover .pdf-cover-bottom a{color:inherit;text-decoration:none}.pdf-doc .pdf-cover-top .pdf-cover-logo{max-height:70px;object-fit:contain}.pdf-doc .pdf-cover .pdf-heading{color:var(--pdf-ink);font-size:${c.size==='A6'?'1.6':c.size==='A5'?'1.9':'2.15'}em;text-wrap:balance;line-height:1.18}.pdf-doc .pdf-toc{break-after:auto;page-break-after:auto;margin:1em 0 1.5em}.pdf-doc .pdf-toc li{margin:.5em 0}.pdf-doc .pdf-toc a{text-decoration:none}.pdf-doc .pdf-pagebreak{break-before:page;page-break-before:always;min-height:2px}.pdf-doc .pdf-notes{margin:1.5em 0;break-inside:avoid}.pdf-doc .pdf-note-line{height:1.8em;border-bottom:1px solid #b7c6bb}.pdf-doc .pdf-qr{width:76px;max-width:30%;margin:8px auto}.pdf-doc .pdf-watermark{position:${print?'fixed':'absolute'};inset:40% 0 auto;z-index:0;font:700 2em Arial;text-align:center;transform:rotate(-25deg);opacity:.075;pointer-events:none;color:#274c33;overflow-wrap:anywhere}.pdf-doc .pdf-content{position:relative;z-index:1}.pdf-doc[data-model=ebook] .pdf-cover{border:8px double var(--pdf-ink);background:#f8f4e9}.pdf-doc[data-model=ebook] .pdf-section-title{font-size:1.6em;border-bottom:1px solid var(--pdf-ink);padding-bottom:.5em}.pdf-doc[data-model=ilmiah] .pdf-cover .pdf-heading{text-align:center;border-bottom:0;padding-bottom:0}.pdf-doc[data-model=ilmiah] .pdf-heading{text-align:left;border-bottom:1px solid var(--pdf-ink);padding-bottom:.5em}.pdf-doc[data-model=ilmiah] .pdf-body h2{font-size:1.17em}.pdf-doc[data-model=khutbah] .pdf-heading{font-size:1.5em}.pdf-doc[data-model=khutbah] .pdf-body{line-height:1.9}.pdf-doc[data-model=fatwa] .pdf-body blockquote,.pdf-doc[data-model=fatwa] .pdf-quote{border-radius:5px;border:1px solid #ccd8cb;border-inline-start:4px solid var(--pdf-ink)}.pdf-doc[data-model=fatwa] .pdf-section-title{background:#edf3ed;padding:.7em}.pdf-doc[data-model=bilingual] .pdf-arabic{padding:.45em 0;border-bottom:1px solid #cfdbce}.pdf-doc[data-model=modul] .pdf-cover{border-width:0 0 9px;background:#e8eef2}.pdf-doc[data-model=modul] .pdf-section-title{border-inline-start:6px solid var(--pdf-ink);padding:.4em .6em;background:#eef3f6}.pdf-doc[data-model=buletin] .pdf-heading{background:var(--pdf-ink);color:#fff;padding:.6em .4em}.pdf-doc[data-model=buletin] .pdf-section-title{text-transform:uppercase;letter-spacing:.035em}.pdf-doc[data-model=hemat] .pdf-divider{height:1px;background:#333}.pdf-doc[data-model=hemat] .pdf-quote,.pdf-doc[data-model=hemat] blockquote{background:white;border-color:#666}.pdf-doc[data-model=mobile] .pdf-heading{font-size:1.5em}.pdf-doc[data-model=mobile] .pdf-quote{padding:.6em}
.pdf-doc[data-model=klasik] .pdf-cover{position:relative;border:0;background:#154d39;color:#ffffff;padding:${coverPad}mm;box-sizing:border-box;min-height:${height-0.8}mm;justify-content:space-between;gap:0}.pdf-doc[data-model=klasik] .pdf-cover::before{content:'';position:absolute;inset:${coverInset}mm;border:5px double #bba169;pointer-events:none}.pdf-doc[data-model=klasik] .pdf-cover .pdf-heading{color:#fff6d9;font-size:${coverFont}pt;line-height:1.2}.pdf-doc[data-model=klasik] .pdf-cover[data-title-length=long] .pdf-heading{font-size:${coverFont*.87}pt}.pdf-doc[data-model=klasik] .pdf-cover[data-title-length=verylong] .pdf-heading{font-size:${coverFont*.73}pt}.pdf-doc[data-model=klasik] .pdf-cover .pdf-meta{font-size:${width<130?10:13}pt}.pdf-doc[data-model=klasik] .pdf-cover .pdf-brand,.pdf-doc[data-model=klasik] .pdf-cover-bottom{font-size:${width<130?9:11}pt}
.pdf-doc[data-model=klasik] .pdf-cover .pdf-brand,.pdf-doc[data-model=klasik] .pdf-cover .pdf-meta{color:#f4e8c9}
.pdf-doc[data-model=klasik] .pdf-cover-logo{background:white;border-radius:6px;padding:7px;width:200px;max-width:65%}.pdf-doc[data-model=klasik] .pdf-cover-main{border-color:#bba169}.pdf-doc[data-model=klasik] .pdf-cover-bottom{color:#f4e8c9}
.pdf-doc[data-model=klasik] .pdf-section-title,.pdf-doc[data-model=klasik] .pdf-body h2{color:#154d39;border-bottom:1.5px solid #bba169;padding-bottom:.4em}
.pdf-doc[data-model=klasik] .pdf-quote,.pdf-doc[data-model=klasik] blockquote{background:#f4f8f1;border-inline-start:4px solid #bba169}
.pdf-doc[data-model=klasik] .pdf-toc{border-top:2px solid #bba169;padding-top:1em}
.pdf-doc .pdf-classic-related{margin:1.5em 0 .8em;padding:.65em .9em;border-inline-start:3px solid #bba169;background:#f5f8f3}.pdf-doc .pdf-classic-related h3{margin:0 0 .35em;color:var(--pdf-ink);font-size:1em}.pdf-doc .pdf-classic-related ul{margin:.25em 0;padding-inline-start:1.4em;font-size:.9em}.pdf-doc .pdf-classic-related li{margin:.2em 0}
.pdf-doc .pdf-classic-share{margin:1.2em 0 .55em;padding:.9em 1.05em;background:#154d39;border:3px double #bba169;color:#fff9e7;text-align:center;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}.pdf-doc .pdf-classic-share p{margin:0 0 .4em;text-align:center;color:#fff9e7}.pdf-doc .pdf-classic-share .pdf-classic-hadith{font-family:var(--pdf-arabic);font-size:1.45em;line-height:1.7;font-weight:700;color:#fff9e7}.pdf-doc .pdf-classic-translation{font-size:.92em}.pdf-doc .pdf-classic-share .pdf-classic-invitation{font-family:Arial,sans-serif;font-size:.82em;margin:.55em 0 0;padding-top:.5em;border-top:1px solid #bba169}
.pdf-doc .pdf-source.pdf-classic-source{margin:.6em 0 .45em;padding:.75em .9em;background:#f3f7f1;border:1px solid #bba169;break-inside:avoid;text-align:center;font-size:.84em}.pdf-doc .pdf-classic-source .pdf-qr{display:block;width:22mm;height:auto;margin:.45em auto}.pdf-doc .pdf-classic-qrhint{font-size:.85em;color:#54665b}.pdf-doc .pdf-classic-links{display:flex;justify-content:center;flex-wrap:wrap;gap:.5em;margin:.65em 0 .1em;text-align:center}.pdf-doc .pdf-classic-links a{border:1px solid #bba169;border-radius:3px;padding:.25em .65em;font-weight:600;text-decoration:none;color:#154d39;background:#fff}.pdf-doc .pdf-classic-adab{font:italic .82em/1.4 Arial,sans-serif;text-align:center;color:#657069;margin:.5em 0 1em;break-inside:avoid}.pdf-doc .pdf-classic-share+.pdf-classic-share{break-before:avoid;page-break-before:avoid}.pdf-doc .pdf-classic-adab{break-before:avoid;page-break-before:avoid}
.pdf-doc .pdf-edition{display:flex;justify-content:space-between;align-items:end;gap:.5em;border-top:3px solid var(--pdf-ink);border-bottom:1px solid var(--pdf-ink);padding:.5em 0;margin:0 0 1.1em;font-family:Arial,sans-serif;font-size:.78em;text-align:start;break-after:avoid}
.pdf-doc .pdf-edition-name{font-weight:700;color:var(--pdf-ink);font-size:1.15em;letter-spacing:.07em;text-transform:uppercase}
.pdf-doc .pdf-edition-date{text-align:right;flex-shrink:0;color:#50605a;font-size:.9em}
.pdf-doc[data-model=berita] .pdf-heading{text-align:start;font-size:2.1em;line-height:1.1;letter-spacing:-.025em;color:#17252e}
.pdf-doc[data-model=berita] .pdf-meta,.pdf-doc[data-model=majalah] .pdf-meta,.pdf-doc[data-model=laporan] .pdf-meta{text-align:start}
.pdf-doc[data-model=berita] .pdf-divider{height:1px;margin:.7em 0 1.2em}
.pdf-doc[data-model=berita] .pdf-body,.pdf-doc[data-model=masjid] .pdf-body,.pdf-doc[data-model=majalah] .pdf-body{column-gap:1.6em}
.pdf-doc[data-model=berita] .pdf-lead{font-weight:700;line-height:1.5;break-inside:auto}
.pdf-doc[data-model=berita] .pdf-body h2{font-size:1.18em}
.pdf-doc[data-model=majalah] .pdf-heading{color:var(--pdf-ink);font-size:2.45em;text-align:left;letter-spacing:-.035em;line-height:1.08;border-left:6px solid var(--pdf-ink);padding-left:.35em}
.pdf-doc[data-model=majalah] .pdf-edition{border-top:0;border-bottom:3px double var(--pdf-ink)}
.pdf-doc[data-model=majalah] .pdf-lead{font-size:1.1em;line-height:1.6;text-align:justify;font-weight:700;color:var(--pdf-ink)}
.pdf-doc[data-model=majalah] .pdf-body h2{font-size:1.22em;letter-spacing:-.01em;border-top:1px solid var(--pdf-ink);padding-top:.7em}
.pdf-doc[data-model=masjid] .pdf-heading{font-family:Georgia,serif;background:#24533d;color:#fff;padding:.75em .55em;margin-top:0;font-size:1.9em}
.pdf-doc[data-model=masjid] .pdf-edition{border-top:5px solid var(--pdf-ink);border-bottom:3px double #ad9563}
.pdf-doc[data-model=masjid] .pdf-body h2{border-bottom:1px solid #b69b65;padding-bottom:.3em;font-size:1.25em}
.pdf-doc[data-model=masjid] .pdf-divider{background:#ad9563;height:3px}
.pdf-doc[data-model=buletin] .pdf-edition{border-top:3px double var(--pdf-ink);border-bottom:1px solid var(--pdf-ink)}
.pdf-doc[data-model=buletin] .pdf-heading{font-size:1.85em;padding:.65em .4em}
.pdf-doc[data-model=jurnal] .pdf-heading{text-align:start;font-size:1.7em;color:#23303c;border-bottom:2px solid var(--pdf-ink);padding-bottom:.45em}
.pdf-doc[data-model=jurnal] .pdf-edition{border-top:1px solid var(--pdf-ink);border-bottom:1px solid var(--pdf-ink);font-size:.74em}
.pdf-doc[data-model=jurnal] .pdf-meta{text-align:start;font-style:italic}
.pdf-doc[data-model=jurnal] .pdf-divider{height:1px}
.pdf-doc[data-model=jurnal] .pdf-body h2{font-size:1.22em;text-transform:none}
.pdf-doc[data-model=kitab] .pdf-cover{background:#faf6ed;border:5px double var(--pdf-ink);outline:1px solid #d9c6a2;outline-offset:3px}
.pdf-doc[data-model=kitab] .pdf-cover .pdf-heading{color:var(--pdf-ink);font-size:1.7em}
.pdf-doc[data-model=kitab] .pdf-arabic{font-family:var(--pdf-arabic);font-size:1.32em;line-height:1.8}
.pdf-doc[data-model=kitab] .pdf-body h2,.pdf-doc[data-model=kitab] .pdf-section-title{text-align:center;border-bottom:1px solid #cab992;padding-bottom:.5em}
.pdf-doc[data-model=faedah] .pdf-heading{font-family:Georgia,serif;color:var(--pdf-ink);font-size:1.9em}
.pdf-doc[data-model=faedah] .pdf-edition{border-top:5px double var(--pdf-ink);border-bottom:0;text-align:center;justify-content:center}
.pdf-doc[data-model=faedah] .pdf-lead,.pdf-doc[data-model=faedah] .pdf-quote{background:#f1f5ef;border-inline-start:3px solid var(--pdf-ink);padding:1em;line-height:1.6}
.pdf-doc[data-model=faedah] .pdf-body h2{text-align:center}
.pdf-doc[data-model=panduan] .pdf-heading{text-align:start;font-size:1.9em;line-height:1.16}
.pdf-doc[data-model=panduan] .pdf-edition{border-top:0;border-bottom:3px solid var(--pdf-ink)}
.pdf-doc[data-model=panduan] .pdf-body h2,.pdf-doc[data-model=panduan] .pdf-section-title{background:#edf4f9;border-radius:4px;border-inline-start:5px solid var(--pdf-ink);padding:.48em .65em}
.pdf-doc[data-model=panduan] .pdf-body li{padding:.18em 0}
.pdf-doc[data-model=laporan] .pdf-heading{text-align:start;font-size:1.9em;border-left:5px solid var(--pdf-ink);padding-left:.55em}
.pdf-doc[data-model=laporan] .pdf-edition{background:#eef2f5;padding:.75em;border-top:4px solid var(--pdf-ink);border-bottom:0}
.pdf-doc[data-model=laporan] .pdf-body h2{border-bottom:2px solid #cdd7e0;padding-bottom:.3em}
.pdf-doc[data-model=laporan] .pdf-body th{background:#e5eaf0}
.pdf-doc[data-model=standar] .pdf-heading{font-size:1.8em}
.pdf-doc[data-model=khutbah] .pdf-divider{height:2px}
.pdf-doc[data-model=mobile] .pdf-heading{font-size:1.5em;line-height:1.22}
.pdf-doc .pdf-lead{orphans:3;widows:3}

.pdf-doc[data-model=klasik]{color:#26332b}
.pdf-doc[data-model=klasik] .pdf-cover{background-color:#14532d;background-image:none;padding:12.8% 6.2% 8.2%;justify-content:flex-start;gap:9mm;color:#fff;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.pdf-doc[data-model=klasik] .pdf-cover-decor{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.pdf-doc[data-model=klasik] .pdf-cover-decor svg{width:100%;height:100%;display:block}
.pdf-doc[data-model=klasik] .pdf-cover-arch,.pdf-doc[data-model=klasik] .pdf-cover-bottom{position:relative;z-index:1}
.pdf-doc[data-model=klasik] .pdf-cover::before{content:none}
.pdf-doc[data-model=klasik] .pdf-cover-arch{background:transparent;border:0;border-radius:0;box-shadow:none;padding:13.6% 9% 7%;text-align:center;color:#174c38;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;width:100%}
.pdf-doc[data-model=klasik] .pdf-cover-arch>*{position:relative;z-index:1}
.pdf-doc[data-model=klasik] .pdf-cover-arch .pdf-arch-shape{position:absolute;inset:0;z-index:0;pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.pdf-doc[data-model=klasik] .pdf-arch-shape svg{width:100%;height:100%;display:block}
.pdf-doc[data-model=klasik] .pdf-cover-orn{width:13%;margin:0 auto 5.8%}
.pdf-doc[data-model=klasik] .pdf-cover-orn svg{width:100%;height:auto;display:block}
.pdf-doc[data-model=klasik] .pdf-cover-logo{background:transparent;border-radius:0;padding:0;width:62%;max-width:92%;max-height:none;margin:0 auto 21.8%}
.pdf-doc[data-model=klasik] .pdf-cover-cat{display:inline-block;background:#14532d;color:#e8cf8f;font:600 .85em Georgia,serif;letter-spacing:.03em;padding:.55em 2.1em;border-radius:999px;margin-bottom:6%}
.pdf-doc[data-model=klasik] .pdf-cover .pdf-heading{color:#174c38;margin:0;font-size:33pt;line-height:1.22;max-width:84%}
.pdf-doc[data-model=klasik] .pdf-cover[data-title-length=long] .pdf-heading{font-size:28.7pt}
.pdf-doc[data-model=klasik] .pdf-cover[data-title-length=verylong] .pdf-heading{font-size:24pt}
.pdf-doc[data-model=klasik] .pdf-cover-rule{display:flex;align-items:center;gap:3mm;margin:9mm 0;width:49%;color:#c9a45c}
.pdf-doc[data-model=klasik] .pdf-cover-rule::before,.pdf-doc[data-model=klasik] .pdf-cover-rule::after{content:'';flex:1;border-top:1px solid #c9a45c}
.pdf-doc[data-model=klasik] .pdf-cover-rule span{width:2.8mm;height:2.8mm;background:#c9a45c;transform:rotate(45deg);flex:none}
.pdf-doc[data-model=klasik] .pdf-cover-rule span.pdf-rule-dot{width:1.3mm;height:1.3mm;border-radius:50%;background:#174c38;transform:none}
.pdf-doc[data-model=klasik] .pdf-cover-authorlabel{font:600 .68em Arial,sans-serif;letter-spacing:.35em;color:#a8842c}
.pdf-doc[data-model=klasik] .pdf-cover-author{font-size:1.18em;color:#174c38;margin-top:3mm}
.pdf-doc[data-model=klasik] .pdf-cover-event{font-size:.85em;color:#5b6f63;margin-top:2mm}
.pdf-doc[data-model=klasik] .pdf-cover-bottom{color:#f4e8c9;padding:0;font:500 .92em/1.55 Georgia,serif;letter-spacing:.01em}
.pdf-doc[data-model=klasik] .pdf-cover-site{color:#dbb877;font-weight:700}
.pdf-doc[data-model=klasik] .pdf-toc{background:#eef5ef;border-left:4px solid #14532d;border-radius:8px;padding:13pt 16pt;margin:0 0 1.4em}
.pdf-doc[data-model=klasik] .pdf-toc h2{color:#14532d;border-bottom:0;padding-bottom:0;margin:0 0 .5em;font-size:1.28em}
.pdf-doc[data-model=klasik] .pdf-toc ol,.pdf-doc[data-model=klasik] .pdf-toc ul{list-style:none!important;padding:0;margin:0}
.pdf-doc[data-model=klasik] .pdf-toc li::marker{content:none}
.pdf-doc[data-model=klasik] .pdf-toc li{border-bottom:1px dotted #b9c9bc;padding:.38em 0;margin:0}
.pdf-doc[data-model=klasik] .pdf-toc li li{border-bottom:0;padding:.2em 0 .2em 1em;font-size:.92em}
.pdf-doc[data-model=klasik] .pdf-body h2,.pdf-doc[data-model=klasik] .pdf-section-title{color:#14532d;font-size:1.34em;border-bottom:1.4px solid #c9a45c;padding-bottom:.32em}
.pdf-doc[data-model=klasik] .pdf-body h3{color:#14532d;font-size:1.16em}
.pdf-doc[data-model=klasik] .pdf-arabic{font-size:1.34em}
.pdf-doc .pdf-body{direction:ltr}
.pdf-doc .pdf-body .pdf-latin{direction:ltr;unicode-bidi:isolate;font-family:var(--pdf-font)}
.pdf-doc .pdf-body :is(p,li,dd,dt,td,th,blockquote).pdf-latin{text-align:${c.align};text-align-last:auto}
.pdf-doc .pdf-body :is(p,li,dd,dt,td,th,blockquote).pdf-arabic{direction:rtl;unicode-bidi:isolate;font-family:var(--pdf-arabic);font-size:1.32em;line-height:1.85;text-align:${c.align==='justify'?'justify':'right'};text-align-last:right;font-style:normal;hyphens:none;letter-spacing:normal;word-spacing:normal}
.pdf-doc .pdf-body .pdf-quote.pdf-latin{font-style:normal;border-inline-start-width:3px}

.pdf-doc[data-model=klasik] blockquote,.pdf-doc[data-model=klasik] .pdf-quote{background:#fbf7ea;border:1px solid #e3d5ae;border-inline-start:4px solid #14532d;border-radius:7px;padding:.8em 1em;font-style:italic}
.pdf-doc[data-model=klasik] .pdf-quote .pdf-arabic,.pdf-doc[data-model=klasik] blockquote .pdf-arabic{font-style:normal}
.pdf-doc[data-model=klasik] .pdf-classic-related{background:#fdfaf0;border:1.5px solid #d9c6a2;border-radius:8px;padding:1em 1.1em;border-inline-start:1.5px solid #d9c6a2}
.pdf-doc[data-model=klasik] .pdf-classic-related h3{color:#14532d;font-size:1.12em;margin:0 0 .45em}
.pdf-doc[data-model=klasik] .pdf-classic-related ul{list-style:none;padding:0;margin:0}
.pdf-doc[data-model=klasik] .pdf-classic-related li{border-bottom:1px dotted #d9c6a2;padding:.4em 0;margin:0}
.pdf-doc[data-model=klasik] .pdf-classic-related li::before{content:'◆ ';color:#c9a45c;font-size:.68em}
.pdf-doc[data-model=klasik] .pdf-classic-related a{color:#26332b;text-decoration:none}
.pdf-doc[data-model=klasik] .pdf-classic-share{border-radius:12px;padding:1.15em 1.3em;margin-bottom:.7em;box-shadow:inset 0 0 0 1px rgba(219,184,119,.55)}
.pdf-doc[data-model=klasik] .pdf-classic-share .pdf-classic-hadith{text-align:center;text-align-last:center;margin:0 auto .3em;font-size:1.55em}
.pdf-doc[data-model=klasik] .pdf-classic-translation{font-family:Georgia,serif;font-style:italic;text-align:center}
.pdf-doc[data-model=klasik] .pdf-classic-share .pdf-classic-invitation{color:#e8cf8f;letter-spacing:.01em}
.pdf-doc[data-model=klasik] .pdf-classic-sourcebox{margin-top:0}
.pdf-doc[data-model=klasik] .pdf-classic-sourcerow{display:flex;gap:5mm;align-items:center;text-align:left;border-top:0;margin-top:0;padding-top:0}
.pdf-doc[data-model=klasik] .pdf-classic-sourcerow .pdf-qr{width:24mm;max-width:24mm;background:#fff;padding:2mm;border-radius:4px;margin:0;flex:none}
.pdf-doc[data-model=klasik] .pdf-classic-sourcetitle{color:#dbb877;font:700 .82em Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 .35em;text-align:left}
.pdf-doc[data-model=klasik] .pdf-classic-sourceinfo a{color:#fff9e7;overflow-wrap:anywhere;text-decoration:none;font-weight:600}
.pdf-doc[data-model=klasik] .pdf-classic-sourceinfo .pdf-classic-links{justify-content:flex-start;margin-top:.6em}
.pdf-doc[data-model=klasik] .pdf-classic-sourceinfo .pdf-classic-links a{border:1.4px solid #dbb877;border-radius:999px;color:#fff9e7;background:transparent;text-decoration:none}
.pdf-doc .pdf-classic-share{border-radius:12px;padding:1.15em 1.3em;margin-bottom:.7em;background:var(--pdf-close-bg);border:3px double var(--pdf-close-border);color:var(--pdf-close-text);box-shadow:inset 0 0 0 1px var(--pdf-close-border)}
.pdf-doc .pdf-classic-share p{color:var(--pdf-close-text)}
.pdf-doc .pdf-classic-share .pdf-classic-hadith{text-align:center;text-align-last:center;margin:0 auto .3em;font-size:1.55em;color:var(--pdf-close-text)}
.pdf-doc .pdf-classic-translation{font-family:Georgia,serif;font-style:italic;text-align:center}
.pdf-doc .pdf-classic-share .pdf-classic-invitation{color:var(--pdf-close-soft);letter-spacing:.01em;border-top:1px solid var(--pdf-close-border)}
.pdf-doc .pdf-classic-sourcebox{margin-top:0}
.pdf-doc .pdf-classic-sourcerow{display:flex;gap:5mm;align-items:center;text-align:left}
.pdf-doc .pdf-classic-sourcerow .pdf-qr{width:24mm;max-width:24mm;background:#fff;padding:2mm;border-radius:4px;margin:0;flex:none}
.pdf-doc .pdf-classic-sourceinfo{min-width:0}
.pdf-doc .pdf-classic-sourcetitle{color:var(--pdf-close-accent);font:700 .82em Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 .35em;text-align:left}
.pdf-doc .pdf-classic-sourceinfo a{color:var(--pdf-close-text);overflow-wrap:anywhere;text-decoration:none;font-weight:600}
.pdf-doc .pdf-classic-sourceinfo .pdf-classic-links{justify-content:flex-start;margin-top:.6em}
.pdf-doc .pdf-classic-sourceinfo .pdf-classic-links a{border:1.4px solid var(--pdf-close-accent);border-radius:999px;color:var(--pdf-close-text);background:transparent;text-decoration:none;padding:.25em .65em}
.pdf-doc[data-model=klasik] .pdf-toc+section{border-top:0;margin-top:0}
.pdf-doc .pdf-source{text-align:center;overflow-wrap:anywhere}
.pdf-doc .pdf-toc li{text-align:start}.pdf-doc .pdf-toc h2{border-bottom:1px solid var(--pdf-ink);padding-bottom:.3em}.pdf-doc .pdf-toc+section{margin-top:1.6em;border-top:2px solid var(--pdf-ink);padding-top:1em}
.pdf-doc [contenteditable=true]{outline:1px dashed #b4c8b8;padding:4px;cursor:text}.pdf-doc [contenteditable=true]:focus{outline:2px solid #628c73}
 ${print?`@page{size:${fitPaper?'auto':width+'mm '+height+'mm'};margin:${top}mm ${right}mm ${bottom}mm ${left}mm;${pageHeader}${pageFoot}${pageNum}}${fullCover?`@page mi-cover{size:${width}mm ${height}mm;margin:0;@top-left{content:none}@top-center{content:none}@top-right{content:none}@bottom-left{content:none}@bottom-center{content:none}@bottom-right{content:none}}`:''}@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}.pdf-print-toolbar{display:none!important}.pdf-doc{font-size:${c.fontSize}pt!important}.pdf-doc{display:block!important;position:relative!important;margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;box-shadow:none!important;width:auto!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}.pdf-doc .pdf-pagebreak{margin:0}.pdf-doc .pdf-cover{margin:0;min-height:${Math.max(58,height-top-bottom-8)}mm;break-inside:avoid}.pdf-doc .pdf-toc{margin-bottom:0;break-inside:auto!important;break-after:auto!important;page-break-after:auto!important}.pdf-doc .pdf-content,.pdf-doc .pdf-section,.pdf-doc .pdf-body{display:block!important;overflow:visible!important;break-inside:auto!important;page-break-inside:auto!important;max-height:none!important;height:auto!important}.pdf-doc .pdf-section:not(.pdf-pagebreak),.pdf-doc .pdf-body{break-before:auto!important;page-break-before:auto!important}.pdf-doc .pdf-body div,.pdf-doc .pdf-body section,.pdf-doc .pdf-body p,.pdf-doc .pdf-body ul,.pdf-doc .pdf-body ol{break-inside:auto;page-break-inside:auto}.pdf-doc .pdf-body{font-size:inherit!important}.pdf-doc .pdf-body p:not(.pdf-arabic):not([lang=ar]):not([dir=rtl]),.pdf-doc .pdf-body li:not(.pdf-arabic):not([lang=ar]):not([dir=rtl]){font-size:inherit!important;line-height:inherit!important}.pdf-doc .pdf-screen-brand{display:none}${classic?` .pdf-doc[data-model=klasik] .pdf-cover{page:mi-cover;margin:0!important;min-height:0!important;height:${height-0.2}mm!important;max-height:none!important;width:${width+0.4}mm!important;max-width:none!important;margin-left:-0.2mm!important;break-inside:avoid;break-after:page;page-break-after:always}.pdf-doc[data-model=klasik] .pdf-content{position:static!important}`:''}}@media screen{body{margin:0;background:#e1e8e2;padding:16px;font-family:system-ui}.pdf-doc[data-model=klasik] .pdf-cover{margin:-${top}mm -${right}mm 1.5em -${left}mm;min-height:${height-0.8}mm}.pdf-print-toolbar{position:sticky;top:0;z-index:10;background:#f5f7f5;border:1px solid #bdcec0;padding:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 auto 13px;max-width:${width}mm}.pdf-print-toolbar button{padding:10px 16px;border:0;border-radius:7px;background:#15533d;color:white;font:600 15px system-ui;cursor:pointer}.pdf-doc{width:${width}mm;max-width:100%;min-height:${height}mm;margin:auto;padding:${top}mm ${right}mm ${bottom}mm ${left}mm;box-shadow:0 3px 20px #0002}}`:`.pdf-doc{box-sizing:border-box;width:${width}mm;max-width:100%;padding:${top}mm ${right}mm ${bottom}mm ${left}mm;min-height:${height}mm}.pdf-doc .pdf-pagebreak{border-top:1px dashed #aebeb3;margin:1.3em 0;padding-top:.7em}.pdf-doc .pdf-cover,.pdf-doc .pdf-toc{margin-bottom:2em}.pdf-doc .pdf-cover{min-height:${Math.max(65,height-top-bottom-6)}mm}.pdf-doc[data-model=klasik] .pdf-cover{margin:-${top}mm -${right}mm 1.5em -${left}mm;min-height:${height-0.8}mm}.pdf-doc .pdf-preview-footer{padding-top:1em;border-top:1px solid #ced9cf}`}


.pdf-doc .pdf-cv-art{display:flex;align-items:center;justify-content:center;position:relative;margin:.05em auto;width:min(75%,${Math.min(72,width*.46)}mm);height:${Math.min(38,height*.135)}mm;flex:none;--art-outfit:var(--cv-accent);--art-edge:var(--cv-ink);--art-skin:#b98364;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.pdf-doc .pdf-cover-variant[data-title-length=verylong] .pdf-cv-art{height:${Math.min(28,height*.10)}mm}
.pdf-doc .pdf-cv-art *{box-sizing:border-box}
.pdf-doc .pdf-cv-art[data-tone=dark]{--art-outfit:#273238}
.pdf-doc .pdf-cv-art[data-tone=ivory]{--art-outfit:#e7dcc9}
.pdf-doc .pdf-cv-art[data-tone=green]{--art-outfit:#527962}
.pdf-doc .pdf-cv-art[data-tone=navy]{--art-outfit:#365379}
.pdf-doc .pdf-cv-art[data-tone=rose]{--art-outfit:#874c59}
.pdf-doc .pdf-cv-art[data-tone=sand]{--art-outfit:#b08b65}
.pdf-doc .pdf-cv-art[data-skin=light]{--art-skin:#e3b99c}
.pdf-doc .pdf-cv-art[data-skin=deep]{--art-skin:#79503b}
.pdf-doc .pdf-art-person,.pdf-doc .pdf-art-object{position:relative;height:100%;aspect-ratio:1.05;max-width:100%;isolation:isolate}
.pdf-doc .pdf-art-person>span,.pdf-doc .pdf-art-object>span{position:absolute;display:block}
.pdf-doc .pdf-art-person .art-body{background:var(--art-outfit);top:47%;left:12%;width:76%;height:53%;border-radius:44% 44% 9% 9%;border:1px solid var(--art-edge);z-index:1}
.pdf-doc .pdf-art-person .art-neck{background:var(--art-skin);top:38%;left:43%;width:14%;height:20%;z-index:2;border-radius:0 0 40% 40%}
.pdf-doc .pdf-art-person .art-face{background:var(--art-skin);top:8%;left:32%;width:36%;height:43%;border-radius:46% 46% 44% 44%;z-index:3;box-shadow:inset 0 0 0 .6px #0002}
.pdf-doc .pdf-art-person .art-hair{background:#2c2725;top:3%;left:29%;width:42%;height:22%;border-radius:50% 50% 15% 15%;z-index:4}
.pdf-doc .pdf-art-person[data-hair=side] .art-hair{border-radius:75% 25% 30% 15%;transform:rotate(-9deg)}
.pdf-doc .pdf-art-person[data-hair=curly] .art-hair{height:30%;border-radius:38% 52% 35% 40%;box-shadow:3px 0 #2c2725,-3px 0 #2c2725,0 -3px #2c2725}
.pdf-doc .pdf-art-person[data-hair=long] .art-hair{height:45%;left:27%;width:46%;border-radius:45% 45% 28% 28%;z-index:2}
.pdf-doc .pdf-art-person[data-hair=shaved] .art-hair{display:none}
.pdf-doc .pdf-art-person .art-hat{display:none;top:1%;left:27%;width:46%;height:20%;border-radius:40% 40% 8% 8%;z-index:5;border:1px solid #1d2325}
.pdf-doc .pdf-art-person[data-hat=songkok] .art-hat{display:block;background:#22252a;border-radius:10% 10% 3% 3%}
.pdf-doc .pdf-art-person[data-hat=kopiah] .art-hat{display:block;background:#f1f0df;border-color:#a3a291;border-radius:50% 50% 4% 4%}
.pdf-doc .pdf-art-person[data-hat=turban] .art-hat{display:block;background:repeating-linear-gradient(160deg,#e9dec9 0 5px,#bdb6a5 5px 6px);border-radius:50%;height:24%;top:0}
.pdf-doc .pdf-art-person:not([data-hat=none]) .art-hair{display:none}
.pdf-doc .pdf-art-person .art-collar{top:52%;left:43%;width:14%;height:14%;z-index:3;border:1px solid var(--art-edge);border-radius:0 0 50% 50%;border-top:0}
.pdf-doc .pdf-art-person .art-shirtline{top:65%;left:49.6%;height:32%;width:1px;background:var(--art-edge);opacity:.6;z-index:2}
.pdf-doc .pdf-art-person[data-outfit=casual] .art-collar{transform:rotate(45deg);border-radius:0;width:12%;height:10%}
.pdf-doc .pdf-art-person[data-outfit=thobe] .art-body{left:8%;width:84%;border-radius:28% 28% 0 0}
.pdf-doc .pdf-art-person[data-age=child]{height:91%;align-self:flex-end;aspect-ratio:.94}
.pdf-doc .pdf-art-person[data-age=child] .art-face{width:43%;height:47%;left:28.5%;top:6%}
.pdf-doc .pdf-art-person[data-age=child] .art-body{top:49%;left:18%;width:64%;height:51%}
.pdf-doc .pdf-art-person[data-age=child] .art-hair{width:49%;left:25.5%}
.pdf-doc .pdf-art-person[data-age=child] .art-hat{width:51%;left:24.5%}
.pdf-doc .pdf-art-person .art-scarf-back{background:var(--art-outfit);top:2%;left:22%;width:56%;height:69%;border-radius:48% 48% 25% 25%;border:1px solid var(--art-edge);z-index:2}
.pdf-doc .pdf-art-person .art-scarf-front{background:var(--art-outfit);top:48%;left:12%;width:76%;height:44%;border-radius:15% 15% 50% 50%;border-bottom:1px solid var(--art-edge);z-index:4}
.pdf-doc .pdf-art-person[data-hijab=pashmina] .art-scarf-front{left:25%;width:64%;height:49%;border-radius:8% 40% 10% 40%;transform:rotate(10deg)}
.pdf-doc .pdf-art-person[data-hijab=khimar] .art-scarf-front{top:44%;left:4%;width:92%;height:56%;border-radius:12% 12% 55% 55%}
.pdf-doc .pdf-art-person[data-hijab=jilbab] .art-scarf-front{top:41%;left:0;width:100%;height:59%;border-radius:25% 25% 5% 5%}
.pdf-doc .pdf-art-person[data-gender=female] .art-face{top:9%;height:42%;left:33%;width:34%}
.pdf-doc .pdf-art-person .art-veil{background:var(--art-outfit);display:none;top:30%;left:32%;width:36%;height:25%;border-radius:0 0 46% 46%;z-index:5;border-bottom:1px solid var(--art-edge)}
.pdf-doc .pdf-art-person[data-niqab=single] .art-veil,.pdf-doc .pdf-art-person[data-niqab=double] .art-veil,.pdf-doc .pdf-art-person[data-niqab=long] .art-veil,.pdf-doc .pdf-art-person[data-niqab=full] .art-veil{display:block}
.pdf-doc .pdf-art-person[data-niqab=double] .art-veil{height:38%;left:29%;width:42%;border-bottom:3px double var(--art-edge)}
.pdf-doc .pdf-art-person[data-niqab=long] .art-veil{left:26%;width:48%;height:61%;border-radius:0 0 35% 35%}
.pdf-doc .pdf-art-person[data-niqab=full] .art-veil{top:8%;height:79%;left:28%;width:44%;border-radius:45% 45% 30% 30%}
.pdf-doc .pdf-art-object{aspect-ratio:1.35}
.pdf-doc .pdf-art-object>.art-a,.pdf-doc .pdf-art-object>.art-b,.pdf-doc .pdf-art-object>.art-c,.pdf-doc .pdf-art-object>.art-d,.pdf-doc .pdf-art-object>.art-e{background:var(--art-outfit);border:1px solid var(--art-edge)}
.pdf-doc .pdf-art-object[data-object=bookopen] .art-a,.pdf-doc .pdf-art-object[data-object=bookopen] .art-b{top:20%;width:43%;height:66%;background:repeating-linear-gradient(0deg,#f8efdc 0 7px,#cabfa8 7px 8px);border:2px solid var(--art-outfit);border-radius:8% 15% 8% 8%}
.pdf-doc .pdf-art-object[data-object=bookopen] .art-a{left:7%;transform:skewY(8deg)}
.pdf-doc .pdf-art-object[data-object=bookopen] .art-b{left:50%;transform:skewY(-8deg)}
.pdf-doc .pdf-art-object[data-object=bookopen] .art-c{left:49%;top:22%;width:2%;height:64%}
.pdf-doc .pdf-art-object[data-object=book] .art-a{left:29%;width:48%;height:88%;top:6%;border-radius:5% 7% 7% 4%;border:3px double var(--art-edge);transform:rotate(-8deg)}
.pdf-doc .pdf-art-object[data-object=book] .art-b{left:43%;top:30%;width:21%;height:31%;border:2px double var(--art-edge);transform:rotate(-8deg)}
.pdf-doc .pdf-art-object[data-object=book] .art-c{left:54%;top:78%;width:7%;height:20%;background:#dbb877;transform:rotate(-8deg)}
.pdf-doc .pdf-art-object[data-object=stack] .art-a,.pdf-doc .pdf-art-object[data-object=stack] .art-b,.pdf-doc .pdf-art-object[data-object=stack] .art-c{left:14%;width:75%;height:23%;border-radius:4px;background:linear-gradient(0deg,var(--art-outfit) 0 15%,#f4ead6 15% 83%,var(--art-outfit) 83%)}
.pdf-doc .pdf-art-object[data-object=stack] .art-a{top:16%;transform:rotate(-6deg)}
.pdf-doc .pdf-art-object[data-object=stack] .art-b{top:40%;left:8%;transform:rotate(3deg)}
.pdf-doc .pdf-art-object[data-object=stack] .art-c{top:65%}
.pdf-doc .pdf-art-object[data-object=mosque] .art-a{top:51%;left:21%;width:58%;height:43%;border-radius:2px}
.pdf-doc .pdf-art-object[data-object=mosque] .art-b{top:18%;left:28%;width:44%;height:42%;border-radius:50% 50% 0 0}
.pdf-doc .pdf-art-object[data-object=mosque] .art-c,.pdf-doc .pdf-art-object[data-object=mosque] .art-d{top:9%;height:85%;width:11%;border-radius:60% 60% 0 0}
.pdf-doc .pdf-art-object[data-object=mosque] .art-c{left:5%}
.pdf-doc .pdf-art-object[data-object=mosque] .art-d{right:5%}
.pdf-doc .pdf-art-object[data-object=mosque] .art-e{bottom:6%;left:44%;width:12%;height:24%;border-radius:50% 50% 0 0;background:var(--cv-bg)}
.pdf-doc .pdf-art-object[data-object=lantern] .art-a{top:30%;left:29%;width:42%;height:54%;background:#efca7d;border:3px double var(--art-outfit);border-radius:8%}
.pdf-doc .pdf-art-object[data-object=lantern] .art-b{top:4%;left:42%;width:16%;height:25%;border:2px solid var(--art-outfit);background:transparent;border-radius:50%}
.pdf-doc .pdf-art-object[data-object=lantern] .art-c{top:21%;left:23%;width:54%;height:12%;border-radius:60% 60% 0 0}
.pdf-doc .pdf-art-object[data-object=lantern] .art-d{top:82%;left:25%;width:50%;height:9%;border-radius:0 0 30% 30%}
.pdf-doc .pdf-art-object[data-object=pen] .art-a{left:19%;top:8%;width:53%;height:83%;background:repeating-linear-gradient(0deg,#f7efdd 0 8px,#cebea0 8px 9px);border-radius:4px;transform:rotate(-8deg)}
.pdf-doc .pdf-art-object[data-object=pen] .art-b{top:8%;left:66%;width:8%;height:80%;transform:rotate(29deg);border-radius:30% 30% 60% 60%}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-a,.pdf-doc .pdf-art-object[data-object=hourglass] .art-b{left:30%;width:40%;height:43%;background:#d2b37a;border:2px solid var(--art-outfit)}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-a{top:9%;border-radius:4% 4% 50% 50%;clip-path:polygon(0 0,100% 0,55% 100%,45% 100%)}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-b{top:48%;border-radius:50% 50% 4% 4%;clip-path:polygon(45% 0,55% 0,100% 100%,0 100%)}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-c,.pdf-doc .pdf-art-object[data-object=hourglass] .art-d{left:24%;width:52%;height:6%}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-c{top:6%}
.pdf-doc .pdf-art-object[data-object=hourglass] .art-d{bottom:6%}
.pdf-doc .pdf-art-object[data-object=leaf] .art-a{left:48%;top:12%;width:4%;height:83%;background:var(--art-outfit);border:0;transform:rotate(-9deg)}
.pdf-doc .pdf-art-object[data-object=leaf] .art-b,.pdf-doc .pdf-art-object[data-object=leaf] .art-c,.pdf-doc .pdf-art-object[data-object=leaf] .art-d,.pdf-doc .pdf-art-object[data-object=leaf] .art-e{width:37%;height:29%;border-radius:80% 5% 80% 5%;background:var(--art-outfit)}
.pdf-doc .pdf-art-object[data-object=leaf] .art-b{top:9%;left:48%;transform:rotate(-15deg)}
.pdf-doc .pdf-art-object[data-object=leaf] .art-c{top:31%;left:15%;transform:rotate(65deg)}
.pdf-doc .pdf-art-object[data-object=leaf] .art-d{top:48%;left:49%;transform:rotate(-12deg)}
.pdf-doc .pdf-art-object[data-object=leaf] .art-e{top:67%;left:13%;transform:rotate(65deg)}
.pdf-doc .pdf-art-object>span:not([style]){pointer-events:none}


.pdf-doc .pdf-cover.pdf-cover-variant{isolation:isolate;position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:space-between;gap:${Math.min(width,height)*.02}mm;box-sizing:border-box;width:${width}mm;max-width:none;height:${height-.5}mm;min-height:0;max-height:none;margin:-${top}mm -${right}mm 1.5em -${left}mm;padding:${Math.min(width,height)*.1}mm;border:0;outline:none;border-radius:0;overflow:hidden;background:var(--cv-bg);color:var(--cv-ink);text-align:center;text-align-last:auto;font:400 ${Math.min(13,Math.min(width,height)*.066)}pt/1.4 Arial,sans-serif;print-color-adjust:exact;-webkit-print-color-adjust:exact;${c.mono?'filter:grayscale(1);':''};--cv-font:Georgia,serif;--cv-size:${Math.min(47,Math.min(width,height)*.225)*(c.coverTitleScale==='tiny'?.64:c.coverTitleScale==='small'?.81:c.coverTitleScale==='large'?1.19:c.coverTitleScale==='giant'?1.37:1)}pt}
.pdf-doc .pdf-cover.pdf-cover-variant::before,.pdf-doc .pdf-cover.pdf-cover-variant::after{content:'';position:absolute;pointer-events:none;z-index:-1;display:none}
.pdf-doc .pdf-cover-variant .cv-top,.pdf-doc .pdf-cover-variant .cv-main,.pdf-doc .pdf-cover-variant .cv-foot{min-width:0;position:relative;z-index:1;text-align:inherit;max-width:100%}
.pdf-doc .pdf-cover-variant .cv-top{font:700 .84em/1.3 Arial,sans-serif;letter-spacing:.075em;overflow-wrap:anywhere}
.pdf-doc .pdf-cover-variant .pdf-cv-logo{width:34%;height:auto;max-height:${Math.min(14,height*.08)}mm;object-fit:contain;display:block;margin:0 0 .65em;background:#fff;padding:3px 5px;border-radius:4px}
.pdf-doc .pdf-cover-variant.co-center .pdf-cv-logo{margin-left:auto;margin-right:auto}
.pdf-doc .pdf-cover-variant .cv-main{margin:auto 0;display:flex;flex-direction:column;align-items:center;gap:.6em;min-width:0}
.pdf-doc .pdf-cover-variant .cv-category{max-width:100%;font:700 .76em/1.2 Arial,sans-serif;letter-spacing:.10em;text-transform:uppercase;color:inherit}
.pdf-doc .pdf-cover-variant .cv-title{font-weight:700;font-family:var(--cv-font);font-size:var(--cv-size);font-style:normal;line-height:1.12;color:inherit;margin:0;padding:0;border:0;background:none;letter-spacing:-.02em;text-align:inherit;text-align-last:auto;text-wrap:balance;overflow-wrap:anywhere;max-width:100%}
.pdf-doc .pdf-cover-variant[data-title-length=medium]{--cv-size:${Math.min(36,Math.min(width,height)*.173)*(c.coverTitleScale==='tiny'?.68:c.coverTitleScale==='small'?.83:c.coverTitleScale==='large'?1.14:c.coverTitleScale==='giant'?1.25:1)}pt}
.pdf-doc .pdf-cover-variant[data-title-length=long]{--cv-size:${Math.min(29,Math.min(width,height)*.138)*(c.coverTitleScale==='tiny'?.74:c.coverTitleScale==='small'?.87:c.coverTitleScale==='large'?1.09:c.coverTitleScale==='giant'?1.15:1)}pt}
.pdf-doc .pdf-cover-variant[data-title-length=verylong]{--cv-size:${Math.min(22,Math.min(width,height)*.108)*(c.coverTitleScale==='tiny'?.8:c.coverTitleScale==='small'?.9:c.coverTitleScale==='large'?1.04:c.coverTitleScale==='giant'?1.08:1)}pt}
.pdf-doc .pdf-cover-variant .cv-title:lang(ar),.pdf-doc .pdf-cover-variant .cv-title[dir=rtl]{font-family:var(--pdf-arabic);line-height:1.45;letter-spacing:0}
.pdf-doc .pdf-cover-variant .cv-rule{display:block;width:40%;height:2px;background:var(--cv-accent);margin:.22em auto}
.pdf-doc .pdf-cover-variant .cv-author{font:700 1em/1.35 Arial,sans-serif;overflow-wrap:anywhere;color:inherit}
.pdf-doc .pdf-cover-variant .cv-event{font:.78em/1.35 Arial,sans-serif;overflow-wrap:anywhere;color:inherit}
.pdf-doc .pdf-cover-variant .cv-foot{font:500 .73em/1.45 Arial,sans-serif;letter-spacing:.03em;overflow-wrap:anywhere}
.pdf-doc .pdf-cover-variant .pdf-cv-art{margin:.15em auto;height:${Math.min(34,height*.115)}mm}
.pdf-doc .pdf-cover-variant[data-title-length=long] .pdf-cv-art,.pdf-doc .pdf-cover-variant[data-title-length=verylong] .pdf-cv-art{height:${Math.min(23,height*.085)}mm}
.pdf-doc .pdf-cover-variant .cv-photo{position:absolute;inset:0;z-index:-2;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;margin:0!important;padding:0!important;border:0}
.pdf-doc .pdf-cover-variant .cv-photo-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#101c28b3 0%,#1422349c 36%,#101923d9 100%);pointer-events:none}

.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"]{background-image:radial-gradient(ellipse at 50% 10%,#28745a 0%,transparent 45%),repeating-linear-gradient(45deg,#ffffff08 0 1px,transparent 1px 22px),repeating-linear-gradient(-45deg,#ffffff08 0 1px,transparent 1px 22px),linear-gradient(155deg,#164a39,#082b21);--cv-font:Georgia, 'Times New Roman', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"]::before{display:block;inset:4%;border:4px double #d6ac60;border-radius:48% 48% 0 0 / 15% 15% 0 0;box-shadow:inset 0 0 0 3px #ffffff12;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"]::after{display:block;left:43%;top:9%;width:14%;aspect-ratio:1;transform:rotate(45deg);border:2px solid #d6ac6090;border-radius:8%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"] .cv-main{background-color:#fbf1d9;color:#163d2e;border-radius:48% 48% 1% 1% / 16% 16% 1% 1%;padding:9% 7% 7%;box-shadow:0 0 0 2px #d6ac60,0 0 0 5px #174a35,0 0 0 7px #d6ac6088;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"] .cv-title{color:#163d2e;font-weight:700;letter-spacing:-.025em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"] .cv-rule{background:#ae813b;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="emerald"] .cv-category{color:#915c2b;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"]{background-image:radial-gradient(ellipse at center,#fffaf0 0%,#f4e7cd 65%,#dac199 100%),repeating-linear-gradient(0deg,transparent 0 8px,#a37b3410 8px 9px);--cv-font:'Palatino Linotype', 'Book Antiqua', Georgia, serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"]::before{display:block;inset:3.5%;border:5px double #ad8350;outline:1px solid #ad835055;outline-offset:3px;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"]::after{display:block;inset:6%;border:1px solid #ad835077;border-radius:25% 25% 0 0 / 9% 9% 0 0;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"] .cv-main{padding:5% 2%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"] .cv-title{font-weight:700;letter-spacing:-.028em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ivory"] .cv-rule{height:3px;background:linear-gradient(90deg,transparent,#9d733f,transparent);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"]{background-image:linear-gradient(140deg,#173858 0 49%,#102741 49% 100%);text-align:left;--cv-font:Arial, Helvetica, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"]::before{display:block;inset:auto -18% -17% 20%;height:61%;transform:rotate(-23deg);border-radius:14%;background:linear-gradient(135deg,#57b0bd,#2b536f 40%,#102741);opacity:.8;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"]::after{display:block;top:0;right:0;width:36%;height:7%;background:linear-gradient(90deg,#6fd2df,#98aadb);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"] .cv-main{align-items:flex-start;padding:2% 26% 2% 0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"] .cv-title{font-weight:900;letter-spacing:-.035em;line-height:1.06;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"] .cv-rule{width:22%;margin-left:0;height:4px;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="navy"] .cv-category{color:#afe5ed;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"]{background-image:radial-gradient(ellipse at 45% 42%,#303036,#101317 68%),linear-gradient(135deg,#151a20,#443b30);--cv-font:Georgia, 'Palatino Linotype', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"]::before{display:block;inset:0;background:repeating-linear-gradient(115deg,transparent 0 32px,#cfad6410 32px 33px,transparent 33px 54px);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"]::after{display:block;left:8%;top:8%;right:8%;bottom:8%;border:1px solid #d3aa5c;border-top-width:4px;border-bottom-width:4px;box-shadow:0 0 30px #d3aa5c16;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"] .cv-main{padding:6% 4%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"] .cv-title{font-weight:700;letter-spacing:.005em;color:#f8e7bc;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="onyx"] .cv-rule{height:3px;background:linear-gradient(90deg,transparent,#d3aa5c,transparent);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"]{background-image:radial-gradient(circle at 76% 18%,#fff2c5 0 9%,transparent 9.4%),linear-gradient(180deg,#f2e0b8,#e6bd83 56%,#d3a16c 100%);--cv-font:Georgia, 'Times New Roman', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"]::before{display:block;inset:auto -18% -12% -12%;height:47%;border-radius:60% 49% 0 0;transform:rotate(-8deg);background:linear-gradient(145deg,#cc9762,#a46b3d);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"]::after{display:block;inset:auto -20% -16% -12%;height:34%;border-radius:64% 50% 0 0;transform:rotate(8deg);background:linear-gradient(20deg,#ba814e,#e4b77f);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"] .cv-main{background:#ffefd7de;padding:6% 5%;border-left:3px solid #a2643b;text-align:left;align-items:flex-start;margin-bottom:18%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"] .cv-title{font-weight:700;letter-spacing:-.03em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sand"] .cv-rule{margin-left:0;width:26%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"]{background-image:linear-gradient(90deg,#321323 0 9%,#ab694f 9% 10%,#652a3a 10% 100%),radial-gradient(ellipse at 80% 15%,#a25158,transparent 60%);--cv-font:'Palatino Linotype', Georgia, serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"]::before{display:block;inset:4% 4% 4% 13%;border:1px solid #e8b67c;border-left:3px double #e8b67c;box-shadow:inset 0 0 0 4px #e8b67c13;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"]::after{display:block;top:13%;right:9%;height:14%;width:14%;border:2px solid #e8b67c80;transform:rotate(45deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"] .cv-main{padding:6% 0 6% 7%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"] .cv-title{font-weight:700;letter-spacing:.005em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="burgundy"] .cv-rule{width:40%;height:3px;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"]{background-image:linear-gradient(150deg,#f8f5e8,#d8e5d2);text-align:left;--cv-font:Georgia, 'Palatino Linotype', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"]::before{display:block;inset:-8% -18% auto auto;width:70%;height:48%;border-radius:30% 70% 70% 30%;background:radial-gradient(ellipse at 20% 80%,#587d65 0 13%,transparent 14%),radial-gradient(ellipse at 47% 60%,#8cab8b 0 16%,transparent 17%),radial-gradient(ellipse at 78% 41%,#a1b99b 0 18%,transparent 19%),#c4d7bc;transform:rotate(14deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"]::after{display:block;inset:auto auto -12% -22%;width:72%;height:33%;border-radius:65% 35% 0 0;background:linear-gradient(140deg,#b7c9a7,#94b292);transform:rotate(-16deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"] .cv-main{align-items:flex-start;padding:6% 0 6% 0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"] .cv-title{font-weight:700;letter-spacing:-.035em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="sage"] .cv-rule{margin-left:0;width:24%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"]{background-image:linear-gradient(155deg,#11717a 0 43%,#06444b 43% 100%);text-align:left;--cv-font:Arial, Helvetica, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"]::before{display:block;top:-10%;right:-20%;width:70%;aspect-ratio:1;background:#f3ae53;transform:rotate(22deg);border-radius:18%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"]::after{display:block;bottom:-10%;left:-18%;height:28%;width:78%;transform:rotate(-18deg);background:#1c8794;border-radius:20%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"] .cv-main{align-items:flex-start;padding:5% 5% 5% 0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"] .cv-title{font-weight:900;letter-spacing:-.055em;line-height:1;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"] .cv-rule{height:5px;margin-left:0;width:25%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="teal"] .cv-category{background:#ffc66a;color:#123d43;padding:.35em .55em;border-radius:2px;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"]{background-image:radial-gradient(ellipse at 78% 10%,#6655a9,#303d79 45%,#1c2451 100%),repeating-linear-gradient(45deg,transparent 0 20px,#ffffff0d 20px 21px);--cv-font:Arial, Helvetica, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"]::before{display:block;left:-30%;top:38%;width:145%;aspect-ratio:1;border-radius:50%;border:15px solid #c2b3f52b;box-shadow:0 0 0 28px #c2b3f515,0 0 0 58px #c2b3f513;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"]::after{display:block;top:-10%;right:-16%;width:55%;aspect-ratio:1;border:2px solid #d9c8ffc0;border-radius:20%;transform:rotate(40deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"] .cv-main{background:#202750b8;padding:7% 5%;border-radius:5%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"] .cv-title{font-weight:800;letter-spacing:-.022em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="indigo"] .cv-rule{width:27%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"]{background-image:linear-gradient(90deg,#edece6 0 5%,#f8f7f2 5% 100%);text-align:left;--cv-font:Arial, Helvetica, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"]::before{display:block;top:0;right:0;width:25%;height:21%;background:#d84f34;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"]::after{display:block;left:6%;right:6%;bottom:14%;height:2px;background:#17252d;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"] .cv-main{align-items:flex-start;padding:5% 0;border-top:4px solid #17252d;margin-bottom:14%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"] .cv-title{font-weight:900;letter-spacing:-.055em;line-height:1.02;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"] .cv-rule{height:5px;width:18%;margin-left:0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="editorial"] .cv-category{color:#b9402a;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"]{background-image:linear-gradient(155deg,#b84c38,#8e3b31);text-align:left;--cv-font:Georgia, 'Book Antiqua', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"]::before{display:block;right:-15%;bottom:0;width:82%;height:56%;background:#f2c68b;border-radius:54% 0 0 0;transform:rotate(8deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"]::after{display:block;right:6%;bottom:6%;width:25%;aspect-ratio:1;transform:rotate(-18deg);border:1px solid #9d4536;border-radius:50%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"] .cv-main{align-items:flex-start;margin-bottom:30%;padding:4% 2%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"] .cv-title{font-weight:700;letter-spacing:-.04em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"] .cv-rule{margin-left:0;width:25%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="terra"] .cv-foot{color:#512e24;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"]{background-image:linear-gradient(180deg,#181818 0 65%,#f3f1ea 65% 100%);text-align:left;--cv-font:Arial Black, Arial, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"]::before{display:block;right:0;top:0;width:15%;height:58%;background:repeating-linear-gradient(0deg,#fff0 0 7px,#fff3 7px 8px);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"]::after{display:block;right:7%;bottom:9%;width:25%;aspect-ratio:1;border:2px solid #181818;border-radius:50%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"] .cv-main{align-items:flex-start;margin-bottom:30%;padding:4% 7% 4% 0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"] .cv-title{font-weight:900;letter-spacing:-.07em;line-height:.99;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"] .cv-rule{width:18%;height:5px;margin-left:0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="mono"] .cv-foot{color:#181818;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"]{background-image:radial-gradient(ellipse at 15% 5%,#d2519a88,transparent 50%),radial-gradient(ellipse at 90% 72%,#1db7ba90,transparent 63%),linear-gradient(145deg,#20194e,#35349d 60%,#133a57);--cv-font:Arial, Helvetica, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"]::before{display:block;left:-20%;top:28%;width:105%;height:24%;border-radius:50%;transform:rotate(-33deg);background:linear-gradient(90deg,#94ffe960,#b6adff40,#f6acf160);box-shadow:0 0 36px #99ffe93c;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"]::after{display:block;right:-35%;bottom:-9%;width:90%;aspect-ratio:1;border:2px solid #dcfafa60;border-radius:50%;box-shadow:0 0 0 14px #cffafa12,0 0 0 26px #cffafa0c;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"] .cv-main{padding:6% 4%;background:#1b22594d;border:1px solid #ffffff30;border-radius:8px;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"] .cv-title{font-weight:900;letter-spacing:-.035em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="aurora"] .cv-rule{height:3px;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"]{background-image:repeating-conic-gradient(from 45deg,#ffffff0a 0 25%,#00000012 0 50%),linear-gradient(160deg,#1b6368,#123e4b);background-size:28px 28px,auto;--cv-font:Georgia, 'Times New Roman', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"]::before{display:block;inset:3.5%;border:4px double #ce9c54;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"]::after{display:block;top:0;left:0;right:0;height:7%;background:repeating-linear-gradient(135deg,#d3a455 0 4px,#164b57 4px 9px,#9f7044 9px 12px);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"] .cv-main{background:#f4e5c8;color:#173e44;padding:9% 6%;border:2px solid #d3a455;box-shadow:6px 6px 0 #0c333c;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"] .cv-title{color:#173e44;font-weight:700;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="nusantara"] .cv-rule{background:#a87c38;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"]{background-image:linear-gradient(90deg,#20384a 0 12%,#ba9255 12% 13%,#f6edd9 13% 100%);text-align:left;--cv-font:'Times New Roman', Georgia, serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"]::before{display:block;inset:5% 7% 5% 17%;border:1px solid #b2854980;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"]::after{display:block;right:14%;bottom:10%;width:24%;aspect-ratio:1;border:2px double #b28549;transform:rotate(45deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"] .cv-main{align-items:flex-start;padding:4% 0 4% 13%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"] .cv-title{font-weight:700;letter-spacing:-.035em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"] .cv-rule{width:24%;margin-left:0;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"] .cv-top{padding-left:13%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="pustaka"] .cv-foot{padding-left:13%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"]{background-image:linear-gradient(155deg,#f2f2e7 0%,#c8e6df 45%,#75bac6 100%);--cv-font:Georgia, 'Palatino Linotype', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"]::before{display:block;inset:auto -20% -18% -20%;height:50%;border-radius:50% 55% 0 0;background:linear-gradient(130deg,#237e96,#14516a);transform:rotate(-10deg);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"]::after{display:block;inset:auto -20% -10% -20%;height:28%;border-radius:50% 55% 0 0;transform:rotate(10deg);background:#17576e;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"] .cv-main{margin-bottom:20%;padding:6% 3%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"] .cv-title{font-weight:700;letter-spacing:-.04em;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"] .cv-rule{width:26%;background:#28798a;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ocean"] .cv-foot{color:#f5fbff;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"]{background-image:radial-gradient(circle at 9% 15%,#f2b75c 0 11%,transparent 11.2%),radial-gradient(circle at 93% 13%,#83c6bc 0 12%,transparent 12.3%),radial-gradient(circle at 10% 90%,#9ecce1 0 17%,transparent 17.3%),radial-gradient(circle at 97% 90%,#f1a68b 0 17%,transparent 17.3%),#fff3d3;--cv-font:'Trebuchet MS', Arial, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"]::before{display:block;top:10%;right:14%;width:12%;aspect-ratio:1;border:2px dashed #db633c;border-radius:50%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"]::after{display:block;bottom:8%;left:17%;width:10%;aspect-ratio:1;background:#f4c35c;transform:rotate(22deg);border-radius:16%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"] .cv-main{background:#fffff0cf;padding:6% 5%;border-radius:12%;border:2px solid #e6af61;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"] .cv-title{font-weight:900;letter-spacing:-.045em;line-height:1.12;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"] .cv-rule{height:4px;width:33%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="ceria"] .cv-category{color:#a5452e;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"]{background-image:radial-gradient(circle at 88% 14%,#e0c6eb 0 13%,transparent 13.3%),linear-gradient(145deg,#f8f1f4,#e0d9ee 62%,#d5c9e8);text-align:left;--cv-font:Georgia, 'Palatino Linotype', serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"]::before{display:block;inset:7% 6% 7% 15%;border:1px solid #8a71b888;border-radius:50% 50% 0 0 / 18% 18% 0 0;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"]::after{display:block;bottom:0;right:0;width:50%;height:29%;background:#b49ed64d;border-radius:100% 0 0 0;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"] .cv-main{align-items:flex-start;padding:7% 3% 7% 10%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"] .cv-title{font-weight:700;letter-spacing:-.04em;font-style:italic;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="lavender"] .cv-rule{margin-left:0;width:24%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"]{background-image:linear-gradient(180deg,#b83a2d 0 22%,#f3ebdc 22% 100%);text-align:left;--cv-font:Arial Black, Arial, sans-serif;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"]::before{display:block;inset:auto 0 0 auto;width:52%;height:28%;background:#222220;clip-path:polygon(12% 0,100% 0,100% 100%,0 100%);}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"]::after{display:block;left:6%;top:26%;width:24%;height:5px;background:#b83a2d;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"] .cv-main{align-items:flex-start;padding:4% 0;margin-top:15%;margin-bottom:21%;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"] .cv-title{font-weight:900;letter-spacing:-.065em;line-height:1.02;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"] .cv-rule{margin-left:0;width:20%;height:5px;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"] .cv-top{color:#fff5e7;}.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style="magazine"] .cv-foot{color:#211e1c;max-width:46%;}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=plain]{background:var(--cv-bg)!important}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=gradient]{background:radial-gradient(ellipse at 82% 15%,var(--cv-accent),transparent 46%),linear-gradient(155deg,var(--cv-bg),color-mix(in srgb,var(--cv-bg),#111 25%))!important}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=geo]{background:repeating-linear-gradient(45deg,#ffffff16 0 1px,transparent 1px 22px),repeating-linear-gradient(-45deg,#ffffff16 0 1px,transparent 1px 22px),var(--cv-bg)!important}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=paper]{background:radial-gradient(ellipse at 50% 45%,#fff9ed,#e4d3b1)!important;color:#352c23;--cv-ink:#352c23;--cv-accent:#976f45}
.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper])::before,.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper])::after{display:none}
.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper]) .cv-main{background:transparent;box-shadow:none;border:0;color:inherit}
.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper]) .cv-title,.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper]) .cv-top,.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper]) .cv-foot,.pdf-doc .pdf-cover.pdf-cover-variant:is([data-cover-bg=plain],[data-cover-bg=gradient],[data-cover-bg=geo],[data-cover-bg=paper]) .cv-category{color:inherit;background:transparent}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=gradient] .cv-main{background:color-mix(in srgb,var(--cv-bg) 89%,transparent);padding:5%}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true]{background:var(--cv-bg)!important;color:#fff7ed;--cv-ink:#fff7ed;--cv-accent:#eed397}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true]::before,.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true]::after{display:none}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-main{background:#1721319c;border:1px solid #fff4;border-radius:4px;padding:6% 5%;box-shadow:none}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-title,.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-top,.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-foot,.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-category{color:#fff7ed;background:transparent;text-shadow:0 1px 5px #172131}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=serif] .cv-title{font-family:Georgia,'Times New Roman',serif;font-weight:700;font-style:normal;letter-spacing:-.025em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=modern] .cv-title{font-family:Arial,Helvetica,sans-serif;font-weight:700;font-style:normal;letter-spacing:-.025em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=bold] .cv-title{font-family:'Arial Black',Arial,sans-serif;font-weight:900;font-style:normal;letter-spacing:-.04em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=elegant] .cv-title{font-family:'Palatino Linotype','Book Antiqua',Georgia,serif;font-weight:700;font-style:italic;letter-spacing:-.018em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=arabic] .cv-title,.pdf-doc .pdf-cover.pdf-cover-variant .cv-title:lang(ar),.pdf-doc .pdf-cover.pdf-cover-variant .cv-title[dir=rtl]{font-family:var(--pdf-arabic);font-style:normal;line-height:1.45;letter-spacing:0}
.pdf-doc .pdf-cover.pdf-cover-variant[data-title-length=long] .cv-main,.pdf-doc .pdf-cover.pdf-cover-variant[data-title-length=verylong] .cv-main{gap:.42em;padding-top:3%;padding-bottom:3%;margin-top:auto;margin-bottom:auto}
.pdf-doc .pdf-cover.pdf-cover-variant[data-title-length=verylong] .cv-top,.pdf-doc .pdf-cover.pdf-cover-variant[data-title-length=verylong] .cv-foot{font-size:.65em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-title-length=verylong] .pdf-cv-logo{max-height:10mm}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style=magazine] .cv-foot{max-width:100%;color:inherit;background:rgba(255,255,255,.88);padding:.3em .5em;align-self:flex-start}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style=magazine][data-cover-photo=true] .cv-foot{color:#fff7ed;background:transparent}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style=emerald] .cv-main{--cv-ink:#163d2e}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-style=nusantara] .cv-main{--cv-ink:#173e44}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-photo=true] .cv-main{--cv-ink:#fff7ed}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=paper] .cv-main{--cv-ink:#352c23}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-bg=paper] .cv-foot{color:#352c23;background:none}



.pdf-doc .pdf-cover.pdf-cover-variant[data-scene-tone]{background:var(--cv-bg)!important;text-align:center;color:var(--cv-ink)}
.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-scene-photo{position:absolute;width:${Math.max(width,height*2/3)*3}mm!important;height:${Math.max(width,height*2/3)*4.5}mm!important;left:calc(${(width-Math.max(width,height*2/3))/2}mm - var(--cv-col)*${Math.max(width,height*2/3)}mm);top:calc(${(height-Math.max(width,height*2/3)*1.5)/2}mm - var(--cv-row)*${Math.max(width,height*2/3)*1.5}mm);object-fit:fill;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;z-index:-3;pointer-events:none}
.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-scene-shade{position:absolute;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(180deg,#fef2df38 0%,transparent 36%,#f7e8cf38 100%);print-color-adjust:exact}
.pdf-doc .pdf-cover-variant[data-scene-tone=dark] .cv-scene-shade{background:linear-gradient(180deg,#07111bb0 0%,transparent 32%,#07111ba3 100%)}
.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-main{background:#fff8e7df;color:var(--cv-ink);padding:6% 5%;border-radius:4px;box-shadow:0 4px 20px #0002;gap:.6em;align-items:center}
.pdf-doc .pdf-cover-variant[data-scene-tone=dark] .cv-main{background:#101b23ad;border:1.5px solid #fce2ab77;color:var(--cv-ink)}
.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-title{font-family:var(--cv-font);font-weight:700;color:inherit;letter-spacing:-.02em;text-align:center;line-height:1.14}
.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-top,.pdf-doc .pdf-cover-variant[data-scene-tone] .cv-foot{align-self:center;max-width:100%;text-align:center}
.pdf-doc .pdf-cover-variant[data-scene-tone] .pdf-cv-logo{margin-left:auto;margin-right:auto}
.pdf-doc .pdf-cover-variant[data-scene-tone=light] .cv-top,.pdf-doc .pdf-cover-variant[data-scene-tone=light] .cv-foot{background:#fff8e8e3;padding:.45em .7em;border-radius:3px;color:var(--cv-ink)}
.pdf-doc .pdf-cover-variant[data-scene-tone=dark] .cv-top,.pdf-doc .pdf-cover-variant[data-scene-tone=dark] .cv-foot{text-shadow:0 1px 6px #000,0 1px 5px #000;color:var(--cv-ink)}
.pdf-doc .pdf-cover-variant[data-scene-layout=floral] .cv-main{background:#fff9efc9;box-shadow:none;border-radius:4px;padding:5% 3%}
.pdf-doc .pdf-cover-variant[data-scene-layout=floral] .cv-title{font-weight:700;font-style:italic;color:var(--cv-ink)}
.pdf-doc .pdf-cover-variant[data-scene-layout=luxury] .cv-main{background:#121c24ac;border:2px solid var(--cv-accent);box-shadow:0 0 0 3px #0005}
.pdf-doc .pdf-cover-variant[data-scene-layout=luxury] .cv-title{letter-spacing:.003em;font-weight:700}
.pdf-doc .pdf-cover-variant[data-scene-layout=interior] .cv-main{background:#fff8e8e3;align-items:flex-start;text-align:left;border:1px solid #ffffff8c;box-shadow:0 4px 18px #0002}
.pdf-doc .pdf-cover-variant[data-scene-layout=interior] .cv-title{text-align:left}
.pdf-doc .pdf-cover-variant[data-scene-layout=interior] .cv-rule{margin-left:0;width:24%}
.pdf-doc .pdf-cover-variant[data-scene-layout=urban] .cv-main{background:#10212fbb;align-items:flex-start;text-align:left;border-left:4px solid var(--cv-accent);border-radius:0}
.pdf-doc .pdf-cover-variant[data-scene-layout=urban] .cv-title{font-weight:900;letter-spacing:-.045em;text-align:left}
.pdf-doc .pdf-cover-variant[data-scene-layout=urban] .cv-rule{margin-left:0;width:28%}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=condensed] .cv-title{font-family:Impact,'Arial Narrow','Arial Black',Arial,sans-serif;font-weight:700;font-style:normal;letter-spacing:.005em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=slab] .cv-title{font-family:Rockwell,'Roboto Slab','Bookman Old Style',Georgia,serif;font-weight:700;font-style:normal;letter-spacing:-.035em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=humanist] .cv-title{font-family:'Trebuchet MS',Verdana,Arial,sans-serif;font-weight:700;font-style:normal;letter-spacing:-.04em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=script] .cv-title{font-family:'Segoe Script','Palatino Linotype',Georgia,serif;font-weight:650;font-style:italic;letter-spacing:-.01em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-typeface=mono] .cv-title{font-family:'Courier New',Courier,monospace;font-weight:700;font-style:normal;letter-spacing:-.045em}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=plain] .cv-title{background:transparent!important;border:0!important;box-shadow:none!important;text-shadow:none!important;-webkit-text-stroke:0!important}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=card] .cv-title{padding:.26em .30em;color:#3b3027;background:#fff1d5;border:1.5px solid #c79e62;border-radius:5px;box-shadow:0 3px 8px #0002}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=ribbon] .cv-title{padding:.22em .24em;color:#fffdf2;background:#173c33;border-radius:2px;border-top:3px solid #d7b46b;border-bottom:3px solid #d7b46b}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=highlight] .cv-title{padding:.2em .24em;background:#efd083;color:#382b1b;box-shadow:5px 5px 0 #0002;border-radius:3px}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=outline] .cv-title{color:#fff9e9;-webkit-text-stroke:.8px #152b30;text-shadow:1px 2px 3px #14262caa}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=shadow] .cv-title{text-shadow:0 2px 3px #152a3255,0 4px 8px #152a3255}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=gold] .cv-title{color:#f2d38a;background:#192c31;padding:.2em .28em;border:1px solid #d9b969;box-shadow:0 3px 8px #0003}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=underline] .cv-title{padding-bottom:.14em;border-bottom:4px solid var(--cv-accent)}
.pdf-doc .pdf-cover.pdf-cover-variant[data-cover-title-effect=underline] .cv-rule{display:none}
.pdf-doc .pdf-cover.pdf-cover-variant .cv-title:lang(ar),.pdf-doc .pdf-cover.pdf-cover-variant .cv-title[dir=rtl]{font-family:var(--pdf-arabic);font-style:normal;line-height:1.45;letter-spacing:0}
.pdf-doc .pdf-cover-variant[data-scene-tone][data-title-length=long] .cv-main,.pdf-doc .pdf-cover-variant[data-scene-tone][data-title-length=verylong] .cv-main{padding-top:3%;padding-bottom:3%;gap:.36em}

${print?`@media print{.pdf-doc .pdf-cover.pdf-cover-variant{page:mi-cover;margin:0!important;width:${width}mm!important;height:${height-.5}mm!important;max-width:none!important;min-height:0!important;max-height:none!important;break-inside:avoid;break-after:page;page-break-after:always}.pdf-doc .pdf-content{position:static!important}}`:''}

 `;
}
/* nama penulis artikel situs tidak dicantumkan pada isi yang sudah disunting pengguna */
function penulisPdf(){const a=get('author').trim();return a&&!ID.resmi()&&docs.some(d=>d.id&&String(d.author||'').trim()===a)?'':a}
function addHeadingContainer(n,title){const h=el('h1',title,'pdf-heading');h.dir='auto';n.append(h);const meta=[penulisPdf(),get('event').trim()].filter(Boolean).join(' · ');if(meta)n.append(el('p',meta,'pdf-meta'))}


function makeCoverArt(c){
 if(!c.artKind||c.artKind==='none')return null;
 const art=el('div',undefined,'pdf-cv-art');art.dataset.tone=c.artColor||'auto';art.dataset.skin=c.artSkin||'medium';art.setAttribute('role','img');
 if(c.artKind==='object'){const o=el('div',undefined,'pdf-art-object');o.dataset.object=c.artObject||'bookopen';const counts={bookopen:3,book:3,stack:3,mosque:5,lantern:4,pen:2,hourglass:4,leaf:5};const n=counts[o.dataset.object]||3;for(let i=0;i<n;i++)o.append(el('span',undefined,'art-'+'abcde'[i]));art.append(o);art.setAttribute('aria-label','Ilustrasi benda: '+($('artObject').selectedOptions[0]?.textContent||'benda'));return art}
 const p=el('div',undefined,'pdf-art-person');p.dataset.gender=c.artGender||'male';p.dataset.age=c.artAge||'adult';p.dataset.hair=c.artHair||'short';p.dataset.hat=c.artHat||'none';p.dataset.outfit=c.artOutfit||'koko';p.dataset.hijab=c.artHijab||'simple';p.dataset.niqab=c.artNiqab||'none';
 const pieces=p.dataset.gender==='female'?['body','neck','scarf-back','face','scarf-front','veil']:['body','neck','face','hair','hat','collar','shirtline'];pieces.forEach(x=>p.append(el('span',undefined,'art-'+x)));art.append(p);art.setAttribute('aria-label','Karakter '+(p.dataset.gender==='female'?'perempuan berjilbab':'laki-laki')+' '+(p.dataset.age==='child'?'anak-anak':'dewasa')+' tanpa detail wajah');return art;
}

function firstInlineCoverImage(){const d=docs[0];if(!d)return '';const t=document.createElement('template');t.innerHTML=d.html||'';const img=t.content.querySelector('img[data-pdf-src],img[src]');return img?safeURL(img.getAttribute('data-pdf-src')||img.getAttribute('src'),d.url||site,true):''}
function selectedCoverImage(){if(get('coverBg')==='custom')return coverLocalImage;if(get('coverBg')==='article'){const d=docs[0];return (d?.coverMediaId?coverMediaCache.get(d.coverMediaId):'')||firstInlineCoverImage()}return ''}
async function prepareCoverPhoto(){
 if(!get('cover')||get('coverBg')!=='article')return;
 const d=docs[0],id=d?.coverMediaId;if(!id||coverMediaCache.has(id))return;
 if(coverMediaPending.has(id))return coverMediaPending.get(id);
 const task=(async()=>{try{const m=await fetchJSON(site+'/wp-json/wp/v2/media/'+id+'?_fields=source_url,media_details');const sizes=m.media_details?.sizes||{};const url=sizes.large?.source_url||sizes.medium_large?.source_url||m.source_url;coverMediaCache.set(id,safeURL(url,site,true))}catch{coverMediaCache.set(id,'')}finally{coverMediaPending.delete(id);if(get('coverBg')==='article'&&docs[0]===d)schedule()}})();coverMediaPending.set(id,task);return task;
}
function activateManualCover(){set('cover',true);touched.add('cover');if(get('coverStyle')==='auto'){set('coverStyle','pustaka');touched.add('coverStyle')}}
function updateCoverBackgroundUI(){
 const bg=get('coverBg'),note=$('cover-photo-note');$('cover-upload').hidden=bg!=='custom';note.hidden=!['custom','article'].includes(bg);
 if(bg==='custom')note.textContent=coverLocalImage?'Latar: '+coverLocalName+' · hanya tersimpan selama halaman terbuka.':'Pilih gambar dari perangkat. Jika belum dipilih, desain asli tetap tampil.';
 if(bg==='article'){const d=docs[0];note.textContent=selectedCoverImage()?'Gambar artikel dipakai sebagai latar dengan lapisan agar teks jelas.':d?.coverMediaId&&!coverMediaCache.has(d.coverMediaId)?'Menyiapkan gambar unggulan…':'Gambar belum tersedia; desain asli tetap tampil.';prepareCoverPhoto()}
}
function loadLocalCoverImage(file){
 const seq=++coverLocalSeq;if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){const n=$('cover-photo-note');n.hidden=false;n.textContent='Gunakan JPG, PNG, atau WebP maksimal 5 MB.';return}
 const reader=new FileReader();reader.onload=()=>{if(seq!==coverLocalSeq)return;const value=String(reader.result||'');if(!/^data:image\/(jpeg|png|webp);base64,/i.test(value))return;coverLocalImage=value;coverLocalName=file.name.slice(0,100);set('coverBg','custom');touched.add('coverBg');activateManualCover();render()};reader.onerror=()=>{$('cover-photo-note').textContent='Gambar belum dapat dibaca. Pilih berkas lain.'};reader.readAsDataURL(file);
}

function makeVariantCover(cv,c){
 const d=coverDesigns.find(x=>x[0]===c.coverStyle);if(!d)return false;
 const [id,name,bg,ink,accent,style]=d;cv.classList.add('pdf-cover-variant','pdf-cv-'+style);cv.dataset.coverStyle=id;cv.dataset.coverBg=c.coverBg||'design';cv.dataset.coverTypeface=c.coverTypeface||'auto';cv.dataset.coverTitleEffect=c.coverTitleEffect||'auto';cv.style.setProperty('--cv-bg',bg);cv.style.setProperty('--cv-ink',ink);cv.style.setProperty('--cv-accent',accent);
 if(['emerald','ivory','onyx','burgundy','indigo','aurora','nusantara','ocean','ceria'].includes(id))cv.classList.add('co-center');
 const title=documentTitle();cv.dataset.titleLength=title.length>170?'verylong':title.length>95?'long':title.length>55?'medium':'normal';
 const scenario=coverScenes[id];if(scenario&&c.coverBg==='design'){cv.dataset.sceneTone=scenario.tone;cv.dataset.sceneLayout=scenario.layout;cv.style.setProperty('--cv-font',scenario.font);cv.style.setProperty('--cv-col',String(scenario.col));cv.style.setProperty('--cv-row',String(scenario.row));const sceneImg=el('img',undefined,'cv-scene-photo');sceneImg.src=scenario.url;sceneImg.alt='';sceneImg.setAttribute('aria-hidden','true');cv.append(sceneImg,el('div',undefined,'cv-scene-shade'))}
 const picture=selectedCoverImage();if(picture){cv.dataset.coverPhoto='true';const img=el('img',undefined,'cv-photo');img.src=picture;img.alt='';img.setAttribute('aria-hidden','true');cv.append(img,el('div',undefined,'cv-photo-shade'))}
 const top=el('div',undefined,'pdf-cv-top cv-top'),main=el('div',undefined,'pdf-cv-main cv-main'),foot=el('div',undefined,'pdf-cv-foot cv-foot');
 const showLogo=idLogoTampil(c);
 if(showLogo){top.append(idLogo('pdf-cv-logo'))}
 if(c.brand&&c.brand!==ID.kaki&&(!showLogo||c.brand!=='Markaz Inayah · markazinayah.com'))top.append(el('div',c.brand));
 const category=docs.length===1?docs[0].category:'';if(category)main.append(el('div',category,'pdf-cv-category cv-category'));
 const art=makeCoverArt(c);if(art)main.append(art);
 const h=el('h1',title,'pdf-cv-title cv-title');h.dir='auto';if(/^[\s\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]+$/.test(title))h.lang='ar';main.append(h,el('span',undefined,'pdf-cv-rule cv-rule'));
 const author=penulisPdf(),event=get('event').trim();if(author)main.append(el('div',author,'pdf-cv-author cv-author'));if(event)main.append(el('div',event,'pdf-cv-event cv-event'));
 const date=docs.length===1?docs[0].date:'';if(date)foot.append(el('div',date));if(ID.kaki&&(c.brand||ID.kaki!==ID.ASLI))foot.append(el('div',ID.kaki));cv.append(top,main,foot);return true;
}
function fitCoverTitle(doc,c){
 const cv=doc.querySelector('.pdf-cover'),t=cv?cv.querySelector('.cv-title,.pdf-heading'):null;if(!t)return;t.textContent=t.textContent.replace(/ (?=[\uFDFA\uFDFB])/g,'\u00a0');
 let host;try{const ps=dims[c.size]||dims.A4;host=el('div');host.setAttribute('aria-hidden','true');host.style.cssText='position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none;width:'+Math.max(ps[0],ps[1])*1.5+'mm';
 const sh=host.attachShadow({mode:'open'}),st=el('style'),shell=doc.cloneNode(false),copy=cv.cloneNode(true);st.textContent=styles(c,false);copy.querySelectorAll('img').forEach(x=>x.remove());shell.append(copy);sh.append(st,shell);document.body.append(host);
 const h=copy.querySelector('.cv-title,.pdf-heading');h.style.cssText+=';width:100%;overflow-wrap:normal;word-break:normal;hyphens:none';
 const base=parseFloat(getComputedStyle(h).fontSize);let size=base;const need=()=>{const w=h.style.width;h.style.width='1px';const n=h.scrollWidth;h.style.width=w;return n};
 for(let i=0;i<6;i++){if(need()<=h.clientWidth*.97)break;size=Math.max(base*.4,size*h.clientWidth*.965/need());h.style.fontSize=size+'px'}
 if(size<base)t.style.fontSize=(size*.75).toFixed(2)+'pt';
 }catch{}finally{if(host)host.remove()}
}
/* logo dan tulisan bawah pilihan pengunjung */
function cssTeks(t){return String(t||'').replace(/[\u0000-\u001f]/g,' ').replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/</g,'\\3c ')}
function idLogoTampil(c){if(ID.logo==='tanpa')return false;if(ID.logo==='sendiri')return !!ID.gb;return c.images&&docs.every(x=>x.id&&x.html===x.original)&&get('author')===(docs.length===1?docs[0].author:'')}
function idLogo(kelas){const i=el('img',undefined,kelas);if(ID.logo==='sendiri'&&ID.gb){i.src=ID.gb;i.alt='Logo';i.style.cssText='width:auto;height:auto;max-width:'+(ID.r>3?62:42)+'%;max-height:'+(kelas==='pdf-cv-logo'?18:24)+'mm;object-fit:contain'}else{i.src=site+'/wp-content/uploads/2026/12/logo-markazinayah-1120.webp';i.alt='Markaz Inayah'}return i}
function idBrand(paksa){if(ID.bawaan()&&!paksa)return;set('brand',ID.tulisan===ID.ASLI?(ID.logo==='markaz'?'Markaz Inayah · markazinayah.com':'markazinayah.com'):ID.tulisan);touched.add('brand')}
function createDocument(c,print=false){
 const doc=el('div',undefined,'pdf-doc');doc.dataset.model=model;
 if(c.watermark){doc.append(el('div',c.mark||'Markaz Inayah','pdf-watermark'))}
 const content=el('div',undefined,'pdf-content');doc.append(content);
 if(c.cover){const cv=el('div',undefined,'pdf-cover'),ct=el('div',undefined,'pdf-cover-top'),cm=el('div',undefined,'pdf-cover-main'),cb=el('div',undefined,'pdf-cover-bottom');
 if(makeVariantCover(cv,c)){}else if(model==='klasik'){const l=documentTitle().length;cv.dataset.titleLength=l>170?'verylong':l>90?'long':'normal';const decor=el('div',undefined,'pdf-cover-decor');decor.innerHTML='<svg viewBox="0 0 210 297" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="miMotif" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 0.5 L11.5 6 L6 11.5 L0.5 6 Z M3.1 3.1 H8.9 V8.9 H3.1 Z M6 3.1 L8.9 6 L6 8.9 L3.1 6 Z" fill="none" stroke="#c9a45c" stroke-opacity="0.30" stroke-width="0.24"/><circle cx="0" cy="0" r="1.55" fill="none" stroke="#c9a45c" stroke-opacity="0.30" stroke-width="0.24"/><circle cx="12" cy="0" r="1.55" fill="none" stroke="#c9a45c" stroke-opacity="0.30" stroke-width="0.24"/><circle cx="0" cy="12" r="1.55" fill="none" stroke="#c9a45c" stroke-opacity="0.30" stroke-width="0.24"/><circle cx="12" cy="12" r="1.55" fill="none" stroke="#c9a45c" stroke-opacity="0.30" stroke-width="0.24"/></pattern></defs><rect x="0" y="0" width="210" height="297" fill="url(#miMotif)"/><rect x="9.5" y="9.8" width="191" height="277.4" fill="none" stroke="#c9a45c" stroke-width="0.95"/><rect x="12.4" y="12.6" width="185.2" height="271.8" fill="none" stroke="#c9a45c" stroke-width="0.38"/><g fill="#14532d" stroke="#c9a45c" stroke-width="0.75"><polygon points="9.5,5.9 13.4,9.8 9.5,13.7 5.6,9.8"/><polygon points="200.5,5.9 204.4,9.8 200.5,13.7 196.6,9.8"/><polygon points="9.5,283.3 13.4,287.2 9.5,291.1 5.6,287.2"/><polygon points="200.5,283.3 204.4,287.2 200.5,291.1 196.6,287.2"/></g><g fill="#c9a45c"><polygon points="9.5,8.3 11,9.8 9.5,11.3 8,9.8"/><polygon points="200.5,8.3 202,9.8 200.5,11.3 199,9.8"/><polygon points="9.5,285.7 11,287.2 9.5,288.7 8,287.2"/><polygon points="200.5,285.7 202,287.2 200.5,288.7 199,287.2"/></g></svg>';cv.append(decor);const arch=el('div',undefined,'pdf-cover-arch');const shape=el('div',undefined,'pdf-arch-shape');shape.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 0.5 C53 4.5 62 8.5 72 14.5 C82.5 20.5 92 26 92 34 L92 99.5 L8 99.5 L8 34 C8 26 17.5 20.5 28 14.5 C38 8.5 47 4.5 50 0.5 Z" fill="#fffdf6" stroke="#0d3d27" stroke-width="1.5"/><path d="M50 0.5 C53 4.5 62 8.5 72 14.5 C82.5 20.5 92 26 92 34 L92 99.5 L8 99.5 L8 34 C8 26 17.5 20.5 28 14.5 C38 8.5 47 4.5 50 0.5 Z" fill="none" stroke="#c9a45c" stroke-width="0.62"/><path d="M50 3.2 C52.6 6.6 61 10.4 70.4 16 C79.8 21.6 89.3 27 89.3 34.4 L89.3 96.8 L10.7 96.8 L10.7 34.4 C10.7 27 20.2 21.6 29.6 16 C39 10.4 47.4 6.6 50 3.2 Z" fill="none" stroke="#c9a45c" stroke-width="0.3"/></svg>';arch.append(shape);const orn=el('div',undefined,'pdf-cover-orn');orn.innerHTML='<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#b98a2f" stroke-width="1.7"><rect x="9.5" y="9.5" width="21" height="21"/><rect x="9.5" y="9.5" width="21" height="21" transform="rotate(45 20 20)"/></g><circle cx="20" cy="20" r="4.6" fill="#14532d"/></svg>';arch.append(orn);if(idLogoTampil(c))arch.append(idLogo('pdf-cover-logo'));const cat=docs.length===1?docs[0].category:'';if(cat)arch.append(el('div',cat,'pdf-cover-cat'));const h=el('h1',documentTitle(),'pdf-heading');h.dir='auto';arch.append(h);const rule=el('div',undefined,'pdf-cover-rule');rule.append(el('span',undefined,'pdf-rule-dot'),el('span'),el('span',undefined,'pdf-rule-dot'));arch.append(rule);const author=penulisPdf();if(author)arch.append(el('div','PENULIS','pdf-cover-authorlabel'),el('div',author,'pdf-cover-author'));const ev=get('event').trim();if(ev)arch.append(el('div',ev,'pdf-cover-event'));cv.append(arch);const cd=docs.length===1?docs[0].date:'';if(cd)cb.append(el('div',cd));if(ID.kaki)cb.append(el('div',ID.kaki===ID.ASLI?'www.markazinayah.com':ID.kaki,'pdf-cover-site'));cv.append(cb)}
 else{cv.append(ct,cm,cb);if(idLogoTampil(c))ct.append(idLogo('pdf-cover-logo'));if(c.brand)ct.append(el('p',c.brand,'pdf-brand'));addHeadingContainer(cm,documentTitle());const cd=docs.length===1?docs[0].date:'';if(cd)cb.textContent=cd}
 content.append(cv)}
 else{const names={berita:'BERITA & WAWASAN',majalah:'MAJALAH',masjid:'BULETIN MASJID',buletin:'BULETIN DAKWAH',jurnal:'JURNAL',faedah:'FAEDAH & RENUNGAN',panduan:'PANDUAN PRAKTIS',laporan:'LAPORAN'};
 if(names[model]){const e=el('div',undefined,'pdf-edition'),part=el('div');part.append(el('div',names[model].replace('&','&'),'pdf-edition-name'));if(c.header&&c.brand)part.append(el('div',c.brand));e.append(part);if(docs.length===1&&docs[0].date&&model!=='faedah')e.append(el('div',docs[0].date,'pdf-edition-date'));content.append(e)}
 else if(c.header&&c.brand)content.append(el('p',c.brand,'pdf-brand pdf-screen-brand'));addHeadingContainer(content,documentTitle());content.append(el('hr',undefined,'pdf-divider'))}
 const hasTOC=c.toc&&(docs.length>1||docs.some(d=>{const t=document.createElement('template');t.innerHTML=d.html;return [...t.content.querySelectorAll('h2,h3')].some(h=>h.textContent.trim())}));if(hasTOC){const toc=el('div',undefined,'pdf-toc');toc.append(el('h2','Daftar Isi'));const ul=el(docs.length===1?'ul':'ol');docs.forEach((d,i)=>{const temp=document.createElement('template');temp.innerHTML=d.html;const hs=[...temp.content.querySelectorAll('h2,h3')].filter(h=>h.textContent.trim());if(docs.length===1&&hs.length){const numbered=hs.some(h=>/^\d+[.)]/.test(h.textContent.trim()));hs.forEach((h,j)=>{const t=h.textContent.trim(),item=el('li'),l=el('a',numbered?t:(j+1)+'. '+t);l.href='#pdf-bab-'+i+'-h-'+j;item.append(l);ul.append(item)});return}const li=el('li'),a=el('a',d.title);a.href='#pdf-bab-'+i;li.append(a);ul.append(li);if(hs.length){const nested=el('ul');hs.forEach((h,j)=>{const item=el('li'),l=el('a',h.textContent.trim());l.href='#pdf-bab-'+i+'-h-'+j;item.append(l);nested.append(item)});li.append(nested)}});toc.append(ul);content.append(toc)}
 docs.forEach((d,i)=>{const sec=el('section',undefined,'pdf-section');sec.id='pdf-bab-'+i;if(i&&c.breaks)sec.classList.add('pdf-pagebreak');if(docs.length>1){const h=el('h2',d.title,'pdf-section-title');h.dir='auto';sec.append(h)}
 if(d.id&&(d.html!==d.original||docs.length===1&&(get('title')!==d.title||get('author')!==(d.author||''))))sec.append(el('p','Versi suntingan pengguna','pdf-meta'));if(d.author&&docs.length>1&&(!d.id||ID.resmi()))sec.append(el('p',d.author,'pdf-meta'));
 const b=el('div',undefined,'pdf-body');b.dataset.index=String(i);b.innerHTML=d.html;normalizePdfText(b);for(const box of b.querySelectorAll('blockquote,.pdf-quote'))if(box.textContent.trim().length<420)box.classList.add('pdf-quote-short');b.querySelectorAll('table').forEach(t=>{const cols=Math.max(0,...[...t.rows].map(r=>r.cells.length));if(cols>=3)t.classList.add('pdf-wide-table')});
 if(d.id&&!editing){
 const name=docs.length>1||!ID.resmi()?d.author:get('author'),normalize=x=>String(x||'').toLowerCase().normalize('NFKC').replace(/[\s.,:;\-\u200b\u200e\u200f]+/g,'');
 const first=[...b.querySelectorAll('p,div')].find(n=>n.textContent.trim()&&!n.querySelector('p,div,section,ul,ol,table,blockquote,h1,h2,h3,h4,h5,h6'));
 if(first&&name&&!first.querySelector('img,sup')&&b.textContent.trimStart().startsWith(first.textContent.trim())&&/^(oleh|penulis)\b/i.test(first.textContent.trim())&&normalize(first.textContent.trim().replace(/^(oleh|penulis)\b/i,''))===normalize(name))first.remove();
 }
 if(['berita','majalah','faedah'].includes(model)){const lead=[...b.querySelectorAll('p')].find(n=>n.textContent.trim().length>100&&!n.classList.contains('pdf-arabic')&&!n.closest('blockquote,li,td'));if(lead)lead.classList.add('pdf-lead')}
 [...b.querySelectorAll('h2,h3')].filter(h=>h.textContent.trim()).forEach((h,j)=>h.id='pdf-bab-'+i+'-h-'+j);
 b.querySelectorAll('img').forEach(n=>{const u=n.getAttribute('data-pdf-src');if(c.images&&u)n.src=u;else if(editing&&!print)n.hidden=true;else n.remove()});
 if(editing&&!print){b.contentEditable='true';b.setAttribute('role','textbox');b.setAttribute('aria-label','Sunting isi '+d.title);b.addEventListener('focus',()=>selectedEditable=b);b.addEventListener('input',()=>{docs[i].html=sanitize(b.innerHTML,d.url||site);});b.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData?.getData('text/plain')||'')})}
 sec.append(b);
 const sahM=ID.resmi(),urlM=sahM||!ID.MEREK.test(d.url||'')?d.url:'';if(sahM&&model==='klasik'&&d.related?.length){const related=el('div',undefined,'pdf-classic-related');related.append(el('h3','Bacaan Terkait'));const ul=el('ul');d.related.forEach(r=>{const li=el('li'),a=el('a',r.title);a.href=r.url;li.append(a);ul.append(li)});related.append(ul);sec.append(related)}
 const closing=el('div',undefined,'pdf-classic-share'),ar=el('p','مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ','pdf-classic-hadith pdf-arabic');ar.dir='rtl';ar.lang='ar';closing.append(ar,el('p','“Barang siapa menunjukkan kepada kebaikan, ia mendapat pahala seperti pahala pelakunya.” (HR. Muslim no. 1893)','pdf-classic-translation'),el('p','Sebarkan tulisan ini kepada keluarga dan sahabat Anda.','pdf-classic-invitation'));sec.append(closing);
 const row=el('div',undefined,'pdf-classic-sourcerow');
 if(c.source&&urlM&&c.qr&&qrCache.has(d.url)){const im=el('img',undefined,'pdf-qr');im.src=qrCache.get(d.url);im.alt='QR Code menuju artikel';row.append(im)}
 const info=el('div',undefined,'pdf-classic-sourceinfo');
 if(c.source&&urlM){let isMarkaz=false;try{isMarkaz=new URL(d.url).hostname.replace(/^www\./,'')==='markazinayah.com'}catch{isMarkaz=false}info.append(el('div',isMarkaz?'Baca artikel ini di situs':'Sumber tulisan','pdf-classic-sourcetitle'));const a=el('a',d.url.replace(/^https?:\/\//,''));a.href=d.url;info.append(a)}else if(sahM)info.append(el('div','Markaz Inayah','pdf-classic-sourcetitle'));
 const links=el('div',undefined,'pdf-classic-links');if(sahM)for(const [label,path] of [['Tanya Ustadz','/tanya-fatwa/'],['Media Sosial','/medsos-markaz-inayah/']]){const l=el('a',label);l.href=site+path;links.append(l)}info.append(links);row.append(info);
 const sourcebox=el('div',undefined,'pdf-classic-share pdf-classic-sourcebox');sourcebox.append(row);if(info.textContent.trim())sec.append(sourcebox);
 sec.append(el('p','Dokumen ini memuat ayat Al-Qur’an dan hadis. Mohon dijaga dengan baik.','pdf-classic-adab'));
 if(c.notes){const notes=el('div',undefined,'pdf-notes');notes.append(el('h3','Catatan'));for(let j=0;j<4;j++)notes.append(el('div',undefined,'pdf-note-line'));sec.append(notes)}
 content.append(sec)});
 if(c.footer&&c.brand&&!print)content.append(el('p',c.brand,'pdf-meta pdf-preview-footer'));
 fitCoverTitle(doc,c);return doc;
}
const loadedLibs={};
function lib(url){if(loadedLibs[url])return loadedLibs[url];loadedLibs[url]=new Promise((res,rej)=>{const s=el('script');s.src=url;s.async=true;s.onload=res;s.onerror=()=>{delete loadedLibs[url];rej(Error('Pustaka belum dapat dimuat. Periksa jaringan.'))};document.head.append(s)});return loadedLibs[url]}
async function prepareQR(){if(!get('qr')||!get('source'))return;for(const d of docs){if(!d.url||qrCache.has(d.url)||pendingQR.has(d.url)||failedQR.has(d.url))continue;pendingQR.add(d.url);try{if(!window.qrcode)await lib('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js');const qr=window.qrcode(0,'M');qr.addData(d.url);qr.make();qrCache.set(d.url,qr.createDataURL(4,2));}catch(e){failedQR.add(d.url);out('QR Code belum dapat dimuat. PDF tetap dapat dibuat.')}finally{pendingQR.delete(d.url)}}}
let sheetStyle=el('style');root.append(sheetStyle);
let zoom=100;
let layout='auto';try{layout=localStorage.getItem('mi-pdf-layout')||'auto'}catch{}if(!['auto','mobile','desktop'].includes(layout))layout='auto';
$('layout').value=layout;root.dataset.screen='preview';
function compact(){return root.classList.contains('mp-handheld')}
function layoutUpdate(){const mode=$('layout').value;root.style.maxWidth=mode==='mobile'?'680px':'';const small=mode==='mobile'||(mode==='auto'&&(handheld||root.clientWidth<=850));root.classList.toggle('mp-handheld',small);try{localStorage.setItem('mi-pdf-layout',mode)}catch{}fitPreview()}
function showPanel(screen,scroll=false){root.dataset.screen=screen;$('screen-preview').setAttribute('aria-pressed',String(screen==='preview'));$('screen-settings').setAttribute('aria-pressed',String(screen==='settings'));if(screen==='preview')requestAnimationFrame(fitPreview);if(scroll){const target=compact()?q('.mp-view-switch'):(screen==='preview'?q('.mp-preview-head'):q('.mp-panel'));target.scrollIntoView({behavior:'smooth',block:'start'})}}
$('layout').onchange=()=>{layoutUpdate();if(compact())showPanel('preview')};
$('screen-preview').onclick=()=>showPanel('preview');$('screen-settings').onclick=()=>showPanel('settings');
function fitPreview(){const p=$('preview'),v=q('.mp-view');if(!docs.length){p.style.width='';p.style.zoom='';p.style.maxWidth='100%';return}const d=dims[get('size')]||dims.A4,w=(get('orientation')==='landscape'?d[1]:d[0])*96/25.4;if(!v.clientWidth)return;const cs=getComputedStyle(v),avail=Math.max(100,v.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2);p.style.width=w+'px';p.style.maxWidth='none';const fit=Math.min(avail/w,1);p.style.zoom=avail<w?fit:fit*zoom/100;p.style.margin=avail<w?'0 auto':'0'}
function resizeView(value){zoom=Math.min(250,Math.max(70,value));$('scale').value=String(zoom);fitPreview();$('less').disabled=zoom<=70;$('more').disabled=zoom>=250}
if(window.ResizeObserver)new ResizeObserver(fitPreview).observe(q('.mp-view'));window.addEventListener('resize',layoutUpdate);layoutUpdate();
const groups={academic:['klasik','ebook','ilmiah','jurnal','modul'],editorial:['berita','majalah','buletin','masjid'],islam:['khutbah','fatwa','bilingual','kitab','faedah'],practical:['standar','panduan','laporan','hemat','mobile']};
const groupNames={editorial:'Berita, buletin dan majalah',islam:'Dakwah dan keislaman',academic:'Buku dan akademik',practical:'Umum dan praktis'};
const shortNames={klasik:'Hijau–Emas (Klasik)',bilingual:'Bilingual Arab–Indo',laporan:'Laporan & Dokumen'};for(const [key,ids] of Object.entries(groups)){const opt=el('optgroup');opt.label=groupNames[key];ids.forEach(id=>{const m=models.find(x=>x[0]===id);if(m)opt.append(new Option(shortNames[m[0]]||m[1],m[0]))});$('quick').append(opt)}
$('filter').onchange=()=>{const f=get('filter');qa('[data-model]').forEach(b=>b.hidden=f!=='all'&&!groups[f]?.includes(b.dataset.model))};

$('quickfont').replaceChildren(...[...$('fontSize').options].map(o=>new Option(o.text,o.value)));$('quickfont').onchange=()=>{root.dataset.fontChosen='1';touched.add('fontSize');set('fontSize',get('quickfont'));render()};$('fontSize').addEventListener('change',()=>{root.dataset.fontChosen='1';touched.add('fontSize')});const fontStep=d=>{const q=$('quickfont');const i=q.selectedIndex+d;if(i<0||i>=q.options.length)return;root.dataset.fontChosen='1';touched.add('fontSize');set('fontSize',q.options[i].value);render()};$('fontless').onclick=()=>fontStep(-1);$('fontmore').onclick=()=>fontStep(1);$('quick').onchange=()=>useModel(get('quick'));
$('less').onclick=()=>resizeView(zoom-10);$('more').onclick=()=>resizeView(zoom+10);$('scale').onchange=()=>resizeView(Number($('scale').value));
$('save').onclick=()=>preview(true);
$('back').onclick=()=>showPanel('preview',true);
$('default').onclick=()=>{touched.clear();delete root.dataset.fontChosen;fields.forEach(k=>{const n=$(k);if(n.type==='checkbox')n.checked=n.defaultChecked;else if(n.tagName==='SELECT')n.selectedIndex=0;else n.value=n.defaultValue});resizeView(100);useModel('klasik');idBrand();render()};
function updateArtOptions(){const kind=get('artKind'),gender=get('artGender');$('art-object').hidden=kind!=='object';$('art-person').hidden=kind!=='person';$('art-male').hidden=gender!=='male';$('art-female').hidden=gender!=='female';$('artHair').disabled=get('artHat')!=='none'}
function updateCoverPicker(){updateArtOptions();updateCoverBackgroundUI();const current=get('cover')?get('coverStyle'):'none';qa('[data-cover-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.coverChoice===current)));$('cover-current').textContent=current==='none'?'Tanpa sampul':current==='auto'?'Ikuti model isi':coverDesigns.find(d=>d[0]===current)?.[1]||'Ikuti model isi'}
function render(){save();ID.segar();updateCoverPicker();$('quick').value=model;$('quickfont').value=get('fontSize');$('fontless').disabled=$('quickfont').selectedIndex<=0;$('fontmore').disabled=$('quickfont').selectedIndex>=$('quickfont').options.length-1;$('count').textContent=docs.length?docs.length+' materi · '+get('size'):'';const pv=$('preview');const has=docs.length>0;['save','print','full','share','html','edit','reset'].forEach(k=>$(k).disabled=!has);$('qr').disabled=!get('source');const od=docs.find(d=>{try{return new URL(d.url).hostname.replace(/^www\./,'')==='markazinayah.com'}catch{return false}});const ob=$('original');if(od){ob.href=od.url;ob.hidden=false}else{ob.removeAttribute('href');ob.hidden=true}if(!has){out('Pilih materi untuk mengaktifkan tombol simpan.');pv.replaceChildren(el('div','Pilih artikel atau masukkan materi. Pratinjau akan tampil di sini.','mp-empty'));fitPreview();return}
 const c=cfg();sheetStyle.textContent=styles(c,false).replaceAll('.pdf-doc','#mi-pdf .pdf-doc');pv.replaceChildren(createDocument(c,false));fitPreview();selectedEditable=null;const cnt=docs.length;out(cnt+' materi · '+models.find(m=>m[0]===model)[1]+' · '+c.size+' · huruf '+c.fontSize+' pt'+(c.fitpaper?' (hasil mengikuti kertas dialog cetak).':'. Pembagian halaman mengikuti cetak.'));
 if(c.qr&&c.source&&docs.some(d=>d.url&&!qrCache.has(d.url)&&!pendingQR.has(d.url)&&!failedQR.has(d.url)))prepareQR().then(()=>{if(!editing&&get('qr')&&docs.some(d=>qrCache.has(d.url)))render()})
}
function schedule(){clearTimeout(renderTimer);renderTimer=setTimeout(render,120)}
function listDocs(){const list=$('doclist');list.replaceChildren();if(!docs.length){list.append(el('small','Belum ada materi.'));return}docs.forEach((d,i)=>{const row=el('div',undefined,'mp-docrow'),name=el('span',d.title);name.title=d.title;row.append(name);const up=el('button','↑','mp-button'),down=el('button','↓','mp-button'),del=el('button','Hapus','mp-button');up.type=down.type=del.type='button';up.disabled=i===0;down.disabled=i===docs.length-1;up.setAttribute('aria-label','Naikkan materi');down.setAttribute('aria-label','Turunkan materi');up.onclick=()=>{[docs[i-1],docs[i]]=[docs[i],docs[i-1]];listDocs();render()};down.onclick=()=>{[docs[i+1],docs[i]]=[docs[i],docs[i+1]];listDocs();render()};del.onclick=()=>{if(!confirm('Hapus “'+d.title+'” dari dokumen ini?'))return;docs.splice(i,1);if(docs.length<=1){set('title',docs[0]?.title||'');set('author',docs[0]?.author||'');if(!docs.length)set('event','')}listDocs();syncHash();render()};row.append(up,down,del);list.append(row)})}
function syncHash(){const id=docs.length===1?docs[0].id:0;if(id)history.replaceState(null,'',location.pathname+'#artikel-'+id);else if(location.hash.startsWith('#artikel-'))history.replaceState(null,'',location.pathname)}
function changed(){return docs.length>1||docs.some(x=>x.html!==x.original||!x.id)||!!docs.length&&(get('title')!==docs[0].title||get('author')!==(docs[0].author||'')||!!get('event'))}
function addDoc(d,append=get('append'),updateHash=true){if(!append&&changed()&&!confirm('Ganti dokumen saat ini? Suntingan yang belum disimpan akan hilang.')){status('Dokumen dipertahankan.');return}if(!d.html||!textHTML(d.html)&&!d.html.includes('<img'))throw Error('Tidak ada isi yang dapat dimasukkan.');d.title=(d.title||'Dokumen').trim().slice(0,250);d.original=d.html;
 if(append&&docs.length){if(docs.length>=20)throw Error('Maksimal 20 materi dalam satu dokumen.');docs.push(d);if(docs.length===2){set('author','');set('title',docs.every(x=>x.id)?'Kumpulan Materi Markaz Inayah':'Kumpulan Materi')}}else{docs=[d];set('title',d.title);set('author',d.author||'');set('event','')}
 editing=false;$('edit').setAttribute('aria-pressed','false');$('edit').textContent='Sunting isi';$('editbar').hidden=true;listDocs();if(updateHash)syncHash();render();status('Materi dimuat: '+d.title);
}
async function fetchJSON(url,options){const r=await fetch(url,options);if(!r.ok)throw Error('Materi belum dapat diambil ('+r.status+').');return r.json()}
function relatedFrom(html,base){const t=document.createElement('template');t.innerHTML=String(html||'');const links=[],seen=new Set();for(const a of t.content.querySelectorAll('.mi-bacaan-terkait a[href]')){const u=safeURL(a.getAttribute('href'),base),title=a.textContent.trim();if(!u||!title||seen.has(u))continue;seen.add(u);links.push({url:u,title:title.slice(0,200)});if(links.length===4)break}return links;}
async function post(id){const p=await fetchJSON(API+'/'+Number(id)+'?_fields=id,title,content,link,date,categories,featured_media,yoast_head_json.author');const title=textHTML(p.title?.rendered),html=sanitize(p.content?.rendered,p.link,true);
 let date='';if(p.date){try{date=new Date(p.date).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}catch{}}
 let category='';try{if(p.categories?.length){const cats=await fetchJSON(site+'/wp-json/wp/v2/categories?include='+p.categories.slice(0,4).join(',')+'&_fields=id,name');const pick=cats.find(x=>!['Artikel','Info','Uncategorized'].includes(x.name))||cats[0];category=pick?textHTML(pick.name):''}}catch{}
 return {id:p.id,title,html,url:safeURL(p.link,site),author:p.yoast_head_json?.author||'',date,category,coverMediaId:Number(p.featured_media)||0,related:relatedFrom(p.content?.rendered,p.link)};
}
async function openPost(id,append=get('append')){const seq=++loadSeq;status('Memuat artikel…');try{const d=await post(id);if(seq!==loadSeq)return;addDoc(d,append)}catch(e){if(seq===loadSeq)status(e.message||'Artikel belum dapat dimuat. Coba lagi.')} }
async function search(){const s=$('search').value.trim(), seq=++searchSeq;status(s?'Mencari artikel…':'Memuat artikel terbaru…');try{const query=new URLSearchParams({_fields:'id,title,link',per_page:'10',orderby:s?'relevance':'date'});if(s)query.set('search',s);const r=await fetchJSON(API+'?'+query.toString());if(seq!==searchSeq)return;const box=$('results');box.replaceChildren();box.hidden=false;if(!r.length){box.append(el('p','Tidak ditemukan. Coba kata kunci lain.'));status('Tidak ditemukan.');return}for(const p of r){const b=el('button',textHTML(p.title.rendered));b.type='button';b.onclick=()=>{box.hidden=true;openPost(p.id)};box.append(b)}status(r.length+' hasil. Pilih artikel untuk dimasukkan.')}catch(e){if(seq===searchSeq)status('Pencarian belum berhasil. Silakan coba lagi.')} }
async function fromURL(){let u;try{u=new URL($('url').value.trim());if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw 0}catch{status('Masukkan tautan HTTP atau HTTPS yang valid.');return}
 const seq=++loadSeq;status('Mengambil artikel dari tautan…');$('urlbtn').disabled=true;
 try{if(u.hostname.replace(/^www\./,'')===location.hostname.replace(/^www\./,'')){const n=u.searchParams.get('p');if(n&&/^\d+$/.test(n)){const d=await post(n);if(seq===loadSeq)addDoc(d);return}
 const slug=u.pathname.split('/').filter(Boolean).pop();if(slug){const query=new URLSearchParams({slug:decodeURIComponent(slug),_fields:'id,title,content,link,date,yoast_head_json.author'});const hits=await fetchJSON(API+'?'+query);if(hits[0]){const d=await post(hits[0].id);if(seq===loadSeq)addDoc(d);return}}
 }
 const j=await fetchJSON(site+'/wp-json/mi/v1/ppt-tautan',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:u.href})});
 if(!j.html)throw Error('Situs tersebut belum dapat dibaca.');const d=htmlFile(j.html,u.href);d.title=d.title||u.hostname;d.url=u.href;d.author='';if(textHTML(d.html).length<80)throw Error('Teks belum dapat diambil. Salin materi secara manual.');if(seq===loadSeq)addDoc(d);
 }catch(e){if(seq===loadSeq)status('Tautan belum dapat diambil. Gunakan Tulis / Tempel. '+(e.message||''))}finally{$('urlbtn').disabled=false}
}
function fromText(){loadSeq++;const t=$('text').value.trim();if(!t){status('Masukkan materi terlebih dahulu.');return}const rows=t.split(/\r?\n/),title=rows.shift().replace(/^#+\s*/,'').trim(),body=rows.join('\n').trim();if(!body){status('Tambahkan isi setelah baris judul.');return}try{addDoc({title,html:markdown(body),url:'',author:''})}catch(e){status(e.message)}}
async function importFile(file){if(!file)return;if(file.size>20*1024*1024){status('Ukuran berkas maksimal 20 MB.');return}const name=file.name,ext=name.split('.').pop().toLowerCase(), title=name.replace(/\.[^.]+$/,'');status('Membaca berkas di perangkat…');const seq=++loadSeq;
 try{let d={title,html:'',url:'',author:''};
 if(ext==='txt'||ext==='md'){const raw=await file.text(),rows=raw.replace(/\r\n/g,'\n').split('\n'),fi=rows.findIndex(x=>x.trim());if(fi>=0&&rows.slice(fi+1).some(x=>x.trim())){d.title=rows[fi].replace(/^#+\s*/,'').trim().slice(0,250)||title;rows.splice(fi,1)}d.html=markdown(rows.join('\n'))}
 else if(ext==='html'||ext==='htm'){const h=htmlFile(await file.text(),site);d.title=h.title||title;d.html=h.html}
 else if(ext==='docx'){if(!window.mammoth)await lib('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js').catch(()=>lib('https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js'));const r=await window.mammoth.convertToHtml({arrayBuffer:await file.arrayBuffer()});d.html=sanitize(r.value,site);const ht=document.createElement('template');ht.innerHTML=d.html;const hh=ht.content.querySelector('h1,h2');if(hh&&hh.textContent.trim())d.title=hh.textContent.trim().slice(0,250)}
 else if(ext==='pdf'){let pdf,cdn='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38';try{pdf=await import(cdn+'/build/pdf.min.mjs')}catch(e){cdn='https://unpkg.com/pdfjs-dist@4.10.38';pdf=await import(cdn+'/build/pdf.min.mjs')}pdf.GlobalWorkerOptions.workerSrc=cdn+'/build/pdf.worker.min.mjs';const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;if(doc.numPages>100){await doc.destroy();throw Error('PDF melebihi 100 halaman. Pecah terlebih dahulu.')}
 const wrapper=el('div');for(let i=1;i<=doc.numPages;i++){status('Membaca halaman '+i+' / '+doc.numPages+'…');const page=await doc.getPage(i),tc=await page.getTextContent();let t='';for(const x of tc.items){if(typeof x.str==='string')t+=x.str+(x.hasEOL?'\n':' ')}if(t.trim())wrapper.append(el('p',t.trim()))}await doc.destroy();if(!wrapper.textContent.trim())throw Error('PDF ini berbasis gambar. OCR belum tersedia.');d.html=sanitize(wrapper.innerHTML,site)}
 else throw Error('Format berkas belum didukung.');
 if(seq===loadSeq)addDoc(d);
 if(ext==='pdf')status('PDF diimpor sebagai teks. Periksa urutan baca, Arab, tabel, dan paragraf sebelum dicetak.');
 }catch(e){if(seq===loadSeq)status('Impor gagal: '+(e.message||'periksa berkas.'))}finally{$('file').value=''}
}
function getHTML(print=true){const c=cfg(),d=createDocument(c,true);const title=el('title',documentTitle()).outerHTML;return '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+title+'<style>'+styles(c,true)+'</style></head><body>'+(print?'<div class="pdf-print-toolbar"><button type="button" id="mi-print-now">Cetak / Simpan PDF</button><span>Pilih “Simpan sebagai PDF” dan pastikan ukuran kertas di dialog cetak sesuai. Nomor halaman bergantung pada browser.</span></div>':'')+d.outerHTML+'</body></html>'}

async function mobilePrint(){
 if(document.getElementById('mi-pdf-print-host'))return;
 const host=el('div');host.id='mi-pdf-print-host';host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');host.setAttribute('aria-label','Pratinjau cetak PDF');host.tabIndex=-1;
 const bar=el('div',undefined,'pdf-print-toolbar'),back=el('button','Kembali ke editor'),print=el('button','Simpan sebagai PDF'),hint=el('span','Menyiapkan dokumen…');back.type=print.type='button';print.disabled=true;bar.append(back,print,hint);host.append(bar);
 const savedOverflow=document.body.style.overflow,savedFocus=document.activeElement;
 const style=el('style');style.textContent=`#mi-pdf-print-host{position:fixed!important;inset:0!important;z-index:2147483647!important;background:#e4ebe6;color:#23352e;overflow:auto!important;box-sizing:border-box;padding:8px}
 #mi-pdf-print-host .pdf-print-toolbar{display:flex;position:sticky;top:0;z-index:2;background:#f6faf6;border:1px solid #ccd8cf;border-radius:8px;padding:8px;gap:7px;flex-wrap:wrap;align-items:center;margin:0 auto 12px;max-width:960px}
 #mi-pdf-print-host .pdf-print-toolbar button{background:#15533d;color:white!important;border:1px solid #15533d;border-radius:7px;padding:10px 13px;min-height:44px;font:600 14px system-ui;cursor:pointer}
 #mi-pdf-print-host .pdf-print-toolbar button:disabled{opacity:.5}
 #mi-pdf-print-host .pdf-print-toolbar button:first-child{background:white;color:#15533d!important}
 #mi-pdf-print-host .pdf-print-toolbar span{display:block;width:100%;font:13px/1.4 system-ui}
 @media screen{#mi-pdf-print-host .pdf-doc{max-width:none!important;zoom:var(--pdf-print-preview-zoom,1)}}
 @media print{html,body{height:auto!important;min-height:0!important;overflow:visible!important;position:static!important;transform:none!important;margin:0!important;padding:0!important}
 body>*:not(#mi-pdf-print-host){display:none!important}
 #mi-pdf-print-host{display:block!important;position:static!important;inset:auto!important;z-index:auto!important;overflow:visible!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;padding:0!important;margin:0!important;background:#fff!important;transform:none!important}
 #mi-pdf-print-host .pdf-print-toolbar{display:none!important}
 #mi-pdf-print-host .pdf-doc{margin:0!important;box-shadow:none!important;max-width:none!important;min-height:0!important;width:auto!important;padding:0!important;zoom:1!important}
 }`;host.prepend(style);
 const fitHost=()=>{const d=host.querySelector('.pdf-doc');if(!d)return;const c=cfg(),ps=dims[c.size]||dims.A4,w=(c.orientation==='landscape'?ps[1]:ps[0])*96/25.4;d.style.setProperty('--pdf-print-preview-zoom',String(Math.min(1,Math.max(100,host.clientWidth-20)/w)));};window.addEventListener('resize',fitHost);function close(){window.removeEventListener('resize',fitHost);host.remove();document.body.style.overflow=savedOverflow;document.removeEventListener('keydown',key);try{savedFocus?.focus({preventScroll:true})}catch{}}
 function key(e){if(e.key==='Escape')close()}
 back.onclick=close;document.addEventListener('keydown',key);document.body.append(host);document.body.style.overflow='hidden';host.focus();
 try{await Promise.all([prepareQR(),prepareCoverPhoto()]);if(!host.isConnected)return;const c=cfg(),doc=createDocument(c,true),sheet=el('style');sheet.textContent=styles(c,true).replaceAll('.pdf-doc','#mi-pdf-print-host .pdf-doc').replaceAll('.pdf-print-toolbar','#mi-pdf-print-host .pdf-print-toolbar').replace('@media screen{body{','@media screen{#mi-pdf-print-host{');host.prepend(sheet);host.append(doc);fitHost();
 await Promise.race([Promise.allSettled([...host.querySelectorAll('img')].map(im=>im.decode())),new Promise(r=>setTimeout(r,1800))]);if(document.fonts)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,800))]);if(!host.isConnected)return;
 hint.textContent=c.cover&&(c.model==='klasik'||c.coverStyle!=='auto')?'Sampul penuh: pilih ukuran kertas '+c.size+' di dialog cetak. Ukuran huruf isi: '+c.fontSize+' pt.':c.fitpaper?'Pilih “Simpan sebagai PDF” di dialog cetak. Gunakan ukuran kertas yang sama dengan pengaturan dokumen (misalnya A4).':'Pilih ukuran kertas '+c.size+' di dialog cetak. Jika tidak tersedia, kembali dan aktifkan pilihan ikuti ukuran kertas di dialog cetak.';
 print.disabled=false;print.onclick=()=>{try{window.print()}catch{hint.textContent='Cetak belum terbuka. Gunakan menu Cetak browser.'}};print.focus({preventScroll:true});out('Pratinjau cetak layar penuh siap.');
 }catch(e){hint.textContent='Pratinjau cetak belum berhasil. Kembali ke editor dan coba lagi.'}
}
async function preview(auto){if(!docs.length)return;if(compact()||handheld){await mobilePrint();return}const win=window.open('','_blank');if(!win){out('Jendela diblokir browser. Izinkan pop-up lalu coba lagi.');return}
 try{win.document.write('<!doctype html><meta charset="utf-8"><p style="font:16px system-ui">Menyiapkan dokumen…</p>');win.document.close();await Promise.all([prepareQR(),prepareCoverPhoto()]);const html=getHTML(true);win.document.open();win.document.write(html);win.document.close();win.document.getElementById('mi-print-now').onclick=()=>win.print();if(auto){const imgs=[...win.document.images];await Promise.race([Promise.allSettled(imgs.map(im=>im.decode())),new Promise(res=>setTimeout(res,3000))]);if(win.document.fonts)await Promise.race([win.document.fonts.ready,new Promise(res=>setTimeout(res,1000))]);win.focus();win.print()}out('Dokumen dibuka. '+(get('fitpaper')?'Ukuran mengikuti dialog cetak.':'Pilih ukuran kertas '+get('size')+' di dialog cetak jika tersedia.')+' Pilih Simpan sebagai PDF.')}catch(e){out('Pratinjau belum berhasil. Coba lagi.');try{win.close()}catch{}}
}
async function downloadHTML(){if(!docs.length)return;await Promise.all([prepareQR(),prepareCoverPhoto()]);const blob=new Blob([getHTML(false)],{type:'text/html;charset=utf-8'}),a=el('a');a.href=URL.createObjectURL(blob);a.download=documentTitle().replace(/[\\/:*?"<>|]/g,'-').slice(0,100)+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);out('Unduhan HTML disiapkan.')}
async function share(){if(!docs.length)return;const d=docs[0],isMarkaz=d.id&&d.url&&safeURL(d.url,site).startsWith(site+'/');const link=isMarkaz?d.url:site+location.pathname,title=documentTitle();
 if(navigator.share){try{await navigator.share({title,url:link});out('Dibagikan: '+title);return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(link);out('Tautan tersalin, tempel di aplikasi mana saja.')}catch(e){const t=el('textarea');t.value=link;root.append(t);t.select();try{document.execCommand('copy');out('Tautan tersalin, tempel di aplikasi mana saja.')}catch{out(link)}t.remove()}
}
qa('[data-tab]').forEach(b=>b.onclick=()=>{qa('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));qa('[data-source]').forEach(x=>x.hidden=x.dataset.source!==b.dataset.tab)});
qa('[data-model]').forEach(b=>b.onclick=()=>useModel(b.dataset.model));
qa('[data-cover-choice]').forEach(b=>b.onclick=()=>{const id=b.dataset.coverChoice;touched.add('cover');if(id==='none'){set('cover',false)}else{set('cover',true);set('coverStyle',id);touched.add('coverStyle');if(coverScenes[id]){set('coverBg','design');touched.add('coverBg')}if(id==='auto'){set('artKind','none');set('coverBg','design');set('coverTypeface','auto');set('coverTitleScale','normal');set('coverTitleEffect','auto')}}render();});
$('artKind').addEventListener('change',()=>{if(get('artKind')!=='none')activateManualCover();render()});
for(const k of ['coverBg','coverTypeface','coverTitleScale','coverTitleEffect'])$(k).addEventListener('change',()=>{activateManualCover();render()});
$('cover-file').addEventListener('change',()=>loadLocalCoverImage($('cover-file').files[0]));
$('cover-filter').addEventListener('change',()=>{const cat=get('cover-filter');qa('[data-cover-group]').forEach(b=>b.hidden=cat!=='all'&&(cat==='illustrated'?b.dataset.coverGroup==='graphic':b.dataset.coverGroup!==cat))});
$('cover-preview').onclick=()=>{$('cover-picker').open=false;showPanel('preview',true)};
$('cover-remove').onclick=()=>{coverLocalSeq++;coverLocalImage='';coverLocalName='';$('cover-file').value='';render()};
fields.forEach(k=>{$(k).addEventListener('change',()=>{touched.add(k);schedule()});$(k).addEventListener('input',()=>touched.add(k))});['title','author','event'].forEach(k=>$(k).addEventListener('input',schedule));
$('searchbtn').onclick=search;$('search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();search()}});let searchTimer;$('search').addEventListener('input',()=>{clearTimeout(searchTimer);if($('search').value.trim().length>=3)searchTimer=setTimeout(search,450);else{$('results').hidden=true;searchSeq++}});
$('urlbtn').onclick=fromURL;$('url').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fromURL()}});$('textbtn').onclick=fromText;$('file').addEventListener('change',()=>importFile($('file').files[0]));
$('reset').onclick=()=>{if(docs.length&&confirm('Pulihkan isi asli seluruh materi? Perubahan isi akan hilang.')){docs.forEach(d=>d.html=d.original);render();out('Isi materi dipulihkan.')}};
$('edit').onclick=()=>{editing=!editing;$('edit').setAttribute('aria-pressed',String(editing));$('edit').textContent=editing?'Selesai sunting':'Sunting isi';$('editbar').hidden=!editing;render();if(editing){selectedEditable=$('preview').querySelector('[contenteditable=true]');selectedEditable?.focus()}};
function command(name,arg){if(!editing)return;if(selectedEditable)selectedEditable.focus();document.execCommand(name,false,arg||null)}
qa('[data-command]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>command(b.dataset.command,b.dataset.arg)});
$('editbreak').onmousedown=e=>e.preventDefault();$('editbreak').onclick=()=>command('insertHTML','<div class="pdf-pagebreak"><p><br></p></div>');
$('edittable').onmousedown=e=>e.preventDefault();$('edittable').onclick=()=>command('insertHTML','<table><tbody><tr><th>Judul</th><th>Judul</th></tr><tr><td>Isi</td><td>Isi</td></tr></tbody></table><p><br></p>');
$('jump-preview').onclick=()=>showPanel('preview',true);$('jump-settings').onclick=()=>showPanel('settings',true);$('print').onclick=()=>preview(true);$('full').onclick=()=>preview(false);$('html').onclick=downloadHTML;$('share').onclick=share;
try{savedConfig=JSON.parse(localStorage.getItem('mi-pdf-v2')||'null')}catch{}
$('fitpaper').defaultChecked=handheld;$('fitpaper').checked=handheld;if(savedConfig&&models.some(m=>m[0]===savedConfig.model))useModel(savedConfig.model);else useModel(model);const presetCfg=cfgAsli();applyConfig(savedConfig);if(savedConfig&&!Array.isArray(savedConfig.touched))touched=new Set(fields.filter(k=>String(get(k))!==String(presetCfg[k])));try{if(!localStorage.getItem('mi-pdf-sampul-v1')){set('coverStyle','pustaka');touched.delete('coverStyle');localStorage.setItem('mi-pdf-sampul-v1','1')}}catch{}try{if(!localStorage.getItem('mi-pdf-justify-v1')){set('align','justify');localStorage.setItem('mi-pdf-justify-v1','1')}}catch{set('align','justify')}if(handheld){try{if(!localStorage.getItem('mi-pdf-print-v19')){$('fitpaper').checked=true;localStorage.setItem('mi-pdf-print-v19','1')}}catch{$('fitpaper').checked=true}}
async function hashload(){const h=location.hash.match(/^#artikel-(\d+)(?:\?(.*))?$/);if(!h)return;
 const params=new URLSearchParams(h[2]||''), conf={model:params.get('m')||model};if(params.has('m'))useModel(conf.model);fields.forEach(k=>{if(params.has(k))conf[k]=params.get(k)});applyConfig(conf);Object.keys(conf).forEach(k=>{if(fields.includes(k))touched.add(k)});
 let ids=(params.get('ids')||h[1]).split('.').filter(x=>/^\d+$/.test(x)).slice(0,20);
 if(!ids.length)return;const seq=++loadSeq;status('Membuka materi dari artikel…');try{const result=await Promise.all(ids.map(post));if(seq!==loadSeq)return;if(changed()&&!confirm('Buka materi lain dan tinggalkan suntingan saat ini?')){syncHash();return}docs=[];result.forEach((d,i)=>addDoc(d,i>0,false));status(result.length+' materi berhasil dimuat.')}catch(e){status('Artikel belum dapat dimuat. Gunakan pencarian. '+(e.message||''))}
}
ID.panel($('identitas'),()=>{idBrand(true);render()});idBrand();
render();hashload();window.addEventListener('hashchange',hashload);
})([["klasik","Markaz Hijau–Emas (Klasik)","Sampul hijau-emas seperti model PDF artikel lama","15533d","serif","A4","1","1"],["standar","Artikel Standar","Tampilan artikel yang bersih","15533d","serif","A4","1","0"],["ebook","Ebook Premium","Sampul elegan dan bab buku","795c35","serif","A5","1","1"],["ilmiah","Makalah Ilmiah","Tipografi formal dan daftar isi","284666","serif","A4","1","1"],["khutbah","Khutbah Jumat","Huruf besar, ruang baca lega","206852","serif","A4","1","0"],["fatwa","Fatwa & Konsultasi","Pertanyaan, jawaban, dan kutipan","53664c","sans","A4","1","0"],["bilingual","Bilingual Arab–Indonesia","Teks Arab dan terjemahan berurutan","77593d","serif","A4","1","0"],["modul","Modul Kajian","Ruang catatan dan pembagian materi","325e80","sans","A4","1","1"],["buletin","Buletin Dakwah","Tata letak dua kolom","19796d","sans","A4","2","0"],["hemat","Hemat Cetak","Hitam putih, tanpa hiasan","252525","sans","A4","1","0"],["mobile","PDF Mobile","Ringkas dan mudah dibaca di HP","4c6182","sans","A6","1","0"],["berita","Berita & Koran","Masthead koran, teras berita, dua kolom","23354d","serif","A4","2","0"],["majalah","Majalah Editorial","Judul hero, pembuka dan rubrik magazine","803c43","serif","A4","2","0"],["masjid","Buletin Masjid","Kepala edisi hijau-emas, materi dua kolom","24533d","serif","A4","2","0"],["jurnal","Jurnal Akademik","Identitas akademik dan subjudul formal","303b49","formal","A4","1","0"],["kitab","Kitab & Turats","Tipografi klasik, sampul dan aksen Arab","876737","formal","A5","1","1"],["faedah","Faedah & Renungan","Kutipan menonjol, bingkai ringan","366858","serif","A4","1","0"],["panduan","Panduan Praktis","Langkah, daftar, dan subjudul berwarna","235e8a","sans","A4","1","0"],["laporan","Laporan & Dokumentasi","Kepala dokumen formal dan tabel","354154","sans","A4","1","0"]]);
