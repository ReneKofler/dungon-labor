import { Component, computed, DestroyRef, ElementRef, inject, signal, afterNextRender } from '@angular/core';
import { BOT_STRATEGIES, HEROES, PLAYER_COUNTS, skill } from './engine.js';
import { mountSkillDialog } from './skill-dialog.js';

type Group = 'heroes' | 'pairs' | 'skills' | 'strategies';
type Strategy = keyof typeof BOT_STRATEGIES | 'comparison';
interface Trial {
  n: number;
  count: number;
  seed: number;
  strategy: Strategy;
}
interface Stat { id: string; games: number; wins: number; rate: number; avg: number }
type Result = Record<Group, Stat[]> & {
  finished: number; unfinished: number; active: number; avgRounds: number; done: boolean;
};

const groups = [
  { id: 'heroes', label: 'Helden', hint: 'Tippe auf ein Fähigkeitssymbol, um die Erklärung zu öffnen.' },
  { id: 'pairs', label: 'Feste Kombinationen', hint: 'Jeder Held hat eine feste Kombination aus zwei Fähigkeiten.' },
  { id: 'skills', label: 'Fähigkeiten', hint: 'Die Fähigkeiten eines Helden werden gemeinsam eingesetzt. Beide haben daher dieselbe Gewinnquote.' },
] as const;
const strategyGroup = { id: 'strategies', label: 'Bot-Strategien', hint: 'Jede Partie enthält je einen Bot pro Strategie. Helden und Sitzplätze werden zufällig zugeteilt.' } as const;

@Component({
  selector: 'balancing-simulation',
  templateUrl: './simulation.html',
})
export class BalancingSimulation {
  protected readonly strategies: Record<Strategy, string> = {
    ...BOT_STRATEGIES, comparison: 'Alle vier im direkten Vergleich',
  };
  protected readonly strategyKeys = Object.keys(this.strategies) as Strategy[];
  protected readonly counts = PLAYER_COUNTS;
  protected readonly runs = [100, 1000, 5000, 10000, 100000];
  protected readonly comparison = signal(false);
  protected readonly groups = computed(() => this.trial().strategy === 'comparison' ? [strategyGroup] : groups);
  protected readonly selected = signal<(typeof groups)[number] | typeof strategyGroup>(groups[0]);
  protected readonly active = signal(false);
  protected readonly status = signal('');
  protected readonly progress = signal(0);
  protected readonly result = signal<Result | null>(null);
  protected readonly trial = signal<Trial>({ n: 1000, count: 4, seed: 2026, strategy: 'random' });
  protected readonly baseline = computed(() => 100 / this.trial().count);
  protected readonly rows = computed(() => this.result()?.[this.selected().id] ?? []);
  private worker?: Worker;
  private latest: Result | null = null;
  private lastRender = 0;

  constructor() {
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => mountSkillDialog(root, { id: 'simulationSkillDialog' }));
    inject(DestroyRef).onDestroy(() => this.worker?.terminate());
  }

  protected start(n: number, count: number, rawSeed: string, strategy: string) {
    const seed = +rawSeed;
    if (!rawSeed || !Number.isInteger(seed) || seed < 0 || seed > 4294967295) {
      this.status.set('Seed muss eine ganze Zahl von 0 bis 4294967295 sein.');
      return;
    }

    this.worker?.terminate();
    const trial = { n, count: strategy === 'comparison' ? Object.keys(BOT_STRATEGIES).length : count, seed, strategy: strategy as Strategy };
    this.trial.set(trial);
    this.latest = null;
    this.result.set(null);
    this.progress.set(0);
    this.selected.set(strategy === 'comparison' ? strategyGroup : groups[0]);
    this.lastRender = 0;
    this.active.set(true);
    this.status.set('Partien werden simuliert…');
    const worker = new Worker(new URL('./sim-worker.js', import.meta.url), { type: 'module' });
    this.worker = worker;
    worker.onmessage = ({ data }: MessageEvent<{ result?: Result; error?: string }>) => {
      if (worker !== this.worker) return;
      if (!data.result) {
        this.finish(data.error ?? 'Simulation fehlgeschlagen.');
        return;
      }
      const current = data.result;
      this.latest = current;
      this.progress.set(current.finished);
      this.status.set(`${this.count(current.finished)} / ${this.count(n)} Drachen besiegt · ${current.active} laufend`);
      if (current.done || Date.now() - this.lastRender > 1500) {
        this.lastRender = Date.now();
        this.result.set(current);
      }
      if (current.done) this.finish(`${this.count(n)} Partien regulär abgeschlossen.`);
    };
    worker.onerror = () => {
      if (worker === this.worker) this.finish('Simulation fehlgeschlagen. Bitte erneut versuchen.');
    };
    worker.postMessage(trial);
  }

  protected stop() {
    this.finish(`Simulation gestoppt. ${this.count(this.latest?.finished ?? 0)} abgeschlossene Partien.`);
  }

  private finish(message: string) {
    this.worker?.terminate();
    this.worker = undefined;
    this.active.set(false);
    this.status.set(message);
    this.result.set(this.latest);
  }

  protected count = (value: number) => value.toLocaleString('de-DE');
  protected decimal = (value: number) => value.toLocaleString('de-DE', {
    minimumFractionDigits: 1, maximumFractionDigits: 1,
  });
  protected skill = (id: string) => skill(id)!;
  protected findHero = (id: string) => HEROES.find(hero => hero.id === id);

  protected exportCsv() {
    const result = this.result();
    if (!result) return;
    const { n, count, seed, strategy } = this.trial();
    const heading = 'Gruppe;Name;Teilnahmen;Anteilige Siege;Gewinnquote (%);Durchschnittspunkte;Abweichung (PP);Partien;Gewertet;Nicht beendet;Spieler;Seed;Strategie';
    const rows = this.groups().flatMap(({ id: group }) => result[group].map(row => {
      const name = group === 'strategies' ? this.strategies[row.id as Strategy] :
        group === 'heroes' ? this.findHero(row.id)?.name ?? row.id : row.id.split('+').map(id => this.skill(id).name).join(' + ');
      return [group, name, row.games, this.decimal(row.wins), this.decimal(row.rate), this.decimal(row.avg),
        this.decimal(row.rate - this.baseline()), n, result.finished, result.unfinished, count, seed, strategy].join(';');
    }));
    const url = URL.createObjectURL(new Blob(['\uFEFF', [heading, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dungeon-simulation.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  protected strategyName = (id: string) => this.strategies[id as Strategy] ?? id;
}
