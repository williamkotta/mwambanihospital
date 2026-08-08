import { Component, signal, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  // Honeypot: real visitors never see or fill this field (hidden via CSS in
  // the template). formsubmit.co silently drops the submission server-side
  // if it arrives non-empty, without letting the bot know it was caught.
  honey: string;
}

const RELAY_EMAIL = 'mwambani.hospital@yahoo.com';
const EMPTY_FORM: ContactForm = { name: '', email: '', phone: '', subject: '', message: '', honey: '' };

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  i18n = inject(TranslationService);
  private readonly sanitizer = inject(DomSanitizer);

  /** Home teaser skips the embedded map to keep the section compact. */
  @Input() showMap = false;

  isSending = signal(false);
  isSuccess = signal(false);
  isError = signal(false);

  form: ContactForm = { ...EMPTY_FORM };

  readonly whatsappNumber = '255784573285';
  readonly phone = '0784573285';
  readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps?q=Mwambani+Hospital,+Mkwajuni,+Songwe,+Mbeya,+Tanzania&output=embed'
  );

  // Timestamp this component was created; a submission arriving within a
  // couple seconds of page load is almost certainly a bot filling the form
  // programmatically, not a person reading it first.
  private readonly mountedAt = Date.now();

  openWhatsApp() {
    const msg = encodeURIComponent('Habari Mwambani Hospital, I would like to get more information.');
    window.open(`https://wa.me/${this.whatsappNumber}?text=${msg}`, '_blank');
  }

  async onSubmit() {
    this.isError.set(false);

    // Bot caught by the honeypot or submitted implausibly fast: show the
    // same success state as a real submission (so the bot has no signal
    // it was blocked), but never actually relay it.
    if (this.form.honey || Date.now() - this.mountedAt < 2000) {
      this.showSuccess();
      return;
    }

    this.isSending.set(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RELAY_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: this.form.name,
          email: this.form.email,
          phone: this.form.phone,
          subject: this.form.subject,
          message: this.form.message,
          _subject: `New website enquiry from ${this.form.name} — Mwambani Hospital`,
          _template: 'table',
          _honey: this.form.honey,
        }),
      });
      if (!res.ok) throw new Error('Relay request failed');
      this.showSuccess();
    } catch {
      this.isError.set(true);
    } finally {
      this.isSending.set(false);
    }
  }

  private showSuccess() {
    this.isSuccess.set(true);
    this.form = { ...EMPTY_FORM };
    setTimeout(() => this.isSuccess.set(false), 5000);
  }
}
