import { Component, signal, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const SHOW_DELAY_MS = 1700;

@Component({
  selector: 'app-founder-modal',
  imports: [],
  templateUrl: './founder-modal.html',
  styleUrl: './founder-modal.scss',
})
export class FounderModal implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  visible = signal(false);

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    setTimeout(() => this.visible.set(true), SHOW_DELAY_MS);
  }

  dismiss() {
    this.visible.set(false);
  }
}
