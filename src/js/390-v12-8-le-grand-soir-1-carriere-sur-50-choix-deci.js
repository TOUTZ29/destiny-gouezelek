// ---- v12.8 : le Grand Soir (1 carrière sur 50, choix décisif, 18 ans et plus) ----
var GS_P=0.02;
function gsArm(){if(!S.flags)S.flags={};if(S.flags.gsA===undefined)S.flags.gsA=chance(GS_P)?ri(18,27):0;return S.flags.gsA;}
const EV_GS={id:'grandsoir',once:1,w:0,cat:'life',when:()=>{const a=gsArm();return a&&S.age>=a&&S.age<=33&&!S.flags.gs&&!S.cur.away;},
 t:()=>{const irl=S.mode==='irl';const lieu=irl?'au pub du village':'à la Coruff';const rec=irl?'le sélectionneur du comté':'un recruteur irlandais';
  return `<b>⚠️ Le Grand Soir.</b> Veille de demi-finale. Toute l'équipe est ${lieu} pour les 30 ans du capitaine. Au bar, ${rec}, venu spécialement pour te voir jouer demain, lève son verre vers toi : « Allez, viens trinquer, on fait connaissance ! » Derrière toi, le vestiaire scande ton nom. Ce que tu fais ce soir, tu t'en souviendras toute ta vie.`;},
 c:[{l:'Trinquer avec lui et faire la fermeture',sub:'Refuser un verre à un recruteur, ça ne se fait pas.',f:()=>gsDown()},
    {l:'Un verre d\'eau, une poignée de main, et au lit',sub:'Le capitaine va te faire la tête toute la semaine.',f:()=>gsUp()}]};
EVENTS.push(EV_GS);
function gsUp(){S.flags.gs='up';fx({potentiel:7,tec:4,men:5,rep:8,coach:12,moral:8});addTrait('clutch');S.coach=clamp(S.coach,75,99);S.status='T';
 C.hl.push('🚀 Le Grand Soir : retour à la maison avant minuit. Ta carrière a décollé ce jour-là.');
 return `Tu rentres à 23h sous les sifflets amicaux. Le lendemain, tu fais le match de ta vie : quatre points, un block décisif à la dernière seconde. ${S.mode==='irl'?'Le sélectionneur':'Le recruteur'}, lui, a la gueule de bois, mais il a tout vu. « Voilà quelqu'un qui a la tête sur les épaules. » Le coach te fait une place de titulaire à vie, et ta carrière prend une autre dimension.`;}
function gsDown(){S.flags.gs='down';fx({potentiel:-8,phy:-5,men:-4,discipline:-8,coach:-20,rep:-8,moral:-8});addTrait('fetard');S.status='R';
 C.hl.push('💥 Le Grand Soir : la fermeture de trop. Ta carrière ne s\'en est jamais vraiment remise.');
 return `À 4h du matin, tu chantes debout sur une table avec ${S.mode==='irl'?'le sélectionneur':'le recruteur'}. À midi, ton téléphone affiche onze appels manqués : le match a commencé sans toi. Une vidéo de la soirée tourne déjà dans tout le championnat. ${S.mode==='irl'?'Le sélectionneur ne rappellera pas':'Le recruteur ne rappellera pas'}, le coach te met au placard, et le vestiaire ne te regarde plus pareil.`;}
{const _pe=pickEvent;pickEvent=function(slot){if(slot==='a'&&S&&!S.seen.grandsoir&&EV_GS.when())return EV_GS;return _pe(slot);};}
{const _ch=choose;choose=function(i){if(S.evId!=='grandsoir')return _ch(i);const t={...TRIDE};for(const k in TRIDE)TRIDE[k]=0;try{_ch(i);}finally{Object.assign(TRIDE,t);}};}
{const _cs=careerStory;careerStory=function(){const o=_cs();if(S.flags&&S.flags.gs)o.splice(Math.min(2,o.length),0,S.flags.gs==='up'?'Le Grand Soir : au lit avant minuit, carrière lancée.':'Le Grand Soir : la fermeture de trop.');return o;};}
