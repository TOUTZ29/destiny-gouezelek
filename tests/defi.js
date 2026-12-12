// Défi entre amis : même départ, et mêmes choix => carrière identique au point près.
const {open,playToEnd}=require('./lib');const mode=process.argv[2]||'bzh';const issues=[];
const snap=w=>w.eval('JSON.stringify({tec:S.tec,phy:S.phy,men:S.men,pot:S.potentiel,club:S.clubName,rival:S.rival.n})');
const A=open();A.eval(`newCareer();draft.gender='f';draft.mode='${mode}';stepIdx=2;randomRest();`);A.document.getElementById('nm').value='Anna';A.eval('createCareer()');const a0=snap(A);
const rec=[];playToEnd(A,{rec});const ra=A.eval('chResult()');const link=A.document.getElementById('chlink').value;
const B=open();B.eval(`chOpen(${JSON.stringify(link)});CHAL.play=1;chStart()`);B.document.getElementById('nm').value='Bea';B.eval('createCareer()');const b0=snap(B);
playToEnd(B,{choices:rec});const rb=B.eval('chResult()');
if(a0!==b0)issues.push('départ différent');if(ra.sc!==rb.sc||JSON.stringify(ra.h)!==JSON.stringify(rb.h))issues.push('mêmes choix, carrière différente');
const back=B.document.getElementById('chlink').value;const C=open();C.eval(`chOpen(${JSON.stringify(back)})`);if(!/Résultat du défi/.test(C.document.body.textContent))issues.push('réponse illisible');
issues.push(...A.errors,...B.errors,...C.errors);console.log(JSON.stringify({mode,score:ra.sc,issues}));
