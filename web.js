/* Сайт Shifu Wang: прогресс лежит в браузере устройства (localStorage), здесь же подсказка про экран «Домой» и загрузка для работы без интернета. Подключается раньше android.js */
(function(){
var P='sw/',st=null;try{st=window.localStorage;st.getItem('x')}catch(e){st=null}
window.HSK={
load:function(){var o={};if(st)for(var i=0;i<st.length;i++){var k=st.key(i);if(k.slice(0,3)===P)o[k.slice(3)]=st.getItem(k)}return JSON.stringify(o)},
save:function(id,j){try{st.setItem(P+id,j);return true}catch(e){return false}},
chinese:function(){return 0},speak:function(){return false},stop:function(){}};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
var sw='serviceWorker'in navigator;if(sw)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
var T={
ru:{t:'Поставьте Shifu Wang на экран «Домой»',s:'Так приложение откроется на весь экран и надёжно сохранит ваш прогресс.',a:['Нажмите «Поделиться»: квадрат со стрелкой вверх. Если его не видно, сначала нажмите «•••».','Выберите «На экран „Домой“».','Нажмите «Добавить» и откройте приложение по значку.'],n:'Ссылка открылась внутри другого приложения? Сначала откройте её в Safari.',w:'Прогресс в Safari и в значке хранится отдельно, поэтому лучше сразу заниматься через значок.',b:'Продолжить в браузере',o:'Работа без интернета',d:'Скачать всё (% МБ)',p:'Скачано % из 100',k:'Всё скачано. Приложение работает без интернета.',e:'Не всё скачалось. Проверьте интернет и нажмите ещё раз.',h:'Без этого сохраняется только то, что вы уже открывали.'},
en:{t:'Add Shifu Wang to your Home Screen',s:'The app will open full screen and keep your progress safely.',a:['Tap Share: the square with an arrow pointing up. If you don’t see it, tap “•••” first.','Choose “Add to Home Screen”.','Tap “Add” and open the app from its icon.'],n:'Did the link open inside another app? Open it in Safari first.',w:'Progress in Safari and in the Home Screen app is stored separately, so it’s best to study from the icon right away.',b:'Continue in the browser',o:'Offline use',d:'Download everything (% MB)',p:'Downloaded % of 100',k:'Everything is downloaded. The app works offline.',e:'Some files did not download. Check your connection and try again.',h:'Otherwise only what you have already opened is kept.'},
fr:{t:'Ajoutez Shifu Wang à l’écran d’accueil',s:'L’application s’ouvrira en plein écran et gardera bien vos progrès.',a:['Touchez « Partager » : le carré avec une flèche vers le haut. S’il n’est pas visible, touchez d’abord « ••• ».','Choisissez « Sur l’écran d’accueil ».','Touchez « Ajouter », puis ouvrez l’application depuis son icône.'],n:'Le lien s’est ouvert dans une autre application ? Ouvrez-le d’abord dans Safari.',w:'Les progrès dans Safari et dans l’icône sont enregistrés séparément : mieux vaut étudier tout de suite depuis l’icône.',b:'Continuer dans le navigateur',o:'Utilisation hors connexion',d:'Tout télécharger (% Mo)',p:'Téléchargé : % sur 100',k:'Tout est téléchargé. L’application fonctionne hors connexion.',e:'Certains fichiers manquent. Vérifiez la connexion et réessayez.',h:'Sinon, seul ce que vous avez déjà ouvert est conservé.'},
ko:{t:'Shifu Wang을 홈 화면에 추가하세요',s:'앱이 전체 화면으로 열리고 학습 기록이 안전하게 저장됩니다.',a:['공유 버튼(위쪽 화살표가 있는 네모)을 누르세요. 보이지 않으면 먼저 ‘•••’를 누르세요.','‘홈 화면에 추가’를 선택하세요.','‘추가’를 누르고 아이콘으로 앱을 여세요.'],n:'링크가 다른 앱 안에서 열렸나요? 먼저 Safari에서 여세요.',w:'Safari와 홈 화면 앱의 학습 기록은 따로 저장되므로 처음부터 아이콘으로 공부하는 것이 좋습니다.',b:'브라우저에서 계속하기',o:'인터넷 없이 사용하기',d:'모두 다운로드 (%MB)',p:'100 중 % 다운로드됨',k:'모두 다운로드했습니다. 인터넷 없이도 쓸 수 있습니다.',e:'일부 파일을 받지 못했습니다. 연결을 확인하고 다시 누르세요.',h:'그렇지 않으면 이미 열어 본 내용만 저장됩니다.'}};
function L(){var l=null;try{l=st.getItem('hskUi')}catch(e){}l=l||(navigator.language||'').slice(0,2);if(/^(uk|be|kk)$/.test(l))l='ru';return T[l]||T.en}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
/* подсказка: только iPhone и iPad и только пока сайт открыт в браузере */
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
var home=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
function hint(){if(!ios||home)return;try{if(st.getItem('swHint'))return}catch(e){}
var t=L(),b=el('div');b.id='swh';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');b.setAttribute('aria-labelledby','swh-t');var c=el('div','c'),i=el('img');i.src='icon-180.png';i.alt='';i.width=i.height=84;
var h=el('h2','',t.t);h.id='swh-t';var o=el('ol');t.a.forEach(function(x){o.appendChild(el('li','',x))});var g=el('button','',t.b);g.type='button';
g.addEventListener('click',function(){try{st.setItem('swHint','1')}catch(e){}b.remove()});
[i,h,el('p','',t.s),o,el('p','n',t.n),el('p','n',t.w),g].forEach(function(x){c.appendChild(x)});b.appendChild(c);document.body.appendChild(b)}
/* «Скачать всё» в настройках */
var busy=null,list=null;
function files(){return list?Promise.resolve(list):fetch('files.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return list=j})}
function have(){return caches.open('shifu').then(function(c){return c.keys()}).then(function(k){var s=new Set(k.map(function(r){return r.url}));return function(f){return s.has(new URL(f[0]+'?'+f[1],document.baseURI).href)}})}
function offline(box){var t=L(),s=el('div','f');s.id='swo';var b=el('button','sec'),m=el('p','note');b.type='button';m.setAttribute('role','status');s.appendChild(el('span','',t.o));s.appendChild(b);s.appendChild(m);
function show(j,ok){var left=j.filter(function(f){return!ok(f)}),mb=Math.ceil(left.reduce(function(a,f){return a+f[2]},0)/1048576);b.hidden=!left.length;b.disabled=false;b.textContent=t.d.replace('%',mb);m.textContent=left.length?t.h:t.k;return left}
function prog(p){b.disabled=true;m.textContent=t.p.replace('%',p)}
b.addEventListener('click',function(){if(busy)return;prog(0);busy={see:prog};
Promise.all([files(),have()]).then(function(z){var q=z[0].filter(function(f){return!z[1](f)}),all=q.reduce(function(a,f){return a+f[2]},0)||1,done=0,bad=0;
function next(){var f=q.shift();if(!f)return;return fetch(f[0]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(){done+=f[2];busy.see(Math.min(99,Math.floor(done/all*100)))},function(){bad++}).then(next)}
return Promise.all([next(),next(),next(),next()]).then(function(){return new Promise(function(y){setTimeout(y,400)})}).then(have).then(function(ok){busy=null;var l=show(z[0],ok);if(l.length||bad)m.textContent=t.e})}).catch(function(){busy=null;b.disabled=false;m.textContent=t.e})});
if(busy){busy.see=prog;prog(0);b.textContent=''}else Promise.all([files(),have()]).then(function(z){show(z[0],z[1])}).catch(function(){s.remove()});
box.appendChild(s)}
document.addEventListener('DOMContentLoaded',function(){hint();var d=document.querySelector('#dlg');if(!sw||!window.caches||!d)return;
new MutationObserver(function(){if(d.querySelector('#ui-l')&&!d.querySelector('#swo')&&navigator.serviceWorker.controller){var f=d.querySelector('form'),n=f.querySelector('.note');var x=document.createDocumentFragment();offline(x);n?f.insertBefore(x,n):f.appendChild(x)}}).observe(d,{childList:true,subtree:true})});
})();
