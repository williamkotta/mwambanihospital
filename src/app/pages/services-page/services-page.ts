import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { Services } from '../../components/services/services';
import { CtaBanner } from '../../components/cta-banner/cta-banner';

@Component({
  selector: 'app-services-page',
  imports: [ScrollRevealDirective, Services, CtaBanner],
  templateUrl: './services-page.html',
  styleUrl: './services-page.scss',
})
export class ServicesPage {
  i18n = inject(TranslationService);
}
