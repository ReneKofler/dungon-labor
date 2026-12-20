import {HEROES,SKILLS} from './engine.js?v=26';
const byId=id=>SKILLS.find(s=>s.id===id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const SKILL_DETAILS={
 weapon:{when:'Bei jedem Kampfwurf, auch gegen den Drachen.',example:'Aus 2W6 = 9 wird mit Waffenmeister 10, zuzüglich eventuell ausgerüsteter Waffen.'},
 luck:{when:'Wenn der erste Gesamtwurf unter der Gegnerstärke liegt, wird automatisch einmal der niedrigere Würfel neu geworfen. Der neue Wert zählt; bei Gleichstand erfolgt kein Neuwurf.',example:'Gegen Stärke 8 würfelst du 2 und 5. Aus der 2 kann z. B. eine 4 werden: Mit 9 gewinnst du.'},
 regen:{when:'Zu Beginn jedes eigenen Zuges, ohne Ausdauerverbrauch. Maximal 5 Lebenspunkte.',example:'Mit 3 LP beginnst du deinen nächsten Zug mit 4 LP.'},
 stamina:{when:'Zu Beginn jedes eigenen Zuges.',example:'Du kannst ohne weitere Boni fünf statt vier Felder ziehen.'},
 dragon:{when:'Nur beim Kampf gegen den Drachen.',example:'Ein Kampfwert von 15 wird zu 16 und besiegt den Drachen.'},
 tiebreak:{when:'Bei jedem Kampf, einschließlich Drachenkämpfen.',example:'Ein Kampfwert von 12 gegen ein Monster mit Stärke 12 zählt als Sieg. Du erhältst die normale Beute.'},
 treasure:{when:'Beim Öffnen einer normalen Schatztruhe mit einem Schlüssel. Nicht bei der Rubintruhe.',example:'Zwei normale Truhen ergeben für Doran insgesamt 4 Truhenwert statt 2.'},
 shield:{when:'Bei einem verlorenen Kampf mit einem niedrigeren Kampfwert. Ein zusätzlicher W6 mit 5 oder 6 verhindert den Lebenspunktverlust. Der Kampf bleibt verloren.',example:'Bei Gleichstand verlierst du ohnehin keinen LP. Ein Schutzwurf wird dann nicht benötigt.'},
 holy:{when:'Gegen normale Monster der Stärke 13 oder 14. Nicht gegen den Drachen.',example:'Aus Kampfwert 13 gegen Stärke 13 wird 14: Sieg.'},
 mercy:{when:'Nach jedem gewonnenen Kampf gegen ein normales Monster. Maximal 5 LP.',example:'Mit 2 LP besiegst du ein Monster und beendest den Zug mit 3 LP.'},
 freehall:{when:'Einmal pro eigenem Zug beim ersten Betreten eines bereits bekannten Gangplättchens. Räume, Startlager, Portale und Heilquellen zählen nicht.',example:'Du betrittst einen bekannten Gang, ohne einen deiner vier Ausdauerpunkte zu verbrauchen.'},
 keyboost:{when:'Wenn du einen Schlüssel als Monsterbeute erhältst, gilt der Bonus in deinem nächsten eigenen Zug.',example:'Nach dem Schlüsselfund startest du mit 5 statt 4 Ausdauer.'},
 fateflip:{when:'Nach dem Würfeln wird automatisch höchstens ein Würfel gewendet, wenn der Kampfwert dadurch steigt. Danach können noch Runen verwendet werden.',example:'Du würfelst 1 und 4. Die 1 wird zur 6; der Würfelwert steigt von 5 auf 10.'},
 precision:{when:'Nur gegen normale Monster der Stärke 7 oder 8.',example:'Gegen Stärke 8 wird dein Kampfwert von 8 zu 9 und du gewinnst.'},
 brawler:{when:'Solange du keine Waffe ausgerüstet hast, auch beim Kampf gegen den Drachen.',example:'Ohne Waffe ergibt ein Würfelwert von 7 den Kampfwert 9. Sobald du eine Waffe trägst, entfällt der Bonus.'},
 laststand:{when:'Einmal pro gesamter Partie, wenn ein verlorener Kampf den letzten Lebenspunkt kosten würde.',example:'Du hast 1 LP und verlierst den Kampf. Statt ohnmächtig zu werden, bleibst du einmalig bei 1 LP; der Zug endet trotzdem.'},
 spring:{when:'Nach freiwilliger vollständiger Heilung an einem Heilbrunnen. Der Bonus gilt im nächsten eigenen Zug.',example:'Du heilst dich auf 5 LP, beendest den Zug und startest beim nächsten Mal mit +1 Ausdauer.'},
 wildheart:{when:'Wenn du beim Kampfwurf höchstens 2 Lebenspunkte hast.',example:'Du hast 2 LP und würfelst Kampfwert 9. Wildherz erhöht ihn auf 10.'},
 rune:{when:'Bei zwei gleichen Würfelaugen, auch beim Drachen. Diese Fähigkeit verbraucht keine Inventar-Rune.',example:'Du würfelst 4 und 4. Der Wert steigt von 8 auf 9.'},
 insight:{when:'Nur beim Kampf gegen ein normales Monster, dessen Raum du gerade erstmals aufgedeckt hast.',example:'Du deckst ein Monster der Stärke 9 auf und würfelst 9. Arkanes Gespür macht daraus 10. Bei einem späteren Versuch entfällt der Bonus.'}
};
export function skillButton(id){const s=byId(id);if(!s)return '';return '<button type="button" class="skill-chip skill-info" data-skill-info="'+escape(id)+'" aria-haspopup="dialog" title="'+escape(s.name)+'" aria-label="'+escape(s.name+' – Erklärung öffnen')+'">'+escape(s.icon)+' <span class="skill-name">'+escape(s.name)+'</span> <span class="skill-info-mark" aria-hidden="true">ⓘ</span></button>'}
export function mountSkillDialog({onOpen=()=>{},onClose=()=>{}}={}){
 const dialog=document.createElement('dialog');
 dialog.id='skillDialog';dialog.className='skill-dialog';dialog.setAttribute('aria-labelledby','skillDialogTitle');dialog.setAttribute('aria-describedby','skillDialogDesc');
 dialog.innerHTML='<div class="skill-dialog-content"><div class="skill-dialog-head"><span class="skill-dialog-icon" aria-hidden="true" id="skillDialogIcon"></span><div><div class="muted" id="skillDialogHero"></div><h2 id="skillDialogTitle"></h2></div><button type="button" class="skill-dialog-x" aria-label="Schließen" data-skill-close>×</button></div><p class="skill-dialog-desc" id="skillDialogDesc"></p><div class="skill-dialog-section"><h3>Wann gilt die Fähigkeit?</h3><p id="skillDialogWhen"></p></div><div class="skill-dialog-example"><h3>Beispiel</h3><p id="skillDialogExample"></p></div><button type="button" class="primary skill-dialog-done" data-skill-close autofocus>Verstanden</button></div>';
 document.body.append(dialog);
 const set=(id,value)=>dialog.querySelector('#'+id).textContent=value;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-skill-info]');if(!b)return;const s=byId(b.dataset.skillInfo);if(!s)return;
  const h=HEROES.find(h=>h.skills.includes(s.id)),detail=SKILL_DETAILS[s.id]||{};
  set('skillDialogIcon',s.icon);set('skillDialogHero',h?'Fähigkeit von '+h.name:'Heldenfähigkeit');set('skillDialogTitle',s.name);set('skillDialogDesc',s.desc);set('skillDialogWhen',detail.when||s.desc);set('skillDialogExample',detail.example||s.desc);
  if(!dialog.open){dialog.showModal();onOpen()}
 });
 dialog.addEventListener('click',e=>{
  if(e.target.closest?.('[data-skill-close]'))dialog.close();
  else if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}
 });
 dialog.addEventListener('close',onClose);
 return dialog;
}
