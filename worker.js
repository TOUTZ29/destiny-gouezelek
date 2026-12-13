/* Destiny Gouezelek : relais de la connexion Google sur le domaine du site.
   Les navigateurs qui bloquent le stockage tiers (Brave, Safari, Firefox strict, appli installée) empêchent la page
   de connexion hébergée sur destiny-gouezelek.firebaseapp.com de rendre la main au jeu. En servant cette page depuis
   destinygouezelek.com/__/auth/…, tout se passe sur le même domaine. Tout le reste est servi tel quel (fichiers statiques). */
const FIREBASE='https://destiny-gouezelek.firebaseapp.com';
export default {
  async fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname.startsWith('/__/auth/')||u.pathname.startsWith('/__/firebase/')){
      const r=await fetch(new Request(FIREBASE+u.pathname+u.search,req));
      return new Response(r.body,r);
    }
    return env.ASSETS.fetch(req);
  }
};
