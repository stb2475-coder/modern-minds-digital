import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Reason {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss',
})
export class WhyChooseUsPage {
  reasons: Reason[] = [
    {
      number: '01',
      title: 'Strategy Before Execution',
      description:
        'We start by understanding your business, audience and objectives before recommending a digital solution.',
      icon: '◎',
    },
    {
      number: '02',
      title: 'Connected Digital Services',
      description:
        'Website development, SEO, advertising and marketing can work together as parts of a broader digital strategy.',
      icon: '⌘',
    },
    {
      number: '03',
      title: 'Business-Focused Thinking',
      description:
        'Our approach considers your business priorities and the people you want to reach, not just individual marketing activities.',
      icon: '↗',
    },
    {
      number: '04',
      title: 'Clear Communication',
      description:
        'We value understandable discussions, defined expectations and open communication throughout a project.',
      icon: '✉',
    },
    {
      number: '05',
      title: 'Transparent Approach',
      description:
        'We believe in explaining project scope, deliverables, timelines and costs before work begins.',
      icon: '◇',
    },
    {
      number: '06',
      title: 'Continuous Improvement',
      description:
        'Digital work should evolve. We believe in reviewing performance, learning from insights and identifying improvements.',
      icon: '✦',
    },
  ];

  principles = [
    {
      number: '01',
      title: 'Understand First',
      description:
        'Every business has different goals, challenges and audiences. We take time to understand the requirements before suggesting solutions.',
    },
    {
      number: '02',
      title: 'Make It Meaningful',
      description:
        'We focus on practical digital experiences and marketing activities that have a clear purpose.',
    },
    {
      number: '03',
      title: 'Work Transparently',
      description:
        'Clear expectations and communication help create a better working relationship.',
    },
    {
      number: '04',
      title: 'Keep Improving',
      description:
        'We believe good digital work requires learning, reviewing and adapting as business needs change.',
    },
  ];

  differences = [
    {
      title: 'One Connected Direction',
      description:
        'Consider how your website, search visibility, advertising and marketing communication support the same business objectives.',
    },
    {
      title: 'Solutions Based on Requirements',
      description:
        'The right approach depends on your goals, audience, resources and current digital presence.',
    },
    {
      title: 'A Focus on Clarity',
      description:
        'Understand what is being planned, why it matters and what the agreed deliverables include.',
    },
    {
      title: 'A Long-Term Perspective',
      description:
        'Think beyond launching a website or campaign. Consider how your digital presence can evolve over time.',
    },
  ];
}
