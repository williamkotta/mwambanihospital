import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  i18n = inject(TranslationService);

  /** Home page shows a teaser with a "read more" link; the about page hides it (it IS the full page). */
  @Input() showCta = true;

  readonly foundedYear = 1969;
  yearsOfService = new Date().getFullYear() - this.foundedYear;
}
