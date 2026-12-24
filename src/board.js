import {diceFace} from './dice-face.js';
import {skillButton,mountSkillDialog} from './skill-dialog.js';
import {directionLabels,tileSymbol,tileDetails} from './tile-info.js';
import {TYPES,ITEMS,maxHealth,inventoryLimit,levelOf,objectCount,isInventoryItem,scrollAction,scrollDestinations,respawnAction,respawnDestinations,dragonChance,WEAPONS,bestGroundWeapon,hero,skill,has,monsterLoot,combatTarget,runePower,combatPotionCount,canStoneRest,createGame,near,opposite,tileGeometry,EDGES,moves,step,botAction,rng} from './engine.js';

const BOT_SPEEDS = [1, 2, 3];
const TURN_PAUSE_MS = 900;
const PENDING_BOT_DELAYS = { pickup: 1300, encounter: 1800, roomChoice: 1800, reroll: 1800, combat: 1800 };

export function mountBoard(root, onRunning) {
 const $=id=>root.querySelector('#'+id);
 let focusPlacement=false;
 let choosingScrollTarget=false;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let game=null,random=null,timer=null,auto=true,lastTurn='',zoom=1,lastAnimation=0, dismissedEvent=0;
 let botSpeed = 2;
 let nextTurnAt = 0;
 const chips=p=>'<div class="skill-chips">'+p.skills.map(skillButton).join('')+'</div>';
 function canRunBot() {
  return game && !game.over && game.players[game.turn].bot && !skillDialog.open && !gameInfoDialog.open;
 }
 function botStep() {
  if (!canRunBot()) return;
  if (performance.now() < nextTurnAt) {
   scheduleBot();
   return;
  }
  doAction(botAction(game, random));
 }
 function botDelay() {
  const pendingDelay = PENDING_BOT_DELAYS[game.pending?.kind];
  if (pendingDelay) return pendingDelay / botSpeed;
  if (game.event?.dragonMove) return 2700 / botSpeed;
  if (game.event?.combat || game.event?.reveal) return 1800 / botSpeed;
  // Even at 3×, let a movement animation finish before the next action.
  return 1080 / botSpeed;
 }
 function scheduleBot(){
  clearTimeout(timer);
  if (!canRunBot()) return;

  const manualStep = $('nextBot');
  if (!manualStep) return;
  const turnWait = Math.max(0, Math.ceil(nextTurnAt - performance.now()));
  manualStep.disabled = turnWait > 0;
  const actionWait = auto ? botDelay() : 0;

  if (turnWait > 0) {
   timer = setTimeout(() => {
    manualStep.disabled = false;
    if (auto) timer = setTimeout(botStep, Math.max(0, actionWait - turnWait));
   }, turnWait);
  } else if (auto) {
   timer = setTimeout(botStep, actionWait);
  }
 }
 const skillDialog=mountSkillDialog(root,{onOpen:()=>clearTimeout(timer),onClose:scheduleBot});
 const gameInfoDialog=document.createElement('dialog');gameInfoDialog.className='skill-dialog';gameInfoDialog.setAttribute('aria-labelledby','gameInfoTitle');root.append(gameInfoDialog);
 function openGameInfo(title,content){gameInfoDialog.innerHTML='<div class="skill-dialog-content"><div class="skill-dialog-head"><div><h2 id="gameInfoTitle">'+esc(title)+'</h2></div><button class="skill-dialog-x" aria-label="Schließen" data-close-info>×</button></div>'+content+'<button class="primary skill-dialog-done" data-close-info>Schließen</button></div>';clearTimeout(timer);gameInfoDialog.showModal()}
 gameInfoDialog.addEventListener('close',scheduleBot);gameInfoDialog.addEventListener('click',e=>{if(e.target.closest('[data-close-info]')||e.target===gameInfoDialog)gameInfoDialog.close()});
 const weaponDescription=x=>[0,1].map(i=>x.weapons[i]?WEAPONS[x.weapons[i]].name+' (+'+x.weapons[i]+')':'Freier Waffenplatz').join(' · ');
 function playerDetails(x){return '<div class="player-info-art portrait hero-'+x.hero+'" role="img" aria-label="'+esc(x.name)+'"></div><p>'+ (x.bot?'Bot':'Mensch')+(x.respawn?' · ohnmächtig':'')+' · Level '+levelOf(x)+' · '+x.experience+' EP</p><div class="player-info-grid"><span>❤️ Lebenspunkte</span><strong>'+x.hp+'/'+maxHealth(x)+'</strong><span>🧰 Truhenwert</span><strong>'+x.score.toLocaleString('de-DE')+(x.ruby?' · Rubintruhe':'')+'</strong><span>🗝️ Schlüssel</span><strong>'+x.keys+'</strong><span>⚔ Waffen</span><strong>'+esc(weaponDescription(x))+' · Gesamt +'+x.weapon+'</strong><span>🧪 Heiltränke</span><strong>'+x.potions+'</strong><span>✦ Runen</span><strong>'+x.runes+'</strong><span>📜 Schriftrollen</span><strong>'+(x.scrolls??0)+'</strong><span>Inventar</span><strong>'+objectCount(x)+'/'+inventoryLimit(x)+'</strong></div><h3>Fähigkeiten</h3>'+chips(x)}
 const compactSkill=id=>{let s=skill(id);return '<button class="skill-chip skill-info quick-skill" data-skill-info="'+esc(id)+'" aria-haspopup="dialog" title="'+esc(s.name+': '+s.desc)+'" aria-label="'+esc(s.name+' – Erklärung öffnen')+'">'+esc(s.icon)+'</button>'};
 function compactPlayer(x){
  const a=hero(x),active=!game.over&&x.id===game.turn,level='Level '+levelOf(x);
  return '<article class="score compact-player '+(active?'current':'')+'" style="--hero-color:'+a.color+'"><button class="portrait hero-'+x.hero+' compact-avatar" data-player-info="'+x.id+'" title="'+esc(x.name+' · '+level+' · Heldendetails')+'" aria-label="'+esc(x.name+' · '+level+' · Heldendetails öffnen')+'">'+
   '<span class="compact-level" aria-hidden="true">'+level+'</span></button><div class="compact-player-main"><div class="compact-name"><button class="player-name" data-player-info="'+x.id+'" style="color:'+a.color+'" title="'+esc(x.name+' · '+(x.bot?'Bot':'Mensch')+(x.respawn?' · ohnmächtig':''))+'">'+(x.id+1)+'. '+esc(x.name)+'</button><span class="player-kind" title="'+(x.bot?'Bot':'Mensch')+'">'+(x.bot?'🤖':'👤')+'</span><span class="compact-score" title="Truhenwert'+(x.ruby?' · enthält Rubintruhe (1,5)':'')+'">'+(x.ruby?'♦':'🧰')+' '+x.score.toLocaleString('de-DE')+'</span></div><div class="compact-hp-skills"><span class="hp" title="'+x.hp+' von '+maxHealth(x)+' Lebenspunkten" aria-label="'+x.hp+' Lebenspunkte">'+('♥'.repeat(Math.max(0,x.hp)))+'<span style="opacity:.25">'+('♥'.repeat(maxHealth(x)-Math.max(0,x.hp)))+'</span></span><div class="quick-skills">'+x.skills.map(compactSkill).join('')+'</div></div><button class="compact-inventory" data-player-info="'+x.id+'" title="'+esc('Schlüssel: '+x.keys+' | Waffen: '+weaponDescription(x)+' | Heiltränke: '+x.potions+' | Runen: '+x.runes+' | Schriftrollen: '+(x.scrolls??0)+' | Objekte: '+objectCount(x)+'/'+inventoryLimit(x))+'" aria-label="Inventar von '+esc(x.name)+' öffnen"><span>🗝️ '+x.keys+'</span><span>⚔ +'+x.weapon+'</span><span>🧪 '+x.potions+'</span><span>✦ '+x.runes+'</span><span>📜 '+(x.scrolls??0)+'</span></button></div></article>'
 }
 root.addEventListener('click',e=>{let b=e.target.closest('[data-player-info],[data-game-log],[data-map-legend]');if(!b||!game)return;if(b.hasAttribute('data-player-info')){let x=game.players[+b.dataset.playerInfo];openGameInfo(x.name,playerDetails(x))}else if(b.hasAttribute('data-game-log'))openGameInfo('Spielverlauf','<ul class="log expanded-log">'+game.log.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>');else openGameInfo('Kartenlegende','<ul class="map-help"><li>Tippe auf ein Symbol oder ein Heldenporträt, um den Inhalt des Felds anzusehen.</li><li>Tippe neben das Symbol auf ein goldenes Feld, um direkt dorthin zu ziehen.</li><li>Helle Gänge: offene Verbindungen</li><li>Gold: erreichbare Nachbarn</li><li>⛲ Heilquelle</li><li>🌀 Portal</li><li>⚔ Abgelegte Waffen</li><li>? Unerforscht</li></ul>')});

 function playerMoves(g){
  const player=g.players[g.turn];
  return g.over||player.bot||g.pending||player.energy<=0 ? [] : moves(g);
 }
 function openTileInfo(pos){
  if(!game.map[pos])return;
  const {name,icon,art,description,facts}=tileDetails(game,pos);
  const move=playerMoves(game).find(m=>m.to===pos);
  const image=art==='fountain'?'fountain-art':art?'encounter-art encounter-'+art:'';
  const action=move?.portal?'Hierher teleportieren':move?.wall?'Durch die Wand ziehen':'Hierher ziehen';
  openGameInfo(name,`
   <div class="tile-description">
    <div aria-hidden="true" class="tile-picture ${image}">${image?'':esc(icon)}</div>
    <p>${esc(description)}</p>
   </div>
   <dl class="tile-facts">${facts.map(([key,value])=>`<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>
   ${move?`<button class="tile-go">${action}</button>`:''}`);
  if(move)gameInfoDialog.querySelector('.tile-go').onclick=()=>{
   gameInfoDialog.close();
   doAction(pos);
  };
 }
 $('game').addEventListener('click',event=>{
  const info=event.target.closest('[data-tile-info]');
  if(info&&!choosingScrollTarget)openTileInfo(info.dataset.tileInfo);
  const move=event.target.closest('[data-move]');
  if(move)doAction(move.dataset.move);
 });
 function tileMap(g,animate){
  const preview=g.pending?.kind==='placement'?g.pending:null;
  const map=preview?{...g.map,[preview.to]:preview.tile}:g.map;
  const moreTiles=g.tilePool.length>(preview?1:0);
  const p=g.players[g.turn],all=new Set(Object.keys(map));
  const choosingRespawn=p.respawn&&!p.bot&&!g.over;
  const pickingDestination=choosingScrollTarget||choosingRespawn;
  const destinations=p.respawn
   ? choosingRespawn?respawnDestinations(g).map(to=>({to,action:respawnAction(to),respawn:true})):[]
   : choosingScrollTarget
   ? scrollDestinations(g).map(to=>({to,action:scrollAction(to),scroll:true}))
   : playerMoves(g);
  const valid=new Map(destinations.map(m=>[m.to,m]));
  if(moreTiles)for(const [pos,t] of Object.entries(map))for(const d of t.doors)all.add(near(pos,d));
  const geoms=[...all].map(pos=>({pos,...tileGeometry(pos)})),minX=Math.min(...geoms.map(t=>t.x)),maxX=Math.max(...geoms.map(t=>t.x+2)),minY=Math.min(...geoms.map(t=>t.y)),maxY=Math.max(...geoms.map(t=>t.y+4)),radius=57*zoom,ux=Math.sqrt(3)/2*radius,uy=radius/2,tileW=2*ux,tileH=4*uy,pad=preview?90:30;
  const w=(maxX-minX)*ux+2*pad,h=(maxY-minY)*uy+2*pad;
  const loc=(x,y)=>[pad+(x-minX)*ux,pad+(y-minY)*uy];
  function edgeLine(a,b,from,to,cls){let [x,y]=loc(...a),[xx,yy]=loc(...b),dx=xx-x,dy=yy-y;return '<span class="tile-edge '+cls+'" style="left:'+(x+dx*from)+'px;top:'+(y+dy*from)+'px;width:'+(Math.hypot(dx,dy)*(to-from))+'px;transform:rotate('+Math.atan2(dy,dx)+'rad)"></span>'}
  let edges='';for(let t of geoms){let card=map[t.pos];if(!card)continue;for(let d of EDGES){let to=near(t.pos,d),other=map[to];if(other&&t.pos>to)continue;let a=t.points[d],b=t.points[(d+1)%6],open=card.doors.includes(d)&&((!other&&moreTiles)||other?.doors.includes(opposite(t.pos,d)));if(open){edges+=edgeLine(a,b,0,.33,'wall')+edgeLine(a,b,.67,1,'wall')+edgeLine(a,b,.33,.67,other?'door':'frontier')}else edges+=edgeLine(a,b,0,1,'wall')}}
  function corridors(t,card){if(!card)return '';let cx=t.x+1,cy=t.y+2;return card.doors.map(d=>{let a=t.points[d],b=t.points[(d+1)%6],dx=((a[0]+b[0])/2-cx)*ux,dy=((a[1]+b[1])/2-cy)*uy;return '<span class="corridor" style="width:'+(Math.hypot(dx,dy)+2)+'px;height:'+Math.max(13,20*zoom)+'px;transform:translateY(-50%) rotate('+Math.atan2(dy,dx)+'rad)"></span>'}).join('')+'<span class="junction-floor '+(card.type==='room'||card.type==='camp'||card.type==='fountain'?'room-floor':'')+'" style="width:'+((card.type==='room'||card.type==='camp'||card.type==='fountain'?50:23)*zoom)+'px;height:'+((card.type==='room'||card.type==='camp'||card.type==='fountain'?50:23)*zoom)+'px"></span>'}
  const visiblePlayers=g.players.filter(player=>!player.respawn);
  let e=g.event;
  const tiles=geoms.map(t=>{
   const pos=t.pos,card=map[pos],reachable=valid.get(pos),[x,y]=loc(t.x,t.y);
   if(pos===preview?.to){
    const symbol=card.type==='room'?'?':TYPES[card.type].icon;
    return `<div class="map-tile placement-preview" data-cell="${pos}" style="left:${x}px;top:${y}px;width:${tileW}px;height:${tileH}px">
     ${corridors(t,card)}<span class="inner" style="font-size:${24*zoom}px">${symbol==='·'?'':symbol}</span></div>`;
   }
   const {name,icon}=tileSymbol(card);
   const classes=['map-tile',card?.type||'ghost'];
   if(card?.emergencyDoors?.length)classes.push('emergency-exit');
   if(card?.item==='boss')classes.push('boss');
   if(card?.groundWeapons?.length)classes.push('ground-loot');
   if(reachable)classes.push(reachable.scroll||reachable.respawn?'scroll-target':'valid');
   if(pos===p.pos&&!g.over&&!p.respawn)classes.push('occupied');
   if(animate&&e?.to===pos&&e?.reveal)classes.push('revealed');
   if(e?.dragonMove?.route.includes(pos))classes.push('dragon-trail');
   if(e?.dragonMove?.moved&&e.dragonMove.to===pos)classes.push('dragon-arrival');
   let badge='';
   if(card?.item==='boss'||card?.item==='monster')badge='⚔ '+card.difficulty;
   else if(card?.type==='portal')badge=name;
   else if(card?.groundWeapons?.length)badge='+'+Math.max(...card.groundWeapons)+(card.groundWeapons.length>1?' · ×'+card.groundWeapons.length:'');
   const label=esc(name+(badge&&badge!==name?' · '+badge:''));
   const symbol=card?.type==='portal'||icon==='·'?'':icon;
   const info=card&&(symbol||badge)?`<button class="inner" data-tile-info="${pos}" aria-haspopup="dialog" ${pickingDestination?'tabindex="-1"':''}
     aria-label="${label} – Feldinfo" title="${label} · Feldinfo öffnen" style="font-size:${26*zoom}px">
     ${symbol}${badge?`<span class="tiny${card.groundWeapons?.length?' ground-label':''}">${esc(badge)}</span>`:''}</button>`:card?'':'<span class="inner" aria-hidden="true">?</span>';
   const targetHeroes=reachable?.scroll?visiblePlayers.filter(player=>player.pos===pos).map(player=>player.name).join(', '):'';
   const actionLabel=reachable?.respawn?'Hier erwachen':reachable?.scroll?'Mit Schriftrolle teleportieren zu '+esc(targetHeroes):reachable?.wall?'Durch die Wand ziehen':card?'Hierher ziehen':'Erkunden';
   const move=reachable?`<button class="map-step" data-move="${reachable.action??pos}" aria-label="${actionLabel} · ${label}"></button>`:'';
   return `<div class="${classes.join(' ')}" data-cell="${pos}" style="left:${x}px;top:${y}px;width:${tileW}px;height:${tileH}px">
    ${corridors(t,card)}${move}${info}</div>`;
  }).join('');
  let tokens=visiblePlayers.map(x=>{let t=tileGeometry(x.pos),[px,py]=loc(t.x+1,t.y+2),peers=visiblePlayers.filter(z=>z.pos===x.pos),i=peers.indexOf(x),cols=Math.min(3,peers.length),rows=Math.ceil(peers.length/3),row=Math.floor(i/3),col=i%3,offset=(col-(Math.min(3,peers.length-row*3)-1)/2)*22*zoom,yOffset=(row-(rows-1)/2)*22*zoom,ts=Math.max(22,28*zoom),dx=0,dy=0;if(animate&&e?.actor===x.id&&e.from!==x.pos){let f=tileGeometry(e.from);dx=(f.x-t.x)*ux;dy=(f.y-t.y)*uy}return '<button '+(pickingDestination?'tabindex="-1" ':'')+'data-tile-info="'+x.pos+'" aria-haspopup="dialog" aria-label="'+esc(x.name+(x.stoneForm?' · versteinert':''))+' – Feldinfo" class="map-token portrait hero-'+x.hero+' '+(x.stoneForm?' stone-form':'')+(x.id===g.turn&&!g.over?'turn-token':'')+(animate&&e?.actor===x.id&&(dx||dy)?' moving':'')+'" style="left:'+(px+offset-ts/2)+'px;top:'+(py+tileH*.23+yOffset-ts/2)+'px;width:'+ts+'px;height:'+ts+'px;background:'+hero(x).color+';--dx:'+dx+'px;--dy:'+dy+'px" title="'+esc(x.name)+'"><span class="token-number">'+(x.id+1)+'</span></button>'}).join('');
  const controls=preview?placementControls(g,loc(tileGeometry(preview.to).x+1,tileGeometry(preview.to).y)):'';
  return '<div class="map-canvas'+(pickingDestination?' destination-picking':'')+'" style="width:'+w+'px;height:'+h+'px">'+tiles+edges+tokens+controls+'</div>'
 }
 function miniature(t){return '<span class="mini-pent" aria-label="Ausgänge: '+t.doors.map(d=>directionLabels[d]).join(', ')+'">'+t.doors.map(d=>'<i class="mini-gang" style="transform:translateY(-50%) rotate('+(-60+d*60)+'deg)"></i>').join('')+'<i class="mini-middle '+(t.type==='room'?'mini-room':'')+'"></i></span>'}
 function botSpeedControl() {
  if (!game.players.some(player => player.bot)) return '';
  const choices = BOT_SPEEDS.map(speed =>
   `<option value="${speed}" ${speed === botSpeed ? 'selected' : ''}>${speed}×</option>`
  ).join('');
  return `<label class="bot-speed">Bot-Tempo <select id="botSpeed">${choices}</select></label>`;
 }
 function scrollControls(g,p){
  if(p.bot||!p.scrolls||g.pending)return '';
  if(choosingScrollTarget)return '<span role="status">Wähle das blau markierte Feld eines anderen Helden.</span><button id="cancelScroll">Abbrechen</button>';
  const canChoose=scrollDestinations(g).length>0;
  return `<button id="chooseScroll" title="Zum Feld eines anderen Helden teleportieren" ${canChoose?'':'disabled'}>📜 Schriftrolle einsetzen (${p.scrolls})</button>`;
 }
 function turnObjects(g){
  if(g.over)return '';
  if(g.players[g.turn].respawn)return botSpeedControl();
  let p=g.players[g.turn],t=g.map[p.pos],enabled=!p.bot&&g.pending?.kind!=='placement',portals=t.type==='portal'&&!g.pending?g.portals.filter(pos=>pos!==p.pos):[];
  return '<div class="deck-row"><span title="Verbleibende Dungeonplättchen">🧩 Plättchen <b>'+g.tilePool.length+' / '+g.tileTotal+'</b></span><span title="Noch unerforschte Räume">◆ Räume <b>'+g.roomPool.length+' / '+g.roomTotal+'</b></span><span title="Drachenstatus bzw. Wahrscheinlichkeit beim nächsten Raum">🐲 '+(g.bossPlaced?'Drache entdeckt': 'Nächster Raum: '+(dragonChance(g)*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %')+'</span>'+botSpeedControl()+'</div><div class="object-actions"><span class="active-inventory-copy">🧪 '+p.potions+' · ✦ '+p.runes+' · 📜 '+(p.scrolls??0)+' · '+objectCount(p)+'/'+inventoryLimit(p)+' Objekte</span>'+(canStoneRest(g)?'<button id="stoneRest" '+(enabled?'':'disabled')+'>🪨 Versteinern und heilen</button>':'')+(p.potions&&p.hp<maxHealth(p)?'<button id="drinkPotion" title="Ein Lebenspunkt · Zug geht weiter" '+(enabled?'':'disabled')+'>🧪 Heiltrank trinken (+1 LP)</button>':'')+(!g.pending&&isInventoryItem(t.item)&&objectCount(p)<inventoryLimit(p)?'<button id="takeObject" '+(enabled?'':'disabled')+'>'+ITEMS[t.item].icon+' '+ITEMS[t.item].name+' aufnehmen</button>':'')+scrollControls(g,p)+'</div>'+(t.type==='portal'&&!g.pending?'<div class="portal-actions"><strong>🌀 Portal '+t.portalNumber+'</strong>'+(portals.length?portals.map(pos=>'<button data-portal="'+pos+'" '+(enabled?'':'disabled')+'>Portal '+g.map[pos].portalNumber+' · 1 ⚡</button>').join(''):'<span class="muted">Entdecke ein weiteres Portal.</span>')+'</div>':'');
 }
 function placementControls(g,[x,y]){
   const pending=g.pending;
   const {tile,options,index,incoming,to}=pending;
   const output=tile.doors.filter(d=>{
    if(d===incoming)return false;
    const neighbor=g.map[near(to,d)];
    return neighbor?neighbor.doors.includes(opposite(to,d)):g.tilePool.length>1;
   }).map(d=>directionLabels[d]).join(', ');
   const fixed=options.length===1;
   return `<div class="placement-controls" style="left:${x}px;top:${y}px" role="group" aria-label="Plättchen ausrichten">
    <span class="placement-status" role="status">${TYPES[tile.type].name} · ${fixed?'Nur eine passende Lage':`Lage ${index+1} von ${options.length}`} · Rückweg ${directionLabels[incoming]}${output?' · Weiter nach '+output:''}</span>
    <div class="placement-buttons">
     <button id="rotateLeft" aria-label="Nach links drehen" title="Nach links drehen" ${fixed?'disabled':''}>↶</button>
     <button id="rotateRight" aria-label="Nach rechts drehen" title="Nach rechts drehen" ${fixed?'disabled':''}>↷</button>
     <button class="primary" id="place">Setzen</button>
    </div>
   </div>`;
 }
 function combatPortraits(player,opponent){
  return `<div class="combat-matchup">
   <figure>
    <div class="combat-portrait portrait hero-${player.hero}" aria-hidden="true"></div>
    <figcaption>${esc(player.name)}</figcaption>
   </figure>
   <span class="combat-versus" aria-hidden="true">⚔</span>
   <figure>
    <div class="combat-portrait encounter-art encounter-${opponent.art}" aria-hidden="true"></div>
    <figcaption>${esc(opponent.name)}</figcaption>
   </figure>
  </div>`;
 }
 function encounterPanel(g){
  const pending=g.pending;let p=g.players[g.turn],disabled=p.bot?'disabled':'';
  if(p.respawn)return '';

  if(!g.over&&(pending?.kind==='heal'||(!pending&&g.map[p.pos]?.type==='fountain'&&p.hp<maxHealth(p))))return '<div class="encounter-panel healing-panel"><div class="fountain-art"></div><div class="encounter-text"><div class="eyebrow">HEILBRUNNEN</div><h2>Magisches Wasser</h2><p>Du hast '+p.hp+' / '+maxHealth(p)+' Lebenspunkte. Stelle alle wieder her und beende deinen Zug.</p><div class="healing-actions"><button class="primary" id="healFountain" title="Alle Lebenspunkte wiederherstellen · Zug endet" '+disabled+'>♥ Vollständig heilen</button>'+(pending?'<button id="continueFountain" '+disabled+'>Weiterziehen</button>':'')+'</div></div></div>';
  let ground=g.map[p.pos]?.groundWeapons||[],best=bestGroundWeapon(p,g.map[p.pos]);
  if(!g.over&&(pending?.kind==='pickup'||(!pending&&ground.length&&g.map[p.pos].item==='empty'))){
   let weakest=p.weapons.length===2?Math.min(...p.weapons):0;
   return '<div class="encounter-panel ground-panel"><div class="ground-art">'+ground.map(w=>'<div class="ground-weapon">'+WEAPONS[w].icon+' <span>+'+w+'</span></div>').join('')+'</div><div class="encounter-text"><div class="eyebrow">ABGELEGTE WAFFEN</div><h2>Beute im Raum</h2><p>'+ground.map(w=>WEAPONS[w].name+' (+'+w+')').join(' · ')+'</p><p>'+(best?(weakest?WEAPONS[weakest].name+' (+'+weakest+') wird hier abgelegt.':'Ein freier Waffenplatz ist verfügbar.')+' Dein Zug endet bei der Aufnahme.':'Deine beiden Waffen sind mindestens gleich stark.')+'</p><div class="healing-actions">'+(best?'<button class="primary" id="pickupWeapon" title="Waffe aufnehmen, schwächere gegebenenfalls ablegen · Zug endet" '+disabled+'>'+WEAPONS[best].icon+' '+WEAPONS[best].name+' aufnehmen</button>':'')+(pending?'<button id="continuePickup" '+disabled+'>Weiterziehen</button>':'')+'</div></div></div>'
  }
  if(!pending)return '';
  if(pending.kind==='vision')return '<div class="choose"><strong>👁️ Vorahnung</strong>'+pending.cards.map((t,i)=>'<button class="choice-card" data-choice="'+i+'" '+disabled+'>'+miniature(t)+TYPES[t.type].name+' ('+t.doors.length+' Wege)</button>').join('')+'</div>';
  if(pending.kind==='roomChoice'){
   const choices=pending.cards.map((card,index)=>{
    const {name,icon}=tileSymbol(card);
    return `<button class="choice-card" data-choice="${index}" ${disabled}>${esc(icon+' '+name)}${card.difficulty?' · Stärke '+card.difficulty:''}</button>`;
   }).join('');
   return `<div class="encounter-panel"><div class="encounter-text">
    <h2>Steinorakel</h2><p>Wähle die Begegnung. Die andere kommt zurück in den Raumstapel.</p>
    <div class="healing-actions">${choices}</div>
   </div></div>`;
  }
  if(pending.kind==='reroll'){
   const {a,b,red,bonus,sum}=pending.combat;
   const tile=g.map[pending.to],target=combatTarget(p,tile.difficulty);
   return `<div class="encounter-panel rune-panel"><div class="encounter-text">
    <h2>Zweite Chance</h2>
    ${combatPortraits(p,tileSymbol(tile))}
    <div class="dice-row">${diceFace(a)}${diceFace(b)}${red?diceFace(red,true):''} <span class="dice-math">+${bonus} = <b>${sum}</b> · Sieg ab ${target}</span></div>
    <p>Du kannst beide weißen Würfel einmal neu werfen. Der neue Wurf zählt.</p>
    <div class="healing-actions">
     <button id="keepRoll" class="primary" ${disabled}>Wurf behalten</button>
     <button id="rerollDice" ${disabled}>Beide weißen Würfel neu werfen</button>
    </div>
   </div></div>`;
  }
  if(pending.kind==='combat'){
   const c=pending.combat,t=g.map[pending.to];
   const need=combatTarget(p,t.difficulty)-c.sum,power=runePower(p),potions=combatPotionCount(p);
   return `<div class="encounter-panel rune-panel"><div class="encounter-text">
    <h2>Kampfwert erhöhen?</h2>
    ${combatPortraits(p,tileSymbol(t))}
    <div class="dice-row">${diceFace(c.a)}${diceFace(c.b)}${c.red?diceFace(c.red,true):''} <span class="dice-math">+${c.bonus} = <b>${c.sum}</b> gegen ${t.difficulty}</span></div>
    ${flipNotice(c)}
    <p>Für einen Sieg fehlen ${need} ${need===1?'Punkt':'Punkte'}. Du hast ${p.runes} Runen${potions?' und '+potions+' Heiltränke':''}.</p>
    <div class="healing-actions">
     ${p.runes?`<button class="primary" id="useRune" ${disabled}>✦ Rune einsetzen (+${power})</button>`:''}
     ${potions?`<button class="primary" id="combatPotion" ${disabled}>🧪 Heiltrank einsetzen (+1)</button>`:''}
     <button id="finishCombat" ${disabled}>Ergebnis akzeptieren</button>
    </div>
   </div></div>`;
  }
  const tile=g.map[pending.to],boss=tile.item==='boss',opponent=tileSymbol(tile);
  const loot=boss?null:monsterLoot(tile,g.players.length);
  return `<div class="encounter-panel encounter-reveal ${boss?'dragon-encounter':''}"><div class="encounter-text">
   ${combatPortraits(p,opponent)}
   <div class="encounter-strength">⚔ Kampfwert <strong>${tile.difficulty}</strong></div>
   <p>${boss?'Besiege den Drachen und erhalte die Rubintruhe im Wert von 1,5 normalen Truhen.':'Besiege das Monster, um seine feste Beute zu erhalten.'}</p>
   ${loot?`<div class="loot-odds"><span>${esc(loot.icon+' '+loot.name+(loot.bonus?' +'+loot.bonus:''))}</span></div>`:''}
   <button class="primary" id="resolveEncounter" ${disabled}>Kampf würfeln · Zug endet</button>
  </div></div>`;
 }
 function flipNotice(c){return c?.flip?'<div class="notice">🔄 Schicksalswende: Würfel '+c.flip.die+' von '+c.flip.from+' auf '+c.flip.to+' gedreht.</div>':''}
 function eventPanel(g,animate){let e=g.event;
  let actor=g.players[e.actor],h=hero(actor),title=e.emergencyExit?'Notausgang freigelegt':e.rescueAdvice?'Stillstand erkannt – Drache vertreiben':e.chestPicked?'Schatztruhe mit Dietrich geöffnet':e.chestOpened?'Schatztruhe geöffnet':e.chestLocked?'Verschlossene Truhe – kein Schlüssel':e.loot?.kind==='weapon'&&!e.combat?'Waffenbeute aufgenommen':e.action==='pickup'&&!e.loot?'Abgelegte Waffen entdeckt':e.stoneRest?'🪨 Steinruhe – vollständig geheilt':e.healed?'♥ Geheilt – Zug beendet':e.action==='heal'?'Heilbrunnen erreicht':e.action==='choice'?'👁️ Vorahnung – wähle ein Plättchen':e.drink?'Heiltrank getrunken':e.scrollUsed?'Schriftrolle eingesetzt':e.teleport?'Portal benutzt':e.combat?(e.combat.waiting?'Kampfwert erhöhen?':e.combat.tieWin?'Kampfeswille – Gleichstand gewonnen!':e.combat.win?'Kampf gewonnen!':e.combat.tie?'Gleichstand – kein LP verloren':e.fainted?'Ohnmächtig':e.lastStand?'Letzter Atem – wiederbelebt':'Kampf verloren!'):e.encounterDraw?'Begegnung aufgedeckt':e.reveal?'Neues Plättchen: '+TYPES[e.reveal].name:e.action==='end'?'Zug beendet':'Bewegung',item=e.item&&e.item!=='empty'?ITEMS[e.item]:null,delta=[];
  if(e.after){for(let [key,icon,label] of [['hp','❤️','LP'],['keys','🗝️','Schlüssel'],['weapon','⚔️','Waffenbonus'],['armor','🛡️','Rüstung'],['score','💎','Truhenwert']]){let d=e.after[key]-e.before[key];if(d)delta.push('<span class="effect '+(d<0?'negative':'positive')+'">'+icon+' '+(d>0?'+':'')+d+' '+label+'</span>')}}
  let turnEnded=g.turn!==e.actor&&!g.over;let detail=e.emergencyExit?.message||(e.lastStand&&e.messages.find(m=>m.includes('Letzter Atem')))||e.messages.find(m=>m.includes('besiegt')||m.includes('verliert den Kampf'))||e.messages[0]|| (e.action==='end'?'Der nächste Held ist an der Reihe.':e.action==='choice'?'Zwei zufällig gezogene Karten stehen zur Auswahl.': 'Der Held bewegt sich entlang des Gangs.');
  return '<div class="event-panel '+(e.combat?(e.combat.win?'victory':e.combat.tie?'tie-result':'defeat'):'')+(animate?' event-new':'')+'" role="status"><div class="event-icon" style="color:'+h.color+'">'+(e.combat?(e.combat.win?'⚔️':e.combat.tie?'⚖️':'💥'):item?item.icon:e.reveal?'✦':h.icon)+'</div><div class="event-body"><div class="event-actor" style="color:'+h.color+'">'+esc(e.name)+'</div><strong>'+title+'</strong>'+(item&&!e.combat?'<div class="muted">'+item.icon+' '+item.name+'</div>':'')+(e.combat?combatPortraits(actor,e.combat.opponent)+'<div class="dice-row '+(animate?'dice-roll':'')+'">'+diceFace(e.combat.a)+' '+diceFace(e.combat.b)+(e.combat.red?diceFace(e.combat.red,true):'')+' <span class="dice-math">+'+e.combat.bonus+' = <b>'+e.combat.sum+'</b> <span>gegen '+e.combat.target+'</span></span></div>'+flipNotice(e.combat):'')+'<div class="notice">'+esc(detail)+'</div>'+(e.experience?'<div class="effect positive">+'+e.experience+' EP'+(e.levelUp?' · Level '+e.levelUp:'')+'</div>':'')+(e.dragonMove?'<div class="dragon-retreat-notice">🐲 '+(e.dragonMove.moved?'Der Drache ist in einen anderen Raum geflohen.':'Kein freier Raum – der Drache bleibt hier.')+' Das Spiel geht weiter.</div>':'')+(turnEnded?'<div class="turn-end-notice">Zug beendet · '+esc(g.players[g.turn].name)+' ist jetzt am Zug.</div>':'')+(e.loot?'<div class="loot-result"><span>'+e.loot.icon+'</span><div><strong>Beute: '+(e.loot.amount===2?'2 × ':'')+e.loot.name+(e.loot.bonus?' +'+e.loot.bonus:'')+'</strong><div class="muted">'+(e.loot.kind==='key'?'Öffnet eine Schatztruhe':e.loot.kind==='potion'?'Im Inventar · +1 LP':e.loot.kind==='rune'?'Im Inventar · +'+runePower(actor)+' im Kampf':e.loot.kind==='scroll'?'Im Inventar · Teleportation':e.loot.equipped?'Ausgerüstet':'Liegt als Beute im Raum')+(e.loot.dropped&&e.loot.equipped?' · '+e.loot.dropped.name+' (+'+e.loot.dropped.bonus+') abgelegt':'')+'</div></div></div>':'')+(delta.length?'<div class="effects">'+delta.join('')+'</div>':'')+'</div></div>'
 }
 function center(pos=game.players[game.turn].pos){if(typeof pos!=='string')pos=game.players[game.turn].pos;let v=$('viewport');let t=v?.querySelector('[data-cell="'+pos+'"]');if(t){v.scrollLeft=t.offsetLeft+t.offsetWidth/2-v.clientWidth/2;v.scrollTop=t.offsetTop+t.offsetHeight/2-v.clientHeight/2}}
 function doAction(action){
  const wasPlacing=game.pending?.kind==='placement';
  const previousTurn=game.turn;
  if(!step(game,action,random))return;
  choosingScrollTarget=false;
  if(game.turn!==previousTurn)nextTurnAt=performance.now()+TURN_PAUSE_MS;
  focusPlacement=!wasPlacing&&game.pending?.kind==='placement';
  draw();
 }
 function restartExpedition(){
  if(!game.over&&!confirm('Laufende Expedition beenden?'))return;
  clearTimeout(timer);
  game=null;
  $('game').classList.remove('world-scene-active');
  $('game').replaceChildren();
  onRunning(false);
 }
 function victoryScene(winnerText,score){
  const slayer=game.players[game.dragonSlayer],{combat,experience,levelUp}=game.event;
  return `<div class="victory-content">
   <h2 id="victoryTitle">Spielende</h2>
   <p id="victoryStory">${esc(slayer.name)} hat den Drachen besiegt und erhält die Rubintruhe (+1,5).</p>
   ${combatPortraits(slayer,combat.opponent)}
   <div class="dice-row" id="victoryRoll">${diceFace(combat.a)}${diceFace(combat.b)}${combat.red?diceFace(combat.red,true):''}
    <span class="dice-math">+${combat.bonus} = <b>${combat.sum}</b> <span>gegen ${combat.target}</span></span>
   </div>
   ${experience?`<div class="effect positive">+${experience} EP${levelUp?' · Level '+levelUp:''}</div>`:''}
   <strong id="victoryWinner">${esc(winnerText)}</strong>
   <p id="victoryScore">Höchster Truhenwert ${score.toLocaleString('de-DE')} · Runde ${game.round}</p>
   <div class="victory-actions">
    <button id="continueScene">Zum Spielfeld</button>
    <button id="restart" class="primary">Neue Expedition</button>
   </div>
  </div>`;
 }
 function botToggle(){
  return '<button id="toggleAuto">'+(auto?'Bots pausieren':'Bots fortsetzen')+'</button>';
 }
 function botControls(){
  return botToggle()+'<button class="primary" id="nextBot">Bot-Aktion</button>';
 }
 function showWorldScene(scene,phase,content,botTurn){
  const entering=scene.hidden||scene.dataset.phase!==phase;
  const previousFocus=document.activeElement?.id;
  $('turnActions')?.replaceChildren();
  $('turnDetails')?.replaceChildren();
  $('game').classList.add('world-scene-active');
  scene.dataset.phase=phase;
  scene.hidden=false;
  scene.innerHTML=content;
  if($('continueScene'))$('continueScene').onclick=()=>{
   dismissedEvent=game.event.id;
   draw();
  };
  if($('restart'))$('restart').onclick=restartExpedition;
  bindActionControls();
  if(entering&&!root.hidden)scene.focus();
  else if(previousFocus)$(previousFocus)?.focus({preventScroll:true});
  if(phase==='result'&&auto&&botTurn&&game.players[game.event.actor].bot){
   timer=setTimeout(()=>$('continueScene')?.click(),botDelay());
  }
 }
 function draw(force=false){clearTimeout(timer);let animate=!!game.event&&game.event.id!==lastAnimation;if(animate)lastAnimation=game.event.id;let p=game.players[game.turn],h=hero(p),max=Math.max(...game.players.map(x=>x.score)),winners=game.players.filter(x=>x.score===max),turnKey=game.round+':'+game.turn+':'+p.pos,old=$('viewport'),actorChanged=lastTurn.split(':')[1]!==String(game.turn),previousTile=old?.querySelector('[data-cell="'+(lastTurn.split(':').slice(2).join(':')||p.pos)+'"]'),anchor=previousTile?[previousTile.offsetLeft-old.scrollLeft,previousTile.offsetTop-old.scrollTop]:null,scroll=old?[old.scrollLeft,old.scrollTop]:null;
  const victory=game.over&&game.endReason==='dragon';
  const winnerText=winners.length===1?winners[0].name+' gewinnt':winners.map(p=>p.name).join(' & ')+' teilen sich den Sieg';
  const placing=game.pending?.kind==='placement';
  const encounter=placing?'':encounterPanel(game),event=game.event;
  const notable=event&&(event.combat||event.emergencyExit||event.rescueAdvice||event.loot||event.chestOpened||event.chestLocked||event.healed||event.drink||event.teleport||event.encounterDraw||event.dragonMove);
  const showResult=!game.pending&&!victory&&notable&&event.id!==dismissedEvent;
  const showVictory=victory&&event.id!==dismissedEvent;
  const gameRoot=$('game');
  const scene=$('worldScene');
  const returning=!!scene&&!scene.hidden;
  if(scene){scene.hidden=true;scene.replaceChildren()}
  gameRoot.classList.remove('world-scene-active');
  let html=
  '<div class="board-layout"><div class="panel map-panel"><div id="turnSummary" class="turn-head"><h2>'+(game.over?(game.endReason!=='dragon'?'Partie ohne bestätigten Drachensieg':'🏆 '+esc(winnerText)):p.respawn?esc(p.name)+' wählt den Wiedereinstieg':h.icon+' '+esc(p.name)+' ist am Zug')+'</h2><span class="muted">Runde '+game.round+' · Level '+levelOf(p)+' · '+p.experience+' EP · '+Object.keys(game.map).length+' Plättchen</span></div><div id="turnEnergy" class="turn-head stable-energy"><div class="turn-meter">Ausdauer '+Array.from({length:p.maxEnergy||4},(_,i)=>'<b class="'+(i>=p.energy?'off':'')+'">⚡</b>').join('')+'</div></div>'+'<div id="mapTools" class="map-tools"><button id="center" title="Aktiven Helden zentrieren">Zentrieren</button>'+'<button id="findDragon" '+(!game.over&&Object.values(game.map).some(t=>t.item==='boss')?'':'disabled')+'>🐲 Drache</button>'+'<button id="minus" '+(zoom<=.6?'disabled':'')+'>−</button><button id="plus" '+(zoom>=1.4?'disabled':'')+'>+</button><span class="muted">'+Math.round(zoom*100)+' %</span></div><div class="map-stage"><div id="viewport" class="map-viewport" tabindex="-1">'+tileMap(game,animate)+'</div><section id="worldScene" class="world-scene" aria-label="Spielszene" tabindex="-1" hidden></section></div><div class="map-legend"><button class="legend-info" data-map-legend title="Helle Fläche: Gang · Gold: begehbar · ⛲ Heilquelle · 🌀 Portal · ⚔ Abgelegte Waffen · ? unerforscht">ⓘ Kartenlegende</button></div><div id="turnActions" class="actionbar"><button id="restart">Neue Expedition</button>'+(game.over?(victory?'<button class="primary" id="showVictory">Spielende</button>':''):p.bot?botControls():p.respawn?'<button class="primary" data-move="'+respawnAction('0,0')+'">⛺ Im Startlager erwachen</button>':'<button class="primary" id="end" '+(game.pending?'disabled':'')+'>Zug beenden</button>')+'</div><div id="turnDetails">'+turnObjects(game)+(p.respawn&&!p.bot?'<p role="status">Wähle einen blau markierten Heilbrunnen oder das Startlager. Du erwachst mit vollen Lebenspunkten. Das verbraucht alle Ausdauer und beendet deinen Zug.</p>':'')+(!game.pending?encounter:'')+'</div></div><div id="teamPanel" class="panel"><div class="team-heading"><h2>Expeditionsteam</h2><button data-game-log title="Spielverlauf anzeigen">☷ Verlauf</button></div><div class="scores">'+game.players.map(compactPlayer).join('')+'</div></div></div>';
  if(!old){gameRoot.insertAdjacentHTML('beforeend',html)}else{
   const fresh=document.createElement('template');fresh.innerHTML=html;
   for(const id of ['turnSummary','turnEnergy','mapTools','viewport','worldScene','turnActions','turnDetails','teamPanel']){let next=fresh.content.querySelector('#'+id);$(id).replaceChildren(...next.childNodes)}
  }
  const mountedScene=$('worldScene');
  if(showVictory){
   showWorldScene(mountedScene,'victory',victoryScene(winnerText,max),p.bot);
   return;
  }
  if(game.pending&&!placing){
   const actions=`<div class="world-actions">${turnObjects(game)}${p.bot?`<div class="actionbar">${botControls()}</div>`:''}</div>`;
   showWorldScene(mountedScene,game.pending.kind,encounter+actions,p.bot);
   return;
  }
  if(showResult){
   const actions=`<div class="world-actions">
    <button class="primary" id="continueScene">Zum Spielfeld</button>
    ${p.bot?botToggle():''}
   </div>`;
   showWorldScene(mountedScene,'result',eventPanel(game,animate)+actions,p.bot);
   return;
  }
  let v=$('viewport');
  if(placing)center(game.pending.to);
  else if(force||returning||!old||actorChanged)center();else if(scroll){
   let anchorTile=v.querySelector('[data-cell="'+lastTurn.split(':').slice(2).join(':')+'"]');
   v.scrollLeft=anchor&&anchorTile?anchorTile.offsetLeft-anchor[0]:scroll[0];v.scrollTop=anchor&&anchorTile?anchorTile.offsetTop-anchor[1]:scroll[1];
   let t=v.querySelector('[data-cell="'+p.pos+'"]');if(t&&(t.offsetLeft<v.scrollLeft+8||t.offsetTop<v.scrollTop+8||t.offsetLeft+t.offsetWidth>v.scrollLeft+v.clientWidth-8||t.offsetTop+t.offsetHeight>v.scrollTop+v.clientHeight-8))center();
  }lastTurn=turnKey;
  if(returning)v.focus({preventScroll:true});
  if(placing){
   for(const action of ['rotateLeft','rotateRight','place']){
    $(action).onclick=()=>{
     doAction(action);
     if(action!=='place')$(action).focus({preventScroll:true});
    };
   }
   if(focusPlacement){
    $('rotateRight').disabled ? $('place').focus({preventScroll:true}) : $('rotateRight').focus({preventScroll:true});
   }
   focusPlacement=false;
  }
  $('center').onclick=()=>center();if($('findDragon'))$('findDragon').onclick=()=>center(Object.keys(game.map).find(k=>game.map[k].item==='boss'));$('minus').onclick=()=>{zoom=Math.max(.6,zoom-.2);draw(true)};$('plus').onclick=()=>{zoom=Math.min(1.4,zoom+.2);draw(true)};
  $('restart').onclick=restartExpedition;
  if(victory)$('showVictory').onclick=()=>{dismissedEvent=0;draw()};
  bindActionControls();
 }
 function bindActionControls(){
  if($('chooseScroll'))$('chooseScroll').onclick=()=>{
   if(!scrollDestinations(game).length)return;
   choosingScrollTarget=true;
   draw();
   root.querySelector('[data-move^="scroll:"]')?.focus({preventScroll:true});
   $('viewport').scrollIntoView({block:'nearest'});
  };
  if($('cancelScroll'))$('cancelScroll').onclick=()=>{
   choosingScrollTarget=false;
   draw();
   $('chooseScroll')?.focus({preventScroll:true});
  };
  root.querySelectorAll('[data-choice]:not(:disabled)').forEach(b=>b.onclick=()=>doAction(+b.dataset.choice));
  if($('stoneRest'))$('stoneRest').onclick=()=>doAction('stoneRest');
  if($('healFountain'))$('healFountain').onclick=()=>doAction('heal');if($('continueFountain'))$('continueFountain').onclick=()=>doAction('continue');
  if($('keepRoll'))$('keepRoll').onclick=()=>doAction('keepRoll');
 if($('rerollDice'))$('rerollDice').onclick=()=>doAction('reroll');
 if($('combatPotion'))$('combatPotion').onclick=()=>doAction('combatPotion');
 if($('drinkPotion'))$('drinkPotion').onclick=()=>doAction('drink');if($('takeObject'))$('takeObject').onclick=()=>doAction('takeObject');if($('useRune'))$('useRune').onclick=()=>doAction('rune');if($('finishCombat'))$('finishCombat').onclick=()=>doAction('finishCombat');root.querySelectorAll('[data-portal]:not(:disabled)').forEach(b=>b.onclick=()=>doAction(b.dataset.portal));
  if($('pickupWeapon'))$('pickupWeapon').onclick=()=>doAction('pickup');if($('continuePickup'))$('continuePickup').onclick=()=>doAction('continue');
  if($('end'))$('end').onclick=()=>doAction('end');if($('resolveEncounter'))$('resolveEncounter').onclick=()=>doAction('resolve');
  const speedControl = $('botSpeed');
  if (speedControl) speedControl.onchange = () => {
   botSpeed = Number(speedControl.value);
   scheduleBot();
  };
  if ($('toggleAuto')) $('toggleAuto').onclick = () => { auto = !auto; draw(); };
  if ($('nextBot')) {
   $('nextBot').onclick = botStep;
   scheduleBot();
  }
 }
 return {
  start(slots) {
   game=createGame(slots);
   game.visual=true;
   random=rng(game.seed^0xBA42);
   auto=true;
   choosingScrollTarget=false;
   nextTurnAt=0;
   zoom=1;
   lastTurn='';
   lastAnimation=0;
   dismissedEvent=0;
   onRunning(true);
   $('game').hidden=false;
   draw(true);
   window.scrollTo(0,0);
  },
  show() { if(game)draw(true); },
  destroy() { clearTimeout(timer); }
 };
}
