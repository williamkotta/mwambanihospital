import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { DEPARTMENTS } from '../../core/data/departments.data';

@Component({
  selector: 'app-departments',
  imports: [RouterLink],
  templateUrl: './departments.html',
  styleUrl: './departments.scss',
})
export class Departments {
  i18n = inject(TranslationService);
  departments = DEPARTMENTS;

  /** Home page shows a teaser with a "view all" link; the departments page shows the full detail. */
  @Input() showDetails = false;
  @Input() showViewAll = false;
}
