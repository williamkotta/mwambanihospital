import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { WhatsappChat } from './components/whatsapp-chat/whatsapp-chat';
import { SplashScreen } from './components/splash-screen/splash-screen';
import { FounderModal } from './components/founder-modal/founder-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, WhatsappChat, SplashScreen, FounderModal],
  template: `
    <app-splash-screen></app-splash-screen>
    <app-founder-modal></app-founder-modal>
    <app-navbar></app-navbar>
    <main>
      <router-outlet />
    </main>
    <app-footer></app-footer>
    <app-whatsapp-chat></app-whatsapp-chat>
  `,
  styles: [`
    main { min-height: 100vh; }
  `],
})
export class App {}
