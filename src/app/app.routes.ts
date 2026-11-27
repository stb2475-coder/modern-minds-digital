import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { PagePlaceholder } from './pages/page-placeholder/page-placeholder';

export const routes: Routes = [
  // HOME PAGE
  {
    path: '',
    component: Home,
  },

  // SERVICES
  {
    path: 'services',
    component: PagePlaceholder,
    data: {
      title: 'Our Digital Services',
      description: 'Explore our complete range of digital growth solutions.',
    },
  },
  {
    path: 'services/web-development',
    component: PagePlaceholder,
    data: {
      title: 'Website Design & Development',
      description: 'We create modern, responsive websites that help businesses grow.',
    },
  },
  {
    path: 'services/seo',
    component: PagePlaceholder,
    data: {
      title: 'Search Engine Optimization',
      description: 'Improve your online visibility and attract organic traffic.',
    },
  },
  {
    path: 'services/google-ads',
    component: PagePlaceholder,
    data: {
      title: 'Google Ads & PPC',
      description: 'Reach the right audience through strategic paid advertising.',
    },
  },
  {
    path: 'services/social-media',
    component: PagePlaceholder,
    data: {
      title: 'Social Media Marketing',
      description: 'Build your brand and connect with your target audience.',
    },
  },
  {
    path: 'services/email-marketing',
    component: PagePlaceholder,
    data: {
      title: 'Email Marketing',
      description: 'Build meaningful customer relationships through email campaigns.',
    },
  },
  {
    path: 'services/lead-generation',
    component: PagePlaceholder,
    data: {
      title: 'Lead Generation & Automation',
      description: 'Attract qualified leads and improve your conversion process.',
    },
  },

  // ABOUT
  {
    path: 'about',
    component: PagePlaceholder,
    data: {
      title: 'About Modern Minds Digital',
      description: 'Discover our vision, approach and commitment to digital growth.',
    },
  },
  {
    path: 'about/our-story',
    component: PagePlaceholder,
    data: {
      title: 'Our Story',
      description: 'Learn about the vision behind Modern Minds Digital.',
    },
  },
  {
    path: 'about/why-choose-us',
    component: PagePlaceholder,
    data: {
      title: 'Why Choose Us',
      description: 'Discover our approach to building meaningful digital growth.',
    },
  },
  {
    path: 'about/our-process',
    component: PagePlaceholder,
    data: {
      title: 'Our Process',
      description: 'Explore how we plan, execute and optimize digital strategies.',
    },
  },
  {
    path: 'about/industries',
    component: PagePlaceholder,
    data: {
      title: 'Industries We Serve',
      description: 'Explore the industries we aim to support with digital solutions.',
    },
  },

  // CONTACT
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'contact/consultation',
    component: PagePlaceholder,
    data: {
      title: 'Book a Consultation',
      description: "Let's discuss your goals and explore how we can help.",
    },
  },
  {
    path: 'contact/information',
    component: PagePlaceholder,
    data: {
      title: 'Contact Information',
      description: 'Find out how to connect with Modern Minds Digital.',
    },
  },
  {
    path: 'contact/faqs',
    component: PagePlaceholder,
    data: {
      title: 'Frequently Asked Questions',
      description: 'Find answers to common questions about our services.',
    },
  },

  // UNKNOWN URL
  {
    path: '**',
    redirectTo: '',
  },
];
