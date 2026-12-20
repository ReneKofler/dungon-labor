import {skillButton,mountSkillDialog} from './skill-dialog.js?v=26';
import {HEROES,MONSTERS,DRAGON,PLAYER_COUNTS,monsterCards,monsterLoot,lootCounts,MONSTER_COPIES} from './engine.js?v=26';
document.getElementById('hero-roster').innerHTML=HEROES.map(h=>`
 <article style="--hero-color:${h.color}">
  <div class="manual-portrait portrait hero-${h.id}" role="img" aria-label="Porträt von ${h.name}"></div>
  <h3>${h.name}</h3>
  <div class="hero-skills">${h.skills.map(skillButton).join('')}</div>
 </article>`).join('');
document.getElementById('monster-roster').innerHTML=[DRAGON,...MONSTERS].map(m=>'<article><div class="manual-art encounter-'+m.art+'" role="img" aria-label="'+m.name+'"></div><div><strong>'+m.name+'</strong><span>⚔ '+m.difficulty+' · '+(m.id==='dragon'?1:MONSTER_COPIES(m))+'×</span></div></article>').join('');

document.getElementById('loot-counts').innerHTML=PLAYER_COUNTS.map(n=>{let l=lootCounts(n);return '<tr><th>'+n+'</th>'+[l.key,l.dagger,l.sword,l.axe].map(v=>'<td>'+v+'</td>').join('')+'</tr>'}).join('');
const lp=document.getElementById('lootPlayers');
function showLoot(){
 let count=+lp.value,cards=monsterCards(count);
 document.getElementById('loot-species').innerHTML=MONSTERS.map(m=>{
  let groups={};for(let c of cards.filter(c=>c.monsterId===m.id)){let l=monsterLoot(c,count),name=l.icon+' '+l.name+(l.bonus?' +'+l.bonus:'');groups[name]=(groups[name]||0)+1}
  return '<div><span>'+m.name+' ('+m.difficulty+')</span><strong>'+Object.entries(groups).map(([name,n])=>n+'× '+name).join(' · ')+'</strong></div>';
 }).join('');
}
lp.onchange=showLoot;showLoot();

mountSkillDialog();
