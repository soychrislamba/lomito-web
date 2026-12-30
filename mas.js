(()=>{const{T,world,add,ball,mat,toys,house,scene,ren,gr,sun}=K3,P=Math.PI;
const m=(p,g,c,x=0,y=0,z=0)=>add(p,g,mat(c),[x,y,z]),cy=(p,c,a,b,h,y,x=0,z=0)=>m(p,new T.CylinderGeometry(a,b,h,24),c,x,y,z),
to=(p,c,R,t,y)=>{const o=m(p,new T.TorusGeometry(R,t,10,36),c,0,y);o.rotation.x=P/2;return o},
b=(p,c,x,y,z,r,sy=r,sz=r)=>ball(p,c,[x,y,z],[r,sy,sz]),bx=(p,c,w,h,d,x,y,z)=>m(p,new T.BoxGeometry(w,h,d),c,x,y,z),
cone=(p,c,r,h,y,x,z,s=24)=>m(p,new T.ConeGeometry(r,h,s),c,x,y,z),
roof=(p,c,y)=>{for(const s of[-1,1])bx(p,c,1.05,.1,1.35,s*.36,y,0).rotation.z=-s*P/4},
gable=(p,c)=>{bx(p,c,.9,.9,1.08,0,.9,0).rotation.z=P/4},
glow=(p,c,r,x,y,z)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:c}));o.position.set(x,y,z);p.add(o)};
const B=[
p=>{b(p,0xc8e63c,0,.25,0,.25);for(const a of[.7,-.7])to(p,0xffffff,.248,.012,.25).rotation.x=P/2+a},
toys[1],toys[2],toys[3],toys[4],
p=>{m(p,new T.TorusKnotGeometry(.17,.055,90,10,2,3),0xf2a65a,0,.1).rotation.x=P/2;for(const s of[-1,1])b(p,0x5ab7f2,s*.27,.09,0,.08)},
p=>{cy(p,0xff6b5e,.3,.34,.06,.05);to(p,0xffffff,.3,.035,.08);to(p,0xffd66b,.15,.02,.085)},
p=>{cy(p,0x4fc3b0,.3,.22,.2,.1);to(p,0xeafffb,.29,.04,.2);cy(p,0x2f8f82,.25,.25,.01,.2)},
p=>{const c=0xc98f5a;b(p,c,0,.22,0,.2,.22,.17);b(p,c,0,.55,0,.18);for(const s of[-1,1]){b(p,c,s*.14,.71,0,.07);b(p,c,s*.2,.3,.05,.07);b(p,c,s*.13,.07,.12,.09,.07,.11);b(p,0x2a1b14,s*.06,.59,.17,.022)}b(p,0xf6ddbd,0,.51,.15,.08,.06,.06);to(p,0xe2504a,.12,.03,.4)},
p=>{cy(p,0x7aa7e0,.27,.3,.14,.07);cy(p,0xbfe6ff,.15,.15,.4,.34);cy(p,0x7aa7e0,.17,.17,.07,.57);b(p,0xbfe6ff,0,.61,0,.15,.07,.15)},
p=>{to(p,0xd9423f,.25,.05,.06);b(p,0xffc94a,0,.07,.3,.08,.04,.08)},
p=>{cy(p,0x8e7cc3,.45,.45,.08,.04);to(p,0xa996e0,.4,.12,.13);b(p,0xfff3e4,0,.1,0,.32,.08,.32)},
p=>{const s=0xd8d3e0,w=0x7fd0f5;cy(p,s,.45,.5,.16,.08);cy(p,w,.4,.4,.02,.17);cy(p,s,.07,.1,.45,.38);cy(p,s,.25,.13,.09,.62);cy(p,w,.22,.22,.02,.67);for(let i=0;i<8;i++)b(p,w,Math.sin(i*P/4)*.18,.77-i%2*.08,Math.cos(i*P/4)*.18,.03,.05,.03);b(p,w,0,.82,0,.05,.11,.05)},
p=>{bx(p,0xb9804f,1.3,.9,1.1,0,.45,0);for(let i=-2;i<3;i++)bx(p,0x96623a,.02,.9,.02,i*.26,.45,.56);gable(p,0xb9804f);roof(p,0x6f3f2a,1.27);b(p,0x4a2b1c,0,.32,.56,.25,.34,.03)},
p=>{for(let i=0;i<5;i++)for(const s of[-1,1]){const c=i%2?0xa9713f:0x8f5c31,y=.1+i*.18;cy(p,c,.1,.1,1.5,y,0,s*.55).rotation.z=P/2;cy(p,c,.1,.1,1.3,y,s*.65,0).rotation.x=P/2}gable(p,0x8f5c31);roof(p,0x3f7d55,1.33);bx(p,0xa54d3f,.2,.5,.2,.4,1.6,-.2);bx(p,0xffd66b,.25,.25,.04,.38,.55,.66);b(p,0x4a2b1c,-.15,.33,.66,.22,.34,.03)},
p=>{const c=0xcfc7e8;bx(p,c,1.2,1,.9,0,.5,0);for(let i=0;i<5;i++)bx(p,c,.14,.16,.14,-.52+i*.26,1.08,.4);for(const s of[-1,1]){cy(p,0xded7f2,.28,.3,1.5,.75,s*.7,.3);cone(p,0xe0648c,.38,.55,1.77,s*.7,.3);cy(p,0x6b5a7a,.015,.015,.3,2.15,s*.7,.3);bx(p,0xffd66b,.2,.12,.02,s*.7+.1,2.22,.3)}b(p,0x5a3c6e,0,.35,.46,.24,.38,.04)},
p=>{for(const[x,z,s]of[[2.2,-1.9,1],[.4,-2.8,1.2],[-2.85,-.2,.9]]){cy(p,0x8a5a3b,.1*s,.14*s,.9*s,.45*s,x,z);b(p,0x5fae52,x,1.25*s,z,.55*s);b(p,0x84cf6c,x+.3*s,1.05*s,z+.2,.34*s)}},
p=>{to(p,0x58c4e8,3.75,.5,-.3).scale.z=.2;cy(p,0xa97a4a,.09,.14,1.8,.9,2.2,-1.8);for(let i=0;i<6;i++){const a=i*P/3;b(p,0x3f9f5c,2.2+Math.cos(a)*.42,1.8,-1.8-Math.sin(a)*.42,.5,.06,.15).rotation.y=a}cy(p,0xffffff,.03,.03,1.2,.6,-2.5,.3);cone(p,0xff7d6b,.7,.35,1.3,-2.5,.3,8)},
p=>{glow(p,0xfff3c4,.4,-2.4,3,-3);for(let i=0;i<60;i++)glow(p,0xffffff,.018,Math.sin(i*7.3)*4.5,1.6+(i*.618%1)*3,-3.2-Math.cos(i*3.1));for(const[x,z]of[[2.4,-1.4],[-2.7,.4],[.5,-2.8]]){cy(p,0x39406b,.03,.04,.8,.4,x,z);glow(p,0xffd98a,.12,x,.86,z)}}];
window.KIND={13:'casa',14:'casa',15:'casa',16:'fondo',17:'fondo',18:'fondo'};
const C={},get=i=>C[i]||(B[i](C[i]=new T.Group()),C[i]);
B.forEach((_,i)=>{if(!KIND[i])toys[i]=p=>{p.add(get(i).clone())}});
const floor=L.floor;L.floor=a=>floor(a.filter(i=>!KIND[i]));
let H,G,X,th;const soil=mat(0xcde2b6);
const chest=new T.Group();bx(chest,0xa8683a,.8,.4,.5,0,.2,0);cy(chest,0xc07f48,.25,.25,.8,.4).rotation.z=P/2;for(const s of[-.25,.25])bx(chest,0xffc94a,.08,.68,.54,s,.34,0);chest.position.set(1.7,0,-1.6);world.add(chest);chest.visible=false;
const tiers=[25,50,100].map(()=>{const g=new T.Group();chest.add(g);return g});
for(let i=0;i<7;i++)cy(tiers[0],0xffd23f,.09,.09,.04,.03+i%2*.04,-.5+i*.17,.36);
for(const[s,h]of[[-.25,0x5ab7ff],[0,0xff5f8f],[.25,0x7ee08a]])b(tiers[1],h,s,.68,0,.08);
cone(tiers[2],0xffe14d,.18,.3,.93,0,0,5);for(const s of[-.5,.5])b(tiers[2],0xfff0a8,s,.55,.1,.07);
const num=document.createElement('canvas');num.width=256;num.height=128;const nt=new T.CanvasTexture(num),tag=new T.Sprite(new T.SpriteMaterial({map:nt,depthTest:false}));tag.scale.set(1,.5,1);tag.position.set(0,1.3,0);chest.add(tag);
function apply(S){if(H)world.remove(H);if(G)world.remove(G);H=G=null;
house.visible=!S.house;if(S.house){H=get(S.house);H.position.copy(house.position);H.rotation.y=house.rotation.y;world.add(H)}
if(S.bg){G=get(S.bg);world.add(G)}
const n=S.bg===18,[g,a,c,ink,card]={16:[0xa9d98a,'#e4f6ff','#c4e6c9','#47312a','#ffffff'],17:[0xf1d9a3,'#bfeaff','#ffe6bd','#47312a','#ffffff'],18:[0x4f6b78,'#2b3167','#0f1230','#fff4ec','#3a4178']}[S.bg]||[0xcde2b6];
soil.color.set(g).convertSRGBToLinear();gr.visible=S.bg!==17;gr.material.color.set(n?0x6678aa:0xffffff);sun.intensity=n?.35:.74;scene.children[0].intensity=n?.45:.66;
['--a','--b','--ink','--card'].forEach((v,i)=>{const x=[a,c,ink,card][i];x?document.documentElement.style.setProperty(v,x):document.documentElement.style.removeProperty(v)});
chest.visible=S.gifts>10;tiers.forEach((g,i)=>g.visible=S.gifts>=[25,50,100][i]);chest.scale.setScalar(S.gifts>=100?1.35:S.gifts>=50?1.2:S.gifts>=25?1.1:1);
const z=num.getContext('2d');z.clearRect(0,0,256,128);z.font="800 100px 'Baloo 2',sans-serif";z.textAlign='center';z.lineWidth=16;z.lineJoin='round';z.strokeStyle='#3d1d4f';z.strokeText(S.gifts,128,100);z.fillStyle='#ffe14d';z.fillText(S.gifts,128,100);nt.needsUpdate=true}
function thumbs(){if(th)return th;th=[];const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(220,220);r.outputEncoding=T.sRGBEncoding;const cam=new T.PerspectiveCamera(30,1,.1,100);
B.forEach((_,i)=>{const s=new T.Scene(),l=new T.DirectionalLight(0xfff0e0,.6),o=get(i).clone();l.position.set(3,6,4);o.position.set(0,0,0);o.rotation.set(0,0,0);s.add(new T.HemisphereLight(0xffffff,0xb9a58f,.8),l,o);
const bb=new T.Box3().setFromObject(o),c=bb.getCenter(new T.Vector3()),d=bb.getSize(new T.Vector3()).length()*1.8;cam.position.set(c.x+d*.3,c.y+d*.45,c.z+d*.84);cam.lookAt(c);r.render(s,cam);th[i]=r.domElement.toDataURL()});r.dispose();r.forceContextLoss();return th}
let ac,flip=0,last=0,x0;const buf={},pop=L.woof;
function play(n,v=.6){if(!buf[n])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[n];g.gain.value=v;s.connect(g);g.connect(ac.destination);s.start()}
function wake(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();for(const n of['entrar','clic','compra','swish'])fetch(n+'.mp3').then(r=>r.arrayBuffer()).then(a=>ac.decodeAudioData(a,d=>{buf[n]=d;if(n==='entrar')play(n)})).catch(()=>{})}ac.resume()}
document.addEventListener('pointerdown',wake,true);
document.addEventListener('click',e=>{const t=e.target.closest('button');if(t&&t.id!=='pet'){wake();(flip^=1)&&buf.clic?play('clic'):pop(700)}},true);
const st=document.getElementById('stage');st.addEventListener('pointerdown',e=>x0=e.clientX);
st.addEventListener('pointermove',e=>{if(e.buttons&&Math.abs(e.clientX-x0)>40&&Date.now()-last>450){play('swish',.35);last=Date.now();x0=e.clientX}});
L.woof=f=>{if(f===900)play('compra',.8)};
function confetti(el){for(let i=0;i<28;i++){const s=document.createElement('span');s.className='cf';s.textContent=['\u2728','\u{1F9B4}','\u{1F49B}','\u{1F389}'][i%4];s.style.left=Math.random()*90+'%';s.style.animationDelay=Math.random()*.4+'s';el.append(s);setTimeout(()=>s.remove(),2200)}}
const E=new T.Group(),eg=new T.BoxGeometry(.4,.27,.05),sc=document.createElement('canvas');sc.width=512;sc.height=200;world.add(E);
const tex=new T.CanvasTexture(sc),sign=new T.Sprite(new T.SpriteMaterial({map:tex}));sign.scale.set(1.7,.66,1);sign.position.set(0,3,-2.5);world.add(sign);
const crown=new T.Group();cy(crown,0xffc94a,.3,.26,.16,0);for(let i=0;i<5;i++)cone(crown,0xffc94a,.08,.24,.19,Math.sin(i*1.257)*.24,Math.cos(i*1.257)*.24);crown.position.set(0,3.55,-2.5);world.add(crown);
function party(S){E.clear();const n=Math.min(S.week||0,24);for(let i=0;i<n;i++){const a=((i+.5)/n-.5)*2.6,g=new T.Group(),e=new T.Mesh(eg,mat([0xffffff,0xffd9e4,0xfff0b8][i%3])),y=1.5+i%3*.4;ball(g,0xff5f8f,[0,0,.04],[.05,.05,.02]);g.add(e);g.position.set(Math.sin(a)*3,y,-Math.cos(a)*2.7);g.rotation.y=-a*.6;e.onBeforeRender=()=>g.position.y=y+Math.sin(Date.now()/600+i)*.08;E.add(g)}
const x=sc.getContext('2d');x.clearRect(0,0,512,200);x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(6,6,500,188,90):x.rect(6,6,500,188);x.fill();x.fillStyle='#47312a';x.textAlign='center';x.font="800 110px 'Baloo 2',sans-serif";x.fillText('\u{1F48C} '+(S.week||0),256,140);tex.needsUpdate=true;sign.visible=S.week>0;crown.visible=S.folks>=5}
function foto(S,n){const cam=K3.camera,s=ren.getSize(new T.Vector2()),pr=ren.getPixelRatio(),a=cam.aspect,p=cam.position.clone(),q=cam.quaternion.clone();
const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1920;
const g=x.createRadialGradient(540,880,80,540,880,1150);g.addColorStop(0,'#55776a');g.addColorStop(.55,'#2a4238');g.addColorStop(1,'#132019');x.fillStyle=g;x.fillRect(0,0,1080,1920);
const hide=[E,sign,crown,tag,ball2],was=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);
ren.setPixelRatio(1);ren.setSize(1080,1080,false);cam.aspect=1;cam.updateProjectionMatrix();cam.position.set(0,3.6,9.3);cam.lookAt(0,.85,0);if(K3.d)K3.d.u.uB.value=0;ren.render(scene,cam);
n?x.drawImage(ren.domElement,190,360,700,700):x.drawImage(ren.domElement,0,225,1080,1080);
hide.forEach((o,i)=>o.visible=was[i]);ren.setPixelRatio(pr);ren.setSize(s.x,s.y,false);cam.aspect=a;cam.updateProjectionMatrix();cam.position.copy(p);cam.quaternion.copy(q);ren.render(scene,cam);
x.textAlign='center';const C='#f6efe3',serif=(z,i='')=>x.font=`${i} 600 ${z}px Fraunces,Georgia,serif`,sans=z=>x.font=`600 ${z}px -apple-system,'Segoe UI',sans-serif`;
const t=(v,y,f=C,al=1)=>{x.globalAlpha=al;x.fillStyle=f;x.fillText(v,540,y,940);x.globalAlpha=1};
const pill=(v,y)=>{x.fillStyle=C;x.beginPath();x.roundRect?x.roundRect(190,y,700,112,56):x.rect(190,y,700,112);x.fill();serif(50);t(v,y+73,'#17261f')};
sans(32);t(n?'U N A   N O T A   P A R A':'E L   P A T I O   D E',230,C,.65);serif(140,'italic');t(S.name,370);
const d=new Date().getDay(),open=d===0||d>4,k=S.gifts||0;
if(n){x.fillStyle=C;x.beginPath();x.roundRect?x.roundRect(100,1050,880,440,36):x.rect(100,1050,880,440);x.fill();
serif(52,'italic');const L=[''];for(const w of n.note.split(/\s+/)){const v=(L[L.length-1]+' '+w).trim();if(x.measureText(v).width>780&&L[L.length-1])L.push(w);else L[L.length-1]=v}
const top=1250-Math.min(L.length,5)*32;L.slice(0,5).forEach((v,i)=>t(v,top+i*66,'#17261f'));sans(36);t('— '+n.who,1450,'#17261f',.6);pill('¿Y tú qué le dirías?',1540)}
else{serif(68);t(k?`Le dejaron ${k} ${k===1?'regalo':'regalos'}.`:'Su patio está esperando.',1415);
sans(38);t(k?(open?'Hoy puede abrir sus notas.':'No puede leer las notas hasta el viernes.'):'Todavía nadie le ha dejado nada.',1478,C,.75);
pill(k?'Falta el tuyo':'Déjale el primero',1525)}
sans(48);t('↓',1715,C,.8);return c}
document.fonts&&addEventListener('load',()=>{document.fonts.load('600 60px Fraunces');document.fonts.load('italic 600 60px Fraunces')});
const ball2=new T.Group();b(ball2,0xc8e63c,0,0,0,.17);to(ball2,0xffffff,.17,.01,0);ball2.visible=false;world.add(ball2);
let playing=false;
function traer(){const d=K3.d;if(playing||!d)return;playing=true;const g=d.g,tx=(Math.random()<.5?-1:1)*(.8+Math.random()*.7),tz=.5+Math.random()*.8,an=Math.atan2(tx,tz),t0=performance.now();let ran=false;ball2.visible=true;play('swish',.5);
(function step(){const s=(performance.now()-t0)/1000;
if(K3.d!==d||s>=2.8){g.position.x=g.position.z=g.rotation.y=0;ball2.visible=false;playing=false;if(K3.d===d)L.pet();return}
if(s<.6){const k=s/.6;ball2.position.set(tx*k,.17+Math.sin(k*Math.PI)*1.5+(1-k)*.6,3+(tz-3)*k)}
else if(s<1.6){if(!ran){ran=true;K3.cheer()}const k=Math.min(1,(s-.6)/.9);g.position.x=tx*k*.75;g.position.z=tz*k*.75;g.rotation.y=an;ball2.position.set(tx,.17,tz)}
else{const k=Math.min(1,(s-1.6)/1.1),px=tx*.75*(1-k),pz=tz*.75*(1-k),ry=k<.85?an+Math.PI:0;g.position.x=px;g.position.z=pz;g.rotation.y=ry;ball2.position.set(px+Math.sin(ry)*d.s*.55,d.s*.6,pz+Math.cos(ry)*d.s*.55)}
requestAnimationFrame(step)})()}
const pb=document.createElement('button');pb.id='play';pb.setAttribute('aria-label','Lanzar la pelota');pb.onclick=traer;document.getElementById('stage').append(pb);
let spinId;
function studio(on){window.studio=on;document.body.classList.toggle('studio',on);cancelAnimationFrame(spinId);pb.hidden=on;
if(on){L.floor([]);apply({gifts:0});party({week:0,folks:0});house.visible=false;K3.turn(.35);(function s(){K3.spin();spinId=requestAnimationFrame(s)})()}else{house.visible=true;K3.turn(0)}K3.size()}
window.M3={studio,foto,apply:S=>{apply(S);party(S)},thumbs,confetti}})();
