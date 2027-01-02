/* Markaz Inayah: poster jadwal resmi. Sumber hanya endpoint jadwal baca-publik. */
(() => {
  'use strict';
  const root = document.getElementById('jadwal-sepekan');
  if (!root || root.dataset.miReady) return;
  root.dataset.miReady = '1';
  const $ = (sel) => root.querySelector(sel);
  const API = 'https://jadwal-kajian-markaz-inayah.markaz-inayah.chatgpt.site/api/schedule';
  const labels = {daily:'Harian',weekly:'Pekanan',monthly:'Bulanan'};
  const weekday = ['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const colors = {
    green:'#124537', deep:'#102f2a', sage:'#236051', gold:'#d6bc78',
    light:'#f8f4e7', border:'#d6cba8', ink:'#16362d', soft:'#56665e',
    paper:'#fffefa', gray:'#6b706c', warn:'#886027'
  };
  let mode = 'weekly', months = [], schedule = null, date = '', loadNum = 0, buildNum = 0, output = null;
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
  function dateSelect() {
    const sel=$('[data-mi-date]');
    sel.min=schedule.startDate;sel.max=lastDate(schedule);sel.value=date;
    $('[data-mi-datewrap]').hidden=mode==='monthly';
    $('[data-mi-datelabel]').textContent=mode==='weekly'?'Tanggal mulai (7 hari)':'Tanggal kajian';
    $('[data-mi-modehint]').textContent=mode==='monthly'?'Semua tanggal dalam bulan Hijriah yang dipilih. Kajian rutin ditampilkan di bagian bawah.':mode==='weekly'?'Tujuh hari berturut-turut, termasuk kajian rutin pada hari yang bersangkutan.':'Semua sesi pada satu tanggal, termasuk kajian rutin pada hari tersebut.';
  }
  async function loadMonth(id,reset=true) {
    const n=++loadNum; ++buildNum;setBusy(true); output=null;notify('Mengambil jadwal resmi Markaz Inayah…');
    try {
      const data=await api(id);
      if(n!==loadNum)return;
      schedule=data.schedule;
      const t=today();
      if(reset||!date||date<schedule.startDate||date>lastDate(schedule))date=t>=schedule.startDate&&t<=lastDate(schedule)?t:schedule.startDate;
      monthSelect();dateSelect();await build();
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
    if(mode==='monthly'){
      const rows=schedule.rows.filter(r=>r.kind==='daily'&&good(r)).map(r=>({...r,posterDate:r.date,posterHijri:r.day+' '+schedule.name})).sort(sort);
      const regular=schedule.rows.filter(r=>r.kind==='weekly'&&good(r)).sort((a,b)=>a.weekday-b.weekday||(a.time||'').localeCompare(b.time||''));
      return {rows,regular,missing:0,period:monthSpan(schedule),heading:schedule.name.toUpperCase()+' '+schedule.year+' H'};
    }
    const count=mode==='weekly'?7:1, rows=[];let missing=0;
    for(let i=0;i<count;i++){
      const d=add(date,i),m=await getMonthFor(d);
      if(!m){missing++;continue;}
      rows.push(...allDaily(m,d),...weeklyRows(m,d));
    }
    const end=add(date,count-1);
    return {rows:rows.sort(sort),regular:[],missing,period:mode==='weekly'?fmt(date,true)+' – '+fmt(end,true):weekday[wd(date)]+', '+fmt(date,true),heading:mode==='weekly'?'SEPEKAN':'HARIAN'};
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
    if (logo&&logo.naturalWidth){const k=Math.min(w/logo.naturalWidth,h/logo.naturalHeight);c.drawImage(logo,x+(w-logo.naturalWidth*k)/2,y+(h-logo.naturalHeight*k)/2,logo.naturalWidth*k,logo.naturalHeight*k);}
    else {write(c,['MARKAZ','INAYAH'],x+w/2,y+35,38,800,'#fff',1.02,'center');}
  }
  function header(c,W,heading,period,H) {
    const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,colors.deep);g.addColorStop(.7,colors.green);g.addColorStop(1,'#6d6135');
    c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,0,W,H);c.clip();
    c.strokeStyle='rgba(231,210,148,0.10)';c.lineWidth=2;
    for(let i=0;i<12;i++){const x=W-580+i*80;c.beginPath();c.moveTo(x,-40);c.lineTo(x+300,H+40);c.stroke();c.beginPath();c.moveTo(x+330,-40);c.lineTo(x+30,H+40);c.stroke();}
    c.restore();c.fillStyle=colors.gold;c.fillRect(0,H-9,W,9);
    const left=46;let y=38;
    y=write(c,['JADWAL KAJIAN'],left,y,72,800,'#fff',1.05);
    y=write(c,lines(c,heading,W-420,60,800),left,y+4,60,800,colors.gold,1.04);
    write(c,lines(c,period,W-420,30,600),left,y+18,30,600,'#f7f6ee');
    logoDraw(c,W-342,18,292,H-36);
  }
  function listLayout(c,r,showCred) {
    const dateWidth=235, right=290, contentWidth=1600-60-dateWidth-right-58;
    const main=lines(c,title(r),contentWidth,39,800);
    const theme=clean(r.theme)&&clean(r.topic)&&clean(r.theme)!==clean(r.topic)?lines(c,clean(r.theme),contentWidth,25,700):[];
    const person=lines(c,clean(r.speaker)||'Pemateri menyusul',contentWidth,29,700);
    const cred=showCred?lines(c,clean(r.credentials),contentWidth,22,400):[];
    const extra=lines(c,[status(r),clean(r.note),r.recurring?'Kajian rutin pekanan':''].filter(Boolean).join(' · '),contentWidth,22,600);
    const height=Math.max(108,20+main.length*45+theme.length*30+person.length*34+cred.length*26+extra.length*27+14);
    return {r,main,theme,person,cred,extra,height,dateWidth,right};
  }
  function listRow(c,L,y) {
    const {r,main,theme,person,cred,extra,height,dateWidth}=L;const x=20,w=1560;
    box(c,x,y,w,height,12,colors.paper,colors.border);
    box(c,x+7,y+7,dateWidth,height-14,9,colors.green);
    const hText=lines(c,r.posterHijri,dateWidth-16,32,800);
    const day=weekday[wd(r.posterDate)]+', '+tinyDate(r.posterDate);
    const dH=hText.length*38+30;
    let dy=y+(height-dH)/2;
    dy=write(c,hText,x+7+dateWidth/2,dy,32,800,colors.gold,1.18,'center');
    write(c,lines(c,day,dateWidth-16,21,700),x+7+dateWidth/2,dy+2,21,700,'#fff',1.16,'center');
    const tx=x+dateWidth+24;let yy=y+10;
    yy=write(c,main,tx,yy,39,800,colors.ink,1.15);
    yy=write(c,theme,tx,yy,25,700,colors.soft,1.2);
    yy=write(c,person,tx,yy,29,700,'#3d3f32',1.17);
    yy=write(c,cred,tx,yy,22,400,colors.gray,1.17);
    write(c,extra,tx,yy,22,600,colors.warn,1.22);
    const tl=timeLines(r),rx=x+w-18,ty=y+(height-(tl.length===3?89:30))/2;
    write(c,[tl[0]],rx,ty,tl.length===3?36:23,800,colors.green,1.05,'right');
    if(tl.length===3){write(c,[tl[1]],rx,ty+37,29,700,'#584c32',1.05,'right');write(c,[tl[2]],rx,ty+68,18,700,colors.green,1,'right');}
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
    let z=y+15;for(const [arr,px,wt,col,lh] of [[L.a,22,800,colors.gold,1.18],[L.b,33,800,'#fff',1.18],[L.t,24,700,colors.gold,1.2],[L.p,24,700,'#fff',1.2],[L.d,19,400,'#e0e8de',1.2],[L.n,19,600,'#ffe6af',1.2]])z=write(c,arr,x+17,z,px,wt,col,lh);
    if(time(L.r.time))write(c,[time(L.r.time,5)+' WITA · '+time(L.r.time,6)+' WIT'],x+17,z+3,19,600,colors.gold);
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
    write(c,[L.r.posterHijri+' H  •  '+weekday[wd(L.r.posterDate)]+', '+fmt(L.r.posterDate,true)],x+48,y+47,35,800,colors.gold);
    let z=y+135;z=write(c,L.main,x+46,z,60,800,colors.ink,1.23);
    z=write(c,L.theme,x+46,z+5,35,700,colors.soft,1.23);
    z=write(c,L.person,x+46,z+9,40,700,'#3d3f32',1.2);
    z=write(c,L.cred,x+46,z+3,29,400,colors.gray,1.2);
    write(c,L.extra,x+46,z+8,28,600,colors.warn,1.25);
    const tl=timeLines(L.r),bottom=y+h-111;
    box(c,x+28,bottom,w-56,84,14,'#e6eee3');
    if(tl.length===3){const vals=[time(L.r.time)+' WAS',time(L.r.time,4)+' WIB',time(L.r.time,5)+' WITA',time(L.r.time,6)+' WIT'];vals.forEach((t,i)=>write(c,[t],x+28+(w-56)*(i+.5)/4,bottom+23,32,800,colors.green,1.1,'center'));}
    else write(c,tl,x+w/2,bottom+24,30,700,colors.green,1.1,'center');
  }
  function render(data){
    const cv=document.createElement('canvas'),c=cv.getContext('2d'),W=1600,head=274, gap=9, showCred=$('[data-mi-cred]').checked;
    const isDaily=mode==='daily', list=data.rows.map(r=>isDaily?dailyLayout(c,r,showCred):listLayout(c,r,showCred));
    const rw=(W-50)/2, regular=data.regular.map(r=>recurringLayout(c,r,showCred,rw));
    const groups=[];for(let i=0;i<regular.length;i+=2)groups.push(regular.slice(i,i+2));
    const regH=groups.length?36+groups.reduce((s,g)=>s+Math.max(...g.map(x=>x.h))+gap,0):0;
    let listH=list.reduce((s,L)=>s+(isDaily?L.h:L.height)+gap,0),foot=75;
    let height=head+20+listH+regH+foot;
    if(data.missing)height+=45;
    if(isDaily&&list.length===1&&height<1500){const extra=1500-height;list[0].h+=extra;listH+=extra;height+=extra;}
    if(!isDaily&&height<560)height=560;
    cv.width=W;cv.height=Math.ceil(height);
    c.fillStyle=colors.light;c.fillRect(0,0,W,cv.height);
    header(c,W,data.heading,data.period,head);
    let y=head+17;
    for(const L of list){if(isDaily)dailyRow(c,L,y,L.h);else listRow(c,L,y);y+=(isDaily?L.h:L.height)+gap;}
    if(groups.length){
      write(c,['KAJIAN RUTIN PEKANAN'],20,y+5,26,800,colors.green);y+=36;
      for(const pair of groups){const h=Math.max(...pair.map(x=>x.h));pair.forEach((L,i)=>recurringRow(c,L,20+i*(rw+10),y,rw,h));y+=h+gap;}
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
  const filename=()=>['jadwal-kajian',labels[mode].toLowerCase(),mode==='monthly'?schedule.id:date].join('-')+'.png';
  const blob=()=>new Promise((ok,fail)=>output.toBlob(b=>b?ok(b):fail(Error('PNG tidak tersedia')),'image/png'));
  async function download(share=false) {
    if(!output||!records||busy)return;
    try{
      const b=await blob(),f=new File([b],filename(),{type:'image/png'});
      if(share&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Jadwal Kajian Markaz Inayah'});return;}
      const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=filename();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);
    }catch(e){if(e.name!=='AbortError')notify('Gambar belum dapat diunduh. Coba lagi.',true);}
  }
  const enable=()=>{
    root.querySelectorAll('[data-mi-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.miMode;root.querySelectorAll('[data-mi-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(schedule){dateSelect();build();}}));
    $('[data-mi-month]').addEventListener('change',e=>loadMonth(e.target.value));
    $('[data-mi-date]').addEventListener('change',e=>{if(e.target.value&&e.target.value>=schedule.startDate&&e.target.value<=lastDate(schedule)){date=e.target.value;build();}});
    $('[data-mi-cred]').addEventListener('change',build);
    $('[data-mi-refresh]').addEventListener('click',()=>{cache.clear();loadMonth(schedule?.id,false);});
    $('[data-mi-download]').addEventListener('click',()=>download(false));
    $('[data-mi-share]').addEventListener('click',()=>download(true));
    $('[data-mi-share]').hidden=!(navigator.share&&navigator.canShare);
    let started=false;
    const start=()=>{if(started)return;started=true;const img=new Image();img.onload=()=>{logo=img;if(schedule&&!busy)build();};img.src='/wp-content/uploads/2026/12/logo-markaz-terang.png';loadMonth();};
    const openFromHash=()=>{if(location.hash==='#jadwal-sepekan'){root.open=true;start();}};
    root.addEventListener('toggle',()=>{if(root.open)start();});
    window.addEventListener('hashchange',openFromHash);
    openFromHash();if(root.open)start();
  };
  enable();
})();
