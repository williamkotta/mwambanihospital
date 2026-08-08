import { Component, signal, inject } from '@angular/core';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-whatsapp-chat',
  imports: [TranslatePipe],
  templateUrl: './whatsapp-chat.html',
  styleUrl: './whatsapp-chat.scss',
})
export class WhatsappChat {
  isOpen = signal(false);
  i18n = inject(TranslationService);
  readonly whatsappNumber = '255784573285';
  readonly businessName = 'Mwambani Hospital';

  toggle() {
    this.isOpen.update(v => !v);
  }

  startChat() {
    const msg = encodeURIComponent('Habari Mwambani Hospital, I would like to know more about your services.');
    window.open(`https://wa.me/${this.whatsappNumber}?text=${msg}`, '_blank');
  }
}
