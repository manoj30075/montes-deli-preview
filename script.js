(()=>{const d=document,R=matchMedia('(prefers-reduced-motion: reduce)').matches;d.documentElement.classList.add('js');
// Buffalo-time open/closed + today row
const H={0:null,1:[9.5,19],2:[9.5,19],3:[9.5,19],4:[9.5,19],5:[9.5,19],6:[10,18]};
const now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));const day=now.getDay(),t=now.getHours()+now.getMinutes()/60;
const st=d.querySelector('[data-status]');const h=H[day];
if(h&&t>=h[0]&&t<h[1]){st.textContent='Open now · until '+(h[1]-12)+' PM';st.classList.add('open')}else{st.textContent='Closed now';st.classList.add('closed')}
const row=d.querySelector(`.hours tr[data-day="${day}"]`);row&&row.classList.add('today');
// header shadow
const top=d.querySelector('.top');addEventListener('scroll',()=>top.classList.toggle('scrolled',scrollY>10),{passive:true});
// clock: ticks + 3:00 -> 9:30 sweep
const g=d.querySelector('.clock .ticks');for(let i=0;i<12;i++){const a=i*Math.PI/6,l=d.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',100+78*Math.sin(a));l.setAttribute('y1',100-78*Math.cos(a));l.setAttribute('x2',100+86*Math.sin(a));l.setAttribute('y2',100-86*Math.cos(a));g.appendChild(l)}
const hr=d.querySelector('.clock .hour'),mn=d.querySelector('.clock .min'),ct=d.querySelector('[data-clock-time]'),cl=d.querySelector('[data-clock-label]');
const set=m=>{hr.style.transform=`rotate(${(m/60)*30}deg)`;mn.style.transform=`rotate(${(m%60)*6}deg)`;const hh=Math.floor(m/60),mm=Math.floor(m%60);ct.textContent=`${hh}:${String(mm).padStart(2,'0')} AM`};
const A=180,B=570;if(R){set(B);cl.textContent='Doors open'}else{let s=null;set(A);const f=ts=>{s=s||ts;const p=Math.min((ts-s)/3600,1),e=1-Math.pow(1-p,3);set(A+(B-A)*e);if(p<1)requestAnimationFrame(f);else cl.textContent='Doors open'};setTimeout(()=>requestAnimationFrame(f),500)}
// reveal
d.querySelectorAll('section h2, .sub, .q, .tip, .panel, .num, .card, .map').forEach(e=>e.setAttribute('data-reveal',''));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});d.querySelectorAll('[data-reveal]').forEach(e=>io.observe(e));
// story: active step drives the visual
const steps=[...d.querySelectorAll('.step')],vis=d.querySelector('.story-visual'),imgs=[...vis.querySelectorAll('img')],bar=vis.querySelector('.story-progress');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=+e.target.dataset.step;steps.forEach(s=>s.classList.toggle('on',s===e.target));imgs.forEach((im,i)=>im.classList.toggle('on',i===k));vis.dataset.scene=k}}),{rootMargin:'-45% 0px -45% 0px'});steps.forEach(s=>so.observe(s));
const track=d.querySelector('.story-steps');
// numbers count-up
const no=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;no.unobserve(e.target);const el=e.target,to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'';if(R){el.textContent=to.toFixed(dec)+suf;return}let s=null;const f=ts=>{s=s||ts;const p=Math.min((ts-s)/1400,1),v=to*(1-Math.pow(1-p,3));el.textContent=(dec?v.toFixed(dec):Math.round(v).toLocaleString())+(p===1?suf:'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});d.querySelectorAll('[data-count]').forEach(e=>no.observe(e));
// tabs
const tabs=[...d.querySelectorAll('[role=tab]')];tabs.forEach((tb,i)=>{tb.addEventListener('click',()=>sel(i));tb.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;sel(n);tabs[n].focus()}})});
function sel(i){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;const p=d.getElementById(t.getAttribute('aria-controls'));p.hidden=i!==j;p.classList.toggle('on',i===j)})}
// fillings
const hint=d.querySelector('[data-fill-hint]');d.querySelectorAll('.fill').forEach(b=>b.addEventListener('click',()=>{d.querySelectorAll('.fill').forEach(x=>x.setAttribute('aria-pressed',x===b));hint.textContent=b.textContent.startsWith('+')?'Ask what came out of the fryer today!':b.textContent+'. Good choice.'}));
// tilt + magnetic (pointer devices only)
if(!R&&matchMedia('(hover:hover)').matches){d.querySelectorAll('.tilt').forEach(el=>{const im=el.querySelector('img');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.setProperty('--ry',x*16+'deg');im.style.setProperty('--rx',-y*16+'deg')});el.addEventListener('pointerleave',()=>{im.style.setProperty('--ry','0deg');im.style.setProperty('--rx','0deg')})});
d.querySelectorAll('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}
// parallax on Swan St art + story progress
const va=d.querySelector('.visit-art img'),vs=d.querySelector('.visit');let tk=false;
addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;const r=track.getBoundingClientRect(),p=Math.min(Math.max((innerHeight*.5-r.top)/r.height,0),1);bar.style.setProperty('--p',p);if(!R){const v=vs.getBoundingClientRect();if(v.top<innerHeight&&v.bottom>0)va.style.setProperty('--py',(v.top*-.12).toFixed(1))}})},{passive:true});
})();
