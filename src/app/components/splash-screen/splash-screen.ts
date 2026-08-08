import { Component, signal, OnInit } from '@angular/core';

const MIN_VISIBLE_MS = 1400;
// Kept in sync with the opacity/transform transition duration in splash-screen.scss.
const FADE_OUT_MS = 5000;

@Component({
  selector: 'app-splash-screen',
  imports: [],
  templateUrl: './splash-screen.html',
  styleUrl: './splash-screen.scss',
})
export class SplashScreen implements OnInit {
  /** Still in the DOM (controls the fade-out class). */
  visible = signal(true);
  /** Fully removed from the DOM once the fade-out finishes. */
  removed = signal(false);

  ngOnInit() {
    setTimeout(() => {
      this.visible.set(false);
      setTimeout(() => this.removed.set(true), FADE_OUT_MS);
    }, MIN_VISIBLE_MS);
  }
}
