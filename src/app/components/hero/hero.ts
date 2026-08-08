import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';

interface Slide {
  badgeKey: string;
  titleKey: string;
  subtitleKey: string;
  image: string;
}

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  i18n = inject(TranslationService);
  private readonly router = inject(Router);
  currentSlide = signal(0);
  typedSubtitle = signal('');

  private timer: ReturnType<typeof setInterval> | null = null;
  private typeTimer: ReturnType<typeof setInterval> | null = null;

  slides: Slide[] = [
    { badgeKey: 'hero.slide1.badge', titleKey: 'hero.slide1.title', subtitleKey: 'hero.slide1.subtitle', image: 'assets/images/departments/outpatient.jpg' },
    { badgeKey: 'hero.slide2.badge', titleKey: 'hero.slide2.title', subtitleKey: 'hero.slide2.subtitle', image: 'assets/images/departments/radiology.jpg' },
    { badgeKey: 'hero.slide3.badge', titleKey: 'hero.slide3.title', subtitleKey: 'hero.slide3.subtitle', image: 'assets/images/departments/laboratory.jpg' },
    { badgeKey: 'hero.slide4.badge', titleKey: 'hero.slide4.title', subtitleKey: 'hero.slide4.subtitle', image: 'assets/images/departments/rch.jpg' },
    { badgeKey: 'hero.slide5.badge', titleKey: 'hero.slide5.title', subtitleKey: 'hero.slide5.subtitle', image: 'assets/images/departments/outpatient.jpg' },
    { badgeKey: 'hero.slide6.badge', titleKey: 'hero.slide6.title', subtitleKey: 'hero.slide6.subtitle', image: 'assets/images/departments/outpatient.jpg' },
    { badgeKey: 'hero.slide7.badge', titleKey: 'hero.slide7.title', subtitleKey: 'hero.slide7.subtitle', image: 'assets/images/departments/rch.jpg' },
    { badgeKey: 'hero.slide8.badge', titleKey: 'hero.slide8.title', subtitleKey: 'hero.slide8.subtitle', image: 'assets/images/departments/radiology.jpg' },
    { badgeKey: 'hero.slide9.badge', titleKey: 'hero.slide9.title', subtitleKey: 'hero.slide9.subtitle', image: 'assets/images/departments/laboratory.jpg' },
  ];

  ngOnInit() {
    this.startTimer();
    this.typeSubtitleForCurrentSlide();
  }
  ngOnDestroy() {
    this.stopTimer();
    this.stopTypeTimer();
  }

  private typeSubtitleForCurrentSlide(): void {
    const idx = this.currentSlide();
    const slide = this.slides[idx];
    const full = this.i18n.t(slide.subtitleKey);

    this.stopTypeTimer();
    this.typedSubtitle.set('');

    const chars = Array.from(full);
    let pos = 0;
    const ms = 18;

    this.typeTimer = setInterval(() => {
      pos += 1;
      this.typedSubtitle.set(chars.slice(0, pos).join(''));
      if (pos >= chars.length) {
        this.stopTypeTimer();
      }
    }, ms);
  }

  private stopTypeTimer(): void {
    if (this.typeTimer) clearInterval(this.typeTimer);
    this.typeTimer = null;
  }

  goToSlide(index: number) { this.currentSlide.set(index); this.resetTimer(); this.typeSubtitleForCurrentSlide(); }
  prevSlide() { this.currentSlide.update(i => (i - 1 + this.slides.length) % this.slides.length); this.resetTimer(); this.typeSubtitleForCurrentSlide(); }
  nextSlide() { this.currentSlide.update(i => (i + 1) % this.slides.length); this.resetTimer(); this.typeSubtitleForCurrentSlide(); }

  goTo(path: string) {
    this.router.navigate([path]);
  }

  private startTimer() { this.timer = setInterval(() => { this.currentSlide.update(i => (i + 1) % this.slides.length); this.typeSubtitleForCurrentSlide(); }, 5000); }
  private stopTimer() { if (this.timer) clearInterval(this.timer); }
  private resetTimer() { this.stopTimer(); this.startTimer(); }
}
