// Outils communs : charger le jeu dans un faux navigateur et jouer une carrière en cliquant au hasard (ou selon une liste de choix).
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const FILE=path.join(__dirname,'..','dist','claude','index.html');
const HTML=fs.readFileSync(FILE,'utf8');
const BTN=/^(Continuer|Jouer la saison|Saison \d|Voir ma carrière|Vivre le tournoi|Jouer le match|Jouer la finale|Voir le résultat|Commencer la carrière)/;
function open(storage){const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/scrollTo|Not implemented/.test(e.message))errors.push(e.message);});
 const w=new JSDOM(HTML,{runScripts:'dangerously',url:'https://destinygouezelek.com/',virtualConsole:vc,pretendToBeVisual:true,
  beforeParse(win){if(storage)for(const k in storage)win.localStorage.setItem(k,storage[k]);}}).window;
 w.errors=errors;return w;}
function newCareer(w,mode,gender,name){w.eval(`newCareer();draft.gender='${gender}';draft.mode='${mode}';stepIdx=2;randomRest();`);w.document.getElementById('nm').value=name||'Test';w.eval('createCareer()');}
// Joue jusqu'à l'écran final. choices : liste d'indices à rejouer ; rec : tableau où noter les indices choisis ; onScreen : contrôle de chaque écran.
function playToEnd(w,{choices,rec,onScreen,maxSteps=3000}={}){let ci=0;for(let g=0;g<maxSteps;g++){const app=w.document.getElementById('app');const h=app.innerHTML;
 if(onScreen)onScreen(app,w);if(h.includes('Score héritage'))return true;
 const o=app.querySelectorAll('.card.ev button.opt');if(o.length){const i=choices?(choices[ci++]??0):Math.floor(Math.random()*o.length);if(rec)rec.push(i);o[Math.min(i,o.length-1)].click();continue;}
 const b=[...app.querySelectorAll('button')].find(b=>BTN.test(b.textContent.trim()));if(!b){w.errors.push('bloqué sur : '+app.textContent.slice(0,120));return false;}b.click();}
 w.errors.push('trop d\'étapes');return false;}
module.exports={open,newCareer,playToEnd};
