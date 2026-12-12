/* ================= v8 : accords au féminin ================= */
const FEM_N={gardien:'gardienne',défenseur:'défenseuse',attaquant:'attaquante',coéquipier:'coéquipière',joueur:'joueuse',buteur:'buteuse',passeur:'passeuse',meneur:'meneuse',tireur:'tireuse',sauteur:'sauteuse',porteur:'porteuse',ailier:'ailière',capitaine:'capitaine',sweeper:'sweeper',rugbyman:'rugbywoman',handballeur:'handballeuse',adversaire:'adversaire',homme:'joueuse',libéro:'libéro',relanceur:'relanceuse',stoppeur:'stoppeuse',finisseur:'finisseuse',leader:'leader'};
const FEM_A={le:'la',un:'une',ton:'ta',mon:'ma',son:'sa',ce:'cette',du:'de la',au:'à la'};
const FEM_ADJ={meilleur:'meilleure',dernier:'dernière',nouveau:'nouvelle',premier:'première',petit:'petite',grand:'grande',vieux:'vieille',seul:'seule',ancien:'ancienne',légendaire:'légendaire',jeune:'jeune'};
const FEM_NAMES=[["Anthony Tisseront","Typhaine Tisseront"],["Paul-Erwan","Maïwenn Le Quéré"],["Alain Plouzane","Aline Plouzane"],["Marvin Josselan","Maëlle Josselan"],["Loïs Courre","Loïse Courre"],["Glynn L'Heroux","Glenn L'Heroux"],["Glynn","Glenn"],["Ronan Henri","Jérôme Somin"],["ami d'enfance","amie d'enfance"],["Le gamin","La gamine"],["au plus ancien","à la plus ancienne"],["le gamin","la gamine"]];
const capF=(w,r)=>w[0]===w[0].toUpperCase()?r[0].toUpperCase()+r.slice(1):r;
const NOUNRX=new RegExp("(^|[^\\p{L}])(?:(le|un|ton|mon|son|ce|du|au|Le|Un|Ton|Mon|Son|Ce|Du|Au)(\\s+))?(?:(meilleur|dernier|nouveau|premier|petit|grand|vieux|seul|ancien|Meilleur|Dernier|Nouveau|Premier|Petit|Grand|Ancien)(\\s+))?("+Object.keys(FEM_N).map(k=>k+'|'+k[0].toUpperCase()+k.slice(1)).join('|')+")(s?)(?![\\p{L}])","gu");
function gTxt(t){
 const f=S&&S.gender==='f';
 t=t.replace(/\{(Il|il|lui|le|Le|e|ne|Un|un|homme)\}/g,(m,k)=>({Il:f?'Elle':'Il',il:f?'elle':'il',lui:f?'elle':'lui',le:f?'la':'le',Le:f?'La':'Le',e:f?'e':'',ne:f?'ne':'',Un:f?'Une':'Un',un:f?'une':'un',homme:f?'joueuse':'homme'})[k]);
 t=t.replace(/([\p{L}]+)·([\p{L}]+)(·s)?/gu,(m,b,x,pl)=>{let r;if(!f)r=b;else if(x==='se'&&/eur$/.test(b))r=b.slice(0,-1)+'se';else if(x==='rice'&&/eur$/.test(b))r=b.slice(0,-3)+'rice';else if(x==='e'&&/ier$/i.test(b))r=b.slice(0,-2)+'ère';else if(x==='e'&&/et$/.test(b))r=b.slice(0,-2)+'ète';else if(x==='e'&&/eur$/.test(b))r=b.slice(0,-1)+'se';else if(x==='e'&&/if$/.test(b))r=b.slice(0,-1)+'ve';else if(x==='e'&&/el$/.test(b))r=b+'le';else r=b+x;return r+(pl?'s':'');});
 if(!f)return t;
 for(const [a,b] of FEM_NAMES)t=t.split(a).join(b);
 t=t.replace(NOUNRX,(m,pre,art,sp1,adj,sp2,n,pl)=>{const low=n.toLowerCase();let nf=capF(n,FEM_N[low]);let a2=art?capF(art,FEM_A[art.toLowerCase()]):'';let ad=adj?capF(adj,FEM_ADJ[adj.toLowerCase()]):'';return pre+(art?a2+sp1:'')+(adj?ad+sp2:'')+nf+pl;});
 return t;
}
function gHtml(h){return h.replace(/>([^<]+)</g,(m,t)=>'>'+gTxt(t)+'<');}
show=function(h){let x=h;if(x.startsWith('<!--P-->'))x+=playerCard();if(typeof S!=='undefined'&&S)x=gHtml(x);$app.innerHTML=x;try{window.scrollTo(0,0);}catch(e){}};
const _oppP=oppPlayer;oppPlayer=function(n){let p=_oppP(n);if(p==='Julie Le Cog'&&S.flags.lecogRet)p=pick(['Léa Bernard','Manon Girard','Chloé Faure']);return p;};
