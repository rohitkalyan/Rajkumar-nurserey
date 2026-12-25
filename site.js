/* Plants and photos come from catalogue.js, which admin.html edits. */
{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const phone='919849931113',greeting='Hello Sree Rajkumar Nursery Gardens, please share pricing and availability for';

const cat=self.CATALOGUE||{plants:[]},plants=cat.plants.filter(p=>p.photos.length);
/* H is the same list made safe to place in HTML */
const safe=v=>Array.isArray(v)?v.map(safe):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[esc(k),safe(x)])):esc(v);
const H=safe(plants),n=plants.length;
const src=(i,j)=>H[i].photos[j].src,label=(i,j)=>H[i].photos[j].label,alt=(i,j)=>`${H[i].name}: ${label(i,j)}`;
const cover=i=>Math.max(0,plants[i].photos.findIndex(f=>f.src===plants[i].cover));
const find=s=>{for(let i=0;i<n;i++){const j=plants[i].photos.findIndex(f=>f.src===s);if(j>=0)return [i,j]}};
const picks=list=>(list||[]).map(find).filter(Boolean);

const icons=['M12 3Q4 13 6.500 17A6.500 6.500 0 0 0 17.500 17Q20 13 12 3Z','M16.500 12A4.500 4.500 0 1 0 7.500 12A4.500 4.500 0 1 0 16.500 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.300 6.300M17.700 17.700L19 19M5 19L6.300 17.700M17.700 6.300L19 5','M3 16H21M6 20H18M12 16V9Q5 10 5 4Q12 3 12 9Q13 4 20 5Q19 11 12 11','M3 11L12 3L21 11M5 9.500V21H19V9.500M10 21V14H14V21'];
const care=p=>`<ul class="care">${p.care.map((c,k)=>`<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k%4]}"/></svg>${c}</li>`).join('')}</ul>`;

/* soft tick, as on the original site */
let ac,sound=true;
const tick=()=>{if(!sound)return;try{
 ac??=new AudioContext();if(ac.state==='suspended')ac.resume().catch(()=>{});
 const b=ac.createBuffer(1,Math.floor(ac.sampleRate*.036),ac.sampleRate),d=b.getChannelData(0);
 for(let k=0;k<d.length;k++){const x=k/ac.sampleRate;d[k]=(.095*(Math.random()*2-1)+.06*Math.sin(2700*x))*Math.exp(-x*165)}
 const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}catch{}};
$('#sound').onclick=e=>{sound=!sound;e.target.textContent=sound?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',sound);tick()};

/* hero fronds */
const leafFrond=(len,n)=>{let l='',r='';for(let k=1;k<=n;k++){const t=k/n,x=len*t,y=.24*len*t*t,s=len*.23*Math.sin(Math.PI*Math.min(1,t*.86+.12));
 l+=`M${x} ${y}q${s*.35} ${-s*.35} ${s*.75} ${-s}q${-s*.62} ${s*.35} ${-s*.95} ${s*.92}z`;r+=`M${x} ${y}q${s*.1} ${s*.55} ${s*.4} ${s}q${-s*.5} ${-s*.4} ${-s*.62} ${-s*.95}z`}
 return `<path d="${l}" fill="#566439"/><path d="${r}" fill="#3b472a"/><path d="M0 0Q${len*.5} 0 ${len} ${.24*len}" fill="none" stroke="#cdb983" stroke-opacity=".55" stroke-width="3"/>`};
const drawFronds=()=>{const w=innerWidth,s=Math.max(170,Math.min(w*.27,380)),f=(x,y,a,k,d,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1) rotate(${a})"><g class="frond" style="transform-origin:0 0;animation-delay:${d}s">${leafFrond(s*k,26)}</g></g>`;
 $('#fronds').innerHTML=f(w+20,70,12,1,-1,1)+f(w+20,90,48,.9,-4,1)};
drawFronds();let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW){lastW=innerWidth;drawFronds()}});

/* sliding opening screen: each bar fills, then the next photo wipes in */
const hero=$('#hero'),sky=$('#sky');let slides=picks(cat.hero),hi=0,held=false;
if(!slides.length&&n)slides=[[0,cover(0)]];
sky.innerHTML=slides.map(([i,j],k)=>`<div class="${k?'':'on'}"><img src="${src(i,j)}" alt="${k?'':alt(i,j)}" ${k?'loading="lazy"':'fetchpriority="high"'}></div>`).join('');
$('#bars').innerHTML=slides.length>1?slides.map(([i,j],k)=>`<button type="button" data-hero="${k}" class="${k?'':'on'}" aria-label="Show photo ${k+1} of ${slides.length}"><i></i></button>`).join(''):'';
$('#pause').hidden=slides.length<2;
const heroCap=()=>{if(slides.length){const [i,j]=slides[hi];$('#hcap').textContent=`${plants[i].name}, ${plants[i].photos[j].label.toLowerCase()}`}};heroCap();
function heroTo(k,dir=1){k=(k+slides.length)%slides.length;if(k===hi)return;const d=sky.children,b=$('#bars').children;
 for(const x of d)x.className='';sky.dataset.dir=dir;d[hi].className='was';d[k].className='on';b[hi].className='';b[k].className='on';
 d[hi].firstChild.alt='';d[k].firstChild.alt=`${plants[slides[k][0]].name}: ${plants[slides[k][0]].photos[slides[k][1]].label}`;hi=k;heroCap()}
$('#bars').addEventListener('animationend',e=>{if(e.animationName==='fill')heroTo(hi+1)});
const still=()=>hero.classList.toggle('still',held||scrollY>innerHeight*.8||!!document.querySelector('dialog[open]'));
$('#pause').onclick=e=>{held=!held;const b=e.currentTarget;b.setAttribute('aria-label',held?'Play slideshow':'Pause slideshow');b.innerHTML=`<svg viewBox="0 0 16 16"><path d="${held?'M3 1L15 8L3 15Z':'M2 1H6V15H2ZM10 1H14V15H10Z'}"/></svg>`;still()};
const swipe=(el,go,skip)=>{let x=null,y=0;el.addEventListener('pointerdown',e=>{x=skip(e.target)?null:e.clientX;y=e.clientY});
 el.addEventListener('pointerup',e=>{if(x===null)return;const a=x-e.clientX,b=y-e.clientY;x=null;if(Math.abs(a)>40&&Math.abs(a)>1.4*Math.abs(b))go(Math.sign(a))})};
if(slides.length>1)swipe(hero,d=>heroTo(hi+d,d),t=>t.closest('a,button'));
hero.style.touchAction='pan-y';
$('#leaves').innerHTML=Array.from({length:8},(_,k)=>`<svg viewBox="0 0 20 30" style="left:${(k*37+8)%96}%;animation-delay:${-k*2.3}s;animation-duration:${12+k%4*2.5}s;scale:${.7+k%3*.25}"><path d="M10 0Q22 14 10 30Q-2 14 10 0Z"/></svg>`).join('');

const onScroll=()=>{$('#nav').classList.toggle('on',scrollY>innerHeight*.6);still()};addEventListener('scroll',onScroll,{passive:true});onScroll();
const spots=[...document.querySelectorAll('#dots a')],spy=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)for(const a of spots){const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}},{rootMargin:'-50% 0px -50% 0px'});
for(const a of spots)spy.observe($(a.hash));

/* plant cards */
$('#panels').classList.toggle('many',n>5);
$('#panels').innerHTML=plants.map((p,i)=>`<button class="panel" type="button" style="--n:${i%4}" data-open="${i},${cover(i)}"><img src="${src(i,cover(i))}" alt="${alt(i,cover(i))}"><i class="plus"></i><span><strong>${H[i].name}</strong>${H[i].alt}<em>${H[i].range}</em></span></button>`).join('');

/* gallery pages */
const reel=$('#reel'),shots=picks(cat.gallery);let ri=0;
$('#photos').hidden=!shots.length;
reel.innerHTML=shots.map(([i,j])=>`<button type="button" data-open="${i},${j}"><img loading="lazy" src="${src(i,j)}" alt="${alt(i,j)}"><span>${H[i].name}, ${label(i,j).toLowerCase()}</span></button>`).join('');
const pitch=()=>reel.children.length>1?reel.children[1].offsetLeft-reel.children[0].offsetLeft:1;
const reelMark=()=>{ri=Math.max(0,Math.min(shots.length-1,Math.round(reel.scrollLeft/pitch())));$('#rnum').textContent=`${ri+1} / ${shots.length}`;$('#rfill').style.transform=`scaleX(${(ri+1)/shots.length})`};
const reelTo=(k,smooth=true)=>reel.scrollTo({left:k*pitch(),behavior:smooth&&!calm.matches?'smooth':'instant'});
if(shots.length){reelTo(shots.length>4?2:0,false);reelMark();reel.addEventListener('scroll',reelMark,{passive:true});
 const go=d=>{reelTo((ri+d+shots.length)%shots.length);tick()};$('#rprev').onclick=()=>go(-1);$('#rnext').onclick=()=>go(1);
 reel.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}})}

/* size guide drawing: works for the plants with key "cycas" and "nolina" */
const stage=$('#stage'),G=478;let gp=0,shape=0,shown=5,raf=0;
const middle=t=>{const v=(t.match(/\d+(\.\d+)?/g)||[]).map(Number);return v.length?v.reduce((a,b)=>a+b)/v.length:NaN};
const guides=['cycas','nolina'].flatMap((key,s)=>{const i=plants.findIndex(p=>p.key===key);if(i<0)return [];const [name,vals]=Object.entries(plants[i].opts)[0]||['',[]],feet=vals.map(middle);
 return feet.length&&feet.every(f=>f>0&&f<=60)?[{i,s,name,vals,feet,at:Math.min(feet.length-1,s?5:4)}]:[]});
const full=(p,v)=>p?v:v+2;
const strands=(x,y,r,n,w,cols,droop,spread)=>{let o='';for(let k=0;k<n;k++){const t=n>1?k/(n-1)*2-1:0,a=t*spread,l=r*(.86+.14*Math.cos(k*2.4)),ex=x+Math.sin(a)*l*1.05,ey=y-Math.cos(a)*l*.8+droop*r*Math.abs(t)**1.6;
 o+=`<path d="M${x} ${y}Q${x+Math.sin(a)*l*.62} ${y-Math.cos(a)*l*.95-r*.12} ${ex} ${ey}" fill="none" stroke="${cols[k%cols.length]}" stroke-width="${w}" ${cols.dash?`stroke-dasharray="${cols.dash}"`:''}/>`}return o};
function scene(v){
 const h=full(shape,v),top=Math.max(h,6.5)*1.1,P=440/top,step=top>14?5:top>9?2:1,cx=500;let o='';
 for(let f=step;f<=top;f+=step)o+=`<path d="M90 ${G-f*P}H800" stroke="#2b281d" stroke-opacity=".16" stroke-width="1.5"/><text x="0" y="${G-f*P+8}" font-weight="600" fill="#2b281d">${f} ft</text>`;
 o+=`<path d="M-3000 ${G}H4000V521H-3000Z" fill="#2b281d"/>`;
 const u=5.5*P/100,px=190;
 o+=`<g transform="translate(${px} ${G}) scale(${u})" fill="#9d4d2e"><circle cx="0" cy="-93" r="7"/><path d="M-5 -84Q-12 -83 -13 -75L-16 -50Q-16 -46 -13 -46Q-11 -46 -10.500 -49L-8 -68L-8 -44L-9 -3Q-9 0 -5 0Q-2 0 -1.500 -3L0 -40L1.500 -3Q2 0 5 0Q9 0 9 -3L8 -44L8 -68L10.500 -49Q11 -46 13 -46Q16 -46 16 -50L13 -75Q12 -83 5 -84Z"/></g>`;
 if(!shape){const w=P*(.42+v*.03),t=G-v*P,r=P*2.7,rows=Math.max(3,Math.round(v*3.5));
  const back=['#3f4c2a'],mid=['#566439','#65743f'],soft=['#8a9550'];for(const c of [back,mid,soft])c.dash=`${Math.max(1.6,P*.05)} ${Math.max(1,P*.028)}`;
  o+=strands(cx,t,r,15,P*.4,back,.75,1.75);
  o+=`<path d="M${cx-w*1.12} ${G}L${cx-w*.9} ${t}H${cx+w*.9}L${cx+w*1.12} ${G}Z" fill="#5a3d28"/><path d="M${cx+w*.2} ${G}L${cx+w*.2} ${t}H${cx+w*.9}L${cx+w*1.12} ${G}Z" fill="#3d281a"/>`;
  for(let k=0;k<rows;k++){const y=t+(k+.5)*(G-t)/rows;o+=`<path d="M${cx-w} ${y}q${w*.5} ${P*.13} ${w} 0t${w} 0" fill="none" stroke="#a98054" stroke-width="${Math.max(1.5,P*.035)}"/>`}
  o+=strands(cx,t,r*.95,12,P*.34,mid,.5,1.45)+strands(cx,t,r*.62,7,P*.24,soft,.1,.8);
  o+=`<path d="M${cx+w*1.12+P*.35} ${t}V${G}" stroke="#9d4d2e" stroke-width="4"/><path d="M${cx+w*1.12+P*.35-9} ${t}h18" stroke="#9d4d2e" stroke-width="4"/>`}
 else{const r=Math.max(.42,h*.17)*P,H=h*P,b=H*.085+P*.1,c=['#566439','#6c7a42','#929c58','#3f4c2a'],sw=Math.max(1.6,r*.05),many=v>=5;
  const heads=many?[[-.17,.68],[.17,.72],[-.05,.85],[.09,.62]]:[[0,.82]],fy=G-H*(many?.42:.8);
  o+=`<path d="M${cx-b*1.7} ${G}C${cx-b*1.9} ${G-H*.13} ${cx-b*.62} ${G-H*.14} ${cx-b*.42} ${fy}H${cx+b*.42}C${cx+b*.62} ${G-H*.14} ${cx+b*1.9} ${G-H*.13} ${cx+b*1.7} ${G}Z" fill="#a58a6b"/><path d="M${cx+b*.1} ${G}C${cx+b*.5} ${G-H*.14} ${cx+b*.1} ${G-H*.2} ${cx+b*.1} ${fy}H${cx+b*.42}C${cx+b*.62} ${G-H*.14} ${cx+b*1.9} ${G-H*.13} ${cx+b*1.7} ${G}Z" fill="#7c6449"/>`;
  if(many)for(const [x,y] of heads)o+=`<path d="M${cx} ${fy+6}Q${cx+x*H*.35} ${G-H*(y-.14)} ${cx+x*H} ${G-H*y}" fill="none" stroke="#8d7456" stroke-width="${b*.42}" stroke-linecap="round"/>`;
  for(const [x,y] of heads)o+=strands(cx+x*H,G-H*y,r,30,sw,c,1.25,2)}
 stage.innerHTML=o}
function grow(){const g=guides[gp],goal=g.feet[g.at],from=shown,t0=performance.now(),r=$('#gsize'),v=g.vals[g.at];shape=g.s;
 $('#glabel').textContent=g.name;$('#gval').textContent=v;r.max=g.feet.length-1;r.value=g.at;r.setAttribute('aria-valuetext',v);
 stage.setAttribute('aria-label',`Drawing of ${plants[g.i].name}, ${g.name.toLowerCase()} ${v}, beside a person 5½ ft tall`);
 cancelAnimationFrame(raf);if(calm.matches){shown=goal;return scene(goal)}
 const f=now=>{const t=Math.max(0,Math.min(1,(now-t0)/600));shown=from+(goal-from)*(1-(1-t)**4);scene(shown);if(t<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
for(const e of document.querySelectorAll('#sizes,[href="#sizes"]'))e.hidden=!guides.length;
if(guides.length){
 $('#gplant').innerHTML=guides.map((g,k)=>`<label class="chip"><input type="radio" name="gp" id="gp${k}" value="${k}" ${k?'':'checked'}><span>${H[g.i].name.split(' ')[0]}</span></label>`).join('');
 $('#gsize').oninput=e=>{guides[gp].at=+e.target.value;tick();grow()};
 $('#gplant').onchange=e=>{gp=+e.target.value;tick();grow()};
 $('#gopen').onclick=()=>{const g=guides[gp];visit(g.i,cover(g.i),null,g.at)};
 shape=guides[0].s;shown=guides[0].feet[guides[0].at];scene(shown);grow()}

/* plant pages: the address changes to #plant-..., so the back button and shared links work */
const dlg=$('#plant'),cartDlg=$('#cart'),root=document.documentElement;let cur=0,side=0,want=null,inside=false,quick=false,after=null,turn=0;
const stepper=(q,k)=>`<div class="step" data-k="${k}"><button type="button" data-d="-1" aria-label="Decrease quantity">−</button><input type="number" id="q${k}" min="1" step="1" inputmode="numeric" value="${q}" aria-label="Quantity"><button type="button" data-d="1" aria-label="Increase quantity">+</button></div>`;
function draw(i,j,size){cur=i;side=j;const p=H[i],nx=(i+1)%n;
 dlg.innerHTML=`<div class="pbar"><button class="back" type="button" data-close>← All plants</button>${n>1?`<span>${i+1} / ${n}</span><button class="round" type="button" data-page="-1" aria-label="Previous plant">←</button><button class="round" type="button" data-page="1" aria-label="Next plant">→</button>`:''}</div>
 <div class="shot"><img draggable="false" src="${src(i,j)}" alt="${alt(i,j)}">${p.photos.length>1?`<div class="bar"><button class="round" type="button" data-flip="-1" aria-label="Previous photo">←</button><span aria-live="polite"></span><button class="round" type="button" data-flip="1" aria-label="Next photo">→</button></div><div class="thumbs">${p.photos.map((f,k)=>`<button type="button" data-side="${k}" aria-label="${f.label}"><img src="${f.src}" alt=""></button>`).join('')}</div>`:''}</div>
 <div class="info"><div><h2 id="pname">${p.name}</h2><p class="bot">${p.alt}</p></div>${p.care.length?care(p):''}${p.note?`<p>${p.note}</p>`:''}
 <form>${Object.entries(p.opts).map(([k,vals],a)=>`<fieldset><legend>${k}</legend><div class="chips">${vals.map((v,b)=>`<label class="chip"><input type="radio" required name="o${a}" id="o${a}-${b}" value="${v}" ${!a&&b===size?'checked':''}><span>${v}</span></label>`).join('')}</div></fieldset>`).join('')}
 <div class="buy">${stepper(1,'n')}<button class="btn dark">Add to enquiry</button></div></form>
 ${n>1?`<button class="nextp" type="button" data-page="1"><span><small>Next plant</small>${H[nx].name}</span><b>→</b></button>`:''}</div>`;
 mark();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const mark=()=>{const s=dlg.querySelector('.bar span');if(!s)return;s.textContent=`${plants[cur].photos[side].label} (${side+1} of ${plants[cur].photos.length})`;
 dlg.querySelectorAll('.thumbs button').forEach((b,k)=>{b.classList.toggle('on',k===side);if(k===side){const t=b.parentElement;t.scrollLeft=b.offsetLeft-t.offsetLeft-t.clientWidth/2+26}})};
function flipTo(k,d){const m=plants[cur].photos.length,im=dlg.querySelector('.shot>img');side=(k+m)%m;im.src=plants[cur].photos[side].src;im.alt=`${plants[cur].name}: ${plants[cur].photos[side].label}`;mark();tick();
 if(!calm.matches)im.animate([{transform:`translateX(${d*22}%) scale(.94)`,opacity:.2},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})}
const flip=d=>{if(plants[cur].photos.length>1)flipTo(side+d,d)};

/* morph(name): run a change as an animated page transition where the browser supports it */
let named=[];const nameIt=(el,v)=>{if(el){el.style.viewTransitionName=v;named.push(el)}},unname=()=>{for(const e of named)e.style.viewTransitionName='';named=[]};
function morph(before,change,later){unname();const me=++turn;
 if(quick||calm.matches||!document.startViewTransition){change();quick=false;return}
 before();const vt=document.startViewTransition(()=>{unname();change();later()});vt.ready.catch(()=>{});
 vt.finished.catch(()=>{}).then(()=>{if(me===turn){unname();delete root.dataset.go}})}
const seen=el=>{const r=el?.getBoundingClientRect();return r&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
function route(){const m=location.hash.match(/^#plant-([a-z0-9-]+)$/),i=m?plants.findIndex(p=>p.key===m[1]):-1,w=want;want=null;
 if(i>=0){const j=w?.j??cover(i),size=w?.size??0;
  if(dlg.open){if(i!==cur||w){if(w?.dir)root.dataset.go=w.dir;morph(()=>nameIt(dlg,'page'),()=>draw(i,j,size),()=>nameIt(dlg,'page'))}}
  else morph(()=>nameIt(w?.el,'shot'),()=>draw(i,j,size),()=>{if(w?.el)nameIt(dlg.querySelector('.shot>img'),'shot')})}
 else if(dlg.open){const card=$(`#panels [data-open^="${cur},"] img`),back=seen(card);
  morph(()=>{if(back)nameIt(dlg.querySelector('.shot>img'),'shot')},()=>{dlg.close();inside=false},()=>{if(back)nameIt(card,'shot')});after?.();after=null}
 still()}
addEventListener('hashchange',route);
function visit(i,j,el,size=0,dir=0){want={j,el,size,dir};const h='#plant-'+plants[i].key;if(location.hash===h)return route();if(dlg.open)location.replace(h);else{inside=true;location.hash=h}}
const leave=()=>{if(inside)history.back();else{history.replaceState(null,'',location.href.split('#')[0]);route()}};
const page=d=>{const i=(cur+d+n)%n;tick();visit(i,cover(i),null,0,d)};
dlg.addEventListener('cancel',e=>{e.preventDefault();leave()});
swipe(dlg,flip,t=>!t.closest('.shot')||t.closest('button'));
dlg.addEventListener('keydown',e=>{if(!e.target.matches('input')&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();flip(e.key==='ArrowLeft'?-1:1)}});
dlg.addEventListener('change',e=>{if(e.target.type==='radio')tick()});
dlg.addEventListener('submit',e=>{e.preventDefault();const o=[...dlg.querySelectorAll('fieldset input:checked')].map(r=>r.value),q=num(dlg.querySelector('.step input')),key=plants[cur].key,same=cart.find(c=>c.key===key&&c.o.join()===o.join());
 same?same.q+=q:cart.push({key,o,q});save();tick();const im=dlg.querySelector('.shot>img'),r=im.getBoundingClientRect(),s=im.src;quick=true;after=()=>fly(s,r);leave()});
function fly(s,r){if(calm.matches)return;const b=$('#bag'),t=b.getBoundingClientRect();
 const im=Object.assign(new Image(),{src:s,className:'fly',alt:''}),w=Math.min(r.width,300),h=w*1.25,x=r.left+(r.width-w)/2,y=r.top+(r.height-h)/2;im.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;document.body.append(im);
 im.animate([{transform:'none'},{transform:`translate(${t.left+t.width/2-x-w/2}px,${t.top+t.height/2-y-h/2}px) scale(.08)`}],{duration:750,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>{im.remove();b.animate([{scale:1},{scale:1.18},{scale:1}],{duration:420,easing:'ease-out'})}}

/* enquiry list */
const num=a=>+(a.value=Math.min(9999,Math.max(1,Math.floor(+a.value)||1))),plantOf=c=>plants.findIndex(p=>p.key===c.key);
let cart=[];
try{cart=(JSON.parse(localStorage.getItem('srn-enquiry'))||[]).map(c=>c.key?c:{...c,key:['cycas','nolina','zz','snake'][c.i]}).filter(c=>plantOf(c)>=0&&Array.isArray(c.o)&&c.o.length===Object.keys(plants[plantOf(c)].opts).length&&c.q>0)}catch{}
const words=c=>Object.keys(plants[plantOf(c)].opts).map((k,x)=>`${k}: ${c.o[x]}`).join(', ');
function save(){try{localStorage.setItem('srn-enquiry',JSON.stringify(cart))}catch{}
 $('#count').textContent=cart.length;$('#send').href=`https://wa.me/${phone}?text=`+encodeURIComponent(greeting+'\n\n'+cart.map(c=>`• ${plants[plantOf(c)].name}${c.o.length?' — '+words(c):''} × ${c.q}`).join('\n')+'\n\nThank you.')}
function list(){$('#cend').hidden=!cart.length;
 $('#items').innerHTML=cart.length?cart.map((c,k)=>{const i=plantOf(c);return `<div class="item"><img src="${src(i,cover(i))}" alt=""><h3>${H[i].name}</h3><p>${esc(words(c))}</p><div>${stepper(+c.q,k)}<button class="rm" type="button" data-rm="${k}">Remove</button></div></div>`}).join(''):`<div class="empty"><p>Nothing here yet. Choose a plant and a size, and it will be added to one WhatsApp message.</p><button class="btn dark" type="button" data-browse>Browse plants</button></div>`}
const openCart=()=>{list();cartDlg.showModal();still()};$('#bag').onclick=openCart;$('#bag2').onclick=openCart;cartDlg.addEventListener('close',still);save();
const setQ=a=>{const q=num(a),k=a.closest('.step').dataset.k;if(k!=='n'){cart[k].q=q;save()}};
document.addEventListener('change',e=>{if(e.target.matches('.step input'))setQ(e.target)});

document.addEventListener('click',e=>{const t=e.target,b=t.closest('button');
 if(t===cartDlg){if(e.clientX<t.getBoundingClientRect().left)t.close();return}
 if(!b)return;const d=b.dataset;
 if(d.open){const [i,j]=d.open.split(',').map(Number);visit(i,j,b.querySelector('img'))}
 else if(d.hero)heroTo(+d.hero,+d.hero<hi?-1:1);
 else if(d.page)page(+d.page);
 else if(d.flip)flip(+d.flip);
 else if(d.side){if(+d.side!==side)flipTo(+d.side,+d.side<side?-1:1)}
 else if('close' in d)b.closest('dialog')===dlg?leave():cartDlg.close();
 else if(d.d){const a=b.parentElement.querySelector('input');a.value=+a.value+ +d.d;setQ(a);tick()}
 else if(d.rm){cart.splice(+d.rm,1);save();list()}
 else if('browse' in d){cartDlg.close();$('#plants').scrollIntoView()}});

/* printable catalogue, one plant per page */
$('#doprint').onclick=async()=>{$('#print').innerHTML=H.map((p,i)=>`<div class="sheet"><strong>Sree Rajkumar Nursery Gardens</strong><h2>${p.name}</h2><p>${p.alt}</p><div class="two">${p.photos.slice(0,2).map((f,j)=>`<img src="${f.src}" alt="${alt(i,j)}">`).join('')}</div>${care(p)}${Object.entries(p.opts).map(([k,v])=>`<p><strong>${k}:</strong> ${v.join(', ')}</p>`).join('')}<p>${p.note}</p><p>WhatsApp +91 98499 31113, Instagram @rajkumar94466<br>Kadiyam, Rajahmundry, East Godavari District, Andhra Pradesh</p></div>`).join('');
 await Promise.all([...document.querySelectorAll('#print img')].map(i=>i.decode().catch(()=>{})));print()};
if(self!==top)$('#doprint').hidden=true; /* embedded previews cannot print */

/* links shared from the old site keep working */
const old={'cycas':'cycas-2','cycas-display':'cycas-2','cycas-planter':'cycas-3','cycas-field':'cycas-4','cycas-rows':'cycas-5','nolina-courtyard':'nolina-2','nolina-height':'nolina-3','nolina-base':'nolina-4','nolina-stone':'nolina-5','nolina-twin':'nolina-6','nolina-tall':'nolina-7','nolina-crown':'nolina-8','zz-five':'zz-2','zz-floor':'zz-3','zz-sun':'zz-4','snake-white':'snake-2','snake-green':'snake-3','snake-yellow':'snake-4','snake-brown':'snake-5','snake-compact':'snake-6'}[location.hash.slice(1)];
const hit=old&&find(`images/${old}.jpg`);
if(hit){want={j:hit[1]};location.replace('#plant-'+plants[hit[0]].key)}else if(location.hash.startsWith('#plant-'))route();
}
