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
const C={},get=i=>C[i]||(B[i](C[i]=new T.Group()),C[i]);
for(let i=0;i<13;i++)toys[i]=p=>{p.add(get(i).clone())};
const floor=L.floor;L.floor=a=>floor(a.filter(i=>i<13));
let H,G,X,th;const soil=mat(0xcde2b6);
const chest=new T.Group();bx(chest,0xa8683a,.8,.4,.5,0,.2,0);cy(chest,0xc07f48,.25,.25,.8,.4).rotation.z=P/2;for(const s of[-.25,.25])bx(chest,0xffc94a,.08,.68,.54,s,.34,0);chest.position.set(-.2,0,-2.3);world.add(chest);chest.visible=false;
function apply(S){if(H)world.remove(H);if(G)world.remove(G);H=G=null;
house.visible=!S.house;if(S.house){H=get(S.house);H.position.copy(house.position);H.rotation.y=house.rotation.y;world.add(H)}
if(S.bg){G=get(S.bg);world.add(G)}
const n=S.bg===18,[g,a,c,ink,card]={16:[0xa9d98a,'#e4f6ff','#c4e6c9','#47312a','#ffffff'],17:[0xf1d9a3,'#bfeaff','#ffe6bd','#47312a','#ffffff'],18:[0x4f6b78,'#2b3167','#0f1230','#fff4ec','#3a4178']}[S.bg]||[0xcde2b6];
soil.color.set(g).convertSRGBToLinear();gr.visible=S.bg!==17;gr.material.color.set(n?0x6678aa:0xffffff);sun.intensity=n?.35:.74;scene.children[0].intensity=n?.45:.66;
['--a','--b','--ink','--card'].forEach((v,i)=>{const x=[a,c,ink,card][i];x?document.documentElement.style.setProperty(v,x):document.documentElement.style.removeProperty(v)});
chest.visible=S.gifts>15;chest.scale.setScalar(S.gifts>=100?1.7:S.gifts>=50?1.4:S.gifts>=25?1.2:1)}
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
function confetti(el){for(let i=0;i<28;i++){const s=document.createElement('span');s.className='cf';s.textContent=['✨','🦴','💛','🎉'][i%4];s.style.left=Math.random()*90+'%';s.style.animationDelay=Math.random()*.4+'s';el.append(s);setTimeout(()=>s.remove(),2200)}}
window.M3={apply,thumbs,confetti}})();
