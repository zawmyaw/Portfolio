{
const $=id=>document.getElementById(id),D=DATA;
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fill=(id,list,fn)=>{if($(id))$(id).innerHTML=list.map(fn).join('')};
const star='<svg viewBox="-50 -50 100 100" aria-hidden="true"><path fill="#7ff0bd" d="M0-50C4-10 10-4 50 0 10 4 4 10 0 50-4 10-10 4-50 0-10-4-4-10 0-50z"/></svg>';
const cover='<svg viewBox="0 0 520 330" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><rect width="520" height="330" fill="#eefaf3"/><rect x="36" y="36" width="230" height="24" rx="4" fill="#0b2a2e"/><rect x="36" y="74" width="150" height="12" rx="4" fill="#9db8b2"/><rect x="36" y="110" width="448" height="130" rx="12" fill="#12423d"/><path d="M62 214C122 90 178 226 226 168S310 132 352 150 420 128 458 134" fill="none" stroke="#5effb5" stroke-width="7" stroke-linecap="round"/><path d="M36 266h448M36 290h448M36 314h290" stroke="#c3d6d0" stroke-width="9"/></svg>';
const item=x=>`<li><strong>${x[2]?`<a href="${e(x[2])}">${e(x[0])}</a>`:e(x[0])}</strong>${x[1]?`<span>${e(x[1])}</span>`:""}</li>`;
// Old links such as Portfolio/#library now open the right page
const moved={'#work':'work','#library':'library','#services':'services','#experience':'experience','#about':'about','#contact':'contact'}[location.hash];
if($('stats')&&moved)location.replace(moved+'.html');
const mb=$('mb'),shut=()=>mb.setAttribute('aria-expanded','false');
mb.onclick=()=>mb.setAttribute('aria-expanded',mb.getAttribute('aria-expanded')!=='true');
addEventListener('click',ev=>{if(!ev.target.closest('nav'))shut()});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){shut();mb.focus()}});
if($('stats')){
for(const k of ['name','role','study','bio'])$(k).textContent=D[k];
$('open').textContent=D.available;$('face').src=D.photo;
if(D.video){$('intro').poster=D.videoCover;$('intro').src=D.video}else $('hello').hidden=true;
if(D.cv)$('cv').href=D.cv;else{$('cv').href='work.html';$('cv').textContent='See my projects'}
$('still').onclick=ev=>{const p=document.querySelector('.hero').classList.toggle('paused');ev.currentTarget.textContent=p?'Play motion':'Pause motion'};
}
if($('photo')){$('ab').textContent=D.about;$('cap').textContent=D.name;$('photo').src=D.photo;$('photo').alt='Portrait of '+D.name}
if($('mail')){$('mail').href='mailto:'+D.email;$('mail').textContent=D.email}
fill('stats',D.stats,s=>`<div><b>${e(s[0])}</b>${e(s[1])}</div>`);
const card=p=>`<article class="work"><div><p class="eye">${e(p[5]||'Project')}</p><h3>${e(p[0])}</h3><p>${e(p[1])}</p><a class="btn full" href="${e(p[2])}">${e(p[3])} <span aria-hidden="true">↗</span></a></div><div class="win"><div class="bar"><i></i><i></i><i></i></div>${p[4]?`<img src="${e(p[4])}" alt="" loading="lazy">`:cover}</div></article>`;
fill('wk',D.projects,card);fill('rs',D.research,card);
const shelves=[['books','Books'],['history','History'],['photos','Photos and pictures'],['videos','Educational videos']].filter(([k])=>D.library[k].length);
fill('lib',shelves,([k,h])=>`<div class="shelf${D.library[k].length>1?'':' one'}"><h3>${h}</h3><ul class="${k}">${D.library[k].map(x=>{
  const link=x[2]||(k==='photos'?x[3]:''),tag=link?'a':'div';
  return`<li><${tag}${link?` href="${e(link)}"`:''}><span class="pic">${x[3]?`<img src="${e(x[3])}" alt="${k==='photos'?e(x[0]):''}" loading="lazy">`:k==='videos'?'':`<span aria-hidden="true">${e(x[0])}</span>`}${k==='videos'?'<i class="play"></i>':''}</span><span class="txt"><strong>${e(x[0])}</strong>${x[1]?`<small>${e(x[1])}</small>`:''}</span></${tag}></li>`}).join('')}</ul></div>`);
fill('sv',D.services,(s,i)=>`<div>${i?'':`<ul class="pills" aria-label="Languages I speak">${D.languages.map(l=>`<li>${e(l)}</li>`).join('')}</ul>`}<h3>${star}${e(s[0])}</h3><p>${e(s[1])}</p></div>`);
fill('sk',D.skills,s=>`<li>${e(s)}</li>`);
// Work experience as a winding road, oldest job first
if($('road')){
const stops=[...D.experience].reverse(),jobs=stops.length;if(D.next)stops.push(D.next);
fill('ex',stops,(j,i)=>`<li class="stop${i<jobs?'':' next'}"><time>${e(j[2])}</time><h3>${e(j[0])}</h3><strong>${e(j[1])}</strong><p>${e(j[3])}</p></li>`);
const road=$('road'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const bend=(p,r)=>p.reduce((d,[x,y],i)=>{
  if(!i)return`M${x} ${y}`;if(i===p.length-1)return d+`L${x} ${y}`;
  const cut=([a,b])=>{const l=Math.hypot(a-x,b-y),k=Math.min(r,l/2)/l;return`${(x+(a-x)*k).toFixed(1)} ${(y+(b-y)*k).toFixed(1)}`};
  return d+`L${cut(p[i-1])}Q${x} ${y} ${cut(p[i+1])}`},'');
const light=()=>{const b=road.getBoundingClientRect(),k=calm.matches?1:Math.min(1,Math.max(0,(innerHeight*.72-b.top)/(road.lit||1)));
  for(const id of ['r1','r2'])$(id).style.strokeDasharray=`${k} 2`};
const draw=()=>{const w=road.clientWidth,big=innerWidth>820,u=big?w/1080:.24,mid=big?w/2:34,off=big?80*u:0,all=[],pins=[];let lit;
  [...$('ex').children].forEach((li,i)=>{const s=i%2?-1:1,x=mid+s*off,y=li.offsetTop+(big?li.offsetHeight/2:52),v=big?1:.62;
    if(!i)all.push([x-s*90*u,Math.min(0,y-150*v)]);
    all.push([x+s*52*u,y-62*v],[x-s*72*u,y-30*v]);const pin=[x+s*14*u,y+2*v];
    pins.push([...pin,i<jobs]);if(i===jobs-1){lit=[...all,pin];road.lit=pin[1]}
    if(i<stops.length-1)all.push([x+s*100*u,y+34*v]);else all.push(pin)});
  const r=big?46:12,W=big?17:8;
  $('r0').setAttribute('d',bend(all,r));$('r0').setAttribute('stroke-width',W);
  for(const [id,k] of [['r1',2.4],['r2',1]]){$(id).setAttribute('d',bend(lit,r));$(id).setAttribute('stroke-width',W*k)}
  const h=big?30:18,q=big?8:5;
  $('pins').innerHTML=pins.map(([x,y,on])=>`<path d="M${x} ${y}v${-h}" stroke="${on?'#fff':'#9fd8d6'}" stroke-width="3"/><circle cx="${x}" cy="${y-h}" r="${q}" fill="${on?'#fff':'#9fd8d6'}"/>`).join('');light()};
new ResizeObserver(draw).observe(road);addEventListener('scroll',()=>requestAnimationFrame(light),{passive:true});calm.addEventListener('change',light);
}
fill('ed',D.education,item);fill('ce',D.certificates,item);
fill('so',D.socials,s=>`<a class="btn" href="${e(s[1])}">${e(s[0])}</a>`);
$('ft').textContent='© '+new Date().getFullYear()+' '+D.name+', '+D.location;
}
