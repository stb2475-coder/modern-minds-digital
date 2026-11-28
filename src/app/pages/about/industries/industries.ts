import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Industry {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  opportunities: string[];
  icon: string;
}

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './industries.html',
  styleUrl: './industries.scss',
})
export class Industries {
  industries: Industry[] = [
    {
      number: '01',
      name: 'Startups',
      subtitle: 'Build a strong foundation',
      description:
        'Help your new business establish a professional digital presence, communicate its value and create a foundation for future growth.',
      opportunities: [
        'Launch a professional website',
        'Build brand awareness',
        'Create a lead capture strategy',
      ],
      icon: '✦',
    },
    {
      number: '02',
      name: 'Small & Medium Businesses',
      subtitle: 'Grow your digital presence',
      description:
        'Strengthen your online presence with a clear digital strategy that helps potential customers discover and understand your business.',
      opportunities: [
        'Improve website experience',
        'Increase search visibility',
        'Reach relevant audiences',
      ],
      icon: '⌂',
    },
    {
      number: '03',
      name: 'Ecommerce',
      subtitle: 'Support online stores',
      description:
        'Create digital experiences that showcase products, support customer journeys and help online stores communicate with their audiences.',
      opportunities: [
        'Improve product presentation',
        'Support ecommerce SEO',
        'Plan promotional campaigns',
      ],
      icon: '◇',
    },
    {
      number: '04',
      name: 'Professional Services',
      subtitle: 'Build trust online',
      description:
        'Help consultants, lawyers and other professional service providers present their expertise and make it easier for potential clients to enquire.',
      opportunities: [
        'Present services clearly',
        'Build a professional website',
        'Generate relevant enquiries',
      ],
      icon: '▤',
    },
    {
      number: '05',
      name: 'Local Businesses',
      subtitle: 'Connect with nearby customers',
      description:
        'Support businesses that want to improve their online discoverability and communicate effectively with customers in their service areas.',
      opportunities: [
        'Strengthen local search presence',
        'Promote services online',
        'Create clear contact pathways',
      ],
      icon: '◎',
    },
    {
      number: '06',
      name: 'Growing Brands',
      subtitle: 'Create connected marketing',
      description:
        'Help established or expanding brands coordinate their digital channels and build a more consistent marketing approach.',
      opportunities: [
        'Coordinate digital channels',
        'Develop content campaigns',
        'Explore marketing automation',
      ],
      icon: '↗',
    },
  ];

  serviceCapabilities = [
    {
      number: '01',
      title: 'Website Design & Development',
      description:
        'Create responsive digital experiences that communicate your brand and support your business objectives.',
    },
    {
      number: '02',
      title: 'Search Engine Optimization',
      description:
        'Improve website structure and content to help relevant audiences discover your business through search.',
    },
    {
      number: '03',
      title: 'Google Ads & PPC',
      description:
        'Plan paid advertising campaigns around relevant audiences, search intent and agreed marketing goals.',
    },
    {
      number: '04',
      title: 'Social Media Marketing',
      description:
        'Develop a consistent social presence through content planning, creative direction and engagement.',
    },
    {
      number: '05',
      title: 'Email Marketing',
      description:
        'Support customer communication through campaigns, newsletters and planned email journeys.',
    },
    {
      number: '06',
      title: 'Lead Generation & Automation',
      description:
        'Create structured ways to attract enquiries and organize lead follow-up processes.',
    },
  ];
}
