import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';

interface InstallPrompt extends Event {
  prompt(): Promise<unknown>;
}

@Injectable({ providedIn: 'root' })
export class Installation {
  private readonly prompt = signal<InstallPrompt | null>(null);
  readonly available = computed(() => this.prompt() !== null);

  constructor() {
    const listeners = new AbortController();
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      this.prompt.set(event as InstallPrompt);
    }, { signal: listeners.signal });
    window.addEventListener('appinstalled', () => this.prompt.set(null), { signal: listeners.signal });
    inject(DestroyRef).onDestroy(() => listeners.abort());
  }

  async install() {
    const prompt = this.prompt();
    this.prompt.set(null);
    try { await prompt?.prompt(); }
    catch (error) { console.warn('Installation konnte nicht gestartet werden.', error); }
  }
}
