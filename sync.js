/* Синхронизация прогресса по личному коду. Подключается сразу после android.js (сайт, APK, Windows).
   Хранилище: Firestore, один документ s/<номер из кода>. Внутри только зашифрованный текст: ключ получается из кода и в хранилище не попадает.
   Прогресс разложен на отдельные отметки «путь: [когда, значение]»; у каждой отметки побеждает более свежая, поэтому ничего не затирается целиком */
(function(){
var C=window.HSK_SYNC||{project:'shifu-wang',host:'https://firestore.googleapis.com'};
if(!C.project||!window.hskDocs||!window.crypto||!crypto.subtle)return;
var D=window.hskDocs,Z='\u0001',raw={};try{raw=JSON.parse(HSK.load())}catch(e){}
function rd(k){try{return JSON.parse(raw[k])}catch(e){return null}}
var K=rd('_sync'),dirty=rd('_sd')||{},state='',at=K&&K.at||0,busy=false,again=false,timer=0,see=null;raw=null;
function ob(v){return!!v&&typeof v==='object'&&!Array.isArray(v)}
function flat(id,v,out){(function f(p,x){var ks=ob(x)?Object.keys(x):null;if(ks&&ks.length)ks.forEach(function(k){f(p+Z+k,x[k])});else out[p]=x})(id,v);return out}
/* что синхронизируем: отметки слов, практику, свои разделы и прочитанные тексты; язык и вид у каждого устройства свои */
function mine(p){return/^[pqd]-/.test(p)||p.indexOf('prefs'+Z+'rd'+Z)===0}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function keep(){HSK.save('_sync',JSON.stringify(K))}
window.hskChange=function(id,old,now){if(!K)return;var a=flat(id,old||{},{}),b=flat(id,now,{}),t=Date.now(),n=0;for(var p in b)if(mine(p)&&!(p in a&&same(a[p],b[p]))){dirty[p]=t;n++}if(n){HSK.save('_sd',JSON.stringify(dirty));soon(2500)}};
/* перенести изменения устройства в K.s */
function absorb(){var all={},id,p;for(id in D.all())flat(id,D.all()[id],all);
for(p in all){if(!mine(p))continue;var s=K.s[p],v=all[p],own=/^p-/.test(p)&&Array.isArray(v)?+v[2]||0:0;
if(dirty[p])K.s[p]=[Math.max(dirty[p],s?s[0]+1:0),v];else if(!s)K.s[p]=[own||1,v];else if(!same(s[1],v))K.s[p]=[Math.max(own||Date.now(),s[0]+1),v]}
dirty={};keep();HSK.save('_sd','{}')}
function put(doc,path,v){var o=doc;for(var i=0;i<path.length-1;i++){if(!ob(o[path[i]]))o[path[i]]={};o=o[path[i]]}var k=path[path.length-1];if(ob(v)&&ob(o[k]))return;o[k]=v}
function apply(list){var ids={};list.sort(function(a,b){return K.s[a][0]-K.s[b][0]}).forEach(function(p){if(dirty[p])return;var q=p.split(Z),id=q.shift(),d=ids[id]||(ids[id]=JSON.parse(JSON.stringify(D.all()[id]||{})));if(q.length)put(d,q,K.s[p][1])});
if(Object.keys(ids).length)D.set(ids)}
/* код: 19 знаков и проверочный */
var AB='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function chk(s){for(var i=0,n=7;i<s.length;i++)n=(n*33+AB.indexOf(s[i]))%1021;return AB[n%32]}
function norm(x){x=String(x).toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');return x.length===20&&chk(x.slice(0,19))===x[19]?x:null}
function make(){var s='',b=crypto.getRandomValues(new Uint8Array(19));b.forEach(function(x){s+=AB[x%32]});return s+chk(s)}
function show(c){return c.match(/.{4}/g).join('-')}
function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))}
function keys(c){return Promise.all([sha('shifu-wang id '+c),sha('shifu-wang key '+c)]).then(function(h){return crypto.subtle.importKey('raw',h[1],'AES-GCM',false,['encrypt','decrypt']).then(function(k){return{id:Array.from(new Uint8Array(h[0])).map(function(x){return(x+256).toString(16).slice(1)}).join(''),k:k}})})}
function b64(u){for(var s='',i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}
function un64(s){s=atob(s);for(var u=new Uint8Array(s.length),i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
function pipe(u,T){return new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer().then(function(b){return new Uint8Array(b)})}
function lock(k,o){var u=new TextEncoder().encode(JSON.stringify(o)),z=typeof CompressionStream==='function',iv=crypto.getRandomValues(new Uint8Array(12));
return(z?pipe(u,new CompressionStream('gzip')):Promise.resolve(u)).then(function(d){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,d)}).then(function(e){return(z?'g':'r')+b64(iv)+b64(new Uint8Array(e))})}
function open(k,s){return crypto.subtle.decrypt({name:'AES-GCM',iv:un64(s.slice(1,17))},k,un64(s.slice(17))).then(function(d){return s[0]==='g'?pipe(new Uint8Array(d),new DecompressionStream('gzip')):new Uint8Array(d)}).then(function(u){return JSON.parse(new TextDecoder().decode(u))})}
function url(id){return C.host+'/v1/projects/'+C.project+'/databases/(default)/documents/s/'+id}
function ask(u,o){var a=new AbortController(),t=setTimeout(function(){a.abort()},20000);return fetch(u,Object.assign({signal:a.signal,cache:'no-store',referrerPolicy:'no-referrer'},o)).finally(function(){clearTimeout(t)})}
/* null: такого кода в хранилище нет */
function pull(w){return ask(url(w.id)).then(function(r){if(r.status===404)return null;if(!r.ok)throw Error('get '+r.status);return r.json().then(function(j){return open(w.k,j.fields.d.stringValue).then(function(s){return{s:s,ut:j.updateTime}})})})}
/* true: записано; false: другое устройство успело раньше */
function push(w,s,ut){return lock(w.k,s).then(function(d){var n='projects/'+C.project+'/databases/(default)/documents';return ask(C.host+'/v1/'+n+':commit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({writes:[{update:{name:n+'/s/'+w.id,fields:{d:{stringValue:d}}},currentDocument:ut?{updateTime:ut}:{exists:false}}]})})}).then(function(r){if(r.ok)return true;return r.json().catch(function(){return{}}).then(function(j){var c=j.error&&j.error.status;if(c==='FAILED_PRECONDITION'||c==='ALREADY_EXISTS'||c==='ABORTED'||r.status===409)return false;throw Error('put '+r.status)})})}
function round(w,n){var my=K;absorb();return pull(w).then(function(r){if(K!==my)return;var R=r?r.s:{},take=[],need=!r,p;
for(p in R){var a=K.s[p];if(!a||R[p][0]>a[0]||(R[p][0]===a[0]&&!same(R[p][1],a[1]))){K.s[p]=R[p];take.push(p)}}
for(p in K.s)if(!R[p]||K.s[p][0]>R[p][0]){need=true;break}
if(take.length){apply(take);keep()}
if(need)return push(w,K.s,r&&r.ut).then(function(ok){if(ok||K!==my)return;if(n>5)throw Error('busy');return new Promise(function(y){setTimeout(y,200+Math.random()*900)}).then(function(){return round(w,n+1)})})})}
function sync(){clearTimeout(timer);if(!K)return Promise.resolve();if(busy){again=true;return Promise.resolve()}busy=true;state='go';tell();var my=K;
return keys(K.code).then(function(w){return round(w,0)}).then(function(){if(K===my){at=K.at=Date.now();keep();state='ok'}},function(e){console.warn(e);state='bad'}).then(function(){busy=false;tell();if(again){again=false;soon(500)}else if(state==='bad')soon(60000)})}
function soon(ms){clearTimeout(timer);timer=setTimeout(sync,ms)}
function start(code,join){return keys(code).then(function(w){return join?pull(w).then(function(r){if(!r)throw'none'}):null}).then(function(){K={code:code,s:{},at:0};dirty={};keep();return sync()})}
function stop(){K=null;dirty={};HSK.save('_sync','null');HSK.save('_sd','{}');clearTimeout(timer)}
function tell(){if(see)see()}
document.addEventListener('visibilitychange',function(){if(K&&(!document.hidden||Object.keys(dirty).length))sync()});addEventListener('online',function(){sync()});
setInterval(function(){if(K&&!document.hidden&&!busy)sync()},60000);if(K)setTimeout(sync,1200);
/* ---- настройки ---- */
var T={
ru:{h:'Синхронизация',i:'Один прогресс на всех ваших устройствах.',on:'Включить синхронизацию',have:'У меня есть код',lab:'Код с другого устройства',go:'Подключить',back:'Назад',bad:'В коде ошибка. Проверьте все знаки.',none:'Такого кода нет. Проверьте его на первом устройстве.',net:'Нет связи с хранилищем. Проверьте интернет и попробуйте ещё раз.',code:'Ваш код',copy:'Скопировать код',copied:'Скопировано',tip:'Введите этот код в настройках на другом устройстве. Никому его не показывайте: с ним видно и можно менять ваш прогресс. Сохраните код, восстановить его нельзя.',s_go:'Обновляю…',s_ok:'Обновлено в %',s_bad:'Нет связи с хранилищем. Отметки сохранены здесь и уйдут позже.',off:'Выключить на этом устройстве',now:'Обновить сейчас'},
en:{h:'Sync',i:'The same progress on all your devices.',on:'Turn on sync',have:'I have a code',lab:'Code from your other device',go:'Connect',back:'Back',bad:'The code has a mistake. Check every character.',none:'There is no such code. Check it on your first device.',net:'Can’t reach the storage. Check your connection and try again.',code:'Your code',copy:'Copy the code',copied:'Copied',tip:'Enter this code in the settings on your other device. Don’t show it to anyone: it lets them see and change your progress. Keep it safe, it can’t be recovered.',s_go:'Updating…',s_ok:'Updated at %',s_bad:'Can’t reach the storage. Your answers are saved here and will be sent later.',off:'Turn off on this device',now:'Update now'},
fr:{h:'Synchronisation',i:'Les mêmes progrès sur tous vos appareils.',on:'Activer la synchronisation',have:'J’ai un code',lab:'Code de votre autre appareil',go:'Connecter',back:'Retour',bad:'Le code contient une erreur. Vérifiez chaque caractère.',none:'Ce code n’existe pas. Vérifiez-le sur le premier appareil.',net:'Impossible de joindre le stockage. Vérifiez la connexion et réessayez.',code:'Votre code',copy:'Copier le code',copied:'Copié',tip:'Saisissez ce code dans les réglages de l’autre appareil. Ne le montrez à personne : il permet de voir et de modifier vos progrès. Conservez-le, il est impossible de le récupérer.',s_go:'Mise à jour…',s_ok:'Mis à jour à %',s_bad:'Impossible de joindre le stockage. Vos réponses sont enregistrées ici et seront envoyées plus tard.',off:'Désactiver sur cet appareil',now:'Mettre à jour'},
ko:{h:'동기화',i:'모든 기기에서 같은 학습 기록을 사용합니다.',on:'동기화 켜기',have:'코드가 있어요',lab:'다른 기기의 코드',go:'연결',back:'뒤로',bad:'코드가 잘못되었습니다. 모든 글자를 확인하세요.',none:'없는 코드입니다. 첫 번째 기기에서 확인하세요.',net:'저장소에 연결할 수 없습니다. 인터넷을 확인하고 다시 시도하세요.',code:'내 코드',copy:'코드 복사',copied:'복사됨',tip:'다른 기기의 설정에 이 코드를 입력하세요. 코드가 있으면 학습 기록을 보고 바꿀 수 있으니 아무에게도 보여 주지 마세요. 복구할 수 없으니 잘 보관하세요.',s_go:'업데이트 중…',s_ok:'%에 업데이트됨',s_bad:'저장소에 연결할 수 없습니다. 기록은 여기에 저장되며 나중에 전송됩니다.',off:'이 기기에서 끄기',now:'지금 업데이트'}};
function L(){var l='en';try{l=localStorage.hskUi||'ru'}catch(e){}return T[l]||T.en}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function btn(x,f){var b=el('button','',x);b.type='button';b.addEventListener('click',f);return b}
function panel(box){var t=L(),s=el('div','f');s.id='sws';box.appendChild(s);
function draw(form,msg){s.textContent='';see=null;s.appendChild(el('span','',t.h));var m=el('p','note');m.setAttribute('role','status');
if(K){var c=el('input','cd1');c.readOnly=true;c.value=show(K.code);c.setAttribute('aria-label',t.code);c.addEventListener('focus',function(){c.select()});s.appendChild(c);
var b=btn(t.copy,function(){c.focus();c.select();var ok=function(){b.textContent=t.copied;setTimeout(function(){b.textContent=t.copy},1500)};if(navigator.clipboard)navigator.clipboard.writeText(c.value).then(ok,function(){if(document.execCommand('copy'))ok()});else if(document.execCommand('copy'))ok()});s.appendChild(b);
s.appendChild(btn(t.now,function(){sync()}));s.appendChild(m);s.appendChild(el('p','note',t.tip));s.appendChild(btn(t.off,function(){stop();draw()}));
see=function(){if(!s.isConnected){see=null;return}var d=at&&new Date(at);m.textContent=state==='bad'?t.s_bad:state==='go'||!d?t.s_go:t.s_ok.replace('%',('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2))};setTimeout(tell,0);return}
if(form){var i=el('input','cd1');i.setAttribute('aria-label',t.lab);i.placeholder=t.lab;i.autocomplete='off';i.autocapitalize='characters';i.spellcheck=false;s.appendChild(i);i.addEventListener('input',function(){m.textContent=''});
var g=btn(t.go,function(){var x=norm(i.value);if(!x){m.textContent=t.bad;return}g.disabled=true;m.textContent=t.s_go;start(x,true).then(function(){draw()},function(e){g.disabled=false;m.textContent=e==='none'?t.none:t.net})});i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();g.click()}});
s.appendChild(g);s.appendChild(m);s.appendChild(btn(t.back,function(){draw()}));i.focus();return}
m.textContent=msg||t.i;s.appendChild(btn(t.on,function(){start(make(),false).then(function(){draw()});}));s.appendChild(btn(t.have,function(){draw(true)}));s.appendChild(m)}
draw()}
document.addEventListener('DOMContentLoaded',function(){var c=el('style');c.textContent='#sws button{border:2px solid var(--red);color:var(--red);background:#fff;font-weight:600;width:100%}#sws button+button{margin-top:8px}#sws button:disabled{opacity:.6}#sws .cd1{width:100%;border:2px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:8px;font:600 17px/1.3 ui-monospace,Consolas,monospace;letter-spacing:.02em;text-align:center}';document.head.appendChild(c);
/* пока окно открыто, страница за ним не перерисовывается */
var d=document.querySelector('#dlg');if(d)d.addEventListener('close',function(){if(K)D.fire()});if(d)new MutationObserver(function(){if(d.querySelector('#ui-l')&&!d.querySelector('#sws')){var f=d.querySelector('form'),x=document.createDocumentFragment(),n=f.querySelector('#swm')||f.querySelector('.note');panel(x);n?f.insertBefore(x,n):f.appendChild(x)}}).observe(d,{childList:true,subtree:true})});
})();
