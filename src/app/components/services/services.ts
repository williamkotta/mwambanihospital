import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { SERVICES } from '../../core/data/services.data';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  i18n = inject(TranslationService);
  services = SERVICES;
}
