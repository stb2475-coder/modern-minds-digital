import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface LeadService {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-lead-generation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lead-generation.html',
  styleUrl: './lead-generation.scss',
})
export class LeadGeneration {
  services: LeadService[] = [
    {
      number: '01',
      title: 'Lead Generation Strategy',
      description:
        'Develop a structured approach to attract potential customers based on your audience, services and business objectives.',
      icon: '◎',
    },
    {
      number: '02',
      title: 'Landing Page Optimization',
      description:
        'Create focused landing page experiences that communicate value and encourage relevant visitors to enquire.',
      icon: '▣',
    },
    {
      number: '03',
      title: 'Lead Capture Forms',
      description:
        'Design enquiry forms that collect relevant prospect information while keeping the submission experience simple.',
      icon: '✉',
    },
    {
      number: '04',
      title: 'Marketing Automation',
      description:
        'Plan automated workflows that organize enquiries and support timely communication with potential customers.',
      icon: '⌁',
    },
    {
      number: '05',
      title: 'Lead Nurturing',
      description:
        'Develop relevant follow-up communication to help prospects understand your offerings and move through their decision process.',
      icon: '↗',
    },
    {
      number: '06',
      title: 'Performance Tracking',
      description:
        'Monitor campaign activity, enquiry sources and conversion indicators to identify opportunities for improvement.',
      icon: '✦',
    },
  ];

  leadSources = [
    {
      number: '01',
      title: 'Organic Search',
      description:
        'Help relevant audiences discover your business through search engine visibility.',
    },
    {
      number: '02',
      title: 'Paid Advertising',
      description: 'Reach potential customers through strategically planned advertising campaigns.',
    },
    {
      number: '03',
      title: 'Social Media',
      description:
        'Create opportunities for audience engagement and business enquiries through social platforms.',
    },
    {
      number: '04',
      title: 'Landing Pages',
      description:
        'Guide interested visitors toward a clear action through focused website experiences.',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Attract',
      description:
        'Identify suitable channels and create opportunities to reach relevant audiences.',
    },
    {
      number: '02',
      title: 'Capture',
      description: 'Make it easy for interested prospects to share their details and requirements.',
    },
    {
      number: '03',
      title: 'Nurture',
      description: 'Organize enquiries and plan relevant follow-up communication.',
    },
    {
      number: '04',
      title: 'Optimize',
      description: 'Review performance and improve the process using meaningful insights.',
    },
  ];

  benefits = [
    'Create structured opportunities to attract potential customers',
    'Make it easier for interested visitors to submit enquiries',
    'Organize incoming leads and their information',
    'Support consistent and timely follow-up communication',
    'Understand which marketing activities generate enquiries',
  ];
}
