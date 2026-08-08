import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutPage } from './pages/about-page/about-page';
import { DepartmentsPage } from './pages/departments-page/departments-page';
import { ServicesPage } from './pages/services-page/services-page';
import { DoctorsPage } from './pages/doctors-page/doctors-page';
import { ContactPage } from './pages/contact-page/contact-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: AboutPage, data: { title: 'About Us' } },
  { path: 'departments', component: DepartmentsPage, data: { title: 'Departments' } },
  { path: 'services', component: ServicesPage, data: { title: 'Services' } },
  { path: 'doctors', component: DoctorsPage, data: { title: 'Our Doctors' } },
  { path: 'contact', component: ContactPage, data: { title: 'Contact Us' } },
  { path: '**', component: NotFoundPage, data: { title: 'Page Not Found' } },
];
