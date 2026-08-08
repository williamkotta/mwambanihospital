import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { Doctors } from '../../components/doctors/doctors';

@Component({
  selector: 'app-about-page',
  imports: [ScrollRevealDirective, Doctors],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  i18n = inject(TranslationService);

  readonly foundedYear = 1969;
  yearsOfService = new Date().getFullYear() - this.foundedYear;
}
