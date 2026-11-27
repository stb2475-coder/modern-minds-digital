import { Component } from '@angular/core';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [],
  templateUrl: './industries.html',
  styleUrl: './industries.scss',
})
export class Industries {
  industries = [
    {
      number: '01',
      icon: '✳',
      title: 'Startups',
      description:
        'Build a strong digital foundation, establish your brand identity and reach your first customers.',
      services: 'Branding · Websites · Lead Generation',
    },
    {
      number: '02',
      icon: '◇',
      title: 'Small & Medium Businesses',
      description:
        'Strengthen your online presence and create consistent opportunities to attract new customers.',
      services: 'SEO · Advertising · Social Media',
    },
    {
      number: '03',
      icon: '▣',
      title: 'Ecommerce Businesses',
      description:
        'Improve product visibility, attract shoppers and create better online shopping experiences.',
      services: 'Ecommerce Websites · PPC · Email Marketing',
    },
    {
      number: '04',
      icon: '◎',
      title: 'Professional Services',
      description:
        'Help consultants, clinics, legal practices and other professionals build trust and generate enquiries.',
      services: 'Websites · Local SEO · Lead Generation',
    },
  ];
}
