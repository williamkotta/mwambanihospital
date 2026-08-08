import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-contact-page',
  imports: [ScrollRevealDirective, Contact],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss',
})
export class ContactPage {
  i18n = inject(TranslationService);
}
