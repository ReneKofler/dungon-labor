export const SPRING_ENERGY_BONUS=3;

export const HEROES=[
{id:'garron',name:'Garron',icon:'⚔️',color:'#69b8cb',skills:['weapon','shield']},
{id:'lyra',name:'Lyra',icon:'🏹',color:'#83d5a2',skills:['stamina','tiebreak']},
{id:'veyra',name:'Veyra',icon:'🔮',color:'#bc9cff',skills:['luck','regen']},
{id:'doran',name:'Doran',icon:'🪓',color:'#f6bb6a',skills:['treasure','dragon']},
{id:'seraphina',name:'Seraphina',icon:'☀️',color:'#f6db95',skills:['holy','reroll']},
{id:'kael',name:'Kael',icon:'🗡️',color:'#91aafa',skills:['shadowstep','lockpick']},
{id:'mira',name:'Mira',icon:'⚗️',color:'#86e0b5',skills:['fateflip','mercy']},
{id:'borin',name:'Borin',icon:'🔨',color:'#f19883',skills:['brawler','laststand']},
{id:'aelin',name:'Aelin',icon:'🌿',color:'#a4d990',skills:['spring','wildheart']},
{id:'thamior',name:'Thamior',icon:'📜',color:'#91c9ef',skills:['wallwalk','runepower']},
{id:'karn',name:'Karn',icon:'🪨',color:'#c7a67d',skills:['stoneoracle','stonerest']}
];
export const SKILLS=[
{id:'weapon',name:'Waffenmeister',icon:'⚔️',desc:'+1 auf jeden Kampfwurf'},
{id:'luck',name:'Glückspilz',icon:'🍀',desc:'Darf bei Fehlschlag einmal den niedrigeren Würfel neu werfen'},
{id:'regen',name:'Regeneration',icon:'❤️',desc:'+1 Lebenspunkt zu Zugbeginn'},
{id:'stamina',name:'Ausdauernd',icon:'⚡',desc:'5 statt 4 Ausdauer pro Zug'},
{id:'dragon',name:'Drachentöter',icon:'🐲',desc:'+1 auf den Kampfwurf gegen den Drachen'},
{id:'tiebreak',name:'Kampfeswille',icon:'⚖️',desc:'Gewinnt einen Kampf auch bei exakt gleichem Kampfwert, einschließlich Drachenkämpfen'},
{id:'treasure',name:'Schatzgespür',icon:'💰',desc:'+1 Truhenwert pro geöffneter normaler Truhe'},
{id:'shield',name:'Schutzschild',icon:'🛡️',desc:'Verhindert Kampfschaden bei einer 5 oder 6'},
{id:'holy',name:'Heilige Klinge',icon:'☀️',desc:'+1 im Kampf gegen Monster der Stärke 13 oder 14'},
{id:'mercy',name:'Siegessegen',icon:'✨',desc:'+1 LP nach jedem Sieg gegen ein normales Monster'},
{id:'shadowstep',name:'Schattenschritt',icon:'👣',desc:'Schritte auf besetzte Felder und der erste Schritt in einen bekannten Gang pro Zug sind kostenlos. Nach Schlüsselbeute +1 Ausdauer im nächsten eigenen Zug.'},
{id:'lockpick',name:'Dietrich',icon:'🔓',desc:'Öffnet einmal pro Partie automatisch eine normale Schatztruhe, wenn du keinen Schlüssel hast.'},
{id:'fateflip',name:'Schicksalswende',icon:'🔄',desc:'Dreht pro Kampf automatisch einen Würfel auf die Gegenseite, falls das den Kampfwert erhöht (1↔6, 2↔5, 3↔4)'},
{id:'reroll',name:'Zweite Chance',icon:'🎲',desc:'Darf einmal pro Kampf beide Würfel neu werfen. Der neue Wurf zählt.'},
{id:'brawler',name:'Faustkampf',icon:'👊',desc:'+2 auf den Kampfwurf, solange keine Waffe ausgerüstet ist'},
{id:'laststand',name:'Letzter Atem',icon:'🔥',desc:'Erwacht einmal pro Partie auf demselben Feld mit vollen Lebenspunkten und erhält bis zu 2 Runen, je nach freiem Inventarplatz.'},
{id:'spring',name:'Quellmagie',icon:'⛲',desc:`Nach freiwilliger Brunnenheilung +${SPRING_ENERGY_BONUS} Ausdauer im nächsten eigenen Zug`},
{id:'wildheart',name:'Wildherz',icon:'🐺',desc:'+1 auf den Kampfwurf pro fehlendem Lebenspunkt'},
{id:'wallwalk',name:'Wandgang',icon:'🧱',desc:'Kann für 1 Ausdauer durch Wände auf benachbarte, bereits entdeckte Felder ziehen'},
{id:'runepower',name:'Runenkraft',icon:'✦',desc:'Jede eingesetzte Rune erhöht den Kampfwert um 2 statt 1'},
{id:'stoneoracle',name:'Steinorakel',icon:'🔮',desc:'Wählt beim ersten Betreten eines Raums eine von zwei Begegnungen. Die andere kommt zurück in den Raumstapel.'},
{id:'stonerest',name:'Steinruhe',icon:'🪨',desc:'Versteinert auf dem aktuellen Feld, heilt alle Lebenspunkte und beendet den Zug. Im Kampf kann Karn Heiltränke für je +1 Kampfwert einsetzen.'}

];
export const DRAGON={id:'dragon',name:'Drache',difficulty:15,art:'dragon',icon:'🐲'};
export const MONSTERS=[
{id:'guardian',name:'Steinwächter',difficulty:14,art:'guardian',icon:'🗿'},
{id:'minotaur',name:'Aschenminotaurus',difficulty:13,art:'minotaur',icon:'🐂'},
{id:'sentinel',name:'Gruft-Sentinel',difficulty:12,art:'sentinel',icon:'⚔️'},
{id:'scorpion',name:'Kristallskorpion',difficulty:11,art:'scorpion',icon:'🦂'},
{id:'gargoyle',name:'Nachtwürger',difficulty:10,art:'gargoyle',icon:'🦇'},
{id:'fungus',name:'Pilzschrat',difficulty:9,art:'fungus',icon:'🍄'},
{id:'beast',name:'Höhlenbestie',difficulty:8,art:'beast',icon:'👹'},
{id:'bone',name:'Knochenspäher',difficulty:7,art:'bone',icon:'💀'},
{id:'spider',name:'Kellerspinne',difficulty:5,art:'spider',icon:'🕷️',training:true},
{id:'bat',name:'Gruftfledermaus',difficulty:4,art:'bat',icon:'🦇',training:true},
{id:'rat',name:'Höhlenratte',difficulty:3,art:'rat',icon:'🐀',training:true}
];
export const monster=t=>MONSTERS.find(m=>m.id===t.monsterId)||MONSTERS.find(m=>m.difficulty===t.difficulty)||MONSTERS[0];
export const TYPES={camp:{name:'Lager',icon:'⛺'},straight:{name:'Gang',icon:'·'},corner:{name:'Kurve',icon:'·'},tee:{name:'Dreifachkreuzung',icon:'·'},cross:{name:'Vierfachkreuzung',icon:'·'},star:{name:'Fünffachkreuzung',icon:'·'},hex:{name:'Sechsfachkreuzung',icon:'·'},room:{name:'Raum',icon:'◆'},fountain:{name:'Heilbrunnen',icon:'⛲'},portal:{name:'Portal',icon:'🌀'}};
export const ITEMS={empty:{name:'Leer',icon:'·'},monster:{name:'Monster',icon:'👹'},boss:{name:'Drache',icon:'🐲'},key:{name:'Schlüssel',icon:'🗝️'},chest:{name:'Schatztruhe',icon:'🧰'},weapon:{name:'Waffe',icon:'⚔️'},potion:{name:'Heiltrank',icon:'🧪'},rune:{name:'Rune',icon:'✦'},scroll:{name:'Teleportationsschriftrolle',icon:'📜'},armor:{name:'Rüstung',icon:'🛡️'}};
export const MAX_HP=5,MAX_OBJECTS=4;
export const levelOf=p=>(p.experience??0)>=40?3:(p.experience??0)>=15?2:1;
export const maxHealth=p=>MAX_HP+(levelOf(p)>=2?1:0);
export const inventoryLimit=p=>MAX_OBJECTS+2*(levelOf(p)-1);
export const maxDiceTotal=p=>levelOf(p)===3?15:12;
const CHESTS=8;
// Each Knochenspäher guards one key, one per chest.
export const MONSTER_COPIES=m=>m.training?2:m.difficulty===7?CHESTS:m.difficulty<=10?4:2;
const MONSTER_COUNT=MONSTERS.reduce((sum,m)=>sum+MONSTER_COPIES(m),0);
const REWARD_MONSTER_COUNT=MONSTERS.filter(m=>!m.training).reduce((sum,m)=>sum+MONSTER_COPIES(m),0);
export function roomCounts(count){
 if(!PLAYER_COUNTS.includes(count))throw Error('2 bis 6 Spieler erforderlich.');
 return {boss:1,chest:CHESTS,potion:3*count,rune:2*count,scroll:2*count};
}
export function tileCounts(count){
 const room=Object.values(roomCounts(count)).reduce((sum,n)=>sum+n,MONSTER_COUNT);
 return {room,fountain:8,portal:8,straight:5,corner:10,tee:8,cross:5,star:2,hex:1};
}
const inventorySlots={potion:'potions',rune:'runes',scroll:'scrolls'};
export const isInventoryItem=item=>Object.hasOwn(inventorySlots,item);
export const objectCount=p=>p.potions+p.runes+(p.scrolls??0);
function roomWeight(g,card){
 const early=Math.max(0,1-g.rooms/(g.roomTotal*.65));
 return 1/(1+.6*early*Math.max(0,(card.difficulty??0)-5));
}
export function dragonChance(g){
 const dragon=g.roomPool.find(card=>card.item==='boss');
 return g.bossPlaced||!dragon?0:roomWeight(g,dragon)/g.roomPool.reduce((sum,card)=>sum+roomWeight(g,card),0);
}
function roomChoices(g,count){
 const candidates=g.roomPool.slice(), result=[];
 const random=rng(g.seed^Math.imul(g.rooms+1,0x457A2D));
 while(result.length<count&&candidates.length){
  if(candidates.length===1){result.push(candidates.pop());break}
  let choice=random()*candidates.reduce((sum,card)=>sum+roomWeight(g,card),0);
  const index=candidates.findIndex(card=>(choice-=roomWeight(g,card))<0);
  result.push(candidates.splice(index,1)[0]);
 }
 return result;
}
function takeRoom(g,card){
 g.roomPool.splice(g.roomPool.indexOf(card),1);
 return card;
}
export const PLAYER_COUNTS=[2,3,4,5,6];
export const BOT_STRATEGIES={balanced:'Ausgewogen',careful:'Vorsichtig',bold:'Mutig',random:'Zufällig'};
export function lootCounts(count){
 if(!PLAYER_COUNTS.includes(count))throw Error('2 bis 6 Spieler erforderlich.');
 const axes=2*count,remaining=REWARD_MONSTER_COUNT-CHESTS-axes;
 return {key:CHESTS,dagger:remaining/2,sword:remaining/2,axe:axes};
}
// Loot belongs to the individual monster card before shuffling, never to a later die roll.
// Allocate it from the weakest enemy to the strongest in order of increasing value.
export function monsterCards(count){
 const n=lootCounts(count),kinds=[...Array(n.key).fill(0),...Array(n.dagger).fill(1),...Array(n.sword).fill(2),...Array(n.axe).fill(3)];
 let i=0;
 return [...MONSTERS].sort((a,b)=>a.difficulty-b.difficulty).flatMap(m=>Array.from({length:MONSTER_COPIES(m)},(_,copy)=>({item:'monster',monsterId:m.id,difficulty:m.difficulty,copy:copy+1,lootBonus:m.training?null:kinds[i++]})));
}
export function roomDeck(r,count=4){
 let cards=monsterCards(count);
 for(let [item,n] of Object.entries(roomCounts(count)))for(let i=0;i<n;i++)cards.push({item,difficulty:item==='boss'?15:0});
 return shuffle(cards,r);
}
export function tileDeck(r,count=4){return shuffle(Object.entries(tileCounts(count)).flatMap(([type,n])=>Array(n).fill(type)),r)}

export const key=(x,y)=>x+','+y;
export const EDGES=[0,1,2,3,4,5];
// Regular pointy-top hexagons in axial coordinates. Geometry uses an integer lattice:
// x units are sqrt(3)/2 of a radius, y units are 1/2 of a radius.
export function tileGeometry(pos){
 const [q,r]=pos.split(',').map(Number),cx=2*q+r,cy=3*r;
 const points=[[0,-2],[1,-1],[1,1],[0,2],[-1,1],[-1,-1]].map(([dx,dy])=>[cx+dx,cy+dy]);
 return {x:cx-1,y:cy-2,points};
}
const HEX_NEIGHBORS=[[1,-1],[1,0],[0,1],[-1,1],[-1,0],[0,-1]];
export const near=(pos,d)=>{let [q,r]=pos.split(',').map(Number),[dx,dy]=HEX_NEIGHBORS[d];return key(q+dx,r+dy)};
export const opposite=(pos,d)=>(d+3)%6;
export const has=(p,s)=>p.skills.includes(s);
export const hero=p=>HEROES.find(h=>h.id===p.hero);
export const skill=id=>SKILLS.find(s=>s.id===id);
export function rng(seed){let n=seed>>>0;return ()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
export const roll=(r,n)=>Math.floor(r()*n)+1;
export function shuffle(a,r){a=[...a];for(let j=a.length-1;j>0;j--){let i=Math.floor(r()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const RANDOM_HERO='random';
export function fixedSlots(slots,r=Math.random){
 const selected=new Set(slots.map(slot=>slot.hero));
 const available=HEROES.filter(character=>!selected.has(character.id));
 return slots.map(slot=>{
  const character=slot.hero===RANDOM_HERO ? available.splice(roll(r,available.length)-1,1)[0] : hero(slot);
  return {...slot,hero:character.id,name:character.name,skills:[...character.skills]};
 });
}
export function combatBonus(p,boss=false,difficulty=0){return p.weapon+(has(p,'weapon')?1:0)+(boss&&has(p,'dragon')?1:0)+(!boss&&difficulty>=13&&has(p,'holy')?1:0)+(p.weapon===0&&has(p,'brawler')?2:0)+(has(p,'wildheart')?maxHealth(p)-p.hp:0)}
const canUseLockpick=p=>has(p,'lockpick')&&!p.lockpickUsed;
export const canOpenChest=p=>p.keys>0||canUseLockpick(p);
const occupiedStepIsFree=(g,p,to)=>has(p,'shadowstep')&&g.players.some(other=>other!==p&&!other.respawn&&other.pos===to);
export const runePower=p=>has(p,'runepower')?2:1;
export const combatPotionCount=p=>has(p,'stonerest')?p.potions:0;
const combatItemBonus=p=>p.runes*runePower(p)+combatPotionCount(p);
export const combatTarget=(p,difficulty)=>difficulty+(has(p,'tiebreak')?0:1);
export const winsCombat=(p,sum,difficulty)=>sum>=combatTarget(p,difficulty);
export const WEAPONS=[null,{name:'Dolch',bonus:1,icon:'🗡️'},{name:'Schwert',bonus:2,icon:'⚔️'},{name:'Axt',bonus:3,icon:'🪓'}];
// Each hero carries up to two weapons; the two bonuses are additive.
export function bestGroundWeapon(p,t){
 const ground=t?.groundWeapons||[],best=Math.max(0,...ground);
 return best>0&&(p.weapons.length<2||best>Math.min(...p.weapons))?best:0;
}
function equipWeapon(g,p,t,bonus){
 const weapons=p.weapons,ground=t.groundWeapons||(t.groundWeapons=[]);
 let dropped=0,equipped=false;
 if(weapons.length<2){weapons.push(bonus);equipped=true}
 else{
  const weakest=Math.min(...weapons);
  if(bonus>weakest){weapons.splice(weapons.indexOf(weakest),1,bonus);dropped=weakest;equipped=true}
  else dropped=bonus;
 }
 weapons.sort((a,b)=>b-a);p.weapon=weapons.reduce((sum,w)=>sum+w,0);p.weaponName=weapons.map(w=>WEAPONS[w].name).join(' + ');
 if(dropped)ground.push(dropped);
 let loot={kind:'weapon',...WEAPONS[bonus],equipped,dropped:dropped?WEAPONS[dropped]:null};
 if(g.visual&&g.event)g.event.loot=loot;
 log(g,p.name+(equipped?' rüstet ':' findet ')+WEAPONS[bonus].name+' (+'+bonus+')'+(equipped?' aus.':'.'));
 if(dropped)log(g,WEAPONS[dropped].name+' (+'+dropped+') bleibt im Raum liegen.');
 return equipped;
}
function pickupWeapon(g,p,t){
 const bonus=bestGroundWeapon(p,t);if(!bonus)return false;
 t.groundWeapons.splice(t.groundWeapons.indexOf(bonus),1);
 equipWeapon(g,p,t,bonus);
 log(g,p.name+' nimmt die abgelegte Waffe auf und beendet den Zug.');
 advance(g);return true;
}
export function monsterLoot(t,count=4){
 let bonus=t.lootBonus;
 if(monster(t).training)return {kind:'none',name:'Nur Erfahrung',icon:'✦'};
 if(bonus===undefined)bonus=monsterCards(count).find(c=>c.difficulty===t.difficulty)?.lootBonus;
 if(bonus===undefined)throw Error('Monster ohne feste Beute');
 return bonus===0?{kind:'key',...ITEMS.key}:{kind:'weapon',...WEAPONS[bonus]};
}
const shapes={room:[0,1,3],fountain:[0,2,4],portal:[0,2,4],straight:[0,3],corner:[0,1],tee:[0,2,4],cross:[0,1,3,4],star:[0,1,2,3,4],hex:[0,1,2,3,4,5]};
function orientations(g,type,to,incoming){
 // Keep clockwise order and skip equivalent rotations of symmetric tiles.
 const choices=[];
 for(const rotation of EDGES){
  const doors=shapes[type].map(d=>(d+rotation)%6);
  if(doors.includes(incoming)&&!choices.some(other=>doors.every(d=>other.includes(d))))choices.push(doors);
 }
 // Keep the last frontier open whenever this tile permits it.
 if(g.tilePool.length>1&&choices.length>1){
  const otherExit=Object.entries(g.map).some(([pos,t])=>t.doors.some(d=>{
   const next=near(pos,d);
   return next!==to&&!g.map[next];
  }));
  if(!otherExit){
   const open=choices.filter(doors=>doors.some(d=>!g.map[near(to,d)]));
   if(open.length)return open;
  }
 }
 return choices;
}
function card(g,r,to,incoming,index=0){
 const type=g.tilePool[index],options=orientations(g,type,to,incoming);
 const rotation=Math.floor(r()*options.length);
 return {type,doors:options[rotation],item:'empty',difficulty:0,poolIndex:index,options,rotation};
}
function stamina(p){return has(p,'stamina')?5:4}
function log(g,s){g.log.unshift(s);if(g.log.length>30)g.log.pop();if(g.visual&&g.event)g.event.messages.push(s)}
export function createGame(slots,seed=Math.floor(Math.random()*4294967296)){
 if(!PLAYER_COUNTS.includes(slots.length))throw Error('2 bis 6 Spieler erforderlich.');
 const ps=fixedSlots(slots,rng(seed^0x4845524f)),deckRng=rng(seed^0x5EED);
 const roomPool=roomDeck(deckRng,ps.length),tilePool=tileDeck(deckRng,ps.length);
 let g={map:{'0,0':{type:'camp',doors:[0,1,2,3,4,5],item:'empty'}},players:ps.map((s,i)=>({...s,id:i,pos:'0,0',hp:5,energy:0,maxEnergy:4,freeHallUsed:false,lockpickUsed:false,lastStandUsed:false,stoneForm:false,springReady:false,keyBoostReady:false,keys:0,potions:0,runes:0,scrolls:0,weapons:[],weapon:0,weaponName:'',armor:0,score:0,ruby:false,chests:0,respawn:false,kills:0,experience:0})),turn:0,round:1,over:false,endReason:null,dragonSlayer:null,seed,roomPool,tilePool,roomTotal:roomPool.length,tileTotal:tilePool.length,portals:[],rooms:0,bossPlaced:false,pending:null,log:['Die Expedition beginnt.']};begin(g);return g;
}
function begin(g){let p=g.players[g.turn];p.stoneForm=false;if(!p.respawn&&has(p,'regen'))p.hp=Math.min(maxHealth(p),p.hp+1);p.maxEnergy=stamina(p)+(levelOf(p)>=2?1:0)+(p.springReady?SPRING_ENERGY_BONUS:0)+(p.keyBoostReady?1:0);p.springReady=false;p.keyBoostReady=false;p.freeHallUsed=false;p.energy=p.respawn?0:p.maxEnergy}
function advance(g){g.pending=null;g.players[g.turn].energy=0;if(g.over)return;g.turn=(g.turn+1)%g.players.length;if(g.turn===0)g.round++;begin(g)}
const respawnPrefix='respawn:';
export const respawnAction=to=>respawnPrefix+to;
const respawnTarget=action=>typeof action==='string'&&action.startsWith(respawnPrefix)?action.slice(respawnPrefix.length):null;
export function respawnDestinations(g){
 if(g.over||!g.players[g.turn].respawn)return [];
 return Object.keys(g.map).filter(to=>to==='0,0'||g.map[to].type==='fountain');
}
function faint(g,p,message){
 p.hp=0;
 p.pos='0,0';
 p.respawn=true;
 if(g.visual&&g.event)g.event.fainted=true;
 log(g,p.name+message+' Beim nächsten Zug wählt der Held einen Ort zum Erwachen.');
}
function heal(g,p,stone=false){
 const amount=maxHealth(p)-p.hp;
 p.hp=maxHealth(p);
 if(stone)p.stoneForm=true;
 else if(has(p,'spring'))p.springReady=true;
 if(g.visual&&g.event){g.event.healed=amount;g.event.stoneRest=stone}
 log(g,stone?p.name+' versteinert, heilt '+amount+' LP und beendet den Zug.':p.name+' heilt am Heilbrunnen '+amount+' LP und beendet den Zug.');
 advance(g);
}
export function canStoneRest(g){
 const p=g.players[g.turn];
 return !g.over&&has(p,'stonerest')&&p.hp<maxHealth(p)&&(!g.pending||g.pending.kind==='heal');
}
export function moves(g,pos=g.players[g.turn].pos,player=g.players[g.turn]){
 let out=[],t=g.map[pos];for(let d of t.doors){let to=near(pos,d),other=g.map[to];if((!other&&g.tilePool.length)||other?.doors.includes(opposite(pos,d)))out.push({to,d,unknown:!other})}
 if(t.type==='portal')for(let to of g.portals)if(to!==pos&&!out.some(m=>m.to===to))out.push({to,d:null,unknown:false,portal:true});
 if(player&&has(player,'wallwalk')){
  for(const d of EDGES){
   const to=near(pos,d);
   if(g.map[to]&&!out.some(m=>m.to===to))out.push({to,d,unknown:false,wall:true});
  }
 }
 return out;
}
const scrollPrefix='scroll:';
export const scrollAction=to=>scrollPrefix+to;
const scrollTarget=action=>typeof action==='string'&&action.startsWith(scrollPrefix)?action.slice(scrollPrefix.length):null;
function canLandWithScroll(g,p,to){
 if(to===p.pos||!Object.hasOwn(g.map,to))return false;
 const tile=g.map[to];
 return tile.type!=='room'||tile.drawn;
}
export function scrollDestinations(g,p=g.players[g.turn]){
 if(g.over||g.pending||!p.scrolls)return [];
 return [...new Set(g.players.filter(other=>other!==p&&!other.respawn).map(other=>other.pos))]
  .filter(to=>canLandWithScroll(g,p,to));
}
function travelRoutes(g,p,pos){
 const routes=moves(g,pos,p);
 if(pos!==p.pos||!p.scrolls)return routes;
 const neighbors=new Set(routes.map(route=>route.to));
 for(const to of scrollDestinations(g,p)){
  if(!neighbors.has(to))routes.push({to,action:scrollAction(to)});
 }
 return routes;
}
function revealRoom(g,p,t,card){
 if(!card)throw Error('Raumstapel leer');
 Object.assign(t,card);
 t.drawn=true;
 g.rooms++;
 if(t.item==='boss')g.bossPlaced=true;
 if(g.visual&&g.event){
  g.event.item=t.item;
  g.event.encounterDraw=true;
  if(t.item==='monster')g.event.monster=monster(t).name;
 }
 log(g,p.name+' deckt '+(t.item==='monster'?monster(t).name:ITEMS[t.item].name)+' auf.');
}
function receiveObject(g,p,t){
 if(objectCount(p)>=inventoryLimit(p))return false;
 const item=t.item;if(!isInventoryItem(item))return false;
 const slot=inventorySlots[item];
 p[slot]=(p[slot]??0)+1;t.item='empty';
 if(g.visual&&g.event)g.event.loot={kind:item,...ITEMS[item],amount:1};
 log(g,p.name+' nimmt '+ITEMS[item].name+' auf und beendet den Zug.');
 advance(g);return true;
}
function drink(g,p){
 if(!p.potions||p.hp>=maxHealth(p))return false;
 p.potions--;p.hp++;log(g,p.name+' trinkt einen Heiltrank (+1 LP).');if(g.visual&&g.event)g.event.drink=true;return true;
}
// A defeated hero triggers a four-step dragon retreat. The dragon traverses only
// already revealed, connected tiles; it then searches for the nearest empty room.
export function retreatDragon(g,origin,r){
 let route=[origin],pos=origin,prev=null,heading=null;
 const neighbors=p=>moves(g,p,null).filter(m=>!m.unknown&&!m.portal);
 for(let i=0;i<4;i++){let options=neighbors(pos);if(!options.length)break;let nonback=options.filter(m=>m.to!==prev);if(nonback.length)options=nonback;let next=heading===null?null:options.find(m=>m.d===heading);if(!next)next=options[Math.floor(r()*options.length)];prev=pos;pos=next.to;heading=next.d;route.push(pos)}
 const empty=p=>p!==origin&&g.map[p]?.type==='room'&&g.map[p].drawn&&g.map[p].item==='empty'&&!g.map[p].groundWeapons?.length&&!g.players.some(x=>x.pos===p);
 let queue=[{pos,path:[]}],seen=new Set([pos]),target=null;
 for(let i=0;i<queue.length;i++){let q=queue[i];if(empty(q.pos)){target=q;break}
  for(let m of shuffle(neighbors(q.pos),r)){if(seen.has(m.to))continue;seen.add(m.to);queue.push({pos:m.to,path:[...q.path,m.to]})}
 }
 if(target){g.map[origin].item='empty';g.map[origin].difficulty=0;g.map[target.pos].item='boss';g.map[target.pos].difficulty=15;g.map[target.pos].drawn=true;route.push(...target.path);log(g,'Der Drache flieht vier Felder und besetzt einen leeren Raum.')}
 else{log(g,'Kein anderer leerer Raum verfügbar – der Drache kehrt in seinen bisherigen Raum zurück.');if(route.at(-1)!==origin)route.push(origin)}
 if(g.visual&&g.event)g.event.dragonMove={from:origin,to:target?.pos||origin,route,steps:Math.min(4,route.length-1),moved:!!target};
 return target?.pos||origin;
}
function finishCombat(g,to,p,r,old,combat){
 let t=g.map[to],{a,b,red,bonus,sum}=combat;
  if(g.visual&&g.event)g.event.combat={...combat,opponent:t.item==='boss'?DRAGON:monster(t),target:t.difficulty,win:winsCombat(p,sum,t.difficulty),tie:sum===t.difficulty&&!winsCombat(p,sum,t.difficulty),tieWin:sum===t.difficulty&&winsCombat(p,sum,t.difficulty)};
  if(winsCombat(p,sum,t.difficulty)){
   if(sum===t.difficulty)log(g,p.name+' gewinnt durch Kampfeswille bei Gleichstand.');
   const boss=t.item==='boss',oldLevel=levelOf(p);
   const experience=t.difficulty;
   p.kills++;
   p.experience=(p.experience??0)+experience;
   const newLevel=levelOf(p);
   if(oldLevel===1&&newLevel===2)p.hp++;
   t.item='empty';
   log(g,p.name+' besiegt '+(boss?'den Drachen':monster(t).name)+' ('+a+' + '+b+(red?' + '+red:'')+' + '+bonus+' = '+sum+').');
   log(g,p.name+' erhält '+experience+' EP'+(newLevel>oldLevel?' und erreicht Level '+newLevel:'')+'.');
   if(g.visual&&g.event){g.event.experience=experience;if(newLevel>oldLevel)g.event.levelUp=newLevel}
   if(boss){p.score+=1.5;p.ruby=true;p.energy=0;g.endReason='dragon';g.dragonSlayer=p.id;g.over=true;log(g,p.name+' erhält die Rubintruhe (1,5 Schatztruhen)! Die Truhenwerte entscheiden.');return}
   // Stronger monsters have better weapon drop tables; keys are always useful.
   let loot=monsterLoot(t,g.players.length);
   if(loot.kind==='key'){let amount=1;p.keys++;if(has(p,'shadowstep'))p.keyBoostReady=true;if(g.visual&&g.event)g.event.loot={...loot,amount};log(g,p.name+' erhält '+amount+' Schlüssel.')}
   else if(loot.kind==='weapon')equipWeapon(g,p,t,loot.bonus);

   if(has(p,'mercy')){let before=p.hp;p.hp=Math.min(maxHealth(p),p.hp+1);if(p.hp>before)log(g,p.name+' heilt 1 LP durch Siegessegen.')}log(g,p.name+' beendet den Zug nach dem Kampf.');advance(g);return;

  }else{
   const tie=sum===t.difficulty;
   if(t.item==='boss'&&!tie){
    faint(g,p,' verliert den Kampf gegen den Drachen ('+sum+' gegen '+t.difficulty+') und wird sofort ohnmächtig.');
    retreatDragon(g,to,r);
    advance(g);
    return;
   }
   let protectedHit=tie;
   if(!tie&&has(p,'shield')&&roll(r,6)>=5)protectedHit=true;
   else if(!tie&&p.armor>0){p.armor--;protectedHit=true}
   if(!protectedHit)p.hp--;
   p.pos=old;
   p.energy=0;
   log(g,p.name+' verliert den Kampf ('+sum+' gegen '+t.difficulty+')'+(tie?' – Gleichstand, kein Lebenspunkt verloren.':protectedHit?' – Schaden abgewehrt.':' und verliert 1 LP.'));
   if(p.hp<=0){
    if(has(p,'laststand')&&!p.lastStandUsed){
     p.lastStandUsed=true;
     p.hp=maxHealth(p);
     p.pos=to;
     const runes=Math.min(2,inventoryLimit(p)-objectCount(p));
     p.runes+=runes;
     if(g.visual&&g.event)g.event.lastStand=true;
     const reward=runes?' und erhält '+runes+' '+(runes===1?'Rune':'Runen'):'';
     log(g,p.name+' erwacht durch „Letzter Atem“ mit '+maxHealth(p)+' LP auf demselben Feld'+reward+'.');
    }else{
     faint(g,p,' wird ohnmächtig.');
    }
   }
   if(t.item==='boss')retreatDragon(g,to,r);
   advance(g);
  }
}
function resolveCombatRoll(g,to,p,r,from,combat){
 const {difficulty}=g.map[to];
 if(!winsCombat(p,combat.sum,difficulty)&&combatItemBonus(p)>0){
  g.pending={kind:'combat',to,from,combat};
  if(g.visual&&g.event)g.event.combat={...combat,target:difficulty,win:false,waiting:true};
  return;
 }
 g.pending=null;
 finishCombat(g,to,p,r,from,combat);
}

function openChest(g,p,t){
 const usedLockpick=p.keys===0;
 if(usedLockpick)p.lockpickUsed=true;else p.keys--;
 const value=1+(has(p,'treasure')?1:0);
 p.chests++;
 p.score+=value;
 t.item='empty';
 if(g.visual&&g.event){
  g.event.chestOpened=true;
  g.event.chestPicked=usedLockpick;
 }
 log(g,p.name+' öffnet eine Schatztruhe'+(usedLockpick?' mit dem Dietrich':'')+' (+'+value+' Truhenwert).');
 log(g,p.name+' beendet den Zug nach der Beute.');
 advance(g);
}
function enter(g,to,p,{freshTile=false,freeStep=false,withScroll=false}={}){
 const t=g.map[to],from=p.pos;
 if(!withScroll){
  if(freeStep)log(g,p.name+' zieht kostenlos auf ein besetztes Feld.');
  else if(has(p,'shadowstep')&&!p.freeHallUsed&&!freshTile&&!['camp','room','fountain','portal'].includes(t.type)){
   p.freeHallUsed=true;
   log(g,p.name+' nutzt Schattenschritt: keine Ausdauer verbraucht.');
  }else p.energy--;
 }
 p.pos=to;
 if(t.type==='fountain'&&p.hp<maxHealth(p)){
  g.pending={kind:'heal',to,from};
  log(g,p.name+' erreicht einen Heilbrunnen.');
  return;
 }
 if(t.type==='room'&&!t.drawn){
  if(has(p,'stoneoracle')&&g.roomPool.length>=2){
   g.pending={kind:'roomChoice',to,from,cards:roomChoices(g,2)};
   return;
  }
  revealRoom(g,p,t,takeRoom(g,roomChoices(g,1)[0]));
 }
 arrive(g,to,p,from);
}
function arrive(g,to,p,from){
 const t=g.map[to];
 if(g.visual&&g.event){
  g.event.item=t.item;
  if(t.item==='monster')g.event.monster=monster(t).name;
 }
 if(t.item==='boss'||t.item==='monster'){
  g.pending={kind:'encounter',to,from};
  log(g,p.name+' erreicht '+ITEMS[t.item].name+'.');
  return;
 }
 if(bestGroundWeapon(p,t)){
  g.pending={kind:'pickup',to,from};
  log(g,p.name+' entdeckt am Boden liegende Waffen.');
  return;
 }
 if(t.item==='key'){p.keys++;t.item='empty';log(g,p.name+' findet einen Schlüssel.');advance(g);return}
 else if(t.item==='chest'){
  if(canOpenChest(p)){openChest(g,p,t);return;}
  if(g.visual&&g.event)g.event.chestLocked=true;
  log(g,p.name+' findet eine verschlossene Truhe.');
 }
 else if(t.item==='weapon'){t.item='empty';equipWeapon(g,p,t,1);advance(g);return}
 else if(isInventoryItem(t.item)){if(receiveObject(g,p,t))return;log(g,p.name+' hat keinen freien Objektplatz. '+ITEMS[t.item].name+' bleibt im Raum.');}
 else if(t.item==='armor'){p.armor=Math.min(2,p.armor+1);t.item='empty';log(g,p.name+' erhält Rüstung (Schutz vor einem Treffer).');advance(g);return}
 if(p.energy<=0)advance(g)
}
function rollCombat(g,to,p,r,from){
 const t=g.map[to];
 if(g.visual&&g.event){
  g.event.item=t.item;
  if(t.item==='monster')g.event.monster=monster(t).name;
 }
  const red=levelOf(p)===3?roll(r,3):0;
  let a=roll(r,6),b=roll(r,6),bonus=combatBonus(p,t.item==='boss',t.difficulty),sum=a+b+red+bonus,initialA=a,initialB=b;
  if(sum<t.difficulty&&has(p,'luck')){if(a<=b)a=roll(r,6);else b=roll(r,6);bonus=combatBonus(p,t.item==='boss',t.difficulty);sum=a+b+red+bonus;log(g,p.name+' nutzt Glückspilz.')}
  let flip=null;
  if(has(p,'fateflip')){
   const candidates=[[7-a,b,0],[a,7-b,1]].map(([x,y,index])=>({x,y,index,bonus}));
   candidates.forEach(c=>c.sum=c.x+c.y+red+c.bonus);
   candidates.sort((x,y)=>y.sum-x.sum);
   let c=candidates[0];
   if(c.sum>sum){flip={die:c.index+1,from:c.index===0?a:b,to:c.index===0?c.x:c.y};a=c.x;b=c.y;bonus=c.bonus;sum=c.sum;log(g,p.name+' nutzt Schicksalswende: '+flip.from+' → '+flip.to+'.')}
  }
  let combat={a,b,red,initialA,initialB,bonus,sum,runesUsed:0,potionsUsed:0,flip};
  if(has(p,'reroll')){
   g.pending={kind:'reroll',to,from,combat};
   return;
  }
  resolveCombatRoll(g,to,p,r,from,combat);
}

function place(g,to,t,p){g.tilePool.splice(t.poolIndex,1);delete t.poolIndex;if(t.type==='portal'){g.portals.push(to);t.portalNumber=g.portals.length;}g.map[to]=t;if(g.visual&&g.event)g.event.reveal=t.type;log(g,p.name+' deckt '+TYPES[t.type].name+(t.item!=='empty'?' auf: '+ITEMS[t.item].name:' auf')+'.');enter(g,to,p,{freshTile:true})}
function prepareTile(g,to,draw,p,incoming){
 const {options,rotation,...tile}=draw;
 if(p.bot){place(g,to,tile,p);return}
 g.pending={kind:'placement',to,tile,incoming,options,index:rotation};
}
function applyStep(g,action,r){
 if(g.over)return false;let p=g.players[g.turn];
 const spawn=respawnTarget(action);
 if(p.respawn||spawn!==null){
  if(!respawnDestinations(g).includes(spawn))return false;
  p.pos=spawn;
  p.hp=maxHealth(p);
  p.respawn=false;
  log(g,p.name+' erwacht '+(spawn==='0,0'?'im Startlager':'am Heilbrunnen')+' mit '+p.hp+' Lebenspunkten und beendet den Zug.');
  advance(g);
  return true;
 }
 if(g.pending?.kind==='placement'){
  const preview=g.pending;
  const {options,to,tile,incoming}=preview;
  if(action==='rotateLeft'||action==='rotateRight'){
   if(options.length===1)return false;
   preview.index=(preview.index+(action==='rotateLeft'?-1:1)+options.length)%options.length;
   tile.doors=options[preview.index];
   return true;
  }
  if(action!=='place'||g.map[to]||g.tilePool[tile.poolIndex]!==tile.type||
     !tile.doors.includes(incoming)||near(to,incoming)!==p.pos||
     !g.map[p.pos].doors.includes(opposite(to,incoming)))return false;
  g.pending=null;
  place(g,to,tile,p);
  return true;
 }
 if(action==='drink')return drink(g,p);
 if(action==='stoneRest'){
  if(!canStoneRest(g))return false;
  heal(g,p,true);
  return true;
 }
 if(g.pending){let pending=g.pending;
  if(pending.kind==='pickup'){if(action==='pickup')return pickupWeapon(g,p,g.map[pending.to]);if(action==='continue'){g.pending=null;if(p.energy<=0)advance(g);return true}return false}
  if(pending.kind==='heal'){if(action==='heal'){heal(g,p);return true}if(action==='continue'){g.pending=null;if(p.energy<=0)advance(g);return true}return false}
  if(pending.kind==='roomChoice'){
   if(action!==0&&action!==1)return false;
   const {to,from}=pending;
   const card=takeRoom(g,pending.cards[action]);
   g.pending=null;
   revealRoom(g,p,g.map[to],card);
   arrive(g,to,p,from);
   return true;
  }
  if(pending.kind==='reroll'){
   if(action!=='reroll'&&action!=='keepRoll')return false;
   const {to,from,combat}=pending;
   if(action==='reroll'){
    combat.a=roll(r,6);
    combat.b=roll(r,6);
    combat.sum=combat.a+combat.b+combat.red+combat.bonus;
    log(g,p.name+' nutzt Zweite Chance und würfelt beide Würfel neu.');
   }
   resolveCombatRoll(g,to,p,r,from,combat);
   return true;
  }
  if(pending.kind==='combat'){
   const {combat,to,from}=pending;
   if(action==='finishCombat'){
    g.pending=null;
    finishCombat(g,to,p,r,from,combat);
    return true;
   }
   let power;
   if(action==='rune'&&p.runes){
    power=runePower(p);
    p.runes--;
    combat.runesUsed++;
    log(g,p.name+' verbraucht eine Rune (+'+power+').');
   }else if(action==='combatPotion'&&combatPotionCount(p)){
    power=1;
    p.potions--;
    combat.potionsUsed++;
    log(g,p.name+' nutzt einen Heiltrank für +1 Kampfwert.');
   }else return false;
   combat.bonus+=power;
   combat.sum+=power;
   resolveCombatRoll(g,to,p,r,from,combat);
   return true;
  }
  if(pending.kind==='encounter'){if(action!=='resolve')return false;g.pending=null;rollCombat(g,pending.to,p,r,pending.from);return true}
  if(typeof action!=='number'||!pending.cards[action])return false;let {to,cards,incoming}=pending;g.pending=null;prepareTile(g,to,cards[action],p,incoming);return true}

 const destination=scrollTarget(action);
 if(destination!==null){
  if(!scrollDestinations(g,p).includes(destination))return false;
  p.scrolls--;
  if(g.visual&&g.event){g.event.teleport=true;g.event.scrollUsed=true}
  log(g,p.name+' teleportiert sich mit einer Schriftrolle.');
  enter(g,destination,p,{withScroll:true});
  return true;
 }
 if(action==='takeObject')return receiveObject(g,p,g.map[p.pos]);
 if(action==='pickup'){if(g.map[p.pos]?.item!=='empty')return false;return pickupWeapon(g,p,g.map[p.pos])}
 if(action==='heal'){if(g.map[p.pos]?.type!=='fountain'||p.hp>=maxHealth(p))return false;heal(g,p);return true}
 if(action==='end'){advance(g);return true}
 let m=moves(g).find(m=>m.to===action);if(!m||p.energy<=0)return false;
 if(m.unknown){
  const incoming=opposite(p.pos,m.d),a=card(g,r,m.to,incoming);
  if(has(p,'vision')&&g.tilePool.length>1){g.pending={kind:'vision',to:m.to,incoming,cards:[a,card(g,r,m.to,incoming,1)]};return true}
  prepareTile(g,m.to,a,p,incoming);
 }
 else {if(m.portal){log(g,p.name+' teleportiert zu Portal '+g.map[m.to].portalNumber+'.');if(g.visual&&g.event)g.event.teleport=true;}else if(m.wall)log(g,p.name+' zieht durch eine Wand.');enter(g,m.to,p,{freeStep:!m.portal&&occupiedStepIsFree(g,p,m.to)});}return true
}
// A global deadlock is different from a hero simply choosing to wait. Search
// through traversable tiles for every hero, including portal connections.
const STALL_ROUNDS=3, GUIDE_ROUNDS=8;
function progressStamp(g){return [g.tilePool.length,g.roomPool.length,...g.players.flatMap(p=>[p.kills,p.weapon,p.keys,p.runes,p.potions,p.scrolls,p.score])].join(':')}
const itemPriority={rune:15,potion:6,scroll:9};
export function progressOptions(g,p){
 let seen=new Set([p.pos]),queue=[{pos:p.pos,first:null,depth:0}],best=null,dragon=null;
 function offer(route,priority,depth){let value=priority/(1+.24*depth);if(route!==null&&(!best||value>best.value))best={route,value}}
 for(let i=0;i<queue.length;i++){
  const q=queue[i],t=g.map[q.pos];
  if(bestGroundWeapon(p,t))offer(q.first||'pickup',18,q.depth);
  if(isInventoryItem(t.item)&&objectCount(p)<inventoryLimit(p))offer(q.first||'takeObject',itemPriority[t.item],q.depth);
  for(const m of travelRoutes(g,p,q.pos)){
   const first=q.first||m.action||m.to,dist=q.depth+1;
   if(m.unknown){offer(first,10,dist);continue}
   if(seen.has(m.to))continue;
   const next=g.map[m.to];
   if(['monster','boss'].includes(next.item)){
    if(next.item==='boss'&&!dragon)dragon={route:first,depth:dist};
    if(winsCombat(p,maxDiceTotal(p)+combatBonus(p,next.item==='boss',next.difficulty)+combatItemBonus(p),next.difficulty))
     offer(first,next.item==='boss'?100:13,dist);
    continue;
   }
   if(next.item==='chest'&&canOpenChest(p))offer(first,18,dist);
   seen.add(m.to);queue.push({pos:m.to,first,depth:dist});
  }
 }
 return {reachable:queue,best:best?.route||null,dragon:dragon?.route||null};
}
function openEmergencyExit(g,options){
 const region=new Set(options.flatMap(x=>x.reachable.map(q=>q.pos)));
 let candidates=[];
 for(const a of options)for(const q of a.reachable){
  let t=g.map[q.pos];if(['monster','boss'].includes(t.item))continue;
  for(let d of EDGES){
   let to=near(q.pos,d),other=g.map[to],rev=opposite(q.pos,d);
   if(!other&&g.tilePool.length&&!t.doors.includes(d))candidates.push({from:q.pos,to,d,rev,kind:'frontier',depth:q.depth});
   else if(other&&!region.has(to)&&!['monster','boss'].includes(other.item)&&(!t.doors.includes(d)||!other.doors.includes(rev)))candidates.push({from:q.pos,to,d,rev,kind:'connection',depth:q.depth});
  }
 }
 // Prefer bypassing a closed wall into a previously built, unreachable area;
 // otherwise open a side toward an unexplored hex. A normal draw is still required.
 candidates.sort((a,b)=>(a.kind==='connection'?0:1)-(b.kind==='connection'?0:1)||a.depth-b.depth||a.from.localeCompare(b.from)||a.d-b.d);
 let c=candidates[0];if(!c)return false;
 const a=g.map[c.from],b=g.map[c.to];
 if(!a.doors.includes(c.d))a.doors.push(c.d);
 if(b&&!b.doors.includes(c.rev))b.doors.push(c.rev);
 (a.emergencyDoors||(a.emergencyDoors=[])).push(c.d);
 if(b)(b.emergencyDoors||(b.emergencyDoors=[])).push(c.rev);
 g.emergencyExits=(g.emergencyExits||0)+1;
 const message='Ein Notausgang wird freigelegt! '+(b?'Zwei bestehende Plättchen sind jetzt verbunden.':'Ein neuer Gang kann mit einem regulären Dungeonplättchen erkundet werden.');
 log(g,message);
 if(g.visual&&g.event)g.event.emergencyExit={from:c.from,to:c.to,kind:c.kind,message};
 g.lastProgressRound=g.round;g.rescueSince=null;g.rescueMode=null;
 return true;
}
function updateStall(g,changed,previousRound){
 if(changed){g.lastProgressRound=g.round;g.rescueSince=null;g.rescueMode=null}
 if(g.over||g.round===previousRound||g.round-(g.lastProgressRound??1)<STALL_ROUNDS)return;
 const options=g.players.map(p=>progressOptions(g,p));
 if(options.some(x=>x.best)){g.rescueSince=null;g.rescueMode=null;return}
 // Try an ordinary lost dragon combat to let the dragon retreat before
 // changing the map. This is only an option when a hero can actually reach it.
 if(options.some(x=>x.dragon)){
  if(g.rescueSince==null){g.rescueSince=g.round;g.rescueMode='dragon';log(g,'Stillstand erkannt: Ein Angriff kann den Drachen zum Weiterziehen zwingen.');if(g.visual&&g.event)g.event.rescueAdvice=true;return}
  if(g.round-g.rescueSince<STALL_ROUNDS)return;
 }
 openEmergencyExit(g,options);
}
// Live-only presentation events. Simulations retain the same game-state transitions and RNG.
export function step(g,action,r){
 if(g.over)return false;const previousRound=g.round,stamp=progressStamp(g);
 if(!g.visual){let ok=applyStep(g,action,r);if(ok)updateStall(g,stamp!==progressStamp(g),previousRound);return ok}
 const p=g.players[g.turn],previous=g.event,from=p.pos,target=g.pending?g.pending.to:action==='end'?null:['heal','stoneRest','pickup','drink','takeObject'].includes(action)?p.pos:(respawnTarget(action)??scrollTarget(action)??action);
 const before={hp:p.hp,keys:p.keys,weapon:p.weapon,armor:p.armor,score:p.score,energy:p.energy};
 const e={id:(previous?.id||0)+1,actor:p.id,name:p.name,from,to:target,action:action==='end'?'end':action==='heal'?'heal':action==='pickup'?'pickup':action==='drink'?'drink':action==='takeObject'?'takeObject':'move',messages:[],before};
 g.event=e;let ok=applyStep(g,action,r);if(!ok){g.event=previous;return false}
 updateStall(g,stamp!==progressStamp(g),previousRound);e.end=p.pos;e.after={hp:p.hp,keys:p.keys,weapon:p.weapon,armor:p.armor,score:p.score,energy:p.energy};if(g.pending)e.action=g.pending.kind==='vision'?'choice':g.pending.kind;e.over=g.over;return true;
}
// The dragon is a global goal. A combat-capable bot takes the shortest known
// connected route regardless of distance, even if a monster blocks the way.
// Recomputed every action so that a fleeing dragon never leaves a stale target.
export function dragonRoute(g,p){
 if(!g.bossPlaced||maxDiceTotal(p)+combatBonus(p,true,15)+combatItemBonus(p)<combatTarget(p,15))return null;
 let seen=new Set([p.pos]),queue=[{pos:p.pos,first:null}];
 for(let i=0;i<queue.length;i++){
  let q=queue[i];
  for(let m of travelRoutes(g,p,q.pos)){
   if(m.unknown||seen.has(m.to))continue;
   seen.add(m.to);
   let first=q.first||m.action||m.to;
   if(g.map[m.to].item==='boss')return first;
   queue.push({pos:m.to,first});
  }
 }
 return null;
}
// Search known connections to find the nearest rewarding destination or unexplored exit.
export function botAction(g,r,strategy=g.players[g.turn].strategy??'balanced'){
 if(g.players[g.turn].respawn)return respawnAction('0,0');
 if(g.pending?.kind==='placement')return 'place';
 let p=g.players[g.turn];const itemBonus=combatItemBonus(p);
 if(g.pending?.kind==='reroll'){
  const {sum,bonus}=g.pending.combat,difficulty=g.map[g.pending.to].difficulty;
  const canKeep=sum>=difficulty||winsCombat(p,sum+itemBonus,difficulty);
  return !canKeep&&12+g.pending.combat.red+bonus+itemBonus>=difficulty?'reroll':'keepRoll';
 }
 if(g.pending?.kind==='combat'){
  const difficulty=g.map[g.pending.to].difficulty,sum=g.pending.combat.sum;
  if(winsCombat(p,sum+itemBonus,difficulty)||(sum<difficulty&&sum+itemBonus===difficulty)){
   return p.runes?'rune':'combatPotion';
  }
  return 'finishCombat';
 }
 if(g.pending?.kind==='roomChoice'){
  if(strategy==='random')return Math.floor(r()*2);
  const preference=card=>{
   if(card.item==='boss'||card.item==='monster'){
    const possible=maxDiceTotal(p)+combatBonus(p,card.item==='boss',card.difficulty)+itemBonus;
    return winsCombat(p,possible,card.difficulty)?(card.item==='boss'?5:2):-1;
   }
   if(card.item==='chest')return canOpenChest(p)?4:0;
   return objectCount(p)<inventoryLimit(p)?3:0;
  };
  return preference(g.pending.cards[1])>preference(g.pending.cards[0])?1:0;
 }
 if(canStoneRest(g)&&(p.hp<=2||(strategy==='careful'&&p.hp<=3)))return 'stoneRest';
 if(p.hp<maxHealth(p)&&p.potions&&(p.hp<=3||strategy==='careful'))return 'drink';
 if(g.pending){if(g.pending.kind==='pickup')return 'pickup';if(g.pending.kind==='heal')return (p.hp<=3||strategy==='careful'||p.energy===0)?'heal':'continue';if(g.pending.kind==='encounter')return 'resolve';let cards=g.pending.cards;return cards[0].type==='room'?0:cards[1].type==='room'?1:cards[0].doors.length>=cards[1].doors.length?0:1}
 if(g.rescueMode==='dragon'||g.round-(g.lastProgressRound??1)>=GUIDE_ROUNDS){
  let opts=progressOptions(g,p);if(opts.best)return opts.best;if(g.rescueMode==='dragon'&&opts.dragon)return opts.dragon;
 }
 if(g.map[p.pos]?.type==='fountain'&&p.hp<maxHealth(p)&&(p.hp<=3||strategy==='careful'))return 'heal';
 if(isInventoryItem(g.map[p.pos]?.item)&&objectCount(p)<inventoryLimit(p))return 'takeObject';
 if(g.map[p.pos]?.item==='empty'&&bestGroundWeapon(p,g.map[p.pos]))return 'pickup';
 const hunt=dragonRoute(g,p);if(hunt)return hunt;
 const direct=moves(g);
 // Aimless moves must spend energy so a bot cannot loop on occupied tiles.
 const fallback=direct.filter(m=>m.portal||!occupiedStepIsFree(g,p,m.to));
 if(strategy==='random'){
  const choices=fallback.length?fallback.map(m=>m.to):scrollDestinations(g,p).map(scrollAction);
  return choices.length?choices[Math.floor(r()*choices.length)]:'end';
 }
 let safe=fallback.filter(m=>g.map[m.to]?.item!=='boss'||maxDiceTotal(p)+combatBonus(p,true,15)+itemBonus>=combatTarget(p,15));let seen=new Set([p.pos]),queue=[{pos:p.pos,first:null,depth:0}],best=-Infinity,choice=null;
 for(let j=0;j<queue.length;j++){let q=queue[j];for(let m of travelRoutes(g,p,q.pos)){let first=q.first||m.action||m.to,dist=q.depth+1;if(m.unknown){let v=5/(1+.24*(dist-1))+r()*.12;if(v>best){best=v;choice=first}continue}if(seen.has(m.to))continue;seen.add(m.to);let t=g.map[m.to],v=0;switch(t.item){case 'boss':v=maxDiceTotal(p)+combatBonus(p,true,15)+itemBonus>=combatTarget(p,t.difficulty)?(p.hp>=2||strategy==='bold'?48:28):0;break;case 'chest':v=canOpenChest(p)?15:0;break;case 'key':v=p.keys<2?11:6;break;case 'weapon':v=p.weapon<6?13:0;break;case 'potion':v=objectCount(p)<inventoryLimit(p)?6:0;break;case 'rune':v=objectCount(p)<inventoryLimit(p)?14:0;break;case 'scroll':v=objectCount(p)<inventoryLimit(p)?itemPriority.scroll:0;break;case 'armor':v=p.armor<2?9:1;break;case 'monster':{let loot=monsterLoot(t,g.players.length);let useful=loot.kind==='key'?p.keys===0:p.weapons.length<2||loot.bonus>Math.min(...p.weapons);v=maxDiceTotal(p)+combatBonus(p,false,t.difficulty)+itemBonus<combatTarget(p,t.difficulty)||p.hp<=1&&strategy==='careful'?0:useful?(loot.kind==='key'?10:13):strategy==='bold'?5:3;break}}
 if(bestGroundWeapon(p,t))v=Math.max(v,16);
 if(t.type==='fountain'&&p.hp<maxHealth(p)&&(p.hp<=3||strategy==='careful'))v=p.hp<=2?17:p.hp===3?10:4;
 if(v>0){v=v/(1+.33*(dist-1))+r()*.12;if(v>best){best=v;choice=first}}
 // Cannot plan through an undefeated monster as though it were empty.
 if(!['monster','boss'].includes(t.item))queue.push({pos:m.to,first,depth:dist});
 }}
 const options=safe.length?safe:fallback;
 return choice??(options.length?options[Math.floor(r()*options.length)].to:'end');
}
// The simulator uses the exact same step() and victory condition as the live game.
// Cooperative time-slicing schedules long games again instead of ending or excluding them.
export function createSimulationJob(n,count,seed,strategy){
 const compare=strategy==='comparison',strategyIds=Object.keys(BOT_STRATEGIES);
 if(compare)count=strategyIds.length;
 let r=rng(seed),stats={},pairs={},heroes={},strategies={},finished=0,started=0,rounds=0,active=[];
 if(compare)for(const id of strategyIds)strategies[id]={id,games:0,wins:0,score:0};
 for(let s of SKILLS)stats[s.id]={id:s.id,games:0,wins:0,score:0};
 for(let h of HEROES){let id=[...h.skills].sort().join('+');pairs[id]={id,games:0,wins:0,score:0}}
 for(let h of HEROES)heroes[h.id]={id:h.id,games:0,wins:0,score:0}
 function newGame(){
  const seed2=Math.floor(r()*4294967296),rr=rng(seed2^0xBA42);
  const lineup=shuffle(HEROES,r).slice(0,count);
  const assigned=compare?shuffle(strategyIds,r):Array(count).fill(strategy);
  const slots=lineup.map((h,index)=>({hero:h.id,bot:true,strategy:assigned[index]}));
  started++;
  return {g:createGame(slots,seed2),rr};
 }
 function record(g){
  if(!g.over||g.endReason!=='dragon')throw Error('Eine Partie wurde ohne Drachensieg beendet.');
  finished++;rounds+=g.round;
  const max=Math.max(...g.players.map(p=>p.score)),ties=g.players.filter(p=>p.score===max).length;
  for(const p of g.players){
   const w=p.score===max?1/ties:0;
   const entries=[...p.skills.map(id=>stats[id]),pairs[[...p.skills].sort().join('+')],heroes[p.hero]];
   if(compare)entries.push(strategies[p.strategy]);
   for(const s of entries){s.games++;s.wins+=w;s.score+=p.score}
  }
 }
 const format=o=>Object.values(o).map(s=>({...s,rate:s.games?s.wins/s.games*100:0,avg:s.games?s.score/s.games:0})).sort((a,b)=>b.rate-a.rate);
 const snapshot=()=>({skills:format(stats),pairs:format(pairs),heroes:format(heroes),strategies:format(strategies),finished,started,active:active.length,unfinished:n-finished,avgRounds:finished?rounds/finished:0,done:finished===n});
 function tick(budget=2000){
  while(budget>0&&finished<n){
   // Start new independent games while retaining slower matches for another turn.
   let match=(started<n&&active.length<32)?newGame():active.shift();
   if(!match)break;let slice=Math.min(250,budget),used=0;
   while(!match.g.over&&used<slice){if(!step(match.g,botAction(match.g,match.rr),match.rr))throw Error('Ungültiger Bot-Zug');used++}
   budget-=used;
   if(match.g.over)record(match.g);else active.push(match);
  }
  return snapshot()
 }
 return {tick,snapshot};
}
export function simulate(n,count,seed,strategy,progress=()=>{}){
 let job=createSimulationJob(n,count,seed,strategy),s=job.snapshot();
 while(!s.done){s=job.tick(5000);progress(s.finished,s.finished,s.unfinished)}
 return s;
}
