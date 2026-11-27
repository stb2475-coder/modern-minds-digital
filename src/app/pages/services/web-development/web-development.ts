import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-web-development',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './web-development.html',
  styleUrl: './web-development.scss',
})
export class WebDevelopment {
  features = [
    {
      number: '01',
      title: 'Business Websites',
      description:
        'Professional websites that communicate your brand, services and business value.',
    },
    {
      number: '02',
      title: 'Ecommerce Websites',
      description:
        'Online store experiences designed to showcase products and support customer purchases.',
    },
    {
      number: '03',
      title: 'Responsive Design',
      description: 'Layouts that adapt smoothly to desktops, tablets and mobile devices.',
    },
    {
      number: '04',
      title: 'User Experience',
      description:
        'Clear navigation and thoughtful layouts that make it easier for visitors to explore your website.',
    },
    {
      number: '05',
      title: 'Performance & SEO Foundations',
      description:
        'Well-structured pages with attention to loading performance and search engine fundamentals.',
    },
    {
      number: '06',
      title: 'Website Maintenance',
      description:
        'Ongoing improvements and updates to help keep your website useful and up to date.',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We understand your business, audience, requirements and website goals.',
    },
    {
      number: '02',
      title: 'Design',
      description: 'We plan the website structure, visual direction and user experience.',
    },
    {
      number: '03',
      title: 'Development',
      description: 'We build responsive pages and implement the agreed website functionality.',
    },
    {
      number: '04',
      title: 'Launch',
      description: 'We test the website and prepare it for its production launch.',
    },
  ];

  benefits = [
    'Build a professional online presence',
    'Present your products and services clearly',
    'Create a better experience across devices',
    'Make it easier for customers to contact you',
    'Establish a foundation for digital marketing',
  ];
}
