// высота первого экрана не меняется, когда браузер прячет панели при прокрутке
const hero=document.querySelector('.hero');let heroW=0;const lockHero=()=>{if(innerWidth===heroW)return;heroW=innerWidth;hero.style.height='';hero.style.height=hero.offsetHeight+'px'};lockHero();addEventListener('resize',lockHero);

const S=[["Стрижка мужская (короткая)","1 100","45 мин"],["Стрижка + моделирование боро…","1 800","1 час"],["Стрижка детская (до 10 лет)","1 000","30 мин"],["Моделирование бороды","800","30 мин"],["Стрижка машинкой (одной или…","1 300","50 мин"]];
const $=s=>document.querySelector(s);
S.forEach(([n,p,t])=>{$('.price').insertAdjacentHTML('beforeend',`<li><h3>${n}</h3><strong>от ${p} ₽</strong><small>${t}</small></li>`);$('#srv').add(new Option(n+', от '+p+' ₽',n))});
$('form').onsubmit=e=>{e.preventDefault();const x=`Заявка в «ШТАБ»\n${$('#srv').value}\nМастер: ${$('#m').value}\n${$('#d').value.split('-').reverse().join('.')} в ${$('#t').value}`;$('#out').textContent=x+'\n\nЗаявка ещё не отправлена. Скопируйте её и передайте в барбершоп.';navigator.clipboard&&navigator.clipboard.writeText(x).catch(()=>{})};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{const c=$('#pole'),r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true}),sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,3,-3,.1,10);cam.position.z=5;
const mat=new THREE.ShaderMaterial({extensions:{derivatives:true},uniforms:{T:{value:0}},vertexShader:'varying vec2 v;varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform float T;varying vec2 v;varying vec3 n;void main(){float q=v.x-v.y*2.6,p=fract(q+T),e=fwidth(q);vec3 w=vec3(.97),R=vec3(.84,.04,.09),B=vec3(.03,.22,.72);vec3 c=mix(R,w,smoothstep(.25-e,.25+e,p));c=mix(c,B,smoothstep(.5-e,.5+e,p));c=mix(c,w,smoothstep(.75-e,.75+e,p));c=mix(c,R,smoothstep(1.-e,1.,p));c=mix(c,w,.0);float l=.25+.75*max(normalize(n).z,0.);gl_FragColor=vec4(c*l,1.);}'});
sc.add(new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,4.6,64,1,true),mat));
const flat=(h,y,col,rad)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,h,64),new THREE.MeshBasicMaterial({color:col}));m.position.y=y;sc.add(m)};
flat(.22,2.41,0x242424,.86);flat(.22,-2.41,0x242424,.86);flat(.04,2.54,0xffffff,.86);flat(.04,-2.54,0xffffff,.86);
let pw,ph;const size=()=>{const w=c.clientWidth,h=c.clientHeight;if(w===pw&&h===ph)return;pw=w;ph=h;r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(w,h,false);const hh=Math.max(2.75,h/w);cam.left=-hh*w/h;cam.right=hh*w/h;cam.top=hh;cam.bottom=-hh;cam.updateProjectionMatrix();r.render(sc,cam)};
addEventListener('resize',size);size();let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);
if(!calm)(function f(t){if(on){mat.uniforms.T.value=(t||0)*.00018;r.render(sc,cam)}requestAnimationFrame(f)})()}catch(e){$('#pole').remove()}
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);gsap.config({force3D:true});ScrollTrigger.config({ignoreMobileResize:true});
const on=(t,from,d=0)=>gsap.from(t,{...from,delay:d,duration:1.1,ease:'power3.out',clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:t,start:'top 95%',once:true}});
gsap.from('h1,.hero p,.hero .btn',{y:40,autoAlpha:0,duration:1.4,stagger:.15,ease:'expo.out',clearProps:'transform'});
// фото «Внутри» выезжают по очереди слева и справа, как услуги
gsap.utils.toArray('.gal .ph').forEach((e,i)=>on(e,{x:i%2?60:-60,autoAlpha:0}));
gsap.utils.toArray('h2,.addr').forEach(e=>on(e,{x:-40,autoAlpha:0}));
gsap.utils.toArray('.price li').forEach((e,i)=>on(e,{x:i%2?60:-60,autoAlpha:0}));
gsap.utils.toArray('.lead,form>*').forEach(e=>on(e,{y:20,autoAlpha:0}));
addEventListener('load',()=>ScrollTrigger.refresh())}
// волна от нажатия
addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.price li');if(!b||calm)return;const r=b.getBoundingClientRect(),q=document.createElement('span');q.className='rip';q.style.left=e.clientX-r.left+'px';q.style.top=e.clientY-r.top+'px';b.append(q);q.animate([{transform:'scale(0)',opacity:.6},{transform:'scale(14)',opacity:0}],600).onfinish=()=>q.remove()});
// меню: пункты появляются и уходят по очереди
const bg=$('#burger'),menu=$('nav div');let busy;
const links=(rev)=>[...menu.children].map((l,i,a)=>l.animate([{opacity:0,translate:'-24px 0'},{opacity:1,translate:'0 0'}],{duration:320,delay:(rev?a.length-1-i:i)*50,direction:rev?'reverse':'normal',fill:'both'}));
function setMenu(v){if(busy||v===menu.classList.contains('open'))return;bg.setAttribute('aria-expanded',v);bg.textContent=v?'Закрыть':'Меню';
if(calm){menu.classList.toggle('open',v);return}
if(v){menu.classList.add('open');menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],380);links(false).forEach(a=>a.onfinish=()=>a.cancel())}
else{busy=1;const run=links(true),c=menu.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:380,delay:300,fill:'forwards'});c.onfinish=()=>{menu.classList.remove('open');c.cancel();run.forEach(a=>a.cancel());busy=0}}}
bg.onclick=()=>setMenu(!menu.classList.contains('open'));menu.onclick=()=>setMenu(false);
// нажатая услуга выбирается и летит к «Запись»
document.querySelectorAll('.price li').forEach((li,i)=>{li.tabIndex=0;li.setAttribute('role','button');
li.onclick=()=>{$('#srv').selectedIndex=i;const to=(bg.offsetParent?bg:$('nav a[href="#book"]')).getBoundingClientRect(),r=li.getBoundingClientRect(),f=document.createElement('div');f.className='fly';f.textContent='Выбрано';f.style.left=r.left+20+'px';f.style.top=r.top+20+'px';document.body.append(f);
const x=to.left-r.left-20,y=to.top-r.top-20;f.animate([{transform:'none'},{transform:`translate(${x*.3}px,${y*.6-40}px) rotate(-8deg)`},{transform:`translate(${x}px,${y}px) scale(.2)`,opacity:.3}],{duration:calm?1:750,easing:'ease-in-out'}).onfinish=()=>f.remove()};
li.onkeydown=e=>{if(e.key==='Enter')li.click()}});
