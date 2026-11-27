import { Component } from '@angular/core';
import { SupportPopup } from '../../components/support-popup/support-popup';
import { ProjectCta } from '../../sections/project-cta/project-cta';
import { Industries } from '../../sections/industries/industries';
import { OurProcess } from '../../sections/our-process/our-process';
import { WhyChooseUs } from '../../sections/why-choose-us/why-choose-us';
import { AgencyOfferings } from '../../sections/agency-offerings/agency-offerings';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AgencyOfferings, WhyChooseUs, Industries, OurProcess, ProjectCta, SupportPopup],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  scrollToContact(): void {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
    });
  }
}
