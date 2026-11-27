import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  values = [
    {
      number: '01',
      title: 'Strategy First',
      description:
        'We begin by understanding your business, audience and goals before recommending digital solutions.',
    },
    {
      number: '02',
      title: 'Creative Thinking',
      description:
        'We combine thoughtful design with practical ideas to create meaningful digital experiences.',
    },
    {
      number: '03',
      title: 'Growth Focus',
      description:
        'Our work is guided by your business objectives, with an emphasis on attracting and engaging the right audience.',
    },
    {
      number: '04',
      title: 'Continuous Improvement',
      description:
        'Digital growth is an ongoing process. We believe in learning, measuring and improving over time.',
    },
  ];

  services = [
    {
      number: '01',
      title: 'Website Design & Development',
      description:
        'Modern, responsive websites designed to represent your brand and support your business goals.',
    },
    {
      number: '02',
      title: 'Search Engine Optimization',
      description:
        'Improve your search visibility and help relevant audiences discover your business.',
    },
    {
      number: '03',
      title: 'Google Ads & PPC',
      description:
        'Reach potential customers through strategically planned paid advertising campaigns.',
    },
    {
      number: '04',
      title: 'Social Media Marketing',
      description:
        'Build your brand presence and connect with your audience across social platforms.',
    },
    {
      number: '05',
      title: 'Email Marketing',
      description:
        'Create meaningful customer communication through email campaigns and automation.',
    },
    {
      number: '06',
      title: 'Lead Generation & Automation',
      description: 'Build structured processes to attract, manage and nurture potential customers.',
    },
  ];
}
