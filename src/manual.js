import {skillButton,mountSkillDialog} from './skill-dialog.js?v=26';
import {HEROES,MONSTERS,DRAGON,PLAYER_COUNTS,monsterCards,monsterLoot,lootCounts,MONSTER_COPIES,roomCounts,tileCounts} from './engine.js?v=26';
document.getElementById('hero-roster').innerHTML=HEROES.map(h=>`
 <article style="--hero-color:${h.color}">
  <div class="manual-portrait portrait hero-${h.id}" role="img" aria-label="Porträt von ${h.name}"></div>
  <h3>${h.name}</h3>
  <div class="hero-skills">${h.skills.map(skillButton).join('')}</div>
 </article>`).join('');
document.getElementById('monster-roster').innerHTML=[DRAGON,...MONSTERS].map(m=>'<article><div class="manual-art encounter-'+m.art+'" role="img" aria-label="'+m.name+'"></div><div><strong>'+m.name+'</strong><span>⚔ '+m.difficulty+' · '+(m.id==='dragon'?1:MONSTER_COPIES(m))+'×</span></div></article>').join('');

document.getElementById('loot-counts').innerHTML=PLAYER_COUNTS.map(n=>{let l=lootCounts(n);return '<tr><th>'+n+'</th>'+[l.key,l.dagger,l.sword,l.axe].map(v=>'<td>'+v+'</td>').join('')+'</tr>'}).join('');
const selectors=[document.getElementById('poolPlayers'),document.getElementById('lootPlayers')];
function poolGrid(entries){
 return '<div class="pool-grid">'+entries.map(([label,n])=>`<div><span>${label}</span><strong>${n}</strong></div>`).join('')+'</div>';
}
function showDecks(count){
 for(const select of selectors)select.value=count;
 const cards=monsterCards(count),rooms=roomCounts(count),tiles=tileCounts(count);
 const total=Object.values(tiles).reduce((sum,n)=>sum+n,0);
 const strong=cards.filter(c=>c.difficulty>=11).length;
 document.getElementById('pool-summary').innerHTML=`
  <h3>${total} Dungeonplättchen plus Startlager</h3>
  ${poolGrid([['Räume',tiles.room],['Heilquellen',tiles.fountain],['Portale',tiles.portal],
   ['Gerade Gänge',tiles.straight],['Kurven',tiles.corner],['Dreifachkreuzungen',tiles.tee],
   ['Vierfachkreuzungen',tiles.cross],['Fünffachkreuzungen',tiles.star],['Sechsfachkreuzungen',tiles.hex]])}
  <h3>${tiles.room} Raumbegegnungen</h3>
  ${poolGrid([['Drache (15)',rooms.boss],['Monster (11–14)',strong],['Monster (7–10)',cards.length-strong],
   ['Schatztruhen',rooms.chest],['Heiltränke',rooms.potion],['Runen',rooms.rune]])}
  <p>Chance auf den Drachen im ersten Raum bei ${count} Spielern <strong>1/${tiles.room}</strong></p>`;
 document.getElementById('loot-species').innerHTML=MONSTERS.map(m=>{
  let groups={};for(let c of cards.filter(c=>c.monsterId===m.id)){let l=monsterLoot(c,count),name=l.icon+' '+l.name+(l.bonus?' +'+l.bonus:'');groups[name]=(groups[name]||0)+1}
  return '<div><span>'+m.name+' ('+m.difficulty+')</span><strong>'+Object.entries(groups).map(([name,n])=>n+'× '+name).join(' · ')+'</strong></div>';
 }).join('');
}
for(const select of selectors){
 select.innerHTML=PLAYER_COUNTS.map(n=>`<option value="${n}">${n} Spieler</option>`).join('');
 select.onchange=()=>showDecks(+select.value);
}
showDecks(4);

mountSkillDialog();
