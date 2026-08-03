import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private themeSignal = signal<'light' | 'dark'>('dark');

  constructor() {
    // Determine the starting theme
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      this.themeSignal.set(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.themeSignal.set(prefersDark ? 'dark' : 'light');
    }

    // Track state and apply CSS classes on theme change
    effect(() => {
      const theme = this.themeSignal();
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
      }
      localStorage.setItem('theme', theme);
    });
  }

  get theme() {
    return this.themeSignal.asReadonly();
  }

  toggleTheme() {
    this.themeSignal.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }
}
