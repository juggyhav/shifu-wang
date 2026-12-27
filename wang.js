/* Персонаж 王老. WANG.html(вид, состояние) даёт рисунок; вид: float (парит) или lie (лежит). Состояние в data-s: calm спокойствие, ok верно, no неверно.
   WANG.set(элемент, состояние, слова) меняет состояние и облако; рисунок при этом тот же, поэтому всё переходит плавно. Движение в wang.css */
const WANG=(()=>{
const K='#1b1d22',K2='#30333b',R='#b3261e',G='#e0a030',Y='#f6c54e',Y2='#e7a636',W='#fff';
const line=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hat=`<g class="w-hat"><circle cx="120" cy="25" r="8" fill="${R}"/><path d="M54 90Q58 32 120 28Q182 32 186 90Q152 70 120 70Q88 70 54 90z" fill="${K2}"/><path d="M92 74Q92 34 120 28Q148 34 148 74Q120 67 92 74z" fill="${R}"/>
 ${line('M108 59q-7-9 2-14t11 4q0 7-7 5M132 59q7-8 0-14',2.6,G)}${line('M70 72q-4-14 7-20q9 0 6 9q-5 4-7-1M170 72q4-14-7-20q-9 0-6 9q5 4 7-1',2.6,G)}
 <path d="M38 122Q42 68 120 66Q198 68 202 122Q164 95 120 95Q76 95 38 122z" fill="${K}"/>${line('M46 108Q62 76 120 74T194 108',2,'#565a66')}${line('M111 76h18M112 83h16M110 90.500h20M120 76v14.500',2.8,G)}</g>`;
const braid=`<g class="w-br">${[0,1,2,3,4,5].map(i=>`<ellipse cx="${[193,200,203,201,195,187][i]}" cy="${158+i*13}" rx="${8.500-i*.6}" ry="8.500" transform="rotate(${[-30,-14,0,16,28,34][i]} ${[193,200,203,201,195,187][i]} ${158+i*13})" fill="${i%2?K2:K}"/>`).join('')}<path d="M184 226l-5 5 6 1z" fill="${R}"/><path d="M186 228q-13 6-13 18q12-3 17-14z" fill="${K}"/><path d="M181 227l10 5" stroke="${R}" stroke-width="5" stroke-linecap="round"/></g>`;
const face=`<ellipse cx="120" cy="134" rx="79" ry="73" fill="${Y}"/><path d="M43 150A79 73 0 0 0 197 150Q180 194 120 194T43 150z" fill="${Y2}" opacity=".65"/><path d="M58 128q6-14 18-20" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" fill="none"/>`;
const blush=`<g fill="#d8503f" opacity=".42"><ellipse cx="66" cy="146" rx="18" ry="12"/><ellipse cx="174" cy="146" rx="18" ry="12"/></g>`;
const stache=(a,b)=>`<g class="w-m l">${line(a,5)}</g><g class="w-m r">${line(b,5)}</g>`;
/* лица */
const calm=`<g class="f f-calm">${blush}<g class="w-eye">${line('M80 119l12-5 6 4M160 119l-12-5-6 4',3)}${line('M75 131q14-6 28 7M80 138q10-3 19 1',3.6)}${line('M165 131q-14-6-28 7M160 138q-10-3-19 1',3.6)}</g>
 <path class="w-lip" d="M96 163Q120 181 144 163Q120 173 96 163z" fill="${R}" stroke="${R}" stroke-width="2.500" stroke-linejoin="round"/>${stache('M112 154Q84 150 80 180T66 214','M128 154Q156 150 160 180T174 214')}</g>`;
const good=`<g class="f f-ok">${blush}${line('M82 113q10-8 20 0M158 113q-10-8-20 0',5)}${line('M74 137q14-20 29 1M166 137q-14-20-29 1',4.6)}
 <path d="M76 155Q84 188 120 188T164 155Q142 166 120 166T76 155z" fill="#7a1711"/><path d="M82 160Q100 168 120 168T158 160L155 167Q138 174 120 174T85 167z" fill="#fff"/><path d="M100 185q20-13 40 0-8 3-20 3t-20-3z" fill="#e07a72"/>
 ${stache('M114 157Q78 146 74 184T62 226','M126 157Q162 146 166 184T178 226')}${line('M112 195q-1 14-6 24M128 195q1 14 6 24',3)}</g>`;
const bad=`<g class="f f-no"><g class="w-mouth"><path d="M120 146q21 0 20 26t-20 27-20-27 20-26z" fill="#7a1711"/><path d="M106 187q14-16 28 0-6 11-14 11t-14-11z" fill="#e07a72"/></g>${stache('M112 143Q82 134 80 172T62 206','M128 143Q158 134 160 172T178 206')}${line('M114 202q-2 10-8 18M126 202q2 10 8 18',3)}</g>`;
/* глаза, которые вылетают вперёд */
const O='#4a3526',iris=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9cc4d8"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2f5f7d" stroke-width="2"/><circle cx="${x-1}" cy="${y}" r="${r*.55}" fill="${K}"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.26}" fill="#fff"/>`;
const pop=`<g class="w-pop" style="--i:1"><path d="M-12 78C20 71 66 74 104 86V110C62 110 12 104-12 96-23 92-23 81-12 78z" fill="#fff" stroke="${O}" stroke-width="2.200"/>${iris(-11,87,7)}</g>
 <g class="w-pop" style="--i:0"><path d="M15 86C52 77 100 76 130 85 160 94 177 109 174 126 171 145 145 151 116 146 78 139 40 121 14 106 2 100 3 89 15 86z" fill="#fff" stroke="${O}" stroke-width="2.400"/><path d="M128 87C158 96 174 110 172 126 169 142 146 148 120 145 152 134 152 104 128 87z" fill="#f7d9d3" opacity=".6"/><path d="M146 94C164 102 173 114 171 126 169 137 158 143 144 145 162 130 162 110 146 94z" fill="#efb9b0" opacity=".6"/><path d="M44 113Q86 134 122 138" stroke="#e9dedb" stroke-width="5" stroke-linecap="round" fill="none"/>${iris(16,96,8.500)}</g>`;
const robe=`<g class="w-robe"><path d="M22 136Q22 250 120 250T218 136L198 120H42z" fill="${K}"/><path d="M35 138Q42 225 120 225T205 138L192 130H48z" fill="#f6e6e2"/></g>`;
const finger=(d,w)=>line(d,w,Y2)+line(d,w-3.500,Y);
/* руки */
const pray=`<g class="h h-calm"><g class="w-pray"><path d="M119 196Q98 200 98 232Q98 254 109 254 119 254 119 238z" fill="${Y}" stroke="${Y2}" stroke-width="2.400"/><path d="M121 196Q142 200 142 232Q142 254 131 254 121 254 121 238z" fill="${Y}" stroke="${Y2}" stroke-width="2.400"/>${line('M107 212q-3 9-2 19M133 212q3 9 2 19',2,Y2)}<path d="M96 243q12 7 23 1v10q-11 6-22 1zM144 243q-12 7-23 1v10q11 6 22 1z" fill="${K}"/><path d="M97 243q11 6 22 1M143 243q-11 6-22 1" stroke="#fff" stroke-width="3" fill="none"/></g></g>`;
const thumb=`<g class="h h-ok"><g class="w-thumb"><path d="M10 172Q8 152 22 150Q28 138 25 124 24 110 35 110 48 111 47 132L46 150Q58 152 57 170 57 200 36 202 12 202 10 172z" fill="${Y}" stroke="${Y2}" stroke-width="2.600"/>${line('M13 164q12-6 21 1M12 177q13-6 23 0M17 190q11-5 19 0',2.600,Y2)}</g></g>`;
const palm=`<g class="h h-no"><g class="w-palm">${finger('M206 176L200 146',14)}${finger('M212 174L219 142',14)}${finger('M217 178L236 154',14)}${finger('M202 186L184 176',13)}<circle cx="211" cy="183" r="14" fill="${Y}"/></g></g>`;
const float=`<svg viewBox="-20 0 280 290" aria-hidden="true"><ellipse class="w-sh" cx="120" cy="279" rx="52" ry="7" fill="${K}"/><g class="w-fl"><g class="w-head">${robe}${braid}${face}${bad}${good}${calm}${hat}</g>${pop}${pray}${thumb}${palm}</g></svg>`;
/* лежит на боку, подперев щёку */
const lie=`<svg viewBox="0 0 252 132" aria-hidden="true"><ellipse cx="128" cy="126" rx="116" ry="5" fill="${K}" opacity=".12"/>
 <g class="w-body"><g class="w-foot"><path d="M208 100q16-2 20-13 10-3 13 5 4 13-6 21-12 8-27 6z" fill="${K2}"/><path d="M209 118q16 2 27-5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <path d="M66 124Q58 78 100 74 128 72 150 84 186 74 214 98 222 112 214 124z" fill="${K}"/><path d="M150 84q-8 16 2 40M100 74q22 12 26 50" stroke="#565a66" stroke-width="2" fill="none"/><path d="M151 85Q141 104 152 124h13Q153 104 162 82z" fill="${R}"/><circle cx="184" cy="103" r="9" fill="none" stroke="${G}" stroke-width="2.400"/>${line('M179 103h10M184 98v10',2.200,G)}
 <g class="w-arm"><path d="M112 88Q142 84 170 92" stroke="${K2}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M168 85v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="178" cy="93" rx="9" ry="7" fill="${Y}" stroke="${Y2}" stroke-width="1.600"/></g></g>
 <path d="M60 115L74 97" stroke="${K}" stroke-width="18" stroke-linecap="round"/><g class="w-lh"><g transform="translate(-6 -2) rotate(-9 60 60) scale(.52)">${braid}${face}${bad}${good}${calm}${hat}</g><g transform="translate(-4 -1) scale(.5)">${pop}</g></g>
 <path d="M66 110Q70 92 82 92 90 95 86 104 82 114 72 118z" fill="${Y}" stroke="${Y2}" stroke-width="1.800"/></svg>`;
const html=(kind='float',s='calm',t='')=>`<div class="wl ${kind}" data-s="${s}" aria-hidden="true"><div class="wq${t?' on':''}" lang="zh-CN">${t}</div>${kind==='lie'?lie:float}</div>`;
function set(el,s,t=''){const w=el?.querySelector('.wl');if(!w)return;if(w.dataset.s!==s)w.dataset.s=s;const q=w.firstChild;
  if(t){if(q.textContent!==t||!q.classList.contains('on')){q.textContent=t;q.classList.remove('on');q.offsetWidth;q.classList.add('on')}}else q.classList.remove('on')}
return{html,set}})();
