import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  number: string;
  title: string;
  description: string;
  benefit: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services: Service[] = [
    {
      number: '01',
      title: 'Website Design & Development',
      description:
        'Create a strong digital foundation with modern, responsive websites designed around your brand and business objectives.',
      benefit: 'Build your digital presence',
      route: '/services/web-development',
      icon: '⌘',
    },
    {
      number: '02',
      title: 'Search Engine Optimization',
      description:
        'Improve your website structure, content and search visibility to help relevant audiences discover your business.',
      benefit: 'Grow organic visibility',
      route: '/services/seo',
      icon: '◎',
    },
    {
      number: '03',
      title: 'Google Ads & PPC',
      description:
        'Plan and manage paid search campaigns that connect your business with people actively looking for relevant products or services.',
      benefit: 'Reach relevant audiences',
      route: '/services/google-ads',
      icon: '↗',
    },
    {
      number: '04',
      title: 'Social Media Marketing',
      description:
        'Develop a consistent social media presence through content planning, creative direction and audience engagement.',
      benefit: 'Build brand connections',
      route: '/services/social-media',
      icon: '✳',
    },
    {
      number: '05',
      title: 'Email Marketing',
      description:
        'Communicate with your audience through thoughtfully planned email campaigns, newsletters and automated journeys.',
      benefit: 'Strengthen customer relationships',
      route: '/services/email-marketing',
      icon: '✉',
    },
    {
      number: '06',
      title: 'Lead Generation & Automation',
      description:
        'Create structured ways to attract potential customers, organize enquiries and nurture leads through marketing automation.',
      benefit: 'Turn interest into opportunities',
      route: '/services/lead-generation',
      icon: '⌁',
    },
  ];

  approach = [
    {
      number: '01',
      title: 'Understand',
      description: 'We learn about your business, audience, challenges and objectives.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'We identify suitable services and create a practical project direction.',
    },
    {
      number: '03',
      title: 'Execute',
      description: 'We work through the agreed deliverables with clear communication.',
    },
    {
      number: '04',
      title: 'Improve',
      description: 'We review the work and identify opportunities for ongoing improvement.',
    },
  ];
}
