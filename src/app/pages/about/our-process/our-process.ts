import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

@Component({
  selector: 'app-our-process',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './our-process.html',
  styleUrl: './our-process.scss',
})
export class OurProcess {
  steps: ProcessStep[] = [
    {
      number: '01',
      title: 'Discover',
      description:
        'Every successful project begins with understanding. We learn about your business, audience, challenges and goals.',
      details: [
        'Understand your business objectives',
        'Identify your target audience',
        'Discuss your requirements and priorities',
      ],
    },
    {
      number: '02',
      title: 'Strategize',
      description:
        'We turn your requirements into a clear direction, selecting suitable services and defining the project scope.',
      details: [
        'Develop a practical project strategy',
        'Define deliverables and priorities',
        'Establish timelines and communication',
      ],
    },
    {
      number: '03',
      title: 'Execute',
      description:
        'With the direction agreed, we work on the planned deliverables while keeping communication clear throughout the project.',
      details: [
        'Create and implement the agreed work',
        'Review progress together',
        'Refine based on feedback',
      ],
    },
    {
      number: '04',
      title: 'Optimize',
      description:
        'Digital growth is an ongoing process. We review the work, identify opportunities and recommend meaningful improvements.',
      details: [
        'Review relevant performance insights',
        'Identify areas for improvement',
        'Plan the next steps together',
      ],
    },
  ];

  principles = [
    {
      number: '01',
      title: 'Clear Communication',
      description:
        'We believe clients should understand what is happening, what comes next and how their project is progressing.',
    },
    {
      number: '02',
      title: 'Purposeful Strategy',
      description:
        'Every activity should connect to a business objective instead of being done simply for the sake of doing it.',
    },
    {
      number: '03',
      title: 'Collaborative Work',
      description:
        'Your business knowledge and our digital expertise work together to shape better project decisions.',
    },
    {
      number: '04',
      title: 'Continuous Improvement',
      description:
        'We look for practical ways to refine the work as your business, audience and priorities evolve.',
    },
  ];
}
