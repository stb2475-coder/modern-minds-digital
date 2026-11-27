import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SocialService {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-social-media',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './social-media.html',
  styleUrl: './social-media.scss',
})
export class SocialMedia {
  services: SocialService[] = [
    {
      number: '01',
      title: 'Social Media Strategy',
      description:
        'Develop a structured social media direction based on your business goals, audience and brand identity.',
      icon: '◎',
    },
    {
      number: '02',
      title: 'Content Creation',
      description:
        'Plan engaging visual and written content that communicates your brand message across social platforms.',
      icon: '✦',
    },
    {
      number: '03',
      title: 'Platform Management',
      description:
        'Maintain a consistent brand presence through organized publishing, profile updates and content planning.',
      icon: '▤',
    },
    {
      number: '04',
      title: 'Community Engagement',
      description:
        'Encourage meaningful interactions and help your brand build stronger connections with its audience.',
      icon: '♡',
    },
    {
      number: '05',
      title: 'Social Media Advertising',
      description:
        'Plan paid social campaigns to reach relevant audiences and support your marketing objectives.',
      icon: '↗',
    },
    {
      number: '06',
      title: 'Performance Analysis',
      description:
        'Review content and campaign performance to understand engagement and identify improvement opportunities.',
      icon: '⌁',
    },
  ];

  platforms = [
    {
      name: 'Instagram',
      description: 'Visual storytelling, reels and brand engagement.',
      symbol: 'IG',
    },
    {
      name: 'Facebook',
      description: 'Community building and audience communication.',
      symbol: 'f',
    },
    {
      name: 'LinkedIn',
      description: 'Professional brand positioning and B2B communication.',
      symbol: 'in',
    },
    {
      name: 'TikTok',
      description: 'Short-form video content and audience discovery.',
      symbol: '♪',
    },
  ];

  process = [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your business, audience, brand personality and social media goals.',
    },
    {
      number: '02',
      title: 'Strategize',
      description:
        'Choose relevant platforms, content themes and a practical publishing direction.',
    },
    {
      number: '03',
      title: 'Create & Publish',
      description: 'Prepare content and publish according to the agreed social media plan.',
    },
    {
      number: '04',
      title: 'Analyze & Improve',
      description: 'Review performance and refine the strategy based on meaningful insights.',
    },
  ];

  benefits = [
    'Build a recognizable and consistent brand presence',
    'Connect with relevant audiences across social platforms',
    'Communicate your products and services effectively',
    'Encourage meaningful audience interactions',
    'Understand content performance and engagement',
  ];
}
