import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Departments } from '../../components/departments/departments';
import { Services } from '../../components/services/services';
import { Insurance } from '../../components/insurance/insurance';
import { Doctors } from '../../components/doctors/doctors';
import { CtaBanner } from '../../components/cta-banner/cta-banner';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Departments, Services, Insurance, Doctors, CtaBanner, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
