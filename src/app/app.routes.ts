import { Routes } from '@angular/router';

// Main pages
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';
import { Contact } from './pages/contact/contact';

// Admin pages
import { AdminLogin } from './pages/admin/admin-login/admin-login';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';

// Authentication guard
import { authGuard } from './core/guards/auth.guard';

// Service pages
import { WebDevelopment } from './pages/services/web-development/web-development';
import { Seo } from './pages/services/seo/seo';
import { GoogleAds } from './pages/services/google-ads/google-ads';
import { SocialMedia } from './pages/services/social-media/social-media';
import { EmailMarketing } from './pages/services/email-marketing/email-marketing';
import { LeadGeneration } from './pages/services/lead-generation/lead-generation';

// About pages
import { OurStory } from './pages/about/our-story/our-story';
import { WhyChooseUsPage } from './pages/about/why-choose-us/why-choose-us';
import { OurProcess } from './pages/about/our-process/our-process';
import { Industries } from './pages/about/industries/industries';

// Contact pages
import { Consultation } from './pages/contact/consultation/consultation';
import { ContactInformation } from './pages/contact/contact-information/contact-information';
import { Faqs } from './pages/contact/faqs/faqs';

// Legal pages
import { PrivacyPolicy } from './pages/legal/privacy-policy/privacy-policy';
import { Terms } from './pages/legal/terms/terms';

export const routes: Routes = [
  // =====================================
  // HOME
  // =====================================

  {
    path: '',
    component: Home,
    data: {
      seo: {
        title: 'Modern Minds Digital | Think Modern. Grow Digital.',
        description:
          'Grow your business with website development, SEO, paid advertising and digital marketing services from Modern Minds Digital.',
      },
    },
  },

  // =====================================
  // ABOUT
  // =====================================

  {
    path: 'about',
    component: About,
    data: {
      seo: {
        title: 'About Us | Modern Minds Digital',
        description:
          'Discover Modern Minds Digital, our vision, expertise and approach to helping businesses grow through digital marketing.',
      },
    },
  },
  {
    path: 'about/our-story',
    component: OurStory,
    data: {
      seo: {
        title: 'Our Story | Modern Minds Digital',
        description: 'Learn about the story, vision and journey behind Modern Minds Digital.',
      },
    },
  },
  {
    path: 'about/why-choose-us',
    component: WhyChooseUsPage,
    data: {
      seo: {
        title: 'Why Choose Us | Modern Minds Digital',
        description:
          'Discover why businesses choose Modern Minds Digital for website development, SEO and digital marketing solutions.',
      },
    },
  },
  {
    path: 'about/our-process',
    component: OurProcess,
    data: {
      seo: {
        title: 'Our Process | Modern Minds Digital',
        description:
          'Explore our structured approach to website development, SEO and digital marketing projects.',
      },
    },
  },
  {
    path: 'about/industries',
    component: Industries,
    data: {
      seo: {
        title: 'Industries We Serve | Modern Minds Digital',
        description:
          'Explore the industries we support with website development and digital marketing solutions.',
      },
    },
  },

  // =====================================
  // SERVICES
  // =====================================

  {
    path: 'services',
    component: Services,
    data: {
      seo: {
        title: 'Digital Marketing Services | Modern Minds Digital',
        description:
          'Explore website development, SEO, Google Ads, social media marketing, email marketing and lead generation services.',
      },
    },
  },
  {
    path: 'services/web-development',
    component: WebDevelopment,
    data: {
      seo: {
        title: 'Website Development Services | Modern Minds Digital',
        description:
          'Build a professional, responsive and user-friendly website with Modern Minds Digital website development services.',
      },
    },
  },
  {
    path: 'services/seo',
    component: Seo,
    data: {
      seo: {
        title: 'SEO Services to Grow Your Business | Modern Minds Digital',
        description:
          'Improve your search visibility, attract relevant visitors and grow your business with our SEO services.',
      },
    },
  },
  {
    path: 'services/google-ads',
    component: GoogleAds,
    data: {
      seo: {
        title: 'Google Ads Management Services | Modern Minds Digital',
        description:
          'Reach potential customers and generate qualified leads with strategic Google Ads campaign management.',
      },
    },
  },
  {
    path: 'services/social-media',
    component: SocialMedia,
    data: {
      seo: {
        title: 'Social Media Marketing Services | Modern Minds Digital',
        description:
          'Build your brand, engage your audience and grow your business with social media marketing services.',
      },
    },
  },
  {
    path: 'services/email-marketing',
    component: EmailMarketing,
    data: {
      seo: {
        title: 'Email Marketing Services | Modern Minds Digital',
        description:
          'Connect with your audience, nurture leads and build customer relationships through email marketing.',
      },
    },
  },
  {
    path: 'services/lead-generation',
    component: LeadGeneration,
    data: {
      seo: {
        title: 'Lead Generation Services | Modern Minds Digital',
        description:
          'Generate quality business leads and attract potential customers with strategic lead generation solutions.',
      },
    },
  },

  // =====================================
  // CONTACT
  // =====================================

  {
    path: 'contact',
    component: Contact,
    data: {
      seo: {
        title: 'Contact Us | Modern Minds Digital',
        description:
          'Contact Modern Minds Digital to discuss your website development, SEO and digital marketing requirements.',
      },
    },
  },
  {
    path: 'contact/consultation',
    component: Consultation,
    data: {
      seo: {
        title: 'Book a Digital Marketing Consultation | Modern Minds Digital',
        description:
          'Schedule a consultation with Modern Minds Digital to discuss your business goals and digital growth strategy.',
      },
    },
  },
  {
    path: 'contact/information',
    component: ContactInformation,
    data: {
      seo: {
        title: 'Contact Information | Modern Minds Digital',
        description:
          'Find contact information for Modern Minds Digital and get in touch with our team.',
      },
    },
  },
  {
    path: 'contact/faqs',
    component: Faqs,
    data: {
      seo: {
        title: 'Frequently Asked Questions | Modern Minds Digital',
        description:
          'Find answers to common questions about our website development and digital marketing services.',
      },
    },
  },

  // =====================================
  // ADMIN
  // =====================================

  {
    path: 'admin/login',
    component: AdminLogin,
  },
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard],
  },

  // =====================================
  // LEGAL
  // =====================================

  {
    path: 'privacy-policy',
    component: PrivacyPolicy,
    data: {
      seo: {
        title: 'Privacy Policy | Modern Minds Digital',
        description:
          'Read the privacy policy of Modern Minds Digital to understand how we handle personal information.',
      },
    },
  },
  {
    path: 'terms',
    component: Terms,
    data: {
      seo: {
        title: 'Terms and Conditions | Modern Minds Digital',
        description:
          'Review the terms and conditions governing the use of the Modern Minds Digital website and services.',
      },
    },
  },

  // =====================================
  // INVALID ROUTES
  // =====================================

  {
    path: '**',
    redirectTo: '',
  },
];
