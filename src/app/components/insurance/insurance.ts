import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { INSURANCE } from '../../core/data/insurance.data';

@Component({
  selector: 'app-insurance',
  imports: [],
  templateUrl: './insurance.html',
  styleUrl: './insurance.scss',
})
export class Insurance {
  i18n = inject(TranslationService);
  insurers = INSURANCE;
}
