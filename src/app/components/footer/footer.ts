import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = new Date().getFullYear();

  offerings = [
    'Website Design & Development',
    'Search Engine Optimization',
    'Paid Advertising',
    'Social Media Growth',
    'Email Campaign Management',
    'Lead Acquisition Systems',
  ];

  quickLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About Us', link: '#why-us' },
    { name: 'Our Process', link: '#our-process' },
    { name: 'Industries', link: '#industries' },
    { name: 'Contact', link: '#contact' },
  ];
}
