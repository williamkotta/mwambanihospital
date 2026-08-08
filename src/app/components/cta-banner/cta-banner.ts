import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-cta-banner',
  imports: [],
  templateUrl: './cta-banner.html',
  styleUrl: './cta-banner.scss',
})
export class CtaBanner {
  i18n = inject(TranslationService);

  readonly phone = '0784573285';
  readonly whatsappNumber = '255784573285';
  readonly mapsUrl = 'https://www.google.com/maps?q=Mwambani+Hospital,+Mkwajuni,+Songwe,+Mbeya,+Tanzania';

  openWhatsApp() {
    const msg = encodeURIComponent('Habari Mwambani Hospital, I would like to book a visit.');
    window.open(`https://wa.me/${this.whatsappNumber}?text=${msg}`, '_blank');
  }
}
