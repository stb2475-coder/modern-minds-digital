import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BrandValue {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-our-story',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './our-story.html',
  styleUrl: './our-story.scss',
})
export class OurStory {
  values: BrandValue[] = [
    {
      number: '01',
      title: 'Think Strategically',
      description:
        'Understand the bigger picture, identify priorities and make informed digital decisions.',
      icon: '◎',
    },
    {
      number: '02',
      title: 'Create Meaningfully',
      description:
        'Bring together creativity, design and technology to build purposeful digital experiences.',
      icon: '✦',
    },
    {
      number: '03',
      title: 'Focus on Growth',
      description: 'Keep business objectives at the centre of our digital and marketing approach.',
      icon: '↗',
    },
    {
      number: '04',
      title: 'Evolve Continuously',
      description:
        'Stay curious, learn from insights and look for better ways to approach digital challenges.',
      icon: '⌁',
    },
  ];

  capabilities = [
    {
      number: '01',
      title: 'Digital Experiences',
      description:
        'Website design and development that gives businesses a professional online presence.',
    },
    {
      number: '02',
      title: 'Search Visibility',
      description:
        'Search engine optimization to help relevant audiences discover businesses online.',
    },
    {
      number: '03',
      title: 'Digital Advertising',
      description:
        'Paid advertising strategies designed around business goals and relevant audiences.',
    },
    {
      number: '04',
      title: 'Marketing Connections',
      description:
        'Social media, email marketing and lead generation that support customer communication.',
    },
  ];

  journey = [
    {
      number: '01',
      title: 'A Modern Mindset',
      description:
        'Question traditional approaches and stay open to new ideas, technology and possibilities.',
    },
    {
      number: '02',
      title: 'A Business Perspective',
      description:
        'Look beyond individual tasks and understand how digital decisions support wider business objectives.',
    },
    {
      number: '03',
      title: 'A Connected Approach',
      description:
        'Bring different digital capabilities together to create a more consistent brand experience.',
    },
    {
      number: '04',
      title: 'A Growth-Oriented Future',
      description:
        'Build adaptable digital foundations that can evolve as businesses and their audiences change.',
    },
  ];
}
