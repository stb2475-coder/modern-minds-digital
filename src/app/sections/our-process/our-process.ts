import { Component } from '@angular/core';

@Component({
  selector: 'app-our-process',
  standalone: true,
  imports: [],
  templateUrl: './our-process.html',
  styleUrl: './our-process.scss',
})
export class OurProcess {
  steps = [
    {
      number: '01',
      icon: '◎',
      title: 'Discover',
      subtitle: 'Understanding Your Business',
      description:
        'We learn about your business, target audience, challenges and goals to understand what success means for you.',
    },
    {
      number: '02',
      icon: '◇',
      title: 'Strategize',
      subtitle: 'Creating The Right Plan',
      description:
        'We develop a tailored digital strategy, identify priorities and define the approach that best supports your objectives.',
    },
    {
      number: '03',
      icon: '✳',
      title: 'Execute',
      subtitle: 'Bringing Ideas To Life',
      description:
        'Our team works on the agreed deliverables, combining thoughtful design, technology and marketing execution.',
    },
    {
      number: '04',
      icon: '↗',
      title: 'Optimize',
      subtitle: 'Improving And Growing',
      description:
        'We review performance, identify opportunities and recommend improvements as your business evolves.',
    },
  ];
}
