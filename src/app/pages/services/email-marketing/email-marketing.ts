import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface EmailService {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-email-marketing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './email-marketing.html',
  styleUrl: './email-marketing.scss',
})
export class EmailMarketing {
  services: EmailService[] = [
    {
      number: '01',
      title: 'Email Campaign Strategy',
      description:
        'Plan campaigns around your business objectives, audience interests and customer communication goals.',
      icon: '◎',
    },
    {
      number: '02',
      title: 'Newsletter Design',
      description:
        'Create visually consistent newsletters that communicate your brand message and important updates.',
      icon: '✉',
    },
    {
      number: '03',
      title: 'Audience Segmentation',
      description:
        'Organize subscribers into relevant groups to support more meaningful and targeted communication.',
      icon: '◫',
    },
    {
      number: '04',
      title: 'Email Automation',
      description:
        'Plan automated email journeys for relevant customer interactions and lifecycle communication.',
      icon: '⌁',
    },
    {
      number: '05',
      title: 'Campaign Management',
      description: 'Coordinate email content, scheduling, testing and campaign delivery.',
      icon: '↗',
    },
    {
      number: '06',
      title: 'Performance Analysis',
      description:
        'Review delivery, clicks, engagement and other useful indicators to identify improvement opportunities.',
      icon: '✦',
    },
  ];

  campaignTypes = [
    {
      title: 'Welcome Emails',
      description:
        'Introduce your business to new subscribers and set expectations for future communication.',
      number: '01',
    },
    {
      title: 'Promotional Campaigns',
      description:
        'Communicate product updates, special offers and relevant business announcements.',
      number: '02',
    },
    {
      title: 'Newsletters',
      description:
        'Share useful information, company updates and valuable content with subscribers.',
      number: '03',
    },
    {
      title: 'Customer Journeys',
      description: 'Create planned email sequences based on relevant customer interactions.',
      number: '04',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Understand',
      description:
        'Learn about your business, audience, email objectives and existing communication.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'Define campaign themes, audience segments, content and sending schedules.',
    },
    {
      number: '03',
      title: 'Create',
      description: 'Prepare email copy, layouts, links and relevant automation workflows.',
    },
    {
      number: '04',
      title: 'Measure',
      description: 'Review campaign performance and identify opportunities for improvement.',
    },
  ];

  benefits = [
    'Communicate directly with subscribers who have opted in',
    'Share relevant information and business updates',
    'Organize audiences for more relevant messaging',
    'Automate suitable customer communication journeys',
    'Measure campaign engagement and performance',
  ];
}
