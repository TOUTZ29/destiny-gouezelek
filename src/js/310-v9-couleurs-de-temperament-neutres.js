/* ================= v9 : couleurs de tempérament neutres ================= */
const TAGFAM={Risqué:'fire',Audacieux:'fire',Panache:'fire',Patient:'ice','Sang-froid':'ice',Sobre:'ice',Collectif:'lead',Patron:'lead',Sacrifice:'lead',Ruse:'sly',Vice:'sly',Bluff:'sly',Malin:'sly'};
const OPPF={fire:'ice',ice:'fire',lead:'sly',sly:'lead'};
tagMod=function(tag){if(!tag||!S.temp)return 0;const f=TAGFAM[tag];if(!f)return 0;return f===S.temp?1:f===OPPF[S.temp]?-1:0;};
function tagCls(tag){return 'tf-'+(TAGFAM[tag]||'n');}
