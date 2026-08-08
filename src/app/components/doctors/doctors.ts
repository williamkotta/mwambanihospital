import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { DOCTORS } from '../../core/data/doctors.data';

@Component({
  selector: 'app-doctors',
  imports: [RouterLink],
  templateUrl: './doctors.html',
  styleUrl: './doctors.scss',
})
export class Doctors {
  i18n = inject(TranslationService);

  /** Home teaser shows leadership only + a "view all" link; the doctors page shows everyone. */
  @Input() leadershipOnly = false;
  @Input() showViewAll = false;

  get doctors() {
    return this.leadershipOnly ? DOCTORS.filter((d) => d.leadership) : DOCTORS;
  }
}
