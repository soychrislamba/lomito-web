(()=>{const API='https://qtcitycpnrytsapawvjd.supabase.co/rest/v1/rpc/',KEY='sb_publishable_Nhd6RugLOgH7orILMUevkg_Ni70kkK-',CAFE='https://buymeacoffee.com/ChrisLamba',
I=['🎾 Pelota','🦴 Hueso','🍖 Croquetas','🎂 Pastel','🎁 Caja sorpresa'],PRICE=[0,0,0,60,30];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const dev=get('ld')||crypto.randomUUID();put('ld',dev);
let slug=new URLSearchParams(location.search).get('p'),S,busy;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),say=t=>$('msg').textContent=t,link=()=>location.origin+location.pathname+'?p='+S.slug;
const cafe=`<a class="cafe" href="${CAFE}" target="_blank" rel="noopener">❤ ¿Te gusta Lomito? Invítame un café</a>`;
const D=document.createElement('dialog'),chip=document.createElement('div'),bar=document.createElement('div');
chip.id='chip';chip.hidden=true;bar.className='row';document.body.append(D,chip);document.querySelector('footer').append(bar);document.querySelector('footer').insertAdjacentHTML('beforeend',cafe);
async function rpc(f,a){let r;try{r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(a)})}catch(e){throw Error('Sin conexión. Intenta de nuevo')}const d=await r.json();if(!r.ok)throw Error(d.message);return d}
async function run(fn){if(busy)return;busy=true;try{await fn()}catch(e){say(e.message);const m=D.querySelector('.err');if(m)m.textContent=e.message}busy=false}
function show(h,btns=[]){D.innerHTML=h+'<p class="err" role="alert"></p>';for(const[t,f]of btns){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{L.woof(700);f()};D.append(b)}if(!D.open)D.showModal()}
const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;bar.append(b)};
async function load(){S=await rpc('patio',{p_slug:slug,p_code:get('lc')});L.pick(S.breed);L.floor(S.floor);
chip.hidden=S.bones==null;chip.textContent='🦴 '+S.bones;document.querySelector('h1').textContent=S.mine?S.name:'El patio de '+S.name;
say(`${S.gifts} regalos de ${S.people} personas · ${S.pets} caricias`);$('breeds').hidden=true;bar.innerHTML='';
if(S.mine){btn('📸 Presumir mi patio',share);btn('💌 Mis notas ('+S.notes.length+')',notes);btn('🔑 Mi código',()=>code(get('lc')))}
else btn(get('lc')?'Ir a mi patio':'Quiero mi lomito',()=>get('lc')?location.search='':create())}
function code(c){show(`<h2>Tu código secreto</h2><p class="big">${esc(c)}</p><p>Guárdalo: es la única forma de volver a tu perrito desde otro teléfono. No lo compartas.</p>`,[['Copiar código',()=>navigator.clipboard.writeText(c)],['Ya lo guardé',()=>D.close()]])}
function create(){let breed='Husky';$('breeds').hidden=false;
show('<h2>Adopta a tu lomito</h2><div class="row" id="br"></div><input id="nm" maxlength="16" placeholder="¿Cómo se llama?">',[['Adoptar',()=>run(async()=>{const r=await rpc('create_dog',{p_name:$('nm').value,p_breed:breed});put('lc',r.code);slug=null;history.replaceState(0,'',location.pathname);await load();code(r.code)})]]);
for(const b of $('breeds').children){const c=document.createElement('button');c.textContent=b.textContent;c.onclick=()=>{breed=c.textContent;L.pick(breed);for(const x of $('br').children)x.setAttribute('aria-pressed',x===c)};$('br').append(c)}$('breeds').hidden=true}
function welcome(){show(`<h2>Lomito</h2><p>Un perrito, un patio y la gente que te quiere.</p>`,[['Crear mi perrito',create],['Tengo un código',()=>show('<h2>Vuelve con tu perrito</h2><input id="cd" placeholder="Tu código" autocapitalize="characters">',[['Entrar',()=>run(async()=>{const old=get('lc');put('lc',$('cd').value.trim());try{slug=null;await load();D.close()}catch(e){put('lc',old||'');throw e}})],['Volver',welcome]])]]);D.insertAdjacentHTML('beforeend',cafe)}
const send=(item,who,note)=>run(async()=>{const r=await rpc('visit',{p_slug:S.slug,p_device:dev,p_who:who,p_item:item,p_note:note,p_code:get('lc')});if(item<0)return;D.close();await load();L.woof(900);say(`¡${I[item]} entregado!`+(note?' La nota se abre el viernes a las 8 pm.':'')+(r.earned?` Ganaste ${r.earned} huesitos.`:''))});
$('pet').onclick=()=>{L.pet();if(S&&!S.mine){say(S.name+' movió la colita. Tu caricia de hoy quedó guardada 🐾');send(-1,get('ln'),null)}};
$('gift').onclick=()=>{if(!S)return welcome();show(`<h2>Elige un regalo</h2><p>Tienes 🦴 ${S.bones??0}</p><p>Ganas 3 huesitos por cada perrito distinto al que le dejes un regalo cada día.</p>`,[...I.map((t,i)=>[`${t} · ${PRICE[i]?PRICE[i]+' 🦴':'gratis'}`,()=>{if(PRICE[i]>(S.bones??0)){D.querySelector('.err').textContent='Te faltan huesitos. Regala en otros patios para ganarlos.';return}
show(`<h2>${t}</h2><p>${PRICE[i]?`Te quedarán ${S.bones-PRICE[i]} huesitos. `:''}Aparece en el patio al momento; la nota queda cerrada hasta el viernes 8 pm.</p><input id="wh" maxlength="20" placeholder="Tu nombre" value="${esc(get('ln'))}"><textarea id="nt" maxlength="140" placeholder="Escribe algo bonito"></textarea>`,[['Dejar regalo',()=>{put('ln',$('wh').value);send(i,$('wh').value,$('nt').value)}],['Elegir otro',()=>$('gift').click()]])}]),['Cerrar',()=>D.close()]])};
function notes(){show('<h2>Mientras no estabas</h2>'+(S.notes.map(n=>`<p><b>${esc(n.who)}</b> te dejó ${I[n.item]}<br>${n.note?esc(n.note):'🔒 Se abre el viernes a las 8 pm'}</p>`).join('')||'<p>Aún no hay notas. Comparte tu patio para recibir la primera.</p>'),[['Cerrar',()=>D.close()]]);D.insertAdjacentHTML('beforeend',cafe)}
function share(){const c=document.createElement('canvas'),x=c.getContext('2d'),p=L.shot();c.width=1080;c.height=1920;x.fillStyle='#fbf1e4';x.fillRect(0,0,1080,1920);
const k=Math.min(1080/p.width,1100/p.height);x.drawImage(p,(1080-p.width*k)/2,380,p.width*k,p.height*k);x.fillStyle='#47312a';x.textAlign='center';
[[S.name,200,110],[`${S.gifts} regalos de ${S.people} personas`,310,60],[`${S.pets} caricias recibidas`,1590,60],['¿Me dejas un regalo?',1700,70],[link().replace(/^https?:\/\//,''),1800,36]].forEach(([t,y,s])=>{x.font=`800 ${s}px 'Baloo 2',sans-serif`;x.fillText(t,540,y,1000)});
c.toBlob(b=>{const f=new File([b],'mi-lomito.png',{type:'image/png'}),url=URL.createObjectURL(b);
show(`<h2>¡Presúmelo!</h2><img src="${url}" alt="Tu patio" style="max-height:45vh;max-width:100%">`,[['Compartir imagen',()=>navigator.canShare?.({files:[f]})?navigator.share({files:[f]}).catch(()=>{}):Object.assign(document.createElement('a'),{href:url,download:f.name}).click()],['Copiar mi link',()=>navigator.clipboard.writeText(link())],['Cerrar',()=>D.close()]]);D.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S&&!D.open)run(load)});
if(slug||get('lc'))run(load).then(()=>{if(!S)welcome()});else welcome()})();
