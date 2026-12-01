import { Component } from '@angular/core';

@Component({
  selector: 'app-agency-offerings',
  standalone: true,
  imports: [],
  templateUrl: './agency-offerings.html',
  styleUrl: './agency-offerings.scss',
})
export class AgencyOfferings {
  offerings = [
    {
      number: '01',
      icon: '✳',
      title: 'Website Design & Development',
      description:
        'Build a powerful online presence with modern, responsive and user-friendly websites.',
      features: ['Custom Website Design', 'Business Websites', 'Landing Pages'],
      link: '/services/web-development',
    },
    {
      number: '02',
      icon: '⌕',
      title: 'Search Engine Optimization',
      description:
        'Improve your search visibility, attract relevant visitors and grow your organic traffic.',
      features: ['Technical SEO', 'On-Page SEO', 'Keyword Research'],
      link: '/services/seo',
    },
    {
      number: '03',
      icon: '↗',
      title: 'Paid Advertising',
      description:
        'Reach potential customers through strategic and optimized advertising campaigns.',
      features: ['Google Search Ads', 'Display Advertising', 'Campaign Optimization'],
      link: '/services/google-ads',
    },
    {
      number: '04',
      icon: '◎',
      title: 'Social Media Growth',
      description: 'Build brand awareness and meaningful relationships with your target audience.',
      features: ['Social Media Strategy', 'Content Planning', 'Social Advertising'],
      link: '/services/social-media',
    },
    {
      number: '05',
      icon: '✉',
      title: 'Email Campaign Management',
      description: 'Connect with customers through personalized email campaigns and automation.',
      features: ['Email Campaigns', 'Customer Segmentation', 'Email Automation'],
      link: '/services/email-marketing',
    },
    {
      number: '06',
      icon: '⌁',
      title: 'Lead Acquisition Systems',
      description: 'Generate qualified business leads and create automated marketing workflows.',
      features: ['Lead Capture', 'CRM Integration', 'Marketing Automation'],
      link: '/services/lead-generation',
    },
  ];
}
