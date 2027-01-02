/* Markaz Inayah: poster jadwal resmi. Sumber hanya endpoint jadwal baca-publik. */
(() => {
  'use strict';
  const root = document.getElementById('jadwal-sepekan');
  if (!root || root.dataset.miReady) return;
  root.dataset.miReady = '1';
  const $ = (sel) => root.querySelector(sel);
  const API = 'https://jadwal-kajian-markaz-inayah.markaz-inayah.chatgpt.site/api/schedule';
  const labels = {daily:'Harian',weekly:'Pekanan',monthly:'Bulanan',speaker:'Per Pemateri',session:'Per Kajian',theme:'Per Tema atau Kitab',range:'Rentang Tanggal'};
  const params=new URLSearchParams(location.search);
  const modeMap={harian:'daily',pekanan:'weekly',bulanan:'monthly',pemateri:'speaker',kajian:'session',tema:'theme',rentang:'range'};
  const initialMode=modeMap[params.get('periode')]||'weekly',initialDate=/^\d{4}-\d{2}-\d{2}$/.test(params.get('tanggal')||'')?params.get('tanggal'):'';
  const weekday = ['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const palettes={
    green:{green:'#124537',deep:'#102f2a',sage:'#236051',gold:'#d6bc78',light:'#f8f4e7',border:'#d6cba8',ink:'#16362d',soft:'#56665e',paper:'#fffefa',gray:'#616760',warn:'#886027',end:'#625432',pattern:'lattice',headText:'#fff'},
    blue:{green:'#19486b',deep:'#11283e',sage:'#2b658a',gold:'#d9bc78',light:'#edf4f9',border:'#bacddc',ink:'#123751',soft:'#4c6577',paper:'#ffffff',gray:'#596a77',warn:'#8b6129',end:'#315e80',pattern:'diagonal',headText:'#fff'},
    classic:{green:'#74542f',deep:'#3b2d21',sage:'#937950',gold:'#edce8e',light:'#fbf1dd',border:'#c9aa68',ink:'#46331d',soft:'#6a5843',paper:'#fffaf0',gray:'#6e6557',warn:'#967022',end:'#8d6e40',pattern:'frame',headText:'#fff'},
    maroon:{green:'#782e43',deep:'#431e2b',sage:'#995169',gold:'#e4c58b',light:'#fcf1f1',border:'#d6b8ae',ink:'#552437',soft:'#7b5960',paper:'#fffafa',gray:'#6b5c60',warn:'#966b25',end:'#8e5b45',pattern:'frame',headText:'#fff'},
    minimal:{green:'#285451',deep:'#f5faf7',sage:'#44736e',gold:'#39736c',light:'#f0f5f3',border:'#cbdad5',ink:'#153b38',soft:'#546965',paper:'#fff',gray:'#697975',warn:'#87612d',end:'#e6f0ec',pattern:'clean',headText:'#173c39'}
  };
  let design='green',colors=palettes.green;
  let mode=initialMode, months=[], schedule=null, date='',dateEnd='', selectedSpeaker='',selectedTheme='',selectedSession='', loadNum=0,buildNum=0,output=null,firstLoad=true;
  let logo = null, busy = false, records = 0;
  const cache = new Map();
  const dayDate = (s) => new Date(s+'T00:00:00Z');
  const add = (s,n) => { const d=dayDate(s); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
  const wd = (s) => dayDate(s).getUTCDay();
  const lastDate=(m)=>add(m.startDate,m.days-1);
  const fmt=(s,full=false)=>{const d=dayDate(s); return d.getUTCDate()+' '+monthNames[d.getUTCMonth()]+(full?' '+d.getUTCFullYear():'');};
  const tinyDate=(s)=>{const d=dayDate(s);return d.getUTCDate()+' '+monthNames[d.getUTCMonth()].slice(0,3);};
  const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const clean=(v)=> typeof v==='string' ? v.replace(/\s+/g,' ').trim() : '';
  const speakerKey=(v)=>clean(v).split(',')[0].toLowerCase().replace(/^(?:(?:ustadzah|ustazah|ustadz|ustaz|ust|dr|prof)\.?\s+)+/i,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const themeKey=(r)=>clean(r.theme)||clean(r.topic);
  const themeNorm=(r)=>themeKey(r).toLocaleLowerCase('id');
  const dateOK=(d)=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(dayDate(d).getTime())&&dayDate(d).toISOString().slice(0,10)===d;
  const periodLabel=(a,b)=>a===b?fmt(a,true):fmt(a,true)+' – '+fmt(b,true);
  const good=(r)=>!!(clean(r.topic)||clean(r.theme)||clean(r.speaker)||clean(r.time)||clean(r.note));
  const title=(r)=>clean(r.topic)||clean(r.theme)||'Materi menyusul';
  const dayOf=(m,d)=> Math.round((dayDate(d)-dayDate(m.startDate))/86400000)+1;
  const status=(r)=>r.status&&r.status!=='Terjadwal'?clean(r.status):'';
  const time=(v,offset=0)=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(v||''))return '';const [h,m]=v.split(':').map(Number);let a=(h+offset)%24;return String(a).padStart(2,'0')+'.'+String(m).padStart(2,'0');};
  const timeLines=r=>time(r.time)?[time(r.time)+' WAS',time(r.time,4)+' WIB',time(r.time,5)+' WITA · '+time(r.time,6)+' WIT']:['Jam menyusul'];
  const monthSpan=(m)=>{const a=dayDate(m.startDate),b=dayDate(lastDate(m));return a.getUTCMonth()===b.getUTCMonth()&&a.getUTCFullYear()===b.getUTCFullYear()?monthNames[a.getUTCMonth()]+' '+a.getUTCFullYear():monthNames[a.getUTCMonth()]+(a.getUTCFullYear()!==b.getUTCFullYear()?' '+a.getUTCFullYear():'')+' – '+monthNames[b.getUTCMonth()]+' '+b.getUTCFullYear();};
  const notify=(s,err=false)=>{const n=$('[data-mi-message]');n.textContent=s;n.dataset.error=err?'1':'0';};
  const setBusy=(v)=>{busy=v;root.setAttribute('aria-busy',String(v));$('[data-mi-download]').disabled=v||!output||!records;$('[data-mi-share]').disabled=v||!output||!records;};
  async function api(id) {
    const res=await fetch(API+(id?'?month='+encodeURIComponent(id):''),{credentials:'omit',cache:'no-store'});
    if(!res.ok)throw Error('Jadwal tidak bisa dimuat.');
    const data=await res.json();
    if(!data.schedule||!Array.isArray(data.schedule.rows)||!Array.isArray(data.months))throw Error('Data jadwal tidak lengkap.');
    months=data.months; cache.set(data.schedule.id,data.schedule);return data;
  }
  function monthSelect() {
    const sel=$('[data-mi-month]');
    sel.replaceChildren();
    for (const m of months) {
      const o=document.createElement('option');o.value=m.id;o.textContent=m.name+' '+m.year+' H';sel.append(o);
    }
    sel.value=schedule.id;
  }
  function setOptions(el,items,value){
    el.replaceChildren();for(const it of items){const o=document.createElement('option');o.value=it.value;o.textContent=it.label;el.append(o);}
    el.value=items.some(i=>i.value===value)?value:(items[0]?.value||'');return el.value;
  }
  function filters(){
    const rs=schedule.rows.filter(good),people=new Map(),themes=new Map();
    for(const r of rs){const k=speakerKey(r.speaker);if(k){const old=people.get(k)||'';if(clean(r.speaker).length>old.length)people.set(k,clean(r.speaker));}const t=themeNorm(r);if(t&&!themes.has(t))themes.set(t,themeKey(r));}
    selectedSpeaker=setOptions($('[data-mi-speaker]'),[...people].sort((a,b)=>a[1].localeCompare(b[1],'id')).map(([value,label])=>({value,label})),selectedSpeaker);
    selectedTheme=setOptions($('[data-mi-theme]'),[...themes].sort((a,b)=>a[1].localeCompare(b[1],'id')).map(([value,label])=>({value,label})),selectedTheme);
    const sessions=[...rs].sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')||(a.time||'99:99').localeCompare(b.time||'99:99')).map(r=>({value:r.id,label:(r.kind==='weekly'?'Setiap '+weekday[r.weekday]:tinyDate(r.date))+' · '+title(r)+(r.speaker?' · '+clean(r.speaker):'')}));
    if(firstLoad&&initialDate&&mode==='session'){
      const t=params.get('jam')||'';const match=rs.find(r=>r.date===initialDate&&(!t||clean(r.time).replace(':','')===t));if(match)selectedSession=match.id;
    }
    selectedSession=setOptions($('[data-mi-session]'),sessions,selectedSession);
  }
  function dateSelect() {
    const sel=$('[data-mi-date]'),end=$('[data-mi-end]');
    sel.min=schedule.startDate;sel.max=lastDate(schedule);sel.value=date;
    end.min=date;end.max=months.reduce((max,m)=>lastDate(m)>max?lastDate(m):max,lastDate(schedule));
    if(!dateEnd||dateEnd<date||dateEnd>add(date,61))dateEnd=date;end.value=dateEnd;
    $('[data-mi-datewrap]').hidden=!['daily','weekly','range'].includes(mode);
    $('[data-mi-endwrap]').hidden=mode!=='range';
    $('[data-mi-speakerwrap]').hidden=mode!=='speaker';$('[data-mi-themewrap]').hidden=mode!=='theme';$('[data-mi-sessionwrap]').hidden=mode!=='session';
    $('[data-mi-datelabel]').textContent=mode==='weekly'?'Mulai tanggal (7 hari)':mode==='range'?'Tanggal mulai':'Tanggal kajian';
    $('[data-mi-modehint]').textContent={monthly:'Seluruh kajian bulan ini, beserta kajian rutin.',weekly:'Tujuh hari berturut-turut, termasuk kajian rutin.',daily:'Semua kajian dalam satu hari.',speaker:'Seluruh jadwal pemateri pada bulan ini.',session:'Satu kajian, satu poster.',theme:'Seluruh kajian dengan tema atau kitab yang sama.',range:'Pilih tanggal mulai dan akhir (maksimal 62 hari).'}[mode];
    if(['daily','weekly','range'].includes(mode))$('[data-mi-modehint]').textContent+=' '+(mode==='range'?periodLabel(date,dateEnd):mode==='weekly'?periodLabel(date,add(date,6)):weekday[wd(date)]+', '+fmt(date,true))+'.';
  }
  async function loadMonth(id,reset=true) {
    const n=++loadNum; ++buildNum;setBusy(true); output=null;notify('Mengambil jadwal resmi Markaz Inayah…');
    try {
      let data=await api(id);
      if(n!==loadNum)return;
      if(firstLoad&&dateOK(initialDate)&&(!id)){const target=months.find(m=>initialDate>=m.startDate&&initialDate<=lastDate(m));if(target&&target.id!==data.schedule.id)data=await api(target.id);}
      if(n!==loadNum)return;
      schedule=data.schedule;
      const t=firstLoad&&dateOK(initialDate)?initialDate:today();
      if(reset||!date||date<schedule.startDate||date>lastDate(schedule))date=t>=schedule.startDate&&t<=lastDate(schedule)?t:schedule.startDate;
      if(reset)dateEnd=date;
      monthSelect();filters();dateSelect();firstLoad=false;await build();
    } catch(e){if(n===loadNum){setBusy(false);notify('Jadwal belum dapat dimuat. Ketuk Muat ulang.',true);}}
  }
  async function getMonthFor(d) {
    const m=months.find(m=>d>=m.startDate&&d<=lastDate(m));
    if(!m)return null;
    if(cache.has(m.id))return cache.get(m.id);
    return (await api(m.id)).schedule;
  }
  function allDaily(m,d) {return m.rows.filter(r=>r.kind==='daily'&&r.date===d&&good(r)).map(r=>({...r,posterDate:d,posterHijri:dayOf(m,d)+' '+m.name}));}
  function weeklyRows(m,d) {return m.rows.filter(r=>r.kind==='weekly'&&r.weekday===wd(d)&&good(r)).map(r=>({...r,posterDate:d,posterHijri:dayOf(m,d)+' '+m.name,recurring:true}));}
  const sort = (a,b)=>(a.posterDate||'').localeCompare(b.posterDate||'')||(a.time||'99:99').localeCompare(b.time||'99:99');
  async function rowsFor() {
    if(['monthly','speaker','theme','session'].includes(mode)){
      const team=r=>mode==='speaker'?speakerKey(r.speaker)===selectedSpeaker:mode==='theme'?themeNorm(r)===selectedTheme:mode==='session'?r.id===selectedSession:true;
      const rows=schedule.rows.filter(r=>r.kind==='daily'&&good(r)&&team(r)).map(r=>({...r,posterDate:r.date,posterHijri:r.day+' '+schedule.name})).sort(sort);
      const regular=schedule.rows.filter(r=>r.kind==='weekly'&&good(r)&&team(r)).sort((a,b)=>a.weekday-b.weekday||(a.time||'').localeCompare(b.time||''));
      const label=mode==='speaker'?'JADWAL PEMATERI':mode==='theme'?'JADWAL TEMATIK':mode==='session'?'INFO KAJIAN':schedule.name.toUpperCase()+' '+schedule.year+' H';
      const first=rows[0]||regular[0];
      const featured=mode==='speaker'?$('[data-mi-speaker]').selectedOptions[0]?.textContent||'':mode==='theme'?$('[data-mi-theme]').selectedOptions[0]?.textContent||'':null;
      let sub=mode==='monthly'?monthSpan(schedule):schedule.name+' '+schedule.year+' H · '+monthSpan(schedule);
      if(mode==='session'&&first)sub=first.kind==='daily'?weekday[wd(first.date)]+', '+fmt(first.date,true)+' · '+first.day+' '+schedule.name+' '+schedule.year+' H':'Setiap '+weekday[first.weekday]+' · '+schedule.name+' '+schedule.year+' H';
      return {rows,regular,missing:0,period:sub,heading:label,featured};
    }
    const count=mode==='weekly'?7:mode==='range'?Math.min(62,Math.round((dayDate(dateEnd)-dayDate(date))/86400000)+1):1, rows=[];let missing=0;
    for(let i=0;i<count;i++){
      const d=add(date,i),m=await getMonthFor(d);
      if(!m){missing++;continue;}
      rows.push(...allDaily(m,d),...weeklyRows(m,d));
    }
    const end=add(date,count-1);
    return {rows:rows.sort(sort),regular:[],missing,period:mode==='daily'?weekday[wd(date)]+', '+fmt(date,true):periodLabel(date,end),heading:mode==='weekly'?'SEPEKAN':mode==='range'?'RENTANG TANGGAL':'HARIAN'};
  }
  function font(c,px,weight=400){c.font=weight+' '+px+'px Arial, sans-serif';}
  function lines(c,text,width,px,weight) {
    font(c,px,weight);const result=[];let line='';
    for(const w of clean(text).split(' ').filter(Boolean)){
      const next=line?line+' '+w:w;
      if(c.measureText(next).width<=width){line=next;continue;}
      if(line){result.push(line);line='';}
      if(c.measureText(w).width<=width){line=w;continue;}
      for(const ch of w){if(line&&c.measureText(line+ch).width>width){result.push(line);line=ch;}else line+=ch;}
    }
    if(line)result.push(line);return result;
  }
  function write(c,ls,x,y,px,weight,shade,lh=1.17,align='left'){
    font(c,px,weight);c.fillStyle=shade;c.textAlign=align;c.textBaseline='top';
    for(const l of ls){c.fillText(l,x,y);y+=px*lh;}return y;
  }
  function box(c,x,y,w,h,r,fill,stroke){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}
  }
  function logoDraw(c,x,y,w,h){
    if (logo&&logo.naturalWidth){
      box(c,x,y,w,h,25,'#fffaf0',colors.gold);
      const k=Math.min((w-26)/logo.naturalWidth,(h-26)/logo.naturalHeight);
      c.drawImage(logo,x+(w-logo.naturalWidth*k)/2,y+(h-logo.naturalHeight*k)/2,logo.naturalWidth*k,logo.naturalHeight*k);
    } else {write(c,['MARKAZ','INAYAH'],x+w/2,y+35,38,800,colors.headText,1.02,'center');}
  }
  function header(c,W,heading,period,H) {
    const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,colors.deep);g.addColorStop(.7,design==='minimal'?colors.end:colors.green);g.addColorStop(1,colors.end);
    c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,0,W,H);c.clip();
    if(colors.pattern==='lattice'||colors.pattern==='diagonal'){
      c.strokeStyle='rgba(231,210,148,0.15)';c.lineWidth=2;
      for(let i=0;i<15;i++){const x=W-730+i*70;c.beginPath();c.moveTo(x,-40);c.lineTo(x+330,H+40);c.stroke();if(colors.pattern==='lattice'){c.beginPath();c.moveTo(x+330,-40);c.lineTo(x+30,H+40);c.stroke();}}
    }
    if(colors.pattern==='frame'){c.strokeStyle=colors.gold;c.lineWidth=3;for(const m of [14,22]){c.beginPath();c.roundRect(m,m,W-2*m,H-2*m,20);c.stroke();}}
    c.restore();c.fillStyle=colors.gold;c.fillRect(0,H-9,W,9);
    const left=52;let y=40;
    y=write(c,['JADWAL KAJIAN'],left,y,75,800,colors.headText,1.05);
    const headingSize=heading.length>22?49:60;
    y=write(c,lines(c,heading,W-370,headingSize,800),left,y+6,headingSize,800,colors.gold,1.04);
    write(c,lines(c,period,W-370,30,600),left,y+17,30,600,colors.headText);
    logoDraw(c,W-292,29,220,H-58);
  }
  function listLayout(c,r,showCred) {
    const dateWidth=235, right=290, contentWidth=1600-60-dateWidth-right-58;
    const main=lines(c,title(r),contentWidth,39,800);
    const theme=clean(r.theme)&&clean(r.topic)&&clean(r.theme)!==clean(r.topic)?lines(c,clean(r.theme),contentWidth,25,700):[];
    const person=lines(c,clean(r.speaker)||'Pemateri menyusul',contentWidth,29,700);
    const cred=showCred?lines(c,clean(r.credentials),contentWidth,22,400):[];
    const extra=lines(c,[status(r),clean(r.note),r.recurring?'Kajian rutin pekanan':''].filter(Boolean).join(' · '),contentWidth,22,600);
    const dateLines=lines(c,r.posterHijri,dateWidth-16,32,800).length;const height=Math.max(112,dateLines*38+39,20+main.length*45+theme.length*30+person.length*34+cred.length*26+extra.length*27+14);
    return {r,main,theme,person,cred,extra,height,dateWidth,right};
  }
  function listRow(c,L,y) {
    const {r,main,theme,person,cred,extra,height,dateWidth}=L;const x=20,w=1560;
    box(c,x,y,w,height,12,colors.paper,colors.border);
    box(c,x+7,y+7,dateWidth,height-14,9,colors.green);c.fillStyle=colors.gold;c.fillRect(x+7+dateWidth-4,y+12,3,height-24);
    const hText=lines(c,r.posterHijri,dateWidth-16,32,800);
    const day=weekday[wd(r.posterDate)]+', '+tinyDate(r.posterDate);
    const dH=hText.length*38+30;
    let dy=y+(height-dH)/2;
    dy=write(c,hText,x+7+dateWidth/2,dy,32,800,design==='minimal'?'#e3eee9':colors.gold,1.18,'center');
    write(c,lines(c,day,dateWidth-16,21,700),x+7+dateWidth/2,dy+2,21,700,'#fff',1.16,'center');
    const tx=x+dateWidth+24;let yy=y+10;
    yy=write(c,main,tx,yy,39,800,colors.ink,1.15);
    yy=write(c,theme,tx,yy,25,700,colors.soft,1.2);
    yy=write(c,person,tx,yy,29,700,colors.ink,1.17);
    yy=write(c,cred,tx,yy,22,400,colors.gray,1.17);
    write(c,extra,tx,yy,22,600,colors.warn,1.22);
    const tl=timeLines(r),rx=x+w-18,ty=y+(height-(tl.length===3?89:30))/2;
    write(c,[tl[0]],rx,ty,tl.length===3?36:23,800,colors.green,1.05,'right');
    if(tl.length===3){write(c,[tl[1]],rx,ty+37,29,700,colors.soft,1.05,'right');write(c,[tl[2]],rx,ty+68,18,700,colors.green,1,'right');}
  }
  function recurringLayout(c,r,showCred,w){
    const a=lines(c,weekday[r.weekday].toUpperCase()+' · '+(time(r.time)?time(r.time)+' WAS / '+time(r.time,4)+' WIB':'Jam menyusul'),w-36,22,800);
    const b=lines(c,title(r),w-36,33,800),t=clean(r.theme)&&clean(r.theme)!==clean(r.topic)&&clean(r.topic)?lines(c,r.theme,w-36,24,700):[];
    const p=lines(c,clean(r.speaker)||'Pemateri menyusul',w-36,24,700),d=showCred?lines(c,r.credentials,w-36,19,400):[];
    const n=lines(c,[status(r),clean(r.note)].filter(Boolean).join(' · '),w-36,19,600);
    return {r,a,b,t,p,d,n,h:38+a.length*26+b.length*39+t.length*29+p.length*29+d.length*23+n.length*23+(time(r.time)?24:0)};
  }
  function recurringRow(c,L,x,y,w,h){
    box(c,x,y,w,h,14,colors.green);
    let z=y+15;for(const [arr,px,wt,col,lh] of [[L.a,22,800,design==='minimal'?'#e3eee9':colors.gold,1.18],[L.b,33,800,'#fff',1.18],[L.t,24,700,design==='minimal'?'#e3eee9':colors.gold,1.2],[L.p,24,700,'#fff',1.2],[L.d,19,400,'#e0e8de',1.2],[L.n,19,600,'#ffe6af',1.2]])z=write(c,arr,x+17,z,px,wt,col,lh);
    if(time(L.r.time))write(c,[time(L.r.time,5)+' WITA · '+time(L.r.time,6)+' WIT'],x+17,z+3,19,600,design==='minimal'?'#e3eee9':colors.gold);
  }
  function dailyLayout(c,r,showCred){
    const w=1480;
    const main=lines(c,title(r),w-92,60,800);
    const theme=clean(r.theme)&&clean(r.topic)&&clean(r.theme)!==clean(r.topic)?lines(c,r.theme,w-92,35,700):[];
    const person=lines(c,clean(r.speaker)||'Pemateri menyusul',w-92,40,700);
    const cred=showCred?lines(c,r.credentials,w-92,29,400):[];
    const extra=lines(c,[status(r),clean(r.note),r.recurring?'Kajian rutin pekanan':''].filter(Boolean).join(' · '),w-92,28,600);
    return {r,main,theme,person,cred,extra,h:168+main.length*74+theme.length*44+person.length*48+cred.length*35+extra.length*35+150};
  }
  function dailyRow(c,L,y,h){
    const x=60,w=1480;box(c,x,y,w,h,28,colors.paper,colors.border);
    box(c,x+28,y+28,w-56,77,12,colors.green);
    write(c,[L.r.posterHijri+' H  •  '+weekday[wd(L.r.posterDate)]+', '+fmt(L.r.posterDate,true)],x+48,y+47,35,800,design==='minimal'?'#e3eee9':colors.gold);
    let z=y+135;z=write(c,L.main,x+46,z,60,800,colors.ink,1.23);
    z=write(c,L.theme,x+46,z+5,35,700,colors.soft,1.23);
    z=write(c,L.person,x+46,z+9,40,700,colors.ink,1.2);
    z=write(c,L.cred,x+46,z+3,29,400,colors.gray,1.2);
    write(c,L.extra,x+46,z+8,28,600,colors.warn,1.25);
    const tl=timeLines(L.r),bottom=y+h-111;
    box(c,x+28,bottom,w-56,84,14,colors.light);
    if(tl.length===3){const vals=[time(L.r.time)+' WAS',time(L.r.time,4)+' WIB',time(L.r.time,5)+' WITA',time(L.r.time,6)+' WIT'];vals.forEach((t,i)=>write(c,[t],x+28+(w-56)*(i+.5)/4,bottom+23,32,800,colors.green,1.1,'center'));}
    else write(c,tl,x+w/2,bottom+24,30,700,colors.green,1.1,'center');
  }
  function singleLayout(c,r,showCred){
    const w=1380,main=lines(c,title(r),w,90,800),theme=clean(r.theme)&&clean(r.topic)&&clean(r.theme)!==clean(r.topic)?lines(c,r.theme,w,42,700):[],person=lines(c,clean(r.speaker)||'Pemateri menyusul',w,56,800),cred=showCred?lines(c,r.credentials,w,36,400):[],extra=lines(c,[status(r),clean(r.note),r.recurring?'Kajian rutin pekanan':''].filter(Boolean).join(' · '),w,30,600);
    const textH=main.length*109+theme.length*51+person.length*67+cred.length*44+extra.length*38+90;
    return {r,main,theme,person,cred,extra,textH,h:Math.max(1210,textH+350),single:true};
  }
  function singleRow(c,L,y,h){
    const x=40,w=1520;
    box(c,x,y,w,h,32,colors.paper,colors.border);
    box(c,x+32,y+32,w-64,108,16,colors.green);
    write(c,[L.r.posterHijri+' H  •  '+weekday[wd(L.r.posterDate)]+', '+fmt(L.r.posterDate,true)],x+w/2,y+66,40,800,design==='minimal'?'#fff':colors.gold,1.1,'center');
    const center=x+w/2;const contentTop=y+164,contentBottom=y+h-200;
    let z=contentTop+Math.max(0,(contentBottom-contentTop-L.textH)/2);
    z=write(c,L.theme,center,z,42,700,colors.soft,1.2,'center');
    z=write(c,L.main,center,z+12,90,800,colors.ink,1.21,'center');
    c.fillStyle=colors.gold;c.fillRect(center-100,z+19,200,5);z+=50;
    z=write(c,L.person,center,z,56,800,colors.green,1.2,'center');
    z=write(c,L.cred,center,z+10,36,400,colors.gray,1.22,'center');
    write(c,L.extra,center,z+12,30,600,colors.warn,1.25,'center');
    const t=timeLines(L.r),bottom=y+h-170,ww=(w-64-24)/4;
    if(t.length===3){[time(L.r.time)+' WAS',time(L.r.time,4)+' WIB',time(L.r.time,5)+' WITA',time(L.r.time,6)+' WIT'].forEach((v,i)=>{const bx=x+32+i*(ww+8);box(c,bx,bottom,ww,132,13,colors.light,colors.border);write(c,[v.split(' ')[0]],bx+ww/2,bottom+18,46,800,colors.green,1.1,'center');write(c,[v.split(' ')[1]],bx+ww/2,bottom+78,28,800,colors.soft,1,'center');});}
    else{box(c,x+32,bottom,w-64,132,13,colors.light,colors.border);write(c,t,center,bottom+42,39,700,colors.green,1.1,'center');}
  }
  function render(data){
    const cv=document.createElement('canvas'),c=cv.getContext('2d'),W=1600,head=290,gap=10,showCred=$('[data-mi-cred]').checked;
    const isDaily=mode==='daily'||mode==='session'||((mode==='speaker'||mode==='theme')&&data.rows.length<=2&&data.regular.length===0);
    const one=isDaily&&data.rows.length===1&&data.regular.length===0;
    const list=data.rows.map(r=>one?singleLayout(c,r,showCred):isDaily?dailyLayout(c,r,showCred):listLayout(c,r,showCred));
    const featured=data.featured?lines(c,data.featured,W-120,46,800):[],featureH=featured.length?48+featured.length*56+20:0;
    const rw=(W-50)/2,regular=data.regular.map((r,i)=>recurringLayout(c,r,showCred,i===data.regular.length-1&&data.regular.length%2?W-40:rw));
    const groups=[];for(let i=0;i<regular.length;i+=2)groups.push(regular.slice(i,i+2));
    const regH=groups.length?36+groups.reduce((s,g)=>s+Math.max(...g.map(x=>x.h))+gap,0):0;
    let listH=list.reduce((s,L)=>s+(isDaily?L.h:L.height)+gap,0),foot=75;
    let height=head+20+featureH+listH+regH+foot;
    if(data.missing)height+=45;
    if(isDaily&&list.length===1&&height<1500){const extra=1500-height;list[0].h+=extra;listH+=extra;height+=extra;}
    if(!isDaily&&height<560)height=560;
    cv.width=W;cv.height=Math.ceil(height);
    c.fillStyle=colors.light;c.fillRect(0,0,W,cv.height);
    header(c,W,data.heading,data.period,head);
    let y=head+17;
    if(featured.length){box(c,20,y,W-40,featureH-10,16,colors.paper,colors.border);c.fillStyle=colors.gold;c.fillRect(20,y+4,8,featureH-18);write(c,[mode==='speaker'?'PEMATERI':'TEMA / KITAB'],48,y+12,24,800,colors.soft);write(c,featured,48,y+42,46,800,colors.green,1.2);y+=featureH;}
    for(const L of list){if(L.single)singleRow(c,L,y,L.h);else if(isDaily)dailyRow(c,L,y,L.h);else listRow(c,L,y);y+=(isDaily?L.h:L.height)+gap;}
    if(groups.length){
      write(c,['KAJIAN RUTIN PEKANAN'],20,y+5,26,800,colors.green);y+=36;
      for(const pair of groups){const h=Math.max(...pair.map(x=>x.h));pair.forEach((L,i)=>recurringRow(c,L,20+i*(rw+10),y,pair.length===1?W-40:rw,h));y+=h+gap;}
    }
    if(!list.length&&!regular.length)write(c,['Belum ada kajian pada periode ini.'],W/2,head+58,32,700,colors.ink,1.2,'center');
    if(data.missing){write(c,['Catatan: '+data.missing+' tanggal belum tersedia dalam jadwal resmi.'],24,y+4,22,600,colors.warn);y+=45;}
    const fy=cv.height-foot;
    c.fillStyle=colors.gold;c.fillRect(20,fy,W-40,2);
    write(c,['Mari hadir dan mengambil faedah'],24,fy+14,30,800,colors.green);
    write(c,['www.markazinayah.com'],W-24,fy+14,30,800,colors.green,1.12,'right');
    return cv;
  }
  async function build(){
    if(!schedule)return;
    const n=++buildNum;setBusy(true);output=null;
    try{
      const data=await rowsFor();if(n!==buildNum)return;
      records=data.rows.length+data.regular.length;
      const cv=render(data);output=cv;
      const view=$('[data-mi-preview]'),width=Math.min(cv.width,840),ht=Math.round(cv.height*width/cv.width);
      view.width=width;view.height=ht;view.getContext('2d').drawImage(cv,0,0,width,ht);
      $('[data-mi-count]').textContent=records+' sesi · '+cv.width+' × '+cv.height+' px';
      notify(records?'Data dari jadwal resmi. Periksa kembali sebelum dibagikan.'+(data.missing?' '+data.missing+' tanggal belum tersedia.':''):'Belum ada kajian untuk periode ini.');
      setBusy(false);
    }catch(e){if(n===buildNum){notify('Gagal membuat poster. Coba muat ulang.',true);setBusy(false);}}
  }
  const filename=()=>['jadwal-kajian',mode,['monthly','speaker','theme','session'].includes(mode)?schedule.id:date,mode==='speaker'?selectedSpeaker.replace(/[^a-z0-9]+/gi,'-'):mode==='theme'?selectedTheme.replace(/[^a-z0-9]+/gi,'-').slice(0,60):''].filter(Boolean).join('-')+'.png';
  const blob=()=>new Promise((ok,fail)=>output.toBlob(b=>b?ok(b):fail(Error('PNG tidak tersedia')),'image/png'));
  async function download(share=false) {
    if(!output||!records||busy)return;
    try{
      const b=await blob(),f=new File([b],filename(),{type:'image/png'});
      if(share&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Jadwal Kajian Markaz Inayah'});return;}
      const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=filename();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);
    }catch(e){if(e.name!=='AbortError')notify('Gambar belum dapat diunduh. Coba lagi.',true);}
  }
  function selectMode(next){
    if(!labels[next])return;mode=next;
    root.querySelectorAll('[data-mi-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.miMode===mode)));
    $('[data-mi-more]').value=['session','theme','range'].includes(mode)?mode:'';
    if(schedule){dateSelect();build();}
  }
  const enable=()=>{
    root.querySelectorAll('[data-mi-mode]').forEach(b=>b.addEventListener('click',()=>selectMode(b.dataset.miMode)));
    $('[data-mi-more]').addEventListener('change',e=>{if(e.target.value)selectMode(e.target.value);});
    $('[data-mi-month]').addEventListener('change',e=>loadMonth(e.target.value));
    $('[data-mi-date]').addEventListener('change',e=>{if(e.target.value&&e.target.value>=schedule.startDate&&e.target.value<=lastDate(schedule)){date=e.target.value;if(dateEnd<date||dateEnd>add(date,61))dateEnd=date;dateSelect();build();}});
    $('[data-mi-end]').addEventListener('change',e=>{if(dateOK(e.target.value)&&e.target.value>=date&&e.target.value<=add(date,61)){dateEnd=e.target.value;dateSelect();build();}else{e.target.value=dateEnd;notify('Tanggal akhir harus sesudah tanggal mulai, maksimal 62 hari.',true);}});
    $('[data-mi-speaker]').addEventListener('change',e=>{selectedSpeaker=e.target.value;build();});
    $('[data-mi-theme]').addEventListener('change',e=>{selectedTheme=e.target.value;build();});
    $('[data-mi-session]').addEventListener('change',e=>{selectedSession=e.target.value;build();});
    $('[data-mi-design]').addEventListener('change',e=>{if(palettes[e.target.value]){design=e.target.value;colors=palettes[design];build();}});
    $('[data-mi-cred]').addEventListener('change',build);
    $('[data-mi-refresh]').addEventListener('click',()=>{cache.clear();loadMonth(schedule?.id,false);});
    $('[data-mi-download]').addEventListener('click',()=>download(false));
    $('[data-mi-share]').addEventListener('click',()=>download(true));
    $('[data-mi-share]').hidden=!(navigator.share&&navigator.canShare);
    selectMode(mode);
    const img=new Image();img.onload=()=>{logo=img;if(schedule&&!busy)build();};img.src='/wp-content/uploads/2026/10/cropped-icon-Markaz-scaled-1.png';
    loadMonth();
  };
  enable();
})();
