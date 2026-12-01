import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss',
})
export class WhyChooseUs {
  advantages = [
    {
      number: '01',
      icon: '✳',
      title: 'Strategy Before Execution',
      description:
        'We understand your business goals, audience and challenges before creating a digital growth strategy.',
    },
    {
      number: '02',
      icon: '◇',
      title: 'Creative Thinking',
      description:
        'We combine creativity, modern technology and thoughtful design to help your brand stand out.',
    },
    {
      number: '03',
      icon: '↗',
      title: 'Growth-Focused Approach',
      description:
        'Our focus is on meaningful business outcomes, from stronger visibility to better lead opportunities.',
    },
    {
      number: '04',
      icon: '◎',
      title: 'Integrated Digital Solutions',
      description:
        'Bring your website, SEO, advertising and marketing activities together under one strategy.',
    },
    {
      number: '05',
      icon: '✧',
      title: 'Transparent Communication',
      description:
        'Stay informed with clear project updates, honest discussions and understandable reporting.',
    },
    {
      number: '06',
      icon: '∞',
      title: 'Long-Term Partnership',
      description:
        'We aim to build lasting relationships and continuously improve your digital presence as your business grows.',
    },
  ];
}
