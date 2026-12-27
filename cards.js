/* Карточки-схемы: рисуются на месте из шаблона, поэтому одна карточка есть на всех языках. Собирает cards-source/live/build.py */
const CARD_CSS=`*{box-sizing:border-box;margin:0}
:host{display:block;position:relative;overflow:hidden;-webkit-text-size-adjust:100%;text-size-adjust:100%}
article{--a:#b3261e;--t:#fbeeec;position:relative;width:1400px;height:990px;overflow:hidden;background:#fff;color:#1b1d22;font-family:'Fira Sans','Noto Sans SC','Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','Noto Sans CJK KR',sans-serif;font-weight:400;line-height:normal;letter-spacing:normal;text-align:left;transform-origin:0 0;transform:scale(var(--k,1))}
.gram{--a:#23508f;--t:#eaf0f8}.theme{--a:#1d6f58;--t:#e8f3ef}
header{position:absolute;top:14px;left:0;right:0;text-align:center}
h1{font:600 25px 'Fira Sans Condensed','Noto Sans SC','Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','Noto Sans CJK KR',sans-serif}
footer{position:absolute;left:30px;right:30px;bottom:9px;height:22px;font-size:15px;color:#555b66;display:flex;gap:18px}
.ans{margin-left:auto;transform:rotate(180deg)}
.h,.hz,.chr{font-family:'Noto Sans SC'}
.b{position:absolute;width:416px;height:204px;border:2px solid var(--a);border-radius:12px;padding:9px 14px 8px;background:#fff;overflow:hidden}
.b1,.b2,.b3{left:30px}.b4,.b5,.b6{right:30px}
.b1,.b4{top:56px}.b2,.b5{top:270px}.b3,.b6{top:484px}
.b7,.b8,.b9{top:698px;height:252px;width:438px}.b7{left:30px}.b8{left:481px}.b9{right:30px;background:var(--t)}
h2{font:600 19px 'Fira Sans Condensed','Noto Sans SC','Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','Noto Sans CJK KR',sans-serif;color:var(--a);display:flex;align-items:center;gap:8px;margin-bottom:5px}
h2 .h{font-weight:700}
u{text-decoration:none;display:inline-grid;place-items:center;width:25px;height:25px;border-radius:50%;background:var(--a);color:#fff;font:600 15px 'Fira Sans';flex:none}
.in{--f:1;font-size:calc(16.5px*var(--f))}
.in p{font-size:1em;line-height:1.28;margin-bottom:.3em;color:#3b404a}
.ex{margin-bottom:.38em;line-height:1.25}
.hz b{font-weight:500;margin-right:.17em}.hz i{font-style:normal;margin-left:-.12em;margin-right:.05em}
.ex .hz{font-size:1.42em}.hz b.k{color:var(--a);font-weight:700}
.py{color:var(--a);font-weight:500;font-size:1.04em}
.ex .hz{margin-right:.2em}.ex .py{display:inline-block}
.en{color:#1b1d22}
.gap{display:inline-block;width:2em;border-bottom:2px solid #1b1d22}
s{text-decoration:none;font-weight:700;font-size:1.25em;margin-right:.3em;color:#1d7a45}.no s{color:#c22}
.no .hz{color:#7a7f88}.no .py{color:#7a7f88}.no .hz b.k{color:#7a7f88}
.st{display:flex;flex-wrap:wrap;align-items:center;gap:4px 5px;margin:.1em 0 .45em;font-weight:500;font-size:.95em}
.st em{font-style:normal;font-weight:600}.c{background:#1b1d22;color:#fff;border-radius:6px;padding:.14em .5em .2em}.c.k{background:var(--a)}
.con{position:absolute;inset:0;width:1400px;height:990px}.con path{fill:none;stroke:#1b1d22;stroke-width:2.5}.con circle{fill:var(--a)}
.circ{position:absolute;border-radius:50%;background:#fff;border:7px solid var(--a);box-shadow:0 0 0 5px #fff,0 0 0 7px var(--a);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
article>.circ{left:534px;top:206px;width:332px;height:332px;overflow:visible}
.mi{position:absolute;inset:0;border-radius:50%}.mi path{stroke:var(--a);stroke-width:1.5;stroke-dasharray:7 7;opacity:.25}
.circ>div{position:relative}
.big{font-family:'LXGW WenKai';font-weight:700;line-height:1.08;white-space:nowrap}
.cp{color:var(--a);font-weight:600;font-size:34px;line-height:1.1}
.ct{margin-top:9px;background:var(--a);color:#fff;font:600 21px/1.15 'Fira Sans Condensed','Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','Noto Sans CJK KR',sans-serif;padding:6px 15px 8px;border-radius:8px;text-align:center;max-width:250px}
.top{position:absolute;left:460px;width:480px;top:66px;display:flex;justify-content:center;gap:44px}.top img{width:112px;height:112px}
.land{position:absolute;left:490px;top:548px;width:420px;height:143px}
.grid{position:absolute;left:30px;top:56px;width:1340px;height:752px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:10px}
.mid{grid-column:2/4;grid-row:2/4;position:relative}
.mid .circ{left:182px;top:22px;width:302px;height:302px;top:36px}
.mid .ct{font-size:19px;max-width:220px}
.c5,.c7{grid-column:1}.c6,.c8{grid-column:4}.c5,.c6{grid-row:2}.c7,.c8{grid-row:3}
.lant{position:absolute;left:28px;top:20px;height:300px}.bam{position:absolute;right:14px;top:40px;height:300px}
.cell{border:2px solid var(--a);border-radius:12px;display:flex;align-items:center;padding:8px 10px;background:#fff;min-width:0}
.pic{flex:0 0 140px;display:flex;align-items:flex-end;justify-content:center}
.pic img,.pic svg{width:126px;height:126px}.p2 .pic img{width:74px;height:74px}.p3 .pic img{width:54px;height:54px}
.pic img.sm{width:54px!important;height:54px!important}.p3 .pic img.sm{width:42px!important;height:42px!important}.pic .dim{opacity:.38}
.num{font:600 92px/1 'Fira Sans';color:var(--a)}.n2{font-size:82px}.n3{font-size:68px}
.chr,.kt{font-family:'LXGW WenKai';font-weight:700}.chr{font-size:100px;line-height:1;color:var(--a)}
.w{flex:1;text-align:center;min-width:0}.w .hz{font-size:36px;line-height:1.2;white-space:nowrap}.w .hz b{font-weight:700;margin:0 .04em}.w .hz.l4{font-size:31px}
.w .py{font-size:19px}.w .en{font-size:16.5px;line-height:1.2;margin-top:2px}
.life{position:absolute;left:30px;top:822px;width:1340px;height:130px;display:grid;grid-template-rows:100%;grid-template-columns:repeat(3,1fr);gap:10px}
.s{background:var(--t);border-radius:12px;padding:12px 14px;display:flex;gap:10px;font-size:17.5px}
.lant{--a:#b3261e}
.tight .en{display:inline;margin-left:.35em}
.tight .en{margin-left:0}.tight .py{margin-right:.35em}

.k{}article{word-break:normal}.ko{word-break:keep-all;overflow-wrap:break-word}.ko .hz,.ko .py,.ko .big{word-break:normal}
`;
const CARD_L=['en','ru','fr','ko'];
function drawCard(host,card,icons,ui,tr){
  const root=host.shadowRoot||host.attachShadow({mode:'open'}),e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const han=s=>e(s).replace(/([\u4e00-\u9fff…]*[\u4e00-\u9fff][\u4e00-\u9fff…]*)/g,'<span class="h">$1</span>');
  root.innerHTML='<style>'+CARD_CSS+'</style>'+card.h.replace(/\ue000(\d+)\ue001/g,(m,i)=>{const s=card.s[i];return han(s[1+CARD_L.indexOf(s[0]==='u'?ui:tr)])});
  const a=root.querySelector('article');if(ui==='ko'||tr==='ko')a.classList.add('ko');
  root.querySelectorAll('img').forEach(i=>{i.alt='';i.src='data:image/webp;base64,'+icons[i.dataset.i]});
  const k=()=>{const w=host.clientWidth;if(w)a.style.setProperty('--k',w/1400)};k();
  if(window.ResizeObserver)new ResizeObserver(k).observe(host);else addEventListener('resize',k);
  /* подогнать размер текста под рамки, когда буквы загрузились */
  const step=(el,over,set,from,min)=>{let f=from;set(f);while(over()&&f>min)set(f-=.02);return f};
  const fit=()=>{
    root.querySelectorAll('h2').forEach(h=>{h.style.fontSize='';step(h,()=>h.scrollWidth>h.clientWidth+1||h.offsetHeight>32,f=>h.style.fontSize=19*f+'px',1,.74)});
    root.querySelectorAll('.b').forEach(b=>{const i=b.querySelector('.in'),lim=b.offsetHeight-10;i.classList.remove('tight');
      const over=()=>i.offsetTop+i.offsetHeight>lim||i.scrollWidth>i.clientWidth+1,set=f=>i.style.setProperty('--f',f);
      if(step(i,over,set,1.12,.6)<.95){i.classList.add('tight');step(i,over,set,1.12,.5)}});
    root.querySelectorAll('.ct').forEach(c=>{c.style.fontSize='';const s=parseFloat(getComputedStyle(c).fontSize);step(c,()=>c.scrollWidth>c.clientWidth+1||c.offsetHeight>66,f=>c.style.fontSize=s*f+'px',1,.6)});
    root.querySelectorAll('.cell .w').forEach(w=>{const n=w.querySelector('.en'),c=w.parentNode;if(n)step(n,()=>n.scrollWidth>n.clientWidth+1||w.offsetHeight>c.clientHeight-12,f=>n.style.fontSize=16.5*f+'px',1,.66)});
    root.querySelectorAll('.s').forEach(s=>step(s,()=>s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1,f=>s.style.fontSize=17.5*f+'px',1,.66))};
  fit();const fonts=document.fonts;
  return fonts&&fonts.ready?new Promise(r=>requestAnimationFrame(()=>{const t=setTimeout(r,2500);fonts.ready.then(()=>{if(host.isConnected)fit();clearTimeout(t);r()})})):Promise.resolve()}
