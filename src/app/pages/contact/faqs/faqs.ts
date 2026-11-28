import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faqs.html',
  styleUrl: './faqs.scss',
})
export class Faqs {
  activeIndex: number | null = 0;

  faqs: FaqItem[] = [
    {
      category: 'GENERAL',
      question: 'What is Modern Minds Digital?',
      answer:
        'Modern Minds Digital is a digital growth agency focused on helping businesses strengthen their online presence through website development, SEO, paid advertising, social media marketing, email marketing and lead generation.',
    },
    {
      category: 'GENERAL',
      question: 'Which types of businesses do you work with?',
      answer:
        'We aim to work with startups, small and medium-sized businesses, ecommerce brands and professional service providers. Our approach is shaped around each business’s goals, audience and requirements.',
    },
    {
      category: 'SERVICES',
      question: 'What services do you offer?',
      answer:
        'Our services include website design and development, search engine optimization (SEO), Google Ads and PPC, social media marketing, email marketing, and lead generation with marketing automation.',
    },
    {
      category: 'SERVICES',
      question: 'Can I choose just one service?',
      answer:
        'Yes. You can discuss an individual service based on your current business needs. We can also explore how multiple services may work together as part of a broader digital strategy.',
    },
    {
      category: 'SERVICES',
      question: 'Do you build websites for mobile devices?',
      answer:
        'Our website development approach considers desktop, tablet and mobile experiences. The goal is to create responsive websites that are easy to navigate across different screen sizes.',
    },
    {
      category: 'PROJECTS',
      question: 'How does the project process work?',
      answer:
        'We begin by understanding your business, goals and requirements. From there, we discuss a suitable strategy, plan the work, execute the agreed activities and review progress along the way.',
    },
    {
      category: 'PROJECTS',
      question: 'How long will my project take?',
      answer:
        'Timelines depend on the type of service, project scope, required features, content and feedback cycles. We discuss the expected timeline after understanding your requirements.',
    },
    {
      category: 'PROJECTS',
      question: 'Will I be involved during the project?',
      answer:
        'Yes. Your input helps us understand your expectations and make informed decisions. We aim to maintain clear communication and involve you at relevant stages of the project.',
    },
    {
      category: 'PRICING',
      question: 'How much do your services cost?',
      answer:
        'Pricing depends on the service, project scope, complexity and deliverables. Contact us with your requirements so we can understand the work involved and discuss suitable options.',
    },
    {
      category: 'PRICING',
      question: 'Can I request a consultation before starting?',
      answer:
        'Absolutely. You can use our consultation page to share your requirements and start a conversation about your business goals and potential project.',
    },
    {
      category: 'SUPPORT',
      question: 'How can I contact Modern Minds Digital?',
      answer:
        'You can reach us through the Contact Us page or submit your project requirements using the consultation form. Include enough detail about your goals so we can understand your enquiry.',
    },
    {
      category: 'SUPPORT',
      question: 'Can we work together if my business is in another country?',
      answer:
        'Our agency is positioned to work with businesses worldwide. Project communication, requirements and collaboration arrangements can be discussed during the initial conversation.',
    },
  ];

  toggleFaq(index: number): void {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}
