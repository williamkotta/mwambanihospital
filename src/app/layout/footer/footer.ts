import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { DEPARTMENTS } from '../../core/data/departments.data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  i18n = inject(TranslationService);
  currentYear = new Date().getFullYear();
  departments = DEPARTMENTS;
  readonly phone = '0784 573 285';
  readonly phoneHref = '0784573285';
  readonly email = 'mwambani.hospital@yahoo.com';
}
