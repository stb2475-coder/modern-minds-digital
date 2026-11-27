import { Routes } from '@angular/router';

// Main page imports
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';

// About page imports
import { WhyChooseUsPage } from './pages/about/why-choose-us/why-choose-us';

// Individual service page imports
import { WebDevelopment } from './pages/services/web-development/web-development';
import { Seo } from './pages/services/seo/seo';
import { GoogleAds } from './pages/services/google-ads/google-ads';
import { SocialMedia } from './pages/services/social-media/social-media';
import { EmailMarketing } from './pages/services/email-marketing/email-marketing';
import { LeadGeneration } from './pages/services/lead-generation/lead-generation';

import { PagePlaceholder } from './pages/page-placeholder/page-placeholder';

export const routes: Routes = [
  // HOME
  {
    path: '',
    component: Home,
  },

  // SERVICES OVERVIEW
  {
    path: 'services',
    component: Services,
  },

  // WEBSITE DESIGN & DEVELOPMENT
  {
    path: 'services/web-development',
    component: WebDevelopment,
  },

  // SEO
  {
    path: 'services/seo',
    component: Seo,
  },

  // GOOGLE ADS & PPC
  {
    path: 'services/google-ads',
    component: GoogleAds,
  },

  // SOCIAL MEDIA MARKETING
  {
    path: 'services/social-media',
    component: SocialMedia,
  },

  // EMAIL MARKETING
  {
    path: 'services/email-marketing',
    component: EmailMarketing,
  },

  // LEAD GENERATION & MARKETING AUTOMATION
  {
    path: 'services/lead-generation',
    component: LeadGeneration,
  },

  // ABOUT
  {
    path: 'about',
    component: About,
  },

  // WHY CHOOSE US
  {
    path: 'about/why-choose-us',
    component: WhyChooseUsPage,
  },

  // OUR STORY
  {
    path: 'about/our-story',
    component: PagePlaceholder,
    data: {
      title: 'Our Story',
      description: 'Discover the thinking behind Modern Minds Digital.',
    },
  },

  // OUR PROCESS
  {
    path: 'about/our-process',
    component: PagePlaceholder,
    data: {
      title: 'Our Process',
      description: 'Discover how we approach digital projects.',
    },
  },

  // INDUSTRIES
  {
    path: 'about/industries',
    component: PagePlaceholder,
    data: {
      title: 'Industries We Serve',
      description: 'Explore the types of businesses we aim to support.',
    },
  },

  // CONTACT
  {
    path: 'contact',
    component: Contact,
  },

  // CONSULTATION
  {
    path: 'contact/consultation',
    component: PagePlaceholder,
    data: {
      title: 'Book a Consultation',
      description: "Let's discuss your business goals and requirements.",
    },
  },

  // CONTACT INFORMATION
  {
    path: 'contact/information',
    component: PagePlaceholder,
    data: {
      title: 'Contact Information',
      description: 'Find out how to get in touch with Modern Minds Digital.',
    },
  },

  // FAQ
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
