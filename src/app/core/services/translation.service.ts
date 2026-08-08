import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TRANSLATIONS } from '../data/translations';

export type Language = 'en' | 'sw';

export interface LanguageOption {
  code: Language;
  label: string;
  flag: string;
  nativeName: string;
}

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly languages: LanguageOption[] = [
    { code: 'en', label: 'English', flag: '🇬🇧', nativeName: 'English' },
    { code: 'sw', label: 'Swahili', flag: '🇹🇿', nativeName: 'Kiswahili' },
  ];

  currentLanguage = signal<Language>(this.getInitialLanguage());

  currentLanguageOption = computed(() =>
    this.languages.find((l) => l.code === this.currentLanguage())!
  );

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
    }
  }

  t(key: string): string {
    const lang = this.currentLanguage();
    return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS['en']?.[key] ?? key;
  }

  private getInitialLanguage(): Language {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('lang') === 'sw' ? 'sw' : 'en';
    }
    return 'en';
  }
}
