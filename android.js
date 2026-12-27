/* Связь страницы с телефоном: прогресс хранится на самом устройстве, фразы без записи читает его голос. Старый синтаксис нарочно: файл должен сработать и там, где остальное не поймут */
(function(){
var ok=true;try{new Function('var a;a??=1;a?.b')}catch(e){ok=false}
if(!ok){document.addEventListener('DOMContentLoaded',function(){document.body.innerHTML='<p style="font:18px sans-serif;padding:24px">Этому устройству нужна более новая версия системы или браузера. Обновите её и откройте Shifu Wang снова.</p>'});return}
var docs={},raw=JSON.parse(HSK.load()),cb=null,n=0,wait={};
for(var k in raw)if(k[0]!=='_')try{docs[k]=JSON.parse(raw[k])}catch(e){}
function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)}
function mix(a,b){var o=Object.assign({},a);for(var k in b)o[k]=obj(b[k])&&obj(o[k])?mix(o[k],b[k]):b[k];return o}
/* личный файл: seed.js кладёт в HSK_SEED копию прогресса; один раз при первом запуске, то, что уже отмечено на устройстве, важнее */
if(window.HSK_SEED&&!raw._seed){var all=true;for(var q in HSK_SEED){docs[q]=mix(HSK_SEED[q],docs[q]||{});if(!HSK.save(q,JSON.stringify(docs[q])))all=false}if(all)HSK.save('_seed','1')}
function fire(){if(cb)cb({metadata:{fromCache:false},docs:Object.keys(docs).map(function(id){return{id:id,data:function(){return docs[id]}}})})}
function put(id,v){return new Promise(function(y,no){var was=docs[id];if(!HSK.save(id,JSON.stringify(v))){no(new Error('save'));return}docs[id]=v;if(window.hskChange)hskChange(id,was,v);y();setTimeout(fire,0)})}
var db={collection:function(){return{doc:function(id){return{set:function(v){return put(id,v)},update:function(v){return put(id,mix(docs[id]||{},v))}}},onSnapshot:function(f){cb=f;setTimeout(fire,0);return function(){cb=null}}}}};
window.hskSaid=function(id,good){var w=wait[id];if(w){delete wait[id];good?w[0]():w[1]({code:'voice'})}};
var tts={speak:function(t,o){return new Promise(function(y,no){var id='u'+(++n);wait[id]=[y,no];if(!HSK.speak(id,t,(o&&o.rate)||1)){delete wait[id];no({code:'voice'})}})},stop:function(){HSK.stop()}};
function voice(){return new Promise(function(y){var i=0;(function f(){var z=HSK.chinese();if(z>=0||++i>40)y(z===1?tts:null);else setTimeout(f,250)})()})}
/* для sync.js: прочитать всё и записать присланное с других устройств */
window.hskDocs={all:function(){return docs},fire:fire,set:function(m){for(var id in m){docs[id]=m[id];HSK.save(id,JSON.stringify(m[id]))}setTimeout(fire,0)}};
window.claude={use:function(x){return x==='tts'?voice():Promise.resolve(x==='db'?db:x==='user'?{id:function(){return Promise.resolve('me')}}:null)}};
/* кнопка «Назад» телефона: закрыть то, что открыто сверху; если закрывать нечего, приложение сворачивается */
window.hskBack=function(){var h=document.querySelector('#hi');if(h&&!h.hidden){var z=h.querySelector('[data-act=himove][data-d="-1"]')||h.querySelector('[data-act=hiskip]');if(z){z.click();return true}return false}
var d=document.querySelector('dialog[open]');if(d){var c=d.querySelector('[data-act=shutbig],[data-act=shut]');c?c.click():d.close();return true}
var s=document.querySelector('#study');if(s&&!s.hidden){var q=s.querySelector('[data-act=quit]');if(q){q.click();return true}}
if(document.body.classList.contains('menu')){document.querySelector('#navx').click();return true}return false};
})();
