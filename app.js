"use strict";
/* ---------- məzmun ---------- */
const D=[
  {k:'P',n:'Emosiya',s:'Emosiya',c:'var(--p)',q:'Özünü nə qədər şad, sakit və ümidli hiss edirsən?'},
  {k:'E',n:'Dərin maraq',s:'Dərin maraq',c:'var(--e)',q:'Sənə maraqlı gələn işlərə nə qədər dərindən qapılırsan?'},
  {k:'R',n:'Münasibətlər',s:'Münasibət',c:'var(--r)',q:'Yaxınlarından nə qədər dəstək və doğmalıq hiss edirsən?'},
  {k:'M',n:'Həyat mənası',s:'Həyat mənası',c:'var(--m)',q:'Etdiklərinin sənin üçün nə qədər mənası var?'},
  {k:'A',n:'Məqsədə çatma',s:'Məqsədə çatma',c:'var(--a)',q:'Məqsədlərinə doğru nə qədər irəliləyirsən?'}
];
const ITEMS={
  P:['Son vaxtlar özümü şad və sakit hiss edirəm.','Gündəlik həyatımda xoş anlar yaşayıram.','Gələcəyə ümidlə baxıram.'],
  E:['Bir işlə məşğul olarkən vaxtın necə keçdiyini hiss etmirəm.','Gündəlik fəaliyyətlərimdə maraq və həvəs tapıram.','Güclü tərəflərimdən gündəlik həyatımda istifadə edirəm.'],
  R:['Ehtiyacım olanda yaxınlarımdan dəstək alıram.','Ailəm və dostlarımla münasibətlərimdən razıyam.','Başqalarına qayğı göstərdiyimi və özümə qayğı göstərildiyini hiss edirəm.'],
  M:['Etdiklərimin mənası və dəyəri olduğunu hiss edirəm.','Həyatımda məni irəli aparan bir məqsəd var.','Özümdən böyük bir şeyin (ailə, icma, inanc, iş) parçası olduğumu hiss edirəm.'],
  A:['Qoyduğum məqsədlərə doğru irəliləyirəm.','Başladığım işləri sona çatdıra bilirəm.','Etdiklərimlə qürur duyuram.']
};
const WEEKLY={
  P:'Bu həftə özümü nə qədər şad və sakit hiss etdim?',
  E:'Bu həftə nə qədər dərin qapıldığım bir iş və ya məşğuliyyət oldu?',
  R:'Bu həftə yaxınlarımdan nə qədər dəstək və doğmalıq hiss etdim?',
  M:'Bu həftə etdiklərimin nə qədər mənalı olduğunu hiss etdim?',
  A:'Bu həftə məqsədlərim istiqamətində nə qədər irəlilədim?'
};
const EXTRA=[
  {k:'N',t:'Son vaxtlar özümü gərgin, kədərli və ya narahat hiss edirəm.'},
  {k:'L',t:'Son vaxtlar özümü tənha hiss edirəm.'},
  {k:'H',t:'Bədənimin və sağlamlığımın vəziyyətindən razıyam.'}
];
const SAFETY=[
  'Son iki həftədə əhvalım yaxşı olub.',
  'Son iki həftədə enerjim gündəlik işlərə çatıb.',
  'Son iki həftədə gündəlik işlərə marağım olub.',
  'Son iki həftədə yuxudan dincəlmiş halda qalxmışam.'
];
const STRENGTHS=['Maraq','Yaradıcılıq','Öyrənmə həvəsi','Cəsarət','Səbr','Dürüstlük','Mehribanlıq','Minnətdarlıq','Ümid','Yumor','Ədalət','Özünü idarə etmə'];
const EX={
  P:[
    {t:'Üç yaxşı şey',m:'5 dəq, axşam',s:['Yatmazdan əvvəl bu gün baş verən üç yaxşı şeyi yaz.','Hər biri üçün "bu niyə baş verdi?" sualına bir cümlə ilə cavab ver.','Kiçik şeylər də sayılır: ilıq çay, yolda təsadüfi təbəssüm.']},
    {t:'Xoş anı yavaşlat',m:'3 dəq',s:['Gün ərzində xoş olan bir anı seç (yemək, günəş, söhbət).','Ona tam diqqətini ver: nə görürsən, nə eşidirsən, bədəndə nə hiss edirsən?','Anı bir cümlə ilə qeyd et.']}
  ],
  E:[
    {t:'Tək iş, 25 dəqiqə',m:'25 dəq',s:['Bir iş seç və telefonu bildirişsiz rejimə qoy.','25 dəqiqə yalnız bu işlə məşğul ol.','Bitirəndə işin sənə nə qədər maraqlı olduğunu 0-dan 10-a qədər qiymətləndir.']},
    {t:'Gücünü yeni yolla işlət',m:'hər gün 10 dəq',s:['Aşağıdakı güclərindən birini seç.','Bu həftə hər gün onu həyatında təzə bir yolla işlət.','Axşam nə dəyişdiyini bir cümlə ilə yaz.']}
  ],
  R:[
    {t:'Minnətdarlıq mesajı',m:'10 dəq',s:['Həyatında sənə yaxşı təsir etmiş bir nəfəri seç.','Ona konkret nə üçün minnətdar olduğunu 3–4 cümləyə yaz.','Göndər və ya səsli şəkildə söylə.']},
    {t:'Çay süfrəsi ritualı',m:'20 dəq',s:['Yaxın bir adamla həftədə bir dəfə telefonsuz çay içmək üçün vaxt ayır.','Bir-birinizə həftənin "ən yaxşı" və "ən çətin" anını danışın.','Hər biriniz yalnız dinləyin, məsləhət verməyin.']}
  ],
  M:[
    {t:'Dəyərlər qeydi',m:'10 dəq',s:['Sənin üçün ən vacib 3 dəyəri seç (ailə, dürüstlük, öyrənmə və s.).','Bu həftə hər birinə uyğun bir kiçik hərəkətini yaz.','Həftənin sonunda hansını etdiyini qeyd et.']},
    {t:'Kiçik xidmət',m:'15 dəq',s:['Bu həftə kiməsə qarşılıqsız kömək et (qonşu, həmkar, qohum).','Köməkdən sonra özündə nə hiss etdiyini yaz.','Mümkünsə bunu həftəlik vərdişə çevir.']}
  ],
  A:[
    {t:'Kiçik qələbələr siyahısı',m:'5 dəq, axşam',s:['Bu gün etdiyin 3 şeyi yaz, nə qədər kiçik olsa da.','Hər birinin yanında nəyə görə sayıldığını qeyd et.','Həftənin sonunda siyahıya bir daha bax.']},
    {t:'Həftəlik məqsəd, 3 addım',m:'10 dəq',s:['Bu həftə üçün bir məqsəd seç.','Onu 3 konkret addıma böl və hər birinə gün təyin et.','Hər addımı edəndə işarələ.']}
  ]
};
const MIN_GROUP=10;
const FLAG={safety:9,N:8,L:8}; // təcrübi hədlər, klinik olaraq təsdiqlənməyib

/* ---------- vəziyyət ---------- */
const KEY='rifah-yolu-v1';
const AZ_M=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const fd=t=>{const d=new Date(t);return d.getDate()+' '+AZ_M[d.getMonth()]};
const nf=v=>v.toFixed(1).replace('.',',');
const sgn=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',');
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function seed(){
  const base={P:5.0,E:5.7,R:6.3,M:5.0,A:4.6,N:4,L:3,H:6};
  const inc={P:.35,E:.25,R:.15,M:.3,A:.4};
  const weekly=[];
  for(let i=0;i<6;i++){
    const e={t:Date.now()-(5-i)*7*864e5,note:i===5?'Ailə ilə uzun nahar etdik.':''};
    D.forEach((d,j)=>{e[d.k]=Math.round(clamp(base[d.k]+inc[d.k]*i+(((i*7+j*3)%5)-2)*0.15,0,10)*10)/10});
    weekly.push(e);
  }
  return {demo:true,baseline:base,baselineAt:Date.now()-6*7*864e5,safety:14,strengths:['Maraq','Minnətdarlıq','Səbr','Yumor','Yaradıcılıq'],weekly};
}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&v.baseline?v:null}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load()||seed();
let ui={dom:'ALL',mode:null,step:0,ans:{},str:[],wans:{},wnote:'',wdone:false,teamN:24};

const overall=o=>mean(D.map(d=>o[d.k]));
function current(){
  const w=S.weekly.slice(-3);
  if(!w.length) return S.baseline;
  const o={};D.forEach(d=>{o[d.k]=mean(w.map(x=>x[d.k]))});return o;
}
const weakest=o=>D.reduce((a,b)=>o[b.k]<o[a.k]?b:a);
const flagged=()=>S.safety<=FLAG.safety||S.baseline.N>=FLAG.N||S.baseline.L>=FLAG.L;

/* ---------- qrafiklər ---------- */
function radar(now,base){
  const cx=180,cy=170,R=108;
  const pt=(i,v,r=R)=>{const a=(i*72-90)*Math.PI/180;return [cx+Math.cos(a)*r*v/10,cy+Math.sin(a)*r*v/10]};
  const poly=(o)=>D.map((d,i)=>pt(i,o[d.k]).map(x=>x.toFixed(1)).join(',')).join(' ');
  let g='';
  [2,4,6,8,10].forEach(v=>{g+=`<polygon class="ring" points="${D.map((d,i)=>pt(i,v).map(x=>x.toFixed(1)).join(',')).join(' ')}"/>`});
  D.forEach((d,i)=>{const p=pt(i,10);g+=`<line class="axis" x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"/>`});
  g+=`<text class="tick" x="${cx+4}" y="${(cy-R-3).toFixed(0)}">10</text><text class="tick" x="${cx+4}" y="${(cy-R*.5-3).toFixed(0)}">5</text>`;
  if(base) g+=`<polygon class="base-poly" points="${poly(base)}"/>`;
  g+=`<polygon class="now-poly" points="${poly(now)}"/>`;
  D.forEach((d,i)=>{const p=pt(i,now[d.k]);g+=`<circle class="dom" data-act="dom" data-k="${d.k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7" fill="${d.c}" stroke="var(--surface)" stroke-width="2"/>`});
  D.forEach((d,i)=>{
    const p=pt(i,10,R+24);const anchor=p[0]<cx-8?'end':p[0]>cx+8?'start':'middle';
    const dy=i===0?-4:i>=2&&i<=3?10:4;
    const lx=p[0].toFixed(1);
    g+=`<g class="dom" data-act="dom" data-k="${d.k}" tabindex="0" role="button" aria-label="${d.n} ${nf(now[d.k])}, mənasını göstər"><text class="lbl" x="${lx}" y="${(p[1]+dy).toFixed(1)}" text-anchor="${anchor}">${d.s}<tspan x="${lx}" dy="16" font-weight="700" fill="${d.c}" style="font-size:15px">${nf(now[d.k])}</tspan></text></g>`;
  });
  return `<svg viewBox="-30 0 430 340" role="img" aria-label="Rifah radar qrafiki: ${D.map(d=>d.n+' '+nf(now[d.k])).join(', ')}">${g}</svg>`;
}
function trend(){
  const pts=S.weekly.map(w=>({t:w.t,v:overall(w)}));
  if(pts.length<2) return `<p class="muted">Trend xətti üçün ən azı iki həftəlik ölçmə lazımdır. Həftəlik ölçməni "Ölçmə" bölməsində edə bilərsən.</p>`;
  const W=520,H=230,l=34,r=22,t=20,b=30;
  const x=i=>l+(W-l-r)*i/(pts.length-1), y=v=>t+(H-t-b)*(1-v/10);
  let g='';
  [0,5,10].forEach(v=>{g+=`<line class="axis" x1="${l}" x2="${W-r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${l-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`});
  const bv=overall(S.baseline);
  g+=`<line x1="${l}" x2="${W-r}" y1="${y(bv)}" y2="${y(bv)}" stroke="var(--muted)" stroke-dasharray="5 4"/><text class="tick" x="${W-r}" y="${y(bv)-5}" text-anchor="end">başlanğıc ${nf(bv)}</text>`;
  const line=pts.map((p,i)=>`${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  g+=`<polygon points="${l},${y(0)} ${line} ${x(pts.length-1).toFixed(1)},${y(0)}" fill="var(--accent)" fill-opacity=".12"/>`;
  g+=`<polyline points="${line}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach((p,i)=>{
    const last=i===pts.length-1;
    g+=`<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="${last?6:3.5}" fill="${last?'var(--accent)':'var(--surface)'}" stroke="var(--accent)" stroke-width="2"/>`;
    if(i===0||last||pts.length<=7) g+=`<text class="tick" x="${x(i).toFixed(1)}" y="${H-10}" text-anchor="${i===0?'start':last?'end':'middle'}">${fd(p.t)}</text>`;
  });
  const lp=pts[pts.length-1];
  g+=`<text class="lbl" x="${x(pts.length-1).toFixed(1)}" y="${(y(lp.v)-12).toFixed(1)}" text-anchor="end">${nf(lp.v)}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ümumi rifah balının həftəlik trendi, son bal ${nf(lp.v)}">${g}</svg>`;
}

const BAND=v=>v<4?0:v<7?1:2;
const BAND_N=['Aşağı','Orta','Yüksək'];
const DINFO={
  ALL:{what:'Ümumi bal beş sütunun (emosiya, dərin maraq, münasibət, həyat mənası, məqsədə çatma) ortalamasıdır.',t:[
    'Ümumi rifah hazırda aşağıdır və bir neçə sahədə dəstəyə ehtiyac ola bilər. Əvvəlcə psixoloqla söhbət etmək tövsiyə olunur.',
    'Ümumi rifah ortadır: bəzi sahələr güclü, bəziləri inkişaf edə bilər. Ən aşağı sütundan başlamaq səmərəlidir.',
    'Ümumi rifah yüksəkdir. Məqsəd bu səviyyəni qorumaq və güclü tərəflərini daha da inkişaf etdirməkdir.']},
  P:{what:'Gündəlik həyatda şadlıq, sakitlik və gələcəyə ümidlə baxmağı ölçür.',t:[
    'Son vaxtlar şad və sakit anlar azdır. Kiçik xoş anları şüurlu qeyd etmək və istirahətə vaxt ayırmaq kömək edə bilər.',
    'Xoş anlar var, amma davamlı deyil. "Üç yaxşı şey" kimi gündəlik məşqlər bu hissi sabitləşdirə bilər.',
    'Gündəlik həyatda şadlıq və ümid hissi yüksəkdir. Bunu yaxınlarınla paylaşmaq onu daha da gücləndirir.']},
  E:{what:'Sənə maraqlı gələn işlərə dərindən qapılmağı, vaxtın necə keçdiyini hiss etməməyi ölçür.',t:[
    'Məşğul olduğun işlər səni az cəlb edir. Marağını çəkən kiçik bir fəaliyyətə fasiləsiz vaxt ayırmaq faydalıdır.',
    'Bəzən işlərə qapılırsan, bəzən yox. Güclərini gündəlik işlərə daha çox qatmaq maraq və qapılmanı artıra bilər.',
    'İşlərə dərindən qapılırsan, maraq səndə güclüdür. Bu enerjini qoruyaraq istirahətə də yer ayır.']},
  R:{what:'Yaxınlarından dəstək, doğmalıq və qarşılıqlı qayğı hissini ölçür.',t:[
    'Yaxınlarından dəstək və doğmalıq hissi az görünür. Bir nəfərlə keyfiyyətli vaxt keçirmək və ya minnətdarlıq mesajı yazmaq yaxşı başlanğıcdır.',
    'Münasibətlərin var, amma daha dərin ola bilər. Telefonsuz, diqqətli söhbət vaxtı kömək edir.',
    'Güclü dəstək şəbəkən var. Bu ən böyük dayaqlarından biridir. Qoruyub başqalarına da dəstək ola bilərsən.']},
  M:{what:'Etdiklərinin dəyərli olduğunu və səni irəli aparan bir məqsədin olduğunu hiss etməyi ölçür.',t:[
    'Etdiklərinin mənasını az hiss edirsən. Dəyərlərini yazmaq və kiçik bir xidmət etmək məna hissini bərpa edə bilər.',
    'Məna hissi var, amma bəzən itir. Gündəlik işlərini dəyərlərinlə əlaqələndirmək kömək edir.',
    'Həyatında aydın məqsəd və məna hiss edirsən. Bu, çətin dövrlərdə də səni dəstəkləyir.']},
  A:{what:'Məqsədlərə doğru irəliləyişi, işləri sona çatdırmağı və etdiklərinlə qürur duymağı ölçür.',t:[
    'Məqsədlərə doğru irəliləyişi az hiss edirsən. Böyük məqsədi kiçik addımlara bölmək və kiçik qələbələri qeyd etmək kömək edir.',
    'İrəliləyiş var, amma qeyri-sabitdir. Həftəlik 3 addımlıq plan bunu sabitləşdirə bilər.',
    'Məqsədlərə doğru yaxşı irəliləyirsən və etdiklərinlə qürur duyursan. Uğurlarını qeyd etməyi unutma.']}
};
function infoHtml(k){
  const cur=current(),base=S.baseline,all=k==='ALL';
  const d=all?{n:'Ümumi bal',c:'var(--accent)'}:D.find(x=>x.k===k);
  const v=all?overall(cur):cur[k], b=all?overall(base):base[k], bi=BAND(v), dv=v-b, I=DINFO[k];
  return `<div class="dhead"><i class="dot" style="background:${d.c}"></i><h3>${d.n}</h3></div>
  <p><b class="num" style="font-size:22px">${nf(v)}</b> <span class="muted">/ 10</span> <span class="pill">${BAND_N[bi]}</span></p>
  <div class="meter" role="img" aria-label="Bal ${nf(v)}, ${BAND_N[bi]} aralıq"><i></i><i></i><i></i><span class="mark" style="left:${v*10}%"></span></div>
  <div class="meterlbl"><span>Aşağı</span><span>Orta</span><span>Yüksək</span></div>
  <p style="margin-top:12px">${I.t[bi]}</p>
  ${S.weekly.length?`<p class="muted small" style="margin-top:8px">Başlanğıc ${nf(b)} → indi ${nf(v)} (${sgn(dv)})</p>`:''}`;
}
let popK=null;
function closePop(){const p=document.getElementById('pop');if(p)p.remove();popK=null}
function showPop(el,k){
  const had=popK===k&&document.getElementById('pop');
  closePop();if(had)return;
  const p=document.createElement('div');
  p.id='pop';p.className='pop';p.setAttribute('role','dialog');p.setAttribute('aria-label','Balın mənası');
  p.innerHTML=infoHtml(k)+'<button type="button" class="x" data-close aria-label="Bağla">×</button>';
  document.body.appendChild(p);popK=k;
  const r=el.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
  p.style.left=clamp(r.left+r.width/2-w/2,12,Math.max(12,vw-w-12))+'px';
  let top=r.bottom+8;if(top+h>vh-12)top=Math.max(12,r.top-h-8);
  p.style.top=top+'px';
}

/* ---------- görünüşlər ---------- */
function vMap(){
  const cur=current(), base=S.baseline, ov=overall(cur), dv=ov-overall(base), wk=weakest(cur);
  const hasW=S.weekly.length>0;
  let h='';
  if(S.demo) h+=`<div class="banner"><span><b>Nümunə məlumat göstərilir.</b> Bu xəritə uydurma 6 həftəlik tarixçə ilə doldurulub.</span><button class="btn" data-act="go" data-to="olcme">Öz ölçməmi başlat</button></div>`;
  h+=`<div class="head"><h1>Rifah xəritəm</h1><p class="muted">Beş sütun üzrə vəziyyətin və başlanğıcdan bəri dəyişmə. ${hasW?'Xəritə son 3 həftənin ortalamasını göstərir.':'Hələ həftəlik ölçmə yoxdur, xəritə ilkin testi göstərir.'}</p></div>`;
  h+=`<div class="stats">
    <button type="button" class="stat" data-act="dom" data-k="ALL"><div class="v">${nf(ov)}</div><div class="l">Ümumi bal (0–10)</div></button>
    <div class="stat"><div class="v ${dv>=.5?'up':dv<=-.5?'down':''}">${sgn(dv)}</div><div class="l">Başlanğıca nisbətən</div></div>
    <div class="stat"><div class="v">${S.weekly.length}</div><div class="l">Həftəlik ölçmə</div></div>
    <div class="stat"><div class="v" style="color:${wk.c};font-size:22px;padding:6px 0">${wk.s}</div><div class="l">Ən aşağı sütun</div></div>
  </div>`;
  if(flagged()) h+=`<div class="support" role="note"><h3>Özünə qayğı göstərmək vaxtı ola bilər</h3><p style="margin-top:6px">Cavabların son dövrün bir qədər ağır keçdiyinə işarə edir. Bu diaqnoz deyil, sadəcə siqnaldır. Lisenziyalı psixoloqla söhbət faydalı ola bilər.</p></div>`;
  h+=`<div class="grid2">
    <section class="card" aria-labelledby="rt"><h2 id="rt">Radar</h2>${radar(cur,hasW?base:null)}
      <div class="legend"><span><i class="sw"></i>${hasW?'Son 3 həftə':'İlkin test'}</span>${hasW?'<span><i class="sw d"></i>İlkin test</span>':''}</div></section>
    <section class="card" aria-labelledby="tt"><h2 id="tt">Ümumi trend</h2>${trend()}</section>
  </div>`;
  h+=`<section class="card" aria-labelledby="dt"><h2 id="dt">Sütunlar üzrə dəyişmə</h2><p class="muted small">Dəyişmə 0,5-dən azdırsa, bunu ölçmə xətası daxilində sabit say.</p><div class="dlist">`;
  D.forEach(d=>{
    const dv2=cur[d.k]-base[d.k];
    const lab=dv2>=.5?'<span class="pill up">artıb</span>':dv2<=-.5?'<span class="pill down">azalıb</span>':'<span class="pill">sabit</span>';
    h+=`<button type="button" class="drow" data-act="dom" data-k="${d.k}"><i class="dot" style="background:${d.c}"></i><span>${d.n}</span><span class="num">${nf(base[d.k])} → ${nf(cur[d.k])} <span class="${dv2>=.5?'up':dv2<=-.5?'down':'muted'}">(${sgn(dv2)})</span></span>${lab}</button>`;
  });
  h+=`</div></section>`;
  const ex=EX[wk.k][0];
  h+=`<section class="card"><h2>Bu həftə üçün tövsiyə</h2><p style="margin:8px 0 12px">İlk növbədə lisenziyalı psixoloqla konsultasiya tövsiyə olunur. Sonra: <b style="color:${wk.c}">${wk.n}</b> sütunu ən aşağıdır, başlamaq üçün <b>${ex.t}</b> (${ex.m}).</p><button class="btn" data-act="go" data-to="mesqler">Məşqlərə keç</button></section>`;
  return h;
}

function baseSteps(){
  const st=D.map(d=>({title:d.n,intro:d.q,max:10,items:[0,1,2].map(i=>({k:d.k+i,t:ITEMS[d.k][i]})),c:d.c}));
  st.push({title:'Ümumi vəziyyət',intro:'Üç əlavə sual. Bunlar xəritənin yox, kontekstin üçündür.',max:10,items:EXTRA});
  st.push({title:'Son iki həftə',intro:'Dörd qısa sual. Bu qat diaqnoz üçün deyil, lazım olduqda sənə dəstək təklif etmək üçündür.',max:5,items:SAFETY.map((t,i)=>({k:'S'+i,t}))});
  st.push({title:'Güclərin',intro:'Sənə ən çox uyğun gələn 3 ilə 5 gücü seç. Bu, özünü qiymətləndirmədir və məşqləri fərdiləşdirmək üçün istifadə olunur.',pick:true});
  return st;
}
function scaleRow(it,max,ans){
  const n=max+1;
  let b='';
  for(let v=0;v<=max;v++) b+=`<button type="button" role="radio" aria-checked="${ans[it.k]===v}" data-act="ans" data-k="${it.k}" data-v="${v}">${v}</button>`;
  const lo=max===10?'0 = əsla':'0 = heç vaxt', hi=max===10?'10 = tamamilə':'5 = həmişə';
  return `<div class="q"><p id="q-${it.k}">${esc(it.t)}</p><div class="scale ${max===5?'s6':''}" role="radiogroup" aria-labelledby="q-${it.k}">${b}</div><div class="anch"><span>${lo}</span><span>${hi}</span></div></div>`;
}
function stepReady(st,ans){
  if(st.pick) return ui.str.length>=3;
  return st.items.every(it=>typeof ans[it.k]==='number');
}
function vBase(){
  const steps=baseSteps(), st=steps[ui.step], last=ui.step===steps.length-1;
  let h=`<div class="card"><div class="prog" aria-hidden="true"><i style="width:${(ui.step+1)/steps.length*100}%"></i></div>
  <p class="muted small" style="margin:8px 0 14px">Addım ${ui.step+1} / ${steps.length}</p>
  <div class="head"><h2 style="${st.c?'color:'+st.c:''}">${st.title}</h2><p class="muted">${st.intro}</p></div>`;
  if(st.pick){
    h+=`<div class="chips" style="margin:14px 0">${STRENGTHS.map(s=>`<button type="button" class="chip" aria-pressed="${ui.str.includes(s)}" data-act="str" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div><p class="muted small" id="strc">Seçilib: ${ui.str.length} / 5</p>`;
  } else st.items.forEach(it=>{h+=scaleRow(it,st.max,ui.ans)});
  h+=`<div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn ghost" data-act="back" ${ui.step===0?'disabled':''}>Geri</button><button class="btn" id="nextb" data-act="${last?'finish':'next'}" ${stepReady(st,ui.ans)?'':'disabled'}>${last?'Xəritəni yarat':'Növbəti'}</button></div></div>`;
  return h;
}
function vWeekly(){
  if(ui.wdone){
    const e=S.weekly[S.weekly.length-1], wk=weakest(e);
    return `<div class="card"><h2>Ölçmə saxlanıldı</h2><p style="margin:8px 0">Bu həftənin ümumi balı: <b>${nf(overall(e))}</b>. Ən aşağı sütun: <b style="color:${wk.c}">${wk.n}</b>.</p><div class="row"><button class="btn" data-act="go" data-to="xerite">Xəritəmə bax</button><button class="btn ghost" data-act="go" data-to="mesqler">Məşqlər</button></div></div>`;
  }
  let h=`<div class="card"><div class="head"><h2>Həftəlik ölçmə</h2><p class="muted">Cəmi 5 sual, təxminən 1 dəqiqə. Bu qısa forma təcrübi variantdır və ayrıca validasiya tələb edir.</p></div>`;
  D.forEach(d=>{h+=scaleRow({k:'w'+d.k,t:WEEKLY[d.k]},10,ui.wans)});
  h+=`<div class="q"><label for="wnote">İstəyə bağlı qeyd (bu həftədən bir an)</label><textarea id="wnote" rows="2" maxlength="200">${esc(ui.wnote)}</textarea></div>
  <div class="row" style="margin-top:8px"><button class="btn" id="nextb" data-act="saveW" ${D.every(d=>typeof ui.wans['w'+d.k]==='number')?'':'disabled'}>Saxla</button></div></div>`;
  return h;
}
function vMeasure(){
  if(ui.mode===null) ui.mode=S.demo?'base':'weekly';
  let h=`<div class="head"><h1>Ölçmə</h1></div>
  <div><div class="seg" role="group" aria-label="Ölçmə növü"><button data-act="mode" data-mode="weekly" aria-pressed="${ui.mode==='weekly'}">Həftəlik</button><button data-act="mode" data-mode="base" aria-pressed="${ui.mode==='base'}">İlkin test</button></div></div>`;
  if(ui.mode==='base'&&S.demo) h+=`<div class="banner"><span>İlkin testi tamamlayanda nümunə məlumat silinəcək və xəritə yalnız sənin cavablarınla qurulacaq.</span></div>`;
  h+=ui.mode==='base'?vBase():vWeekly();
  return h;
}
function vEx(){
  const cur=current(), wk=weakest(cur);
  let h=`<div class="head"><h1>Məşqlər</h1><p class="muted">Psixoloqla konsultasiyadan sonra istifadə üçün qısa, elmi əsaslı məşqlər. Ən aşağı sütunun məşqləri açıq göstərilir.</p></div>`;
  h+=`<section class="card" style="border-color:var(--accent);border-width:2px"><div class="dhead"><span class="tag">İlk addım</span><h2>Psixoloqla konsultasiya</h2></div><p>Məşqlərə başlamazdan əvvəl lisenziyalı psixoloqla konsultasiya etməyi tövsiyə edirik. Mütəxəssis vəziyyətini qiymətləndirər, hansı məşqlərin sənə uyğun olduğunu və hansı tempi seçəcəyini müəyyən edər. Bu, xüsusilə ilkin testdə və ya "Son iki həftə" suallarında aşağı bal almısansa vacibdir. Məşqlər psixoloji yardımı əvəz etmir, onu tamamlayır.</p></section>`;
  if(S.strengths&&S.strengths.length){
    h+=`<section class="card"><h2>Güclərin</h2><div class="chips" style="margin:10px 0">${S.strengths.map(s=>`<span class="pill">${esc(s)}</span>`).join('')}</div><p>Bu həftə <b>${esc(S.strengths[0])}</b> gücünü hər gün təzə bir yolla işlət. Məsələn, tanış bir işə fərqli yanaşma tap və axşam nəticəni bir cümlə ilə yaz.</p></section>`;
  }
  D.forEach(d=>{
    const rec=d.k===wk.k;
    h+=`<section class="card"><div class="dhead"><i class="dot" style="background:${d.c}"></i><h2>${d.n}</h2>${rec?'<span class="tag">Bu həftə</span>':''}</div>`;
    EX[d.k].forEach((x,i)=>{h+=`<details ${rec&&i===0?'open':''}><summary><span>${x.t}</span><span class="muted small">${x.m}</span></summary><ol>${x.s.map(s=>`<li>${s}</li>`).join('')}</ol></details>`});
    h+=`</section>`;
  });
  return h;
}
const TEAM={base:[5.1,5.6,6.0,4.9,4.6],now:[5.7,6.0,6.4,5.5,5.1]};
function vTeam(){
  const n=ui.teamN, part=n===24?19:6, ok=part>=MIN_GROUP;
  let h=`<div class="head"><h1>Komanda görünüşü</h1><p class="muted">Şirkət rəhbərinin görəcəyi anonim, ümumiləşdirilmiş hesabat. Aşağıdakı rəqəmlər nümunədir.</p></div>
  <div class="banner"><span><b>Nümunə məlumat.</b> Real komandanın nəticələri deyil.</span></div>
  <div class="card tight"><label for="tn" class="small muted">Komanda ölçüsü (nümunə)</label><select id="tn" data-act="team"><option value="24" ${n===24?'selected':''}>24 nəfər, 19 iştirakçı</option><option value="8" ${n===8?'selected':''}>8 nəfər, 6 iştirakçı</option></select></div>`;
  if(!ok){
    h+=`<div class="card"><h2>Nəticələr gizlədilib</h2><p style="margin-top:8px">İştirakçı sayı ${MIN_GROUP}-dan azdır (${part} nəfər). Fərdi cavabların tanınmaması üçün belə qruplarda nəticələr göstərilmir.</p></div>`;
    return h;
  }
  h+=`<div class="stats"><div class="stat"><div class="v">${part}/${n}</div><div class="l">İştirak</div></div><div class="stat"><div class="v">${nf(mean(TEAM.now))}</div><div class="l">Orta bal</div></div><div class="stat"><div class="v up">${sgn(mean(TEAM.now)-mean(TEAM.base))}</div><div class="l">İlkin ölçmədən dəyişmə</div></div><div class="stat"><div class="v">12 h.</div><div class="l">Proqram müddəti</div></div></div>`;
  h+=`<section class="card"><h2>Sütunlar üzrə komanda ortalaması</h2><div class="legend" style="margin-top:6px"><span><i class="sw" style="border-color:var(--line)"></i>ilkin</span><span><i class="sw"></i>indi</span></div><div class="bars">`;
  D.forEach((d,i)=>{h+=`<div class="bar2"><span class="small">${d.s}</span><div class="track" role="img" aria-label="${d.n}: ilkin ${nf(TEAM.base[i])}, indi ${nf(TEAM.now[i])}"><div class="fill b" style="width:${TEAM.base[i]*10}%"></div><div class="fill n" style="width:${TEAM.now[i]*10}%;background:${d.c}"></div></div><span class="num">${nf(TEAM.now[i])}</span></div>`});
  h+=`</div></section><p class="muted small">Bu hesabat işçilərin qiymətləndirilməsi və ya işə qəbul qərarları üçün istifadə olunmamalıdır. Yalnız proqramın təsirini ölçmək üçündür.</p>`;
  return h;
}

/* ---------- yönləndirmə və hadisələr ---------- */
const VIEWS={xerite:['Xəritəm',vMap],olcme:['Ölçmə',vMeasure],mesqler:['Məşqlər',vEx],komanda:['Komanda',vTeam]};
const route=()=>{const h=location.hash.slice(1);return VIEWS[h]?h:'xerite'};
function render(){
  closePop();
  const r=route();
  document.getElementById('nav').innerHTML=Object.keys(VIEWS).map(k=>`<a href="#${k}" ${k===r?'aria-current="page"':''}>${VIEWS[k][0]}</a>`).join('');
  document.getElementById('app').innerHTML=VIEWS[r][1]();
}
function refreshNext(){
  const b=document.getElementById('nextb');if(!b)return;
  if(ui.mode==='base'){b.disabled=!stepReady(baseSteps()[ui.step],ui.ans)}
  else b.disabled=!D.every(d=>typeof ui.wans['w'+d.k]==='number');
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')||(!e.target.closest('.pop')&&!e.target.closest('[data-act="dom"]')))closePop();
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act;
  if(a==='dom'){showPop(el,el.dataset.k);return}
  if(a==='go'){location.hash=el.dataset.to;if(route()===el.dataset.to)render();window.scrollTo(0,0);return}
  if(a==='ans'){
    const k=el.dataset.k,v=+el.dataset.v;
    if(k[0]==='w'&&k.length===2) ui.wans[k]=v; else ui.ans[k]=v;
    el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-checked',b===el?'true':'false'));
    refreshNext();return;
  }
  if(a==='str'){
    const s=el.dataset.s,i=ui.str.indexOf(s);
    if(i>=0)ui.str.splice(i,1);else if(ui.str.length<5)ui.str.push(s);
    el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',ui.str.includes(b.dataset.s)?'true':'false'));
    document.getElementById('strc').textContent='Seçilib: '+ui.str.length+' / 5';
    refreshNext();return;
  }
  if(a==='next'){ui.step++;render();window.scrollTo(0,0);return}
  if(a==='back'){ui.step=Math.max(0,ui.step-1);render();return}
  if(a==='mode'){ui.mode=el.dataset.mode;ui.wdone=false;render();return}
  if(a==='finish'){
    const x=ui.ans,base={};
    D.forEach(d=>{base[d.k]=mean([0,1,2].map(i=>x[d.k+i]))});
    base.N=x.N;base.L=x.L;base.H=x.H;
    S={demo:false,baseline:base,baselineAt:Date.now(),safety:[0,1,2,3].reduce((s,i)=>s+x['S'+i],0),strengths:ui.str.slice(),weekly:[]};
    save();ui={mode:'weekly',step:0,ans:{},str:[],wans:{},wnote:'',wdone:false,teamN:ui.teamN};
    location.hash='xerite';render();window.scrollTo(0,0);return;
  }
  if(a==='saveW'){
    const n=document.getElementById('wnote');
    const en={t:Date.now(),note:n?n.value.trim():''};
    D.forEach(d=>{en[d.k]=ui.wans['w'+d.k]});
    if(S.demo){S={demo:false,baseline:S.baseline,baselineAt:S.baselineAt,safety:S.safety,strengths:S.strengths,weekly:[]}}
    S.weekly.push(en);save();
    ui.wans={};ui.wnote='';ui.wdone=true;render();return;
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closePop();
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g.dom')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});
document.addEventListener('change',e=>{
  if(e.target.id==='tn'){ui.teamN=+e.target.value;render()}
});
document.addEventListener('input',e=>{if(e.target.id==='wnote')ui.wnote=e.target.value});
window.addEventListener('scroll',closePop,{passive:true});
window.addEventListener('resize',closePop);
window.addEventListener('hashchange',()=>{closePop();if(route()!=='olcme'){ui.wdone=false}render()});
render();
