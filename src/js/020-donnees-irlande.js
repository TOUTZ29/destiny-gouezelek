/* ============ Données Irlande ============ */
const COUNTIES=[
['dub','Dublin','Leinster',5,5,'#6cc3ee','#0b2a5b'],['mea','Meath','Leinster',3,4,'#1f7a3a','#f2c14e'],
['kil','Kildare','Leinster',3,2,'#ffffff','#d9d9d9'],['lou','Louth','Leinster',3,2,'#d62828','#ffffff'],
['off','Offaly','Leinster',2,2,'#1f7a3a','#f2c14e'],['lao','Laois','Leinster',2,3,'#1d4ed8','#ffffff'],
['wme','Westmeath','Leinster',2,3,'#7b1e3b','#ffffff'],['wex','Wexford','Leinster',2,2,'#6b2c91','#f2c14e'],
['lfd','Longford','Leinster',2,1,'#1d4ed8','#f2c14e'],['wic','Wicklow','Leinster',1,2,'#1d4ed8','#f2c14e'],
['car','Carlow','Leinster',1,1,'#d62828','#1f7a3a'],
['tyr','Tyrone','Ulster',4,3,'#ffffff','#d62828'],['arm','Armagh','Ulster',4,4,'#f97316','#ffffff'],
['don','Donegal','Ulster',4,3,'#1f7a3a','#f2c14e'],['der','Derry','Ulster',4,2,'#d62828','#ffffff'],
['mon','Monaghan','Ulster',3,3,'#ffffff','#1d4ed8'],['dow','Down','Ulster',3,2,'#d62828','#111111'],
['cav','Cavan','Ulster',2,3,'#1d4ed8','#ffffff'],['fer','Fermanagh','Ulster',2,2,'#1f7a3a','#ffffff'],
['ant','Antrim','Ulster',1,1,'#f2c14e','#ffffff'],
['ker','Kerry','Munster',5,4,'#1f7a3a','#f2c14e'],['cor','Cork','Munster',3,5,'#d62828','#ffffff'],
['cla','Clare','Munster',2,2,'#f2c14e','#1d4ed8'],['lim','Limerick','Munster',2,1,'#1f7a3a','#ffffff'],
['tip','Tipperary','Munster',2,3,'#1d4ed8','#f2c14e'],['wat','Waterford','Munster',1,3,'#ffffff','#1d4ed8'],
['may','Mayo','Connacht',4,4,'#1f7a3a','#d62828'],['gal','Galway','Connacht',4,4,'#7b1e3b','#ffffff'],
['ros','Roscommon','Connacht',3,2,'#f5e663','#1d4ed8'],['sli','Sligo','Connacht',2,1,'#111111','#ffffff'],
['lei','Leitrim','Connacht',1,1,'#1f7a3a','#f2c14e'],
['lon','London','Connacht',1,1,'#1f7a3a','#ffffff',1]
].map(a=>({k:a[0],n:a[1],prov:a[2],tm:a[3],tf:a[4],c:[a[5],a[6]],hidden:!!a[7]}));
const CTY=k=>COUNTIES.find(c=>c.k===k);
const PROVS=['Leinster','Ulster','Munster','Connacht'];
const PARISH=["St Brigid's","Naomh Mhuire","Shamrocks","Emmets","Sarsfields","Kickhams","Rangers","Gaels","Harps","Davitts","St Eunan's","Naomh Pádraig","Clann na nGael","Fr Murphy's","Round Towers","Wolfe Tones"];
const LONDON_CLUBS=['North London Shamrocks','Hammersmith Gaels','Croydon Emeralds','Camden Harps'];
