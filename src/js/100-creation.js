/* ============ Création ============ */
const STEPS=[
 {k:'gender',t:()=>'Ton football',o:()=>[{v:'m',n:'Football gaélique masculin',d:'GAA : Sam Maguire, All-Stars, AFL. Bretagne : D1, D2, D3, équipe de Bretagne.'},{v:'f',n:'Football gaélique féminin',d:'LGFA : Brendan Martin Cup, All-Stars, AFLW. Bretagne : D1 féminine, équipe de Bretagne.'}]},
 {k:'mode',t:()=>'D\'où viens-tu ?',o:()=>[{v:'irl',n:'Irlande',d:'Né·e dans une paroisse, tu rêves de Croke Park. Football à 15 contre 15.'},{v:'bzh',n:'Bretagne',d:'Club breton, Euro et World Games avec la Bretagne. Football à 9 contre 9.'}]},
 {k:'team',t:()=>draft.mode==='irl'?'Ton comté':'Ton club breton',o:()=>{
   const g=draft.gender==='f';
   if(draft.mode==='irl')return COUNTIES.filter(c=>!c.hidden).map(c=>({v:c.k,n:c.n,d:stars((g?c.tf:c.tm)*20),prov:c.prov}));
   const src=g?BZH_F:BZH_M;
   return clubsList().map(c=>{const ts=src.filter(a=>a[1]===c);return {v:c,n:c,d:ts.map(a=>`${a[0]} (${g?'D1':'D'+a[3]})`).join(' · ')};});},grid:1},
 {k:'pos',t:()=>'Ton poste',o:()=>POS.map(p=>({v:p.k,n:draft.gender==='f'&&p.nf?p.nf:p.n,d:p.d}))},
 {k:'ado',t:()=>'Ton adolescence',o:()=>ADO.map(a=>({v:a.k,n:a.n,d:a.d}))},
 {k:'mentor',t:()=>'Ton entourage',o:()=>MENTOR.map(a=>({v:a.k,n:a.n,d:a.d}))},
 {k:'job',t:()=>'Ton futur métier',o:()=>JOBS.filter(a=>!a.hidden).map(a=>({v:a.k,n:draft.gender==='f'&&a.nf?a.nf:a.n,d:a.d}))},
 {k:'dream',t:()=>'Ton rêve d\'enfance',o:()=>Object.entries(DREAMS).filter(([k,d])=>d.m===draft.mode||d.m==='both').map(([k,d])=>({v:k,n:d.n(),d:(d.sub?d.sub+' ':'')+'Réalisé : gros bonus. Raté : il te hantera au repas de Noël.'}))}
];
function newCareer(){S=null;daily=false;R=mulberry((Math.random()*2147483647)|0);draft={};stepIdx=0;renderStep();}
function startDaily(){S=null;daily=true;R=mulberry(dateSeed());draft={};stepIdx=0;randomRest();}
function renderStep(){
 const st=STEPS[stepIdx];curOpts=st.o();
 let body='';
 if(st.k==='team'&&draft.mode==='irl'){
  PROVS.forEach(p=>{body+=`<div class="prov">${p}</div><div class="grid2">`+curOpts.map((o,i)=>o.prov===p?`<button class="opt" onclick="pickOpt(${i})"><b>${o.n}</b><span>${o.d}</span></button>`:'').join('')+'</div>';});
 } else body='<div>'+curOpts.map((o,i)=>`<button class="opt" onclick="pickOpt(${i})"><b>${o.n}</b><span>${o.d}</span></button>`).join('')+'</div>';
 const hint=st.k==='team'?(draft.mode==='irl'?'<p class="mut">Les étoiles indiquent la force du comté. Grand comté = titres possibles, mais sélection plus dure.</p>':'<p class="mut">Tu commences dans l\'équipe la plus modeste du club, à toi de monter jusqu\'à l\'équipe A… puis en équipe de Bretagne.</p>'):'';
 show(`<div class="row"><span class="mut">Étape ${stepIdx+1}/${STEPS.length+1}</span><span>${stepIdx>0?'<button class="btn small sec" onclick="stepIdx--;renderStep()">← Retour</button>':'<button class="btn small sec" onclick="home()">Accueil</button>'}</span></div>
 <div class="progress"><i style="width:${(stepIdx/(STEPS.length+1))*100}%"></i></div>
 <h2>${st.t()}</h2>${hint}${body}
 <button class="btn sec" onclick="randomRest()">🎲 Tout aléatoire</button>`);
}
function pickOpt(i){const st=STEPS[stepIdx];draft[st.k]=curOpts[i].v;if(st.k==='mode'||st.k==='gender'){delete draft.team;delete draft.dream;}stepIdx++;if(stepIdx>=STEPS.length)nameScreen();else renderStep();}
function randomRest(){for(let i=stepIdx;i<STEPS.length;i++){const st=STEPS[i];if(draft[st.k]==null){const o=st.o();draft[st.k]=pick(o).v;}}nameScreen();}
function randName(){const pool=NAMES[draft.mode];const r=a=>a[Math.floor(Math.random()*a.length)];return r(pool[draft.gender])+' '+r(pool.s);}
function nameScreen(){
 const team=draft.mode==='irl'?CTY(draft.team).n:draft.team;const p=POS.find(x=>x.k===draft.pos);
 show(`<div class="row"><span class="mut">Dernière étape</span><button class="btn small sec" onclick="home()">Accueil</button></div><div class="progress"><i style="width:92%"></i></div>
 ${daily?'<div class="card"><h3>Défi du jour · '+todayKey()+'</h3><p class="mut">Profil imposé, le même pour tout le monde aujourd\'hui.</p></div>':''}
 <div class="card"><h3>Ton profil</h3><p><span class="pill">${draft.gender==='f'?'Féminin':'Masculin'}</span><span class="pill">${esc(team)}</span><span class="pill">${draft.gender==='f'&&p.nf?p.nf:p.n}</span><span class="pill">${ADO.find(a=>a.k===draft.ado).n}</span><span class="pill">${MENTOR.find(a=>a.k===draft.mentor).n}</span><span class="pill">${JOBS.find(a=>a.k===draft.job).n}</span></p><p class="mut">Rêve : ${DREAMS[draft.dream].n()}</p></div>
 <h2>Ton nom</h2><input type="text" id="nm" maxlength="28" value="${esc(randName())}">
 <button class="btn small sec" onclick="document.getElementById('nm').value=randName()">🎲 Autre nom</button>
 <button class="btn" onclick="createCareer()">Voir le rapport des recruteurs</button>`);
}
function scout(){
 const p=S.potentiel;
 const pool=p>=88?['« Un talent générationnel. On n\'a pas vu ça depuis longtemps. »','« Si ce talent ne finit pas en finale, je mange mon bonnet. Et il est en laine. »']:p>=78?['« Très gros potentiel. Si le travail suit, ça ira loin. »','« Ça a du pied. Reste à voir la tête. »']:p>=68?['« Solide. Un·e futur·e titulaire, sans doute. »','« Honnête, courageux·se. Le genre qu\'on veut à côté de soi quand il pleut. »']:['« Courageux·se, mais il va falloir s\'accrocher. »','« Une très belle paire de crampons. C\'est un début. »'];
 show(`<div class="card hero"><div class="tag">${S.mode==='irl'?'Les recruteurs du comté':'Les coachs du club'} t'ont repéré·e</div><h2>${esc(S.name)}</h2>${stripe()}
 <p class="mut">${posName()} · 16 ans · ${teamLabel()}</p>
 <div class="kpis"><div class="kpi"><b>${Math.round(S.niveau)}</b><span>Niveau</span></div><div class="kpi"><b class="stars">${stars(S.potentiel)}</b><span>Potentiel</span></div><div class="kpi"><b class="stars">${stars(S.rep)}</b><span>Réputation</span></div></div>
 <div class="attrs" style="text-align:left">${['tec','phy','men','cha'].map(a=>`<div><span>${LBL[a]}</span><b class="${cls(S[a])}">${Math.round(S[a])}</b></div>`).join('')}</div>
 <p style="margin-top:14px"><i>${pick(pool)}</i></p><button class="btn" onclick="startSeason()">Commencer la carrière</button></div>`);
}
