import {skillButton,mountSkillDialog} from './skill-dialog.js?v=26';
import {mountDiceSimulation} from './dice.js';
import {directionLabels,tileSymbol,tileDetails} from './tile-info.js';
import {HEROES,SKILLS,MONSTERS,monster,TYPES,ITEMS,MAX_HP,MAX_OBJECTS,roomCounts,objectCount,dragonChance,WEAPONS,bestGroundWeapon,hero,skill,has,PLAYER_COUNTS,lootCounts,monsterLoot,combatTarget,createGame,fixedSlots,near,opposite,tileGeometry,EDGES,moves,step,botAction,rng} from './engine.js?v=26';
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seedRandom=()=>Math.floor(Math.random()*4294967296);
let slots=fixedSlots(HEROES.slice(0,4).map((h,i)=>({name:h.name,hero:h.id,bot:i!==0}))),game=null,random=null,timer=null,auto=true,lastTurn='',zoom=1,lastAnimation=0, dismissedEvent=0, toastTimer=null;
const showDice=mountDiceSimulation($('dice'),diceFace);
const tabs=document.querySelectorAll('nav button[data-tab]');
tabs.forEach(button=>button.onclick=()=>{
 for(const tab of tabs){
  tab.classList.toggle('active',tab===button);
  $(tab.dataset.tab).hidden=tab!==button;
 }
 if(button.dataset.tab==='dice')showDice();
 if(button.dataset.tab==='play'&&game)draw(true);
});
const opt=(values,current)=>values.map(([value,name])=>'<option value="'+value+'" '+(String(value)===String(current)?'selected':'')+'>'+name+'</option>').join('');
const chips=p=>'<div class="skill-chips">'+p.skills.map(skillButton).join('')+'</div>';
function botStep(){if(game&&!game.over&&game.players[game.turn].bot&&!skillDialog.open&&!gameInfoDialog.open)doAction(botAction(game,random))}
function scheduleBot(){
 clearTimeout(timer);
 if(game&&!game.over&&game.players[game.turn].bot&&auto&&!skillDialog.open&&!gameInfoDialog.open)timer=setTimeout(botStep,game.pending?.kind==='pickup'?1300:game.pending?.kind==='encounter'?1800:game.pending?.kind==='combat'?1200:game.event?.dragonMove?2500:game.event?.combat?1500:game.event?.reveal?1050:650);
}
const skillDialog=mountSkillDialog({onOpen:()=>clearTimeout(timer),onClose:scheduleBot});
const gameInfoDialog=document.createElement('dialog');gameInfoDialog.className='skill-dialog';gameInfoDialog.setAttribute('aria-labelledby','gameInfoTitle');document.body.append(gameInfoDialog);
function openGameInfo(title,content){gameInfoDialog.innerHTML='<div class="skill-dialog-content"><div class="skill-dialog-head"><div><h2 id="gameInfoTitle">'+esc(title)+'</h2></div><button class="skill-dialog-x" aria-label="Schließen" data-close-info>×</button></div>'+content+'<button class="primary skill-dialog-done" data-close-info>Schließen</button></div>';clearTimeout(timer);gameInfoDialog.showModal()}
gameInfoDialog.addEventListener('close',scheduleBot);gameInfoDialog.addEventListener('click',e=>{if(e.target.closest('[data-close-info]')||e.target===gameInfoDialog)gameInfoDialog.close()});
const weaponDescription=x=>[0,1].map(i=>x.weapons[i]?WEAPONS[x.weapons[i]].name+' (+'+x.weapons[i]+')':'Freier Waffenplatz').join(' · ');
function playerDetails(x){return '<div class="player-info-art portrait hero-'+x.hero+'" role="img" aria-label="'+esc(x.name)+'"></div><p>'+ (x.bot?'Bot':'Mensch')+(x.respawn?' · erwacht im Lager':'')+'</p><div class="player-info-grid"><span>❤️ Lebenspunkte</span><strong>'+x.hp+'/'+MAX_HP+'</strong><span>🧰 Truhenwert</span><strong>'+x.score.toLocaleString('de-DE')+(x.ruby?' · Rubintruhe':'')+'</strong><span>🗝️ Schlüssel</span><strong>'+x.keys+'</strong><span>⚔ Waffen</span><strong>'+esc(weaponDescription(x))+' · Gesamt +'+x.weapon+'</strong><span>🧪 Heiltränke</span><strong>'+x.potions+'</strong><span>✦ Runen</span><strong>'+x.runes+'</strong><span>Inventar</span><strong>'+objectCount(x)+'/'+MAX_OBJECTS+'</strong></div><h3>Fähigkeiten</h3>'+chips(x)}
const compactSkill=id=>{let s=skill(id);return '<button class="skill-chip skill-info quick-skill" data-skill-info="'+esc(id)+'" aria-haspopup="dialog" title="'+esc(s.name+': '+s.desc)+'" aria-label="'+esc(s.name+' – Erklärung öffnen')+'">'+esc(s.icon)+'</button>'};
function compactPlayer(x){let a=hero(x),active=!game.over&&x.id===game.turn;return '<article class="score compact-player '+(active?'current':'')+'" style="--hero-color:'+a.color+'"><button class="portrait hero-'+x.hero+' compact-avatar" data-player-info="'+x.id+'" title="'+esc(x.name+' – Heldendetails')+'" aria-label="'+esc(x.name+' – Heldendetails öffnen')+'"></button><div class="compact-player-main"><div class="compact-name"><button class="player-name" data-player-info="'+x.id+'" style="color:'+a.color+'" title="'+esc(x.name+' · '+(x.bot?'Bot':'Mensch')+(x.respawn?' · erwacht im Lager':''))+'">'+(x.id+1)+'. '+esc(x.name)+'</button><span class="player-kind" title="'+(x.bot?'Bot':'Mensch')+'">'+(x.bot?'🤖':'👤')+'</span><span class="compact-score" title="Truhenwert'+(x.ruby?' · enthält Rubintruhe (1,5)':'')+'">'+(x.ruby?'♦':'🧰')+' '+x.score.toLocaleString('de-DE')+'</span></div><div class="compact-hp-skills"><span class="hp" title="'+x.hp+' von '+MAX_HP+' Lebenspunkten" aria-label="'+x.hp+' Lebenspunkte">'+('♥'.repeat(Math.max(0,x.hp)))+'<span style="opacity:.25">'+('♥'.repeat(MAX_HP-Math.max(0,x.hp)))+'</span></span><div class="quick-skills">'+x.skills.map(compactSkill).join('')+'</div></div><button class="compact-inventory" data-player-info="'+x.id+'" title="'+esc('Schlüssel: '+x.keys+' | Waffen: '+weaponDescription(x)+' | Heiltränke: '+x.potions+' | Runen: '+x.runes+' | Objekte: '+objectCount(x)+'/'+MAX_OBJECTS)+'" aria-label="Inventar von '+esc(x.name)+' öffnen"><span>🗝️ '+x.keys+'</span><span>⚔ +'+x.weapon+'</span><span>🧪 '+x.potions+'</span><span>✦ '+x.runes+'</span></button></div></article>'}
document.addEventListener('click',e=>{let b=e.target.closest('[data-player-info],[data-game-log],[data-map-legend]');if(!b||!game)return;if(b.hasAttribute('data-player-info')){let x=game.players[+b.dataset.playerInfo];openGameInfo(x.name,playerDetails(x))}else if(b.hasAttribute('data-game-log'))openGameInfo('Spielverlauf','<ul class="log expanded-log">'+game.log.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>');else openGameInfo('Kartenlegende','<ul class="map-help"><li>Tippe auf ein Symbol oder ein Heldenporträt, um den Inhalt des Felds anzusehen.</li><li>Tippe neben das Symbol auf ein goldenes Feld, um direkt dorthin zu ziehen.</li><li>Helle Gänge: offene Verbindungen</li><li>Gold: erreichbare Nachbarn</li><li>⛲ Heilquelle</li><li>🌀 Portal</li><li>⚔ Abgelegte Waffen</li><li>? Unerforscht</li></ul>')});

function setup(){ const loot=lootCounts(slots.length),rooms=roomCounts(slots.length);
 $('setup').innerHTML='<div class="panel"><div class="setup-head"><label class="setup-count">Spielerzahl <select id="count">'+opt(PLAYER_COUNTS.map(x=>[x,x+' Plätze']),slots.length)+'</select></label><button class="primary" id="startGame">Expedition starten</button></div><div class="deck-row"><span>🧪 '+rooms.potion+' Heiltränke</span><span>✦ '+rooms.rune+' Runen</span><span>🧰 '+rooms.chest+' Schatztruhen</span><span>🗝️ '+loot.key+' Schlüssel</span><span>🗡️ '+loot.dagger+' Dolche</span><span>⚔️ '+loot.sword+' Schwerter</span><span>🪓 '+loot.axe+' Äxte</span></div><div class="slots setup-slots">'+slots.map((p,i)=>{let h=hero(p);return '<div class="slot legendary-slot" style="--hero-color:'+h.color+'"><div class="hero-art portrait hero-'+h.id+'" role="img" aria-label="Porträt von '+h.name+'"><div class="hero-art-label"><span>'+h.icon+'</span><strong>'+h.name+'</strong></div></div><div class="setup-skills">'+p.skills.map(compactSkill).join('')+'</div><label><span>Held</span><select aria-label="Held für Platz '+(i+1)+'" data-hero="'+i+'">'+opt(HEROES.filter(z=>z.id===p.hero||!slots.some(q=>q.hero===z.id)).map(z=>[z.id,z.name]),p.hero)+'</select></label><label><span>Steuerung</span><select aria-label="Steuerung für '+h.name+'" data-bot="'+i+'">'+opt([[0,'Mensch'],[1,'Bot']],p.bot?1:0)+'</select></label></div>'}).join('')+'</div><div class="setup-actions"><div class="muted">10 Helden mit je 2 festen Fähigkeiten · <a href="anleitung.html#helden" class="inline-link">Alle Helden ansehen</a></div></div></div>';
 $('count').onchange=e=>{let n=+e.target.value;while(slots.length<n){let h=HEROES.find(h=>!slots.some(p=>p.hero===h.id));slots.push({name:h.name,hero:h.id,bot:true})}slots.length=n;slots=fixedSlots(slots);setup()};

 document.querySelectorAll('[data-bot]').forEach(x=>x.onchange=()=>{slots[+x.dataset.bot].bot=x.value==='1'});
 document.querySelectorAll('[data-hero]').forEach(x=>x.onchange=()=>{let p=slots[+x.dataset.hero];p.hero=x.value;p.name=hero(p).name;slots=fixedSlots(slots);setup()});
 $('startGame').onclick=()=>{game=createGame(slots);game.visual=true;random=rng(game.seed^0xBA42);auto=true;zoom=1;lastTurn='';lastAnimation=0;dismissedEvent=0;clearTimeout(toastTimer);$('setup').hidden=true;$('game').hidden=false;draw(true);window.scrollTo(0,0)};
}
function playerMoves(g){
 const player=g.players[g.turn];
 return g.over||player.bot||g.pending||player.energy<=0 ? [] : moves(g);
}
function openTileInfo(pos){
 const {name,icon,art,description,facts}=tileDetails(game,pos);
 const move=playerMoves(game).find(m=>m.to===pos);
 const image=art==='fountain'?'fountain-art':art?'encounter-art encounter-'+art:'';
 const action=move?.unknown?'Feld erkunden':move?.portal?'Hierher teleportieren':'Hierher ziehen';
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
 if(info)openTileInfo(info.dataset.tileInfo);
 const move=event.target.closest('[data-move]');
 if(move)doAction(move.dataset.move);
});
function tileMap(g,animate){
 const preview=g.pending?.kind==='placement'?g.pending:null;
 const map=preview?{...g.map,[preview.to]:preview.tile}:g.map;
 const moreTiles=g.tilePool.length>(preview?1:0);
 const p=g.players[g.turn],valid=new Set(playerMoves(g).map(m=>m.to)),all=new Set(Object.keys(map));
 if(moreTiles)for(const [pos,t] of Object.entries(map))for(const d of t.doors)all.add(near(pos,d));
 const geoms=[...all].map(pos=>({pos,...tileGeometry(pos)})),minX=Math.min(...geoms.map(t=>t.x)),maxX=Math.max(...geoms.map(t=>t.x+2)),minY=Math.min(...geoms.map(t=>t.y)),maxY=Math.max(...geoms.map(t=>t.y+4)),radius=57*zoom,ux=Math.sqrt(3)/2*radius,uy=radius/2,tileW=2*ux,tileH=4*uy,pad=30;
 const w=(maxX-minX)*ux+2*pad,h=(maxY-minY)*uy+2*pad;
 const loc=(x,y)=>[pad+(x-minX)*ux,pad+(y-minY)*uy];
 function edgeLine(a,b,from,to,cls){let [x,y]=loc(...a),[xx,yy]=loc(...b),dx=xx-x,dy=yy-y;return '<span class="tile-edge '+cls+'" style="left:'+(x+dx*from)+'px;top:'+(y+dy*from)+'px;width:'+(Math.hypot(dx,dy)*(to-from))+'px;transform:rotate('+Math.atan2(dy,dx)+'rad)"></span>'}
 let edges='';for(let t of geoms){let card=map[t.pos];if(!card)continue;for(let d of EDGES){let to=near(t.pos,d),other=map[to];if(other&&t.pos>to)continue;let a=t.points[d],b=t.points[(d+1)%6],open=card.doors.includes(d)&&((!other&&moreTiles)||other?.doors.includes(opposite(t.pos,d)));if(open){edges+=edgeLine(a,b,0,.33,'wall')+edgeLine(a,b,.67,1,'wall')+edgeLine(a,b,.33,.67,other?'door':'frontier')}else edges+=edgeLine(a,b,0,1,'wall')}}
 function corridors(t,card){if(!card)return '';let cx=t.x+1,cy=t.y+2;return card.doors.map(d=>{let a=t.points[d],b=t.points[(d+1)%6],dx=((a[0]+b[0])/2-cx)*ux,dy=((a[1]+b[1])/2-cy)*uy;return '<span class="corridor" style="width:'+(Math.hypot(dx,dy)+2)+'px;height:'+Math.max(13,20*zoom)+'px;transform:translateY(-50%) rotate('+Math.atan2(dy,dx)+'rad)"></span>'}).join('')+'<span class="junction-floor '+(card.type==='room'||card.type==='camp'||card.type==='fountain'?'room-floor':'')+'" style="width:'+((card.type==='room'||card.type==='camp'||card.type==='fountain'?50:23)*zoom)+'px;height:'+((card.type==='room'||card.type==='camp'||card.type==='fountain'?50:23)*zoom)+'px"></span>'}
 let e=g.event;
 const tiles=geoms.map(t=>{
  const pos=t.pos,card=map[pos],reachable=valid.has(pos),[x,y]=loc(t.x,t.y);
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
  if(reachable)classes.push('valid');
  if(pos===p.pos&&!g.over)classes.push('occupied');
  if(animate&&e?.to===pos&&e?.reveal)classes.push('revealed');
  if(e?.dragonMove?.route.includes(pos))classes.push('dragon-trail');
  if(e?.dragonMove?.moved&&e.dragonMove.to===pos)classes.push('dragon-arrival');
  let badge='';
  if(card?.item==='boss'||card?.item==='monster')badge='⚔ '+card.difficulty;
  else if(card?.type==='portal')badge=name;
  else if(card?.groundWeapons?.length)badge='+'+Math.max(...card.groundWeapons)+(card.groundWeapons.length>1?' · ×'+card.groundWeapons.length:'');
  const label=esc(name+(badge&&badge!==name?' · '+badge:''));
  const symbol=card?.type==='portal'||icon==='·'?'':icon;
  const info=symbol||badge?`<button class="inner" data-tile-info="${pos}" aria-haspopup="dialog"
    aria-label="${label} – Feldinfo" title="${label} · Feldinfo öffnen" style="font-size:${26*zoom}px">
    ${symbol}${badge?`<span class="tiny${card.groundWeapons?.length?' ground-label':''}">${esc(badge)}</span>`:''}</button>`:'';
  const move=reachable?`<button class="map-step" data-move="${pos}" aria-label="${card?'Hierher ziehen':'Erkunden'} · ${label}"></button>`:'';
  return `<div class="${classes.join(' ')}" data-cell="${pos}" style="left:${x}px;top:${y}px;width:${tileW}px;height:${tileH}px">
   ${corridors(t,card)}${move}${info}</div>`;
 }).join('');
 let tokens=g.players.map(x=>{let t=tileGeometry(x.pos),[px,py]=loc(t.x+1,t.y+2),peers=g.players.filter(z=>z.pos===x.pos),i=peers.indexOf(x),cols=Math.min(3,peers.length),rows=Math.ceil(peers.length/3),row=Math.floor(i/3),col=i%3,offset=(col-(Math.min(3,peers.length-row*3)-1)/2)*22*zoom,yOffset=(row-(rows-1)/2)*22*zoom,ts=Math.max(22,28*zoom),dx=0,dy=0;if(animate&&e?.actor===x.id&&e.from!==x.pos){let f=tileGeometry(e.from);dx=(f.x-t.x)*ux;dy=(f.y-t.y)*uy}return '<button data-tile-info="'+x.pos+'" aria-haspopup="dialog" aria-label="'+esc(x.name)+' – Feldinfo" class="map-token portrait hero-'+x.hero+' '+(x.id===g.turn&&!g.over?'turn-token':'')+(animate&&e?.actor===x.id&&(dx||dy)?' moving':'')+'" style="left:'+(px+offset-ts/2)+'px;top:'+(py+tileH*.23+yOffset-ts/2)+'px;width:'+ts+'px;height:'+ts+'px;background:'+hero(x).color+';--dx:'+dx+'px;--dy:'+dy+'px" title="'+esc(x.name)+'"><span class="token-number">'+(x.id+1)+'</span></button>'}).join('');
 return '<div class="map-canvas" style="width:'+w+'px;height:'+h+'px">'+tiles+edges+tokens+'</div>'
}
function miniature(t){return '<span class="mini-pent" aria-label="Ausgänge: '+t.doors.map(d=>directionLabels[d]).join(', ')+'">'+t.doors.map(d=>'<i class="mini-gang" style="transform:translateY(-50%) rotate('+(-60+d*60)+'deg)"></i>').join('')+'<i class="mini-middle '+(t.type==='room'?'mini-room':'')+'"></i></span>'}
function turnObjects(g){
 if(g.over)return '';
 let p=g.players[g.turn],t=g.map[p.pos],enabled=!p.bot&&g.pending?.kind!=='placement',portals=t.type==='portal'&&!g.pending?g.portals.filter(pos=>pos!==p.pos):[];
 return '<div class="deck-row"><span title="Verbleibende Dungeonplättchen">🧩 Plättchen <b>'+g.tilePool.length+' / '+g.tileTotal+'</b></span><span title="Noch unerforschte Räume">◆ Räume <b>'+g.roomPool.length+' / '+g.roomTotal+'</b></span><span title="Drachenstatus bzw. Wahrscheinlichkeit beim nächsten Raum">🐲 '+(g.bossPlaced?'Drache entdeckt': 'Nächster Raum: '+(dragonChance(g)*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %')+'</span></div><div class="object-actions"><span class="active-inventory-copy">🧪 '+p.potions+' · ✦ '+p.runes+' · '+objectCount(p)+'/'+MAX_OBJECTS+' Objekte</span>'+(p.potions&&p.hp<MAX_HP?'<button id="drinkPotion" title="Ein Lebenspunkt · Zug geht weiter" '+(enabled?'':'disabled')+'>🧪 Heiltrank trinken (+1 LP)</button>':'')+(!g.pending&&['potion','rune'].includes(t.item)&&objectCount(p)<MAX_OBJECTS?'<button id="takeObject" '+(enabled?'':'disabled')+'>'+ITEMS[t.item].icon+' '+ITEMS[t.item].name+' aufnehmen</button>':'')+'</div>'+(t.type==='portal'&&!g.pending?'<div class="portal-actions"><strong>🌀 Portal '+t.portalNumber+'</strong>'+(portals.length?portals.map(pos=>'<button data-portal="'+pos+'" '+(enabled?'':'disabled')+'>Portal '+g.map[pos].portalNumber+' · 1 ⚡</button>').join(''):'<span class="muted">Entdecke ein weiteres Portal.</span>')+'</div>':'');
}
function encounterPanel(g){
 const pending=g.pending;let p=g.players[g.turn],disabled=p.bot?'disabled':'';
 if(pending?.kind==='placement'){
  const {tile,options,index,incoming,to}=pending;
  const output=tile.doors.filter(d=>{
   if(d===incoming)return false;
   const neighbor=g.map[near(to,d)];
   return neighbor?neighbor.doors.includes(opposite(to,d)):g.tilePool.length>1;
  }).map(d=>directionLabels[d]).join(', ');
  const fixed=options.length===1;
  return `<div class="placement-controls" role="group" aria-label="Plättchen ausrichten">
   <div aria-live="polite"><strong>${TYPES[tile.type].name}</strong> · ${fixed?'Nur eine passende Lage':`Lage ${index+1} von ${options.length}`}
    <span>Rückweg ${directionLabels[incoming]} · ${output?'Weiter nach '+output:'Kein weiterer Ausgang'}</span>
   </div>
   <div class="placement-buttons">
    <button id="rotateLeft" aria-label="Nach links drehen" title="Nach links drehen" ${fixed?'disabled':''}>↶</button>
    <button id="rotateRight" aria-label="Nach rechts drehen" title="Nach rechts drehen" ${fixed?'disabled':''}>↷</button>
    <button class="primary" id="place">Platzieren</button>
   </div>
  </div>`;
 }
 if(!g.over&&(pending?.kind==='heal'||(!pending&&g.map[p.pos]?.type==='fountain'&&p.hp<MAX_HP)))return '<div class="encounter-panel healing-panel"><div class="fountain-art"></div><div class="encounter-text"><div class="eyebrow">HEILBRUNNEN</div><h2>Magisches Wasser</h2><p>Du hast '+p.hp+' / '+MAX_HP+' Lebenspunkte. Stelle alle wieder her und beende deinen Zug.</p><div class="healing-actions"><button class="primary" id="healFountain" title="Alle Lebenspunkte wiederherstellen · Zug endet" '+disabled+'>♥ Auf 5 LP heilen</button>'+(pending?'<button id="continueFountain" '+disabled+'>Weiterziehen</button>':'')+'</div></div></div>';
 let ground=g.map[p.pos]?.groundWeapons||[],best=bestGroundWeapon(p,g.map[p.pos]);
 if(!g.over&&(pending?.kind==='pickup'||(!pending&&ground.length&&g.map[p.pos].item==='empty'))){
  let weakest=p.weapons.length===2?Math.min(...p.weapons):0;
  return '<div class="encounter-panel ground-panel"><div class="ground-art">'+ground.map(w=>'<div class="ground-weapon">'+WEAPONS[w].icon+' <span>+'+w+'</span></div>').join('')+'</div><div class="encounter-text"><div class="eyebrow">ABGELEGTE WAFFEN</div><h2>Beute im Raum</h2><p>'+ground.map(w=>WEAPONS[w].name+' (+'+w+')').join(' · ')+'</p><p>'+(best?(weakest?WEAPONS[weakest].name+' (+'+weakest+') wird hier abgelegt.':'Ein freier Waffenplatz ist verfügbar.')+' Dein Zug endet bei der Aufnahme.':'Deine beiden Waffen sind mindestens gleich stark.')+'</p><div class="healing-actions">'+(best?'<button class="primary" id="pickupWeapon" title="Waffe aufnehmen, schwächere gegebenenfalls ablegen · Zug endet" '+disabled+'>'+WEAPONS[best].icon+' '+WEAPONS[best].name+' aufnehmen</button>':'')+(pending?'<button id="continuePickup" '+disabled+'>Weiterziehen</button>':'')+'</div></div></div>'
 }
 if(!pending)return '';
 if(pending.kind==='vision')return '<div class="choose"><strong>👁️ Vorahnung</strong>'+pending.cards.map((t,i)=>'<button class="choice-card" data-choice="'+i+'" '+disabled+'>'+miniature(t)+TYPES[t.type].name+' ('+t.doors.length+' Wege)</button>').join('')+'</div>';
 if(pending.kind==='combat'){
  let c=pending.combat,t=g.map[pending.to],need=combatTarget(p,t.difficulty)-c.sum;
  return '<div class="encounter-panel rune-panel"><div class="encounter-text"><h2>Runen einsetzen?</h2><div class="dice-row">'+diceFace(c.a)+diceFace(c.b)+' <span class="dice-math">+'+c.bonus+' = <b>'+c.sum+'</b> gegen '+t.difficulty+'</span></div>'+flipNotice(c)+'<p>Für einen Sieg fehlen '+need+' '+(need===1?'Punkt':'Punkte')+'. Du hast '+p.runes+' Runen. Jede verbrauchte Rune gibt +1.</p><div class="healing-actions"><button class="primary" id="useRune" '+disabled+'>✦ Rune einsetzen (+1)</button><button id="finishCombat" '+disabled+'>Ergebnis akzeptieren</button></div></div></div>';
 }
 let t=g.map[pending.to],boss=t.item==='boss',kind=boss?'dragon':monster(t).art,label=boss?'Drache':monster(t).name;
 let action='Kampf würfeln (2W6) · Zug endet';
 return '<div class="encounter-panel encounter-reveal '+(boss?'dragon-encounter':'')+'"><div class="encounter-art encounter-'+kind+'"><span class="encounter-caption">'+label+'</span></div><div class="encounter-text"><div class="eyebrow">'+(boss?'DRACHENKAMPF':'MONSTER')+'</div><h2>'+label+'</h2>'+('<div class="encounter-strength">⚔ Kampfwert <strong>'+t.difficulty+'</strong></div><p>'+(boss?'Besiege den Drachen und erhalte die Rubintruhe im Wert von 1,5 normalen Truhen.':'Besiege das Monster, um seine feste Beute zu erhalten.')+'</p>')+(!boss?'<div class="loot-odds">'+(()=>{let loot=monsterLoot(t,g.players.length);return '<span>'+loot.icon+' '+loot.name+(loot.bonus?' +'+loot.bonus:'')+'</span>'})()+'</div>':'')+'<button class="primary" id="resolveEncounter" '+disabled+'>'+action+'</button></div></div>'
}
function flipNotice(c){return c?.flip?'<div class="notice">🔄 Schicksalswende: Würfel '+c.flip.die+' von '+c.flip.from+' auf '+c.flip.to+' gedreht.</div>':''}
function diceFace(value){let patterns={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};return '<span class="die" aria-label="Würfel '+value+'">'+Array.from({length:9},(_,i)=>'<i class="'+(patterns[value].includes(i)?'pip':'')+'"></i>').join('')+'</span>'}
function eventPanel(g,animate){let e=g.event;if(!e)return '<div class="event-panel initial"><div class="event-icon">⛺</div><div><strong>Startlager</strong><div class="muted">Die hellen Gänge zeigen alle offenen Wege. Gold markiert erreichbare Nachbarn.</div></div></div>';
 let actor=g.players[e.actor],h=hero(actor),title=e.emergencyExit?'Notausgang freigelegt':e.rescueAdvice?'Stillstand erkannt – Drache vertreiben':e.chestOpened?'Schatztruhe geöffnet':e.chestLocked?'Verschlossene Truhe – kein Schlüssel':e.loot?.kind==='weapon'&&!e.combat?'Waffenbeute aufgenommen':e.action==='pickup'&&!e.loot?'Abgelegte Waffen entdeckt':e.healed?'♥ Geheilt – Zug beendet':e.action==='heal'?'Heilbrunnen erreicht':e.action==='choice'?'👁️ Vorahnung – wähle ein Plättchen':e.drink?'Heiltrank getrunken':e.teleport?'Portal benutzt':e.combat?(e.combat.waiting?'Runen einsetzen?':e.combat.tieWin?'Kampfeswille – Gleichstand gewonnen!':e.combat.win?'Kampf gewonnen!':e.combat.tie?'Gleichstand – kein LP verloren':'Kampf verloren!'):e.encounterDraw?'Begegnung aufgedeckt':e.reveal?'Neues Plättchen: '+TYPES[e.reveal].name:e.action==='end'?'Zug beendet':'Bewegung',item=e.item&&e.item!=='empty'?ITEMS[e.item]:null,delta=[];
 if(e.after){for(let [key,icon,label] of [['hp','❤️','LP'],['keys','🗝️','Schlüssel'],['weapon','⚔️','Waffenbonus'],['armor','🛡️','Rüstung'],['score','💎','Truhenwert']]){let d=e.after[key]-e.before[key];if(d)delta.push('<span class="effect '+(d<0?'negative':'positive')+'">'+icon+' '+(d>0?'+':'')+d+' '+label+'</span>')}}
 let turnEnded=g.turn!==e.actor&&!g.over;let detail=e.emergencyExit?.message||e.messages.find(m=>m.includes('besiegt')||m.includes('verliert den Kampf'))||e.messages[0]|| (e.action==='end'?'Der nächste Held ist an der Reihe.':e.action==='choice'?'Zwei zufällig gezogene Karten stehen zur Auswahl.': 'Der Held bewegt sich entlang des Gangs.');
 return '<div class="event-panel '+(e.combat?(e.combat.win?'victory':e.combat.tie?'tie-result':'defeat'):'')+(animate?' event-new':'')+'" role="status"><div class="event-icon" style="color:'+h.color+'">'+(e.combat?(e.combat.win?'⚔️':e.combat.tie?'⚖️':'💥'):item?item.icon:e.reveal?'✦':h.icon)+'</div><div class="event-body"><div class="event-actor" style="color:'+h.color+'">'+esc(e.name)+'</div><strong>'+title+'</strong>'+(item&&!e.combat?'<div class="muted">'+item.icon+' '+item.name+'</div>':'')+(e.combat?'<div class="dice-row '+(animate?'dice-roll':'')+'">'+diceFace(e.combat.a)+' '+diceFace(e.combat.b)+' <span class="dice-math">+'+e.combat.bonus+' = <b>'+e.combat.sum+'</b> <span>gegen '+e.combat.target+'</span></span></div>'+flipNotice(e.combat):'')+'<div class="notice">'+esc(detail)+'</div>'+(e.dragonMove?'<div class="dragon-retreat-notice">🐲 '+(e.dragonMove.moved?'Der Drache ist in einen anderen Raum geflohen.':'Kein freier Raum – der Drache bleibt hier.')+' Das Spiel geht weiter.</div>':'')+(turnEnded?'<div class="turn-end-notice">Zug beendet · '+esc(g.players[g.turn].name)+' ist jetzt am Zug.</div>':'')+(e.loot?'<div class="loot-result"><span>'+e.loot.icon+'</span><div><strong>Beute: '+(e.loot.amount===2?'2 × ':'')+e.loot.name+(e.loot.bonus?' +'+e.loot.bonus:'')+'</strong><div class="muted">'+(e.loot.kind==='key'?'Öffnet eine Schatztruhe':e.loot.kind==='potion'?'Im Inventar · +1 LP':e.loot.kind==='rune'?'Im Inventar · +1 im Kampf':e.loot.equipped?'Ausgerüstet':'Liegt als Beute im Raum')+(e.loot.dropped&&e.loot.equipped?' · '+e.loot.dropped.name+' (+'+e.loot.dropped.bonus+') abgelegt':'')+'</div></div></div>':'')+(delta.length?'<div class="effects">'+delta.join('')+'</div>':'')+'</div></div>'
}
function center(pos=game.players[game.turn].pos){if(typeof pos!=='string')pos=game.players[game.turn].pos;let v=$('viewport');let t=v?.querySelector('[data-cell="'+pos+'"]');if(t){v.scrollLeft=t.offsetLeft+t.offsetWidth/2-v.clientWidth/2;v.scrollTop=t.offsetTop+t.offsetHeight/2-v.clientHeight/2}}
function doAction(a){step(game,a,random);draw()}
const victoryDialog=$('victory');
function restartExpedition(){
 if(!game.over&&!confirm('Laufende Expedition beenden?'))return;
 victoryDialog.close();
 clearTimeout(timer);
 clearTimeout(toastTimer);
 game=null;
 $('game').hidden=true;
 $('setup').hidden=false;
 setup();
}
$('victoryBoard').onclick=()=>victoryDialog.close();
$('victoryRestart').onclick=restartExpedition;

function showVictory(winnerText,score){
 const slayer=game.players[game.dragonSlayer];
 const combat=game.event.combat;
 $('victoryStory').textContent=slayer.name+' hat den Drachen besiegt und erhält die Rubintruhe (+1,5).';
 $('victoryRoll').innerHTML=diceFace(combat.a)+diceFace(combat.b)+
  '<span class="dice-math">+'+combat.bonus+' = <b>'+combat.sum+'</b> <span>gegen '+combat.target+'</span></span>';
 $('victoryWinner').textContent=winnerText;
 $('victoryScore').textContent='Höchster Truhenwert '+score.toLocaleString('de-DE')+' · Runde '+game.round;
 victoryDialog.showModal();
}
function draw(force=false){clearTimeout(timer);let animate=!!game.event&&game.event.id!==lastAnimation;if(animate)lastAnimation=game.event.id;let p=game.players[game.turn],h=hero(p),max=Math.max(...game.players.map(x=>x.score)),winners=game.players.filter(x=>x.score===max),turnKey=game.round+':'+game.turn+':'+p.pos,old=$('viewport'),actorChanged=lastTurn.split(':')[1]!==String(game.turn),previousTile=old?.querySelector('[data-cell="'+(lastTurn.split(':').slice(2).join(':')||p.pos)+'"]'),anchor=previousTile?[previousTile.offsetLeft-old.scrollLeft,previousTile.offsetTop-old.scrollTop]:null,scroll=old?[old.scrollLeft,old.scrollTop]:null;
 const victory=game.over&&game.endReason==='dragon';
 const winnerText=winners.length===1?winners[0].name+' gewinnt':winners.map(p=>p.name).join(' & ')+' teilen sich den Sieg';
 const encounter=encounterPanel(game),event=game.event,notable=event&&(event.emergencyExit||event.rescueAdvice||event.combat||event.loot||event.chestOpened||event.chestLocked||event.healed||event.drink||event.teleport||event.encounterDraw||event.dragonMove),showToast=!game.pending&&!victory&&notable&&event.id!==dismissedEvent;
 const placing=game.pending?.kind==='placement';
 const overlay=placing?encounter:game.pending?'<div class="board-dialog" role="dialog" aria-label="Begegnung">'+encounter+'</div>':showToast?'<div class="board-toast"><button id="dismissEvent" aria-label="Meldung schließen">×</button>'+eventPanel(game,animate)+'</div>':'';
 let html=
 '<div class="board-layout"><div class="panel map-panel"><div id="turnSummary" class="turn-head"><h2>'+(game.over?(game.endReason!=='dragon'?'Partie ohne bestätigten Drachensieg':'🏆 '+esc(winnerText)):h.icon+' '+esc(p.name)+' ist am Zug')+'</h2><span class="muted">Runde '+game.round+' · '+Object.keys(game.map).length+' Plättchen</span></div><div id="turnEnergy" class="turn-head stable-energy"><div class="turn-meter">Ausdauer '+Array.from({length:p.maxEnergy||4},(_,i)=>'<b class="'+(i>=p.energy?'off':'')+'">⚡</b>').join('')+'</div></div>'+'<div id="mapTools" class="map-tools"><button id="center" title="Aktiven Helden zentrieren">Zentrieren</button>'+'<button id="findDragon" '+(!game.over&&Object.values(game.map).some(t=>t.item==='boss')?'':'disabled')+'>🐲 Drache</button>'+'<button id="minus" '+(zoom<=.6?'disabled':'')+'>−</button><button id="plus" '+(zoom>=1.4?'disabled':'')+'>+</button><span class="muted">'+Math.round(zoom*100)+' %</span></div><div class="map-stage"><div id="viewport" class="map-viewport">'+tileMap(game,animate)+'</div><div id="boardOverlay" class="board-overlay">'+overlay+'</div></div><div class="map-legend"><button class="legend-info" data-map-legend title="Helle Fläche: Gang · Gold: begehbar · ⛲ Heilquelle · 🌀 Portal · ⚔ Abgelegte Waffen · ? unerforscht">ⓘ Kartenlegende</button></div><div id="turnActions" class="actionbar"><button id="restart">Neue Expedition</button>'+(game.over?(victory?'<button class="primary" id="showVictory">Spielende</button>':''):p.bot?'<button id="toggleAuto">'+(auto?'Bots pausieren':'Bots fortsetzen')+'</button><button class="primary" id="nextBot">Bot-Aktion</button>':'<button class="primary" id="end" '+(game.pending?'disabled':'')+'>Zug beenden</button>')+'</div><div id="turnDetails">'+turnObjects(game)+(!game.pending?encounter:'')+'</div></div><div id="teamPanel" class="panel"><div class="team-heading"><h2>Expeditionsteam</h2><button data-game-log title="Spielverlauf anzeigen">☷ Verlauf</button></div><div class="scores">'+game.players.map(compactPlayer).join('')+'</div></div></div>';
 if(!old){$('game').innerHTML=html}else{
  const fresh=document.createElement('template');fresh.innerHTML=html;
  for(const id of ['turnSummary','turnEnergy','mapTools','viewport','boardOverlay','turnActions','turnDetails','teamPanel']){let next=fresh.content.querySelector('#'+id);$(id).replaceChildren(...next.childNodes)}
 }
 let v=$('viewport');
 if(placing)center(game.pending.to);
 else if(force||!old||actorChanged)center();else if(scroll){
  let anchorTile=v.querySelector('[data-cell="'+lastTurn.split(':').slice(2).join(':')+'"]');
  v.scrollLeft=anchor&&anchorTile?anchorTile.offsetLeft-anchor[0]:scroll[0];v.scrollTop=anchor&&anchorTile?anchorTile.offsetTop-anchor[1]:scroll[1];
  let t=v.querySelector('[data-cell="'+p.pos+'"]');if(t&&(t.offsetLeft<v.scrollLeft+8||t.offsetTop<v.scrollTop+8||t.offsetLeft+t.offsetWidth>v.scrollLeft+v.clientWidth-8||t.offsetTop+t.offsetHeight>v.scrollTop+v.clientHeight-8))center();
 }lastTurn=turnKey;
 if(animate){clearTimeout(toastTimer);if(showToast){let id=event.id;toastTimer=setTimeout(()=>{if(game?.event?.id===id){dismissedEvent=id;let toast=$('boardOverlay')?.querySelector('.board-toast');toast?.remove()}},4200)}}
 if($('dismissEvent'))$('dismissEvent').onclick=()=>{dismissedEvent=event.id;$('boardOverlay').replaceChildren();clearTimeout(toastTimer)};
 document.querySelectorAll('[data-choice]:not(:disabled)').forEach(b=>b.onclick=()=>doAction(+b.dataset.choice));
 if(placing){
  for(const action of ['rotateLeft','rotateRight','place']){
   $(action).onclick=()=>{
    doAction(action);
    if(action!=='place')$(action).focus({preventScroll:true});
   };
  }
  if(animate)$('boardOverlay').scrollIntoView({block:'nearest'});
 }
 $('center').onclick=()=>center();if($('findDragon'))$('findDragon').onclick=()=>center(Object.keys(game.map).find(k=>game.map[k].item==='boss'));$('minus').onclick=()=>{zoom=Math.max(.6,zoom-.2);draw(true)};$('plus').onclick=()=>{zoom=Math.min(1.4,zoom+.2);draw(true)};
 $('restart').onclick=restartExpedition;
 if(victory){
  $('showVictory').onclick=()=>showVictory(winnerText,max);
  if(!$('play').hidden&&event.id!==dismissedEvent){
   dismissedEvent=event.id;
   showVictory(winnerText,max);
  }
 }
 if($('healFountain'))$('healFountain').onclick=()=>doAction('heal');if($('continueFountain'))$('continueFountain').onclick=()=>doAction('continue');
 if($('drinkPotion'))$('drinkPotion').onclick=()=>doAction('drink');if($('takeObject'))$('takeObject').onclick=()=>doAction('takeObject');if($('useRune'))$('useRune').onclick=()=>doAction('rune');if($('finishCombat'))$('finishCombat').onclick=()=>doAction('finishCombat');document.querySelectorAll('[data-portal]:not(:disabled)').forEach(b=>b.onclick=()=>doAction(b.dataset.portal));
 if($('pickupWeapon'))$('pickupWeapon').onclick=()=>doAction('pickup');if($('continuePickup'))$('continuePickup').onclick=()=>doAction('continue');
 if($('end'))$('end').onclick=()=>doAction('end');if($('resolveEncounter'))$('resolveEncounter').onclick=()=>doAction('resolve');
 if($('nextBot')){$('nextBot').onclick=botStep;$('toggleAuto').onclick=()=>{auto=!auto;draw()};scheduleBot()}
}
setup();

let worker,result=null,tab='heroes',lastRender=0;
const strategies={balanced:'Ausgewogen',careful:'Vorsichtig',bold:'Mutig',random:'Zufällig'};
const fmt=x=>x.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1});
function running(active){$('run').disabled=active;$('cancel').hidden=!active;$('progressBar').hidden=!active}
$('cancel').onclick=()=>{worker?.terminate();running(false);$('simProgress').textContent='Simulation gestoppt. '+(result?.finished||0).toLocaleString('de-DE')+' abgeschlossene Partien; übrige sind keine gewerteten Spiele.';if(result)renderResults()};
$('run').onclick=()=>{let n=+$('runs').value,count=+$('simCount').value,seed=+$('seed').value,strategy=$('strategy').value;if(!Number.isInteger(seed)||seed<0||seed>4294967295){$('simProgress').textContent='Seed muss eine ganze Zahl von 0 bis 4294967295 sein.';return}
 running(true);result=null;tab='heroes';lastRender=0;$('result').innerHTML='<div class="empty"><span>▥</span><h2>Simulation läuft</h2><p>Nur Partien mit besiegtem Drachen werden gewertet.</p></div>';$('progressBar').max=n;$('progressBar').value=0;$('simProgress').textContent='Partien werden simuliert…';worker?.terminate();worker=new Worker('./sim-worker.js?v=26',{type:'module'});
 worker.onmessage=e=>{if(e.data.error){$('simProgress').textContent=e.data.error;running(false);return}
 result={...e.data.result,n,count,seed,strategy};$('progressBar').value=result.finished;$('simProgress').textContent=result.finished.toLocaleString('de-DE')+' / '+n.toLocaleString('de-DE')+' Drachen besiegt · '+result.active+' laufend';
 if(result.done||Date.now()-lastRender>1500){lastRender=Date.now();renderResults()}
 if(result.done){$('simProgress').textContent=n.toLocaleString('de-DE')+' Partien regulär abgeschlossen.';running(false);worker.terminate()}}

 worker.onerror=()=>{$('simProgress').textContent='Simulation fehlgeschlagen. Bitte erneut versuchen.';running(false)};worker.postMessage({n,count,seed,strategy})};
function nameOf(id,group){if(group==='heroes')return HEROES.find(h=>h.id===id).name;return id.split('+').map(x=>skill(x).name).join(' + ')}
function renderResults(){let {n,count,seed,strategy,finished,unfinished,avgRounds}=result,baseline=100/count,stats=result[tab];$('result').innerHTML='<h2>Gewinnquoten</h2><div class="summary"><div><strong>'+finished.toLocaleString('de-DE')+'</strong>Gewertete Partien</div><div><strong>'+fmt(baseline)+' %</strong>Fairer Richtwert</div><div><strong>'+fmt(avgRounds)+'</strong>Ø Runden</div></div><p class="muted">'+unfinished.toLocaleString('de-DE')+' noch nicht abgeschlossen. Keine Zeit- oder Rundengrenze; nur Drachensiege zählen. Geteilte Siege zählen anteilig.</p><div class="stat-tabs">'+[['heroes','Helden'],['pairs','Feste Kombinationen'],['skills','Fähigkeiten']].map(([id,label])=>'<button data-stat="'+id+'" class="'+(tab===id?'active':'')+'">'+label+'</button>').join('')+'</div><p class="muted">'+(tab==='heroes'?'Jeder der zehn Helden behält seine eigenen zwei festen Fähigkeiten.':tab==='pairs'?'Die zehn fest zugeordneten Kombinationen entsprechen den zehn Helden.':'Fähigkeiten sind fest an Helden gebunden; ihre Effekte lassen sich hier nicht einzeln voneinander trennen.')+'</p><div class="stats">'+stats.map(s=>{let delta=s.rate-baseline,color=delta>=0?'#83d5a2':'#f6bb6a';return '<div class="stat"><div class="stathead"><strong class="stat-hero-name">'+(tab==='heroes'?'<span class="stat-avatar portrait hero-'+s.id+'"></span>':'')+(tab==='heroes'?nameOf(s.id,tab):s.id.split('+').map(skillButton).join(' '))+'</strong><strong style="color:'+color+'">'+(s.games?fmt(s.rate)+' %':'–')+'</strong></div><div class="bar"><div class="fill" style="background:'+color+';width:'+s.rate+'%"></div><div class="benchmark" style="left:'+baseline+'%"></div></div><div class="muted">'+s.games.toLocaleString('de-DE')+' Teilnahmen · Ø '+fmt(s.avg)+' Truhenwert · '+(s.games?(delta>=0?'+':'')+fmt(delta)+' Prozentpunkte':'Keine Daten')+'</div></div>'}).join('')+'</div><p class="muted" style="margin-top:15px">Seed '+seed+' · '+count+' Spieler · Strategie: '+strategies[strategy]+'</p><button id="export">CSV exportieren</button>';
 document.querySelectorAll('[data-stat]').forEach(b=>b.onclick=()=>{tab=b.dataset.stat;renderResults()});
 $('export').onclick=()=>{let csv='Gruppe;Name;Teilnahmen;Anteilige Siege;Gewinnquote (%);Durchschnittspunkte;Abweichung (PP);Partien;Gewertet;Nicht beendet;Spieler;Seed;Strategie\n'+['skills','pairs','heroes'].flatMap(group=>result[group].map(s=>[group,nameOf(s.id,group),s.games,fmt(s.wins),fmt(s.rate),fmt(s.avg),fmt(s.rate-baseline),n,finished,unfinished,count,seed,strategy].join(';'))).join('\n');let url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='dungeon-simulation.csv';a.click();URL.revokeObjectURL(url)};
}
