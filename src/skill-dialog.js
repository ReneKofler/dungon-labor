import {HEROES,SKILLS,SPRING_ENERGY_BONUS} from './engine.js';
const byId=id=>SKILLS.find(s=>s.id===id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const SKILL_DETAILS={
 weapon:{when:'Bei jedem Kampfwurf, auch gegen den Drachen.',example:'Aus 2W6 = 9 wird mit Waffenmeister 10, zuzüglich eventuell ausgerüsteter Waffen.'},
 luck:{when:'Wenn der erste Gesamtwurf unter der Gegnerstärke liegt, wird automatisch einmal der niedrigere Würfel neu geworfen. Der neue Wert zählt; bei Gleichstand erfolgt kein Neuwurf.',example:'Gegen Stärke 8 würfelst du 2 und 5. Aus der 2 kann z. B. eine 4 werden: Mit 9 gewinnst du.'},
 regen:{when:'Zu Beginn jedes eigenen Zuges, ohne Ausdauerverbrauch. Bis zum Lebenspunktelimit des aktuellen Levels.',example:'Mit 3 LP beginnst du deinen nächsten Zug mit 4 LP.'},
 stamina:{when:'Zu Beginn jedes eigenen Zuges.',example:'Du kannst ohne weitere Boni fünf statt vier Felder ziehen.'},
 dragon:{when:'Nur beim Kampf gegen den Drachen.',example:'Ein Kampfwert von 15 wird zu 16 und besiegt den Drachen.'},
 tiebreak:{when:'Bei jedem Kampf, einschließlich Drachenkämpfen.',example:'Ein Kampfwert von 12 gegen ein Monster mit Stärke 12 zählt als Sieg. Du erhältst die normale Beute.'},
 treasure:{when:'Beim Öffnen einer normalen Schatztruhe mit einem Schlüssel. Nicht bei der Rubintruhe.',example:'Zwei normale Truhen ergeben für Doran insgesamt 4 Truhenwert statt 2.'},
 shield:{when:'Bei einem niedrigeren Kampfwert gegen ein normales Monster. Ein zusätzlicher W6 mit 5 oder 6 verhindert den Lebenspunktverlust. Der Kampf bleibt verloren.',example:'Bei Gleichstand verlierst du ohnehin keinen LP. Ein Schutzwurf wird dann nicht benötigt.'},
 holy:{when:'Gegen normale Monster der Stärke 13 oder 14. Nicht gegen den Drachen.',example:'Aus Kampfwert 13 gegen Stärke 13 wird 14: Sieg.'},
 mercy:{when:'Nach jedem gewonnenen Kampf gegen ein normales Monster. Bis zum Lebenspunktelimit des aktuellen Levels.',example:'Mit 2 LP besiegst du ein Monster und beendest den Zug mit 3 LP.'},
 shadowstep:{when:'Schritte auf Felder mit einem anderen Helden kosten keine Ausdauer. Zusätzlich ist pro Zug der erste Schritt in einen bekannten Gang kostenlos. Ein Schlüssel aus Monsterbeute gibt dir im nächsten eigenen Zug +1 Ausdauer.',example:'Du ziehst kostenlos zu einem anderen Helden und gehst dann kostenlos in einen leeren bekannten Gang. Nach einer Schlüsselbeute startest du deinen nächsten Zug mit 5 Ausdauer.'},
 lockpick:{when:'Einmal pro Partie beim Betreten einer normalen Schatztruhe ohne Schlüssel. Hast du einen Schlüssel, wird er zuerst verwendet. Das Öffnen beendet den Zug.',example:'Du erreichst eine Truhe mit 0 Schlüsseln. Der Dietrich öffnet sie und du erhältst 1 Truhenwert.'},
 fateflip:{when:'Nach dem Würfeln wird automatisch höchstens ein Würfel gewendet, wenn der Kampfwert dadurch steigt. Danach können noch Runen verwendet werden.',example:'Du würfelst 1 und 4. Die 1 wird zur 6; der Würfelwert steigt von 5 auf 10.'},
 reroll:{when:'Einmal pro Kampf, auch gegen den Drachen. Entscheide nach dem ersten Wurf und bevor du Runen einsetzt.',example:'Du würfelst 1 und 3. Du wirfst beide Würfel neu und erhältst 4 und 5. Der neue Wurf zählt auch dann, wenn er schlechter ausfällt.'},
 brawler:{when:'Solange du keine Waffe ausgerüstet hast, auch beim Kampf gegen den Drachen.',example:'Ohne Waffe ergibt ein Würfelwert von 7 den Kampfwert 9. Sobald du eine Waffe trägst, entfällt der Bonus.'},
 laststand:{when:'Einmal pro Partie, wenn du gegen ein normales Monster deinen letzten Lebenspunkt verlierst. Die Wiederbelebung erfolgt sofort auf dem Kampffeld und beendet den Zug.',example:'Du verlierst in einem Kampf deinen letzten LP. Du erwachst auf dem Kampffeld mit vollen Lebenspunkten und erhältst für jeden freien Objektplatz eine Rune, bis zu zwei insgesamt. Der nächste Held ist am Zug.'},
 spring:{when:'Nach freiwilliger vollständiger Heilung an einem Heilbrunnen. Der Bonus gilt im nächsten eigenen Zug.',example:`Du heilst dich vollständig, beendest den Zug und startest beim nächsten Mal mit +${SPRING_ENERGY_BONUS} Ausdauer.`},
 wildheart:{when:'Bei jedem Kampfwurf, auch gegen den Drachen. Jeder zu diesem Zeitpunkt fehlende Lebenspunkt gibt +1.',example:'Du hast 2 von 5 LP. Wildherz erhöht deinen Kampfwert von 9 auf 12.'},
 wallwalk:{when:'Bei jedem Schritt auf ein bereits entdecktes Nachbarfeld. Der Schritt kostet 1 Ausdauer. Neue Felder werden durch offene Wege erkundet.',example:'Zwischen dir und einem benachbarten Raum liegt eine Wand. Du kannst direkt in den Raum ziehen. Die Wand bleibt bestehen.'},
 runepower:{when:'Wenn du nach einem Kampfwurf eine Rune aus dem Inventar einsetzt, auch gegen den Drachen.',example:'Gegen Stärke 9 hast du den Kampfwert 8. Eine Rune erhöht ihn auf 10 und du gewinnst.'},
 stoneoracle:{when:'Beim ersten Betreten eines Raums, wenn noch mindestens zwei Begegnungen im Stapel liegen.',example:'Du siehst einen Steinwächter und eine Schatztruhe. Wählst du die Truhe, wird der Steinwächter an zufälliger Stelle in den Raumstapel zurückgelegt.'},
 stonerest:{when:'In deinem Zug bei fehlenden Lebenspunkten, außerhalb eines Kampfs oder einer offenen Begegnung. Die Versteinerung endet zu Beginn deines nächsten Zugs. Nach einem nicht gewonnenen Kampfwurf kannst du Heiltränke wie Runen für +1 Kampfwert verbrauchen.',example:'Mit 2 LP auf einem Gang kannst du dich zu Stein verwandeln und sofort vollständig heilen. Fehlt dir im Kampf ein Punkt zum Sieg, kannst du einen Heiltrank für +1 Kampfwert einsetzen.'}
};
export function skillButton(id){const s=byId(id);if(!s)return '';return '<button type="button" class="skill-chip skill-info" data-skill-info="'+escape(id)+'" aria-haspopup="dialog" title="'+escape(s.name)+'" aria-label="'+escape(s.name+' – Erklärung öffnen')+'">'+escape(s.icon)+' <span class="skill-name">'+escape(s.name)+'</span> <span class="skill-info-mark" aria-hidden="true">ⓘ</span></button>'}
/** @param {HTMLElement} root */
export function mountSkillDialog(root,{id='skillDialog',onOpen=()=>{},onClose=()=>{}}={}){
 const dialog=document.createElement('dialog');
 dialog.id=id;dialog.className='skill-dialog';dialog.setAttribute('aria-labelledby',id+'Title');dialog.setAttribute('aria-describedby',id+'Desc');
 dialog.innerHTML='<div class="skill-dialog-content"><div class="skill-dialog-head"><span class="skill-dialog-icon" aria-hidden="true" id="skillDialogIcon"></span><div><div class="muted" id="skillDialogHero"></div><h2 id="skillDialogTitle"></h2></div><button type="button" class="skill-dialog-x" aria-label="Schließen" data-skill-close>×</button></div><p class="skill-dialog-desc" id="skillDialogDesc"></p><div class="skill-dialog-section"><h3>Wann gilt die Fähigkeit?</h3><p id="skillDialogWhen"></p></div><div class="skill-dialog-example"><h3>Beispiel</h3><p id="skillDialogExample"></p></div><button type="button" class="primary skill-dialog-done" data-skill-close autofocus>Verstanden</button></div>'.replaceAll('skillDialog',id);
 root.append(dialog);
 const set=(suffix,value)=>dialog.querySelector('#'+id+suffix).textContent=value;
 root.addEventListener('click',e=>{const b=e.target.closest?.('[data-skill-info]');if(!b)return;const s=byId(b.dataset.skillInfo);if(!s)return;
  const h=HEROES.find(h=>h.skills.includes(s.id)),detail=SKILL_DETAILS[s.id]||{};
  set('Icon',s.icon);set('Hero',h?'Fähigkeit von '+h.name:'Heldenfähigkeit');set('Title',s.name);set('Desc',s.desc);set('When',detail.when||s.desc);set('Example',detail.example||s.desc);
  if(!dialog.open){dialog.showModal();onOpen()}
 });
 dialog.addEventListener('click',e=>{
  if(e.target.closest?.('[data-skill-close]'))dialog.close();
  else if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}
 });
 dialog.addEventListener('close',onClose);
 return dialog;
}
