import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './seo.html',
  styleUrl: './seo.scss',
})
export class Seo {
  services = [
    {
      number: '01',
      title: 'Technical SEO',
      description:
        'Improve your website structure, crawlability, indexing and technical foundations to help search engines understand your website.',
    },
    {
      number: '02',
      title: 'On-Page SEO',
      description:
        'Optimize page titles, headings, metadata, internal links and content structure for relevant search queries.',
    },
    {
      number: '03',
      title: 'Keyword Research',
      description:
        'Identify relevant search terms and understand what your potential customers are looking for online.',
    },
    {
      number: '04',
      title: 'Content Optimization',
      description:
        'Create and improve useful website content that addresses audience needs and search intent.',
    },
    {
      number: '05',
      title: 'Local SEO',
      description:
        'Improve your business visibility in relevant local searches and help nearby customers discover your services.',
    },
    {
      number: '06',
      title: 'SEO Audits & Reporting',
      description:
        'Review website performance, identify optimization opportunities and monitor important search visibility indicators.',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your business, website, audience and search visibility goals.',
    },
    {
      number: '02',
      title: 'Analyze',
      description: 'Review technical issues, content, keywords and opportunities for improvement.',
    },
    {
      number: '03',
      title: 'Optimize',
      description:
        'Implement relevant improvements across website structure, content and technical SEO.',
    },
    {
      number: '04',
      title: 'Monitor',
      description:
        'Track relevant performance indicators and identify opportunities for continued improvement.',
    },
  ];

  benefits = [
    'Improve your website search visibility',
    'Help relevant audiences discover your business',
    'Build a stronger website content structure',
    'Improve website usability and technical foundations',
    'Develop a long-term organic search strategy',
  ];

  seoMetrics = [
    {
      label: 'Search Visibility',
      description: 'Understand how your website appears in search results.',
      icon: '◎',
    },
    {
      label: 'Organic Traffic',
      description: 'Monitor visitors arriving through unpaid search results.',
      icon: '↗',
    },
    {
      label: 'Keyword Performance',
      description: 'Review how relevant search terms perform over time.',
      icon: '⌕',
    },
    {
      label: 'Technical Health',
      description: 'Identify technical issues affecting website accessibility and performance.',
      icon: '✦',
    },
  ];
}
