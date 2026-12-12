/* ============ Fin ============ */
function title(sc){
 if(S.origin==='bzh'&&!S.flags.playedIrl){if(sc>=1200)return 'Monument du foot gaélique breton';if(sc>=750)return 'Légende du gwenn ha du';if(sc>=420)return 'Pilier de l\'équipe de Bretagne';if(sc>=200)return 'Figure du club (et de la buvette)';return 'Fidèle du dimanche, même sous la pluie';}
 if(sc>=1200)return 'Légende de Croke Park';if(sc>=750)return S.county?'Icône de '+county().n:'Icône';if(sc>=420)return 'Pilier inter-comtés';if(sc>=200)return S.origin==='bzh'?'Pionnier·e breton·ne en Irlande':'Héros de la paroisse';return G('Joueur du dimanche','Joueuse du dimanche');
}
function palmares(){
 const c=CUP(),t=S.tr,a=S.aw;
 return [[a.foty,c.foty],[a.poy,G('Joueur breton de l\'année','Joueuse bretonne de l\'année')],[t.world,'GAA World Games (Bretagne)'],[t.euroSel,'Champion·ne d\'Europe (Bretagne)'],[a.allstar,'All-Star'],[a.samCaptain,`Capitaine vainqueur de la ${c.sam}`],[t.sam,c.sam],[t.tail,c.tail],[t.prov,'Championnat provincial'],[t.league,'Ligue nationale'],[t.irules,'International Rules'],[t.clubAI,'All-Ireland des clubs'],[t.clubProv,'Provincial des clubs'],[t.clubCounty,'Championnat de comté (club)'],[a.yfoty,c.yfoty],[t.u20,'All-Ireland U20'],[t.minor,'All-Ireland Minor'],[t.euroB,'Euro Division 2 (Bretagne B)'],[t.euroClub,'Championnat d\'Europe des clubs'],[t.bzhChamp,'Champion·ne de Bretagne (D1)'],[t.bzhCup,'Coupe de Bretagne'],[a.teamYear,'Équipe-type de Bretagne'],[a.ypoy,'Espoir breton de l\'année'],[t.shield,'Bouclier de D1'],[t.div2,'Champion·ne de D2'],[t.div3,'Champion·ne de D3'],[t.fraChamp,'Championnat de France'],[t.aflPrem,`Grand Final ${c.afl}`]].filter(x=>x[0]>0);
}
function share(){
 const t=shareText();
 const done=()=>{document.getElementById('sharebox').innerHTML='<p class="up">Copié !</p>';};
 const fb=()=>{document.getElementById('sharebox').innerHTML=`<textarea readonly>${esc(t)}</textarea>`;};
 try{navigator.clipboard.writeText(t).then(done,fb);}catch(e){fb();}
}