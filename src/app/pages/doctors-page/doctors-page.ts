import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { Doctors } from '../../components/doctors/doctors';

@Component({
  selector: 'app-doctors-page',
  imports: [ScrollRevealDirective, Doctors],
  templateUrl: './doctors-page.html',
  styleUrl: './doctors-page.scss',
})
export class DoctorsPage {
  i18n = inject(TranslationService);
}
