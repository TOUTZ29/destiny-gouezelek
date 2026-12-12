/* ============ UI bits ============ */
function stars(v){const n=clamp(Math.round(v/20),1,5);return '<span class="stars">'+'★'.repeat(n)+'<span class="off">'+'★'.repeat(5-n)+'</span></span>';}
const cls=v=>v>=70?'hi':v>=50?'md':'lo';
function stripe(){const c=county();const cols=S.afl.active?['#0b3d91','#f2c14e']:S.mode==='irl'&&c?c.c:S.mode==='fra'?['#0b2a5b','#ffffff','#d62828']:['#111','#fff','#111','#fff'];return `<div class="stripe">${cols.map(x=>`<i style="background:${x}"></i>`).join('')}</div>`;}
function teamLabel(){
 if(S.afl.active)return `🦘 ${CUP().afl} · Melbourne`;
 if(S.mode==='irl')return `${esc(S.clubName)} · ${county().n}${S.selected?' · sélection':''}`;
 if(S.mode==='fra')return `Club parisien · Championnat de France`;
 const t=myT();return `${esc(t.n)} · ${divName(t.div)}`;
}
function bar(k){const v=Math.round(S[k]);return `<div class="bar"><div class="t"><span>${LBL[k]}</span><span>${v}</span></div><div class="b"><i style="width:${v}%"></i></div></div>`;}
const fmt=(g,p)=>`${g}-${p}`;
