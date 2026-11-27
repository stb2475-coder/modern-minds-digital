import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface AdvertisingService {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-google-ads',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './google-ads.html',
  styleUrl: './google-ads.scss',
})
export class GoogleAds {
  services: AdvertisingService[] = [
    {
      number: '01',
      title: 'Google Search Ads',
      description:
        'Reach people searching for products and services related to your business through targeted search campaigns.',
    },
    {
      number: '02',
      title: 'Keyword Research',
      description:
        'Identify relevant search terms and understand the intent behind the searches of potential customers.',
    },
    {
      number: '03',
      title: 'Display Advertising',
      description:
        'Build awareness through visual advertisements across relevant websites and placements.',
    },
    {
      number: '04',
      title: 'Remarketing',
      description:
        'Reconnect with eligible audiences who have previously interacted with your website or business.',
    },
    {
      number: '05',
      title: 'Conversion Tracking',
      description:
        'Set up measurement for meaningful actions such as enquiries, form submissions and other business goals.',
    },
    {
      number: '06',
      title: 'Campaign Optimization',
      description:
        'Review campaign performance and identify opportunities to improve targeting, advertising and budget allocation.',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Understand',
      description: 'Learn about your business, customers, competition and advertising objectives.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'Research keywords, audiences, campaign structure and budget considerations.',
    },
    {
      number: '03',
      title: 'Launch',
      description: 'Prepare advertisements, configure campaigns and implement relevant tracking.',
    },
    {
      number: '04',
      title: 'Optimize',
      description: 'Monitor performance and make informed improvements over time.',
    },
  ];

  benefits = [
    'Reach audiences actively searching for relevant solutions',
    'Target campaigns based on relevant keywords and audiences',
    'Control campaign budgets and advertising settings',
    'Measure important campaign actions and conversions',
    'Use performance insights to guide improvements',
  ];

  campaignAreas = [
    {
      title: 'Search Campaigns',
      description: 'Connect with people expressing relevant search intent.',
      icon: '⌕',
    },
    {
      title: 'Audience Targeting',
      description: 'Reach suitable audiences using relevant campaign targeting options.',
      icon: '◎',
    },
    {
      title: 'Ad Performance',
      description: 'Review clicks, impressions and other relevant campaign indicators.',
      icon: '↗',
    },
    {
      title: 'Conversion Measurement',
      description: 'Understand which advertising interactions lead to valuable actions.',
      icon: '✦',
    },
  ];
}
