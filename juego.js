(()=>{const API='https://qtcitycpnrytsapawvjd.supabase.co/rest/v1/rpc/',KEY='sb_publishable_Nhd6RugLOgH7orILMUevkg_Ni70kkK-',CAFE='https://buymeacoffee.com/ChrisLamba',
I=['Pelota','Hueso','Croquetas','Pastel','Sorpresa','Cuerda','Frisbee','Tazón','Peluche','Bebedero','Collar','Cama','Fuente','Casita','Cabaña','Castillo','Parque','Playa','Noche'],PRICE=[0,0,0,60,30,0,15,20,30,40,50,80,120,150,250,400,200,300,500],ORDER=[0,1,5,2,6,7,8,4,9,10,3,11,12,13,14,15,16,17,18],WEEK=[10,12,15,18,20,25,50];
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
async function load(){S=await rpc('patio',{p_slug:slug,p_code:get('lc')});Object.assign(S,await rpc('extra',{p_slug:slug,p_code:get('lc'),p_tz:Intl.DateTimeFormat().resolvedOptions().timeZone}));L.pick(S.breed);L.floor(S.floor);M3.apply(S);hud();setTimeout(()=>window.X&&X.loaded(S,bar));if(S.mine)news();
chip.hidden=S.bones==null;chip.textContent='🦴 '+S.bones;document.querySelector('h1').textContent=S.mine?S.name:'El patio de '+S.name;
say(`🎁 ${S.gifts}   👥 ${S.people}   🐾 ${S.pets}`);$('breeds').hidden=true;bar.innerHTML='';
if(S.mine){btn('📸 Presumir mi patio',share);btn('💌 Mis notas ('+S.notes.filter(n=>n.who!=='Tú').length+')',notes);btn('🔑 Mi código',()=>code(get('lc')))}
else btn(get('lc')?'Ir a mi patio':'Quiero mi lomito',()=>get('lc')?location.search='':create());if(!S.mine&&!get('lc'))btn('Ya tengo cuenta',()=>login(()=>D.close()))}
function code(c){show(`<h2>Tu código secreto</h2><p class="big">${esc(c)}</p><p>Guárdalo: es la única forma de volver a tu perrito desde otro teléfono. No lo compartas.</p>`,[['Copiar código',()=>navigator.clipboard.writeText(c)],['Ya lo guardé',()=>D.close()]])}
function create(){let breed='Husky';if(D.open)D.close();M3.studio(true);L.pick(breed);document.querySelector('h1').textContent='Elige tu lomito';
const P=document.createElement('div');P.id='studio';P.innerHTML='<small>↔ Gíralo con el dedo</small><div class="row"></div><input id="nm" maxlength="16" placeholder="¿Cómo se llama?"><div class="row"></div>';
const[,list,,acts]=P.children,add=(box,t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;box.append(b);return b},done=()=>{P.remove();M3.studio(false)};
for(const o of $('breeds').children){const c=add(list,o.textContent,()=>{breed=c.textContent;L.pick(breed);for(const x of list.children)x.setAttribute('aria-pressed',x===c)});c.setAttribute('aria-pressed',c.textContent===breed)}
add(acts,'Volver',()=>{done();if(slug||get('lc'))run(load);else welcome()});
add(acts,'Adoptar',()=>run(async()=>{const r=await rpc('create_dog',{p_name:$('nm').value,p_breed:breed});done();put('lc',r.code);slug=null;history.replaceState(0,'',location.pathname);await load();code(r.code)}),'act');
document.querySelector('footer').append(P)}
function login(back){show('<h2>Entra con tu código</h2><input id="cd" placeholder="Tu código" autocapitalize="characters" autocomplete="off">',[['Entrar',()=>run(async()=>{const v=$('cd').value.trim();await rpc('patio',{p_slug:null,p_code:v});put('lc',v);await load();D.close()})],['Volver',back]])}
function welcome(){show(`<h2>Lomito</h2><p>Un perrito, un patio y la gente que te quiere.</p>`,[['Crear mi perrito',create],['Tengo un código',()=>login(welcome)]]);D.insertAdjacentHTML('beforeend',cafe)}
const send=(item,who,note)=>run(async()=>{const r=await rpc('visit',{p_slug:S.slug,p_device:dev,p_who:who,p_item:item,p_note:note,p_code:get('lc')});if(item<0){if(r.earned){S.bones+=r.earned;bones();say('+'+r.earned+' 🦴')}return}D.close();await load();L.woof(900);say(`¡${I[item]} entregado!`+(note?' La nota se abre el viernes.':'')+(r.earned?` Ganaste ${r.earned} huesitos.`:''))});
$('pet').onclick=()=>{L.pet();if(window.studio)return;if(S&&S.mine)run(mimo);if(S&&!S.mine){say(S.name+' movió la colita. Tu caricia de hoy quedó guardada 🐾');send(-1,get('ln'),null)}};
$('gift').onclick=()=>shop();
const close=()=>D.close(),bones=()=>chip.textContent='🦴 '+S.bones,H=document.createElement('div');H.id='hud';document.body.append(H);
function card(box,i,txt,f){const c=document.createElement('button');c.innerHTML=`<img src="${M3.thumbs()[i]}" alt="">${I[i]}<small>${txt}</small>`;c.onclick=f;box.append(c)}
function shop(){if(!S)return welcome();const b=S.bones??0;show(`<h2>🦴 ${b}</h2><div class="grid"></div>`,[['¿Cómo gano 🦴?',earn],...(S.mine&&(S.house||S.bg)?[['Patio original',()=>equip(0)]]:[]),['Cerrar',close]]);
for(const i of ORDER){const has=S.mine&&S.owned.includes(i),am=S.mine&&!PRICE[i];card(D.querySelector('.grid'),i,am?'Tu regalo de hoy +3':has?(!KIND[i]?'✓ Tuyo':S.house===i||S.bg===i?'✓ Puesto':'Usar'):PRICE[i]?(PRICE[i]>b?'🔒 ':'🦴 ')+PRICE[i]:'Gratis',()=>am?item(i):has?(KIND[i]&&equip(i)):item(i))}}
function item(i){const p=PRICE[i],b=S.bones??0,top=`<img class="big3" src="${M3.thumbs()[i]}" alt=""><h2>${I[i]}</h2>`;
if(p>b)return show(top+`<progress max="${p}" value="${b}"></progress><p>Te faltan 🦴 ${p-b}</p>`,[['¿Cómo gano 🦴?',earn],['Volver',shop]]);
show(top+(S.mine?'':`<input id="wh" maxlength="20" placeholder="Tu nombre" value="${esc(get('ln'))}">`)+(S.mine&&p?'':`<textarea id="nt" maxlength="140" placeholder="Tu notita 💌 (se abre el viernes)"></textarea>`)+(p?`<p>🦴 ${b} → ${b-p}</p>`:''),[[S.mine?'Ponerlo':'Regalar',()=>{const w=S.mine?S.name:$('wh').value;if($('nt')&&$('nt').value.trim().length<3){D.querySelector('.err').textContent='Escribe tu notita 💌';return}if(!S.mine)put('ln',w);send(i,w,$('nt')?$('nt').value:null)}],['Volver',shop]]);const nt=$('nt');if(nt)for(const f of['Te quiero mucho 💛','Me acordé de ti 🐶','Para hacerte sonreír ✨']){const b=document.createElement('button');b.textContent=f;b.className='chip2';b.onclick=()=>nt.value=f;nt.after(b)}}
const equip=i=>run(async()=>{await rpc('equip',{p_code:get('lc'),p_item:i});D.close();await load();L.woof(900)});
function earn(){show('<h2>Gana 🦴</h2><p>📅 Cada día: 10 a 50<br>🎁 Regalar a otro: +5<br>🐾 Acariciar a otro: +2<br>✨ Te regala alguien nuevo: +20<br>💝 Autorregalo diario: +3</p>',[['Volver',shop]])}
function daily(got){const s=S.claimed?S.streak:S.streak%7;show(`<h2>${got?'+'+got+' 🦴':'Premio diario'}</h2><div class="days">${WEEK.map((v,i)=>`<span class="${i<s?'ok':i===s&&!S.claimed?'now':''}">Día ${i+1}<b>${i<s?'✓':v}</b></span>`).join('')}</div><p>${S.claimed?'Vuelve mañana: +'+WEEK[s%7]+' 🦴':'Acaricia a tu perrito 🐾'}</p>`,[['Listo',close]]);if(got)M3.confetti(D)}
const hora=s=>new Date(s).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit'});
async function mimo(){if(S.claimed&&(S.mimos>=3||Date.now()<Date.parse(S.next)))return say(S.mimos>=3?'💛 Mañana hay más':'💛 Vuelve a las '+hora(S.next));
const r=await rpc('mimo',{p_code:get('lc')}),first=!S.claimed;S.bones+=r.earned;bones();L.woof(900);
if(first){S.claimed=true;S.mimos=1;S.next=new Date(Date.now()+144e5).toISOString();if(r.earned){S.streak=S.streak%7+1;hud();daily(r.earned)}}else{S.mimos=r.pets;S.next=r.next;say(r.earned?'+3 🦴 · otra a las '+hora(r.next):'💛')}}
function news(){const o=JSON.parse(get('lv'+S.slug)||'null');put('lv'+S.slug,JSON.stringify([S.gifts,S.pets]));if(o&&!D.open&&(S.gifts>o[0]||S.pets>o[1])){show(`<h2>Mientras no estabas</h2><p class="huge">🎁 +${S.gifts-o[0]} &nbsp; 🐾 +${S.pets-o[1]}</p>`,[['¡Ver!',()=>D.close()]]);M3.confetti(D)}}
function chest(){show('<h2>Tu baúl</h2><div class="grid"></div>',[['Cerrar',close]]);for(const[i,n]of Object.entries(S.tally))card(D.querySelector('.grid'),+i,'×'+n,()=>{})}
function hud(){H.innerHTML='';const add=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;H.append(b)};if(S.mine)add('🎁',()=>daily(),S.claimed?'':'pulse');if(S.gifts>10)add('🧰 '+S.gifts,chest)}
function notes(){show(`<h2>💌 ${S.notes.length}</h2><div class="grid"></div>`,[['Cerrar',()=>D.close()]]);
for(const n of S.notes){const c=document.createElement('button'),o=!!n.note&&Date.parse(n.opens)<=Date.now();c.innerHTML=`<span class="env">${o?'💌':'🔒'}</span>${esc(n.who)}<small>${o?'Abrir':'Viernes'}</small>`;
c.onclick=()=>{if(!o)return;show(`<h2>${esc(n.who)}</h2><div class="sobre"><div class="carta">${esc(n.note)}</div><i></i></div><p>${I[n.item]}</p>`,[['Compartir nota',()=>share(n)],['Volver',notes],['Borrar nota',()=>run(async()=>{await rpc('borrar',{p_code:get('lc'),p_id:n.id});await load();notes()})]]);D.insertAdjacentHTML('beforeend',cafe);M3.confetti(D);L.woof(900)};D.querySelector('.grid').append(c)}}
function share(n){const c=M3.foto(S,n&&n.note?n:null);
c.toBlob(b=>{const f=new File([b],'mi-lomito.png',{type:'image/png'}),url=URL.createObjectURL(b);
show(`<h2>¡Presúmelo!</h2><img src="${url}" alt="Tu patio" style="max-height:45vh;max-width:100%">`,[['Compartir imagen',()=>navigator.canShare?.({files:[f]})?navigator.share({files:[f]}).catch(()=>{}):Object.assign(document.createElement('a'),{href:url,download:f.name}).click()],['Copiar mi link',()=>navigator.clipboard.writeText(link())],['Cerrar',()=>D.close()]]);D.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})})}
window.J={rpc,get,put,show,D,chip,get S(){return S}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S&&!D.open&&!window.studio)run(load)});
if(slug||get('lc'))run(load).then(()=>{if(!S)welcome()});else welcome()})();
