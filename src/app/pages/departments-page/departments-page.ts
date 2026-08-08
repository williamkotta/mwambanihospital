import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { Departments } from '../../components/departments/departments';

@Component({
  selector: 'app-departments-page',
  imports: [ScrollRevealDirective, Departments],
  templateUrl: './departments-page.html',
  styleUrl: './departments-page.scss',
})
export class DepartmentsPage {
  i18n = inject(TranslationService);
}
