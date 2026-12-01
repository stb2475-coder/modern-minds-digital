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
  // PUBLIC WEBSITE
  // =====================================

  {
    path: '',
    component: Home,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'about/our-story',
    component: OurStory,
  },
  {
    path: 'about/why-choose-us',
    component: WhyChooseUsPage,
  },
  {
    path: 'about/our-process',
    component: OurProcess,
  },
  {
    path: 'about/industries',
    component: Industries,
  },

  // =====================================
  // SERVICES
  // =====================================

  {
    path: 'services',
    component: Services,
  },
  {
    path: 'services/web-development',
    component: WebDevelopment,
  },
  {
    path: 'services/seo',
    component: Seo,
  },
  {
    path: 'services/google-ads',
    component: GoogleAds,
  },
  {
    path: 'services/social-media',
    component: SocialMedia,
  },
  {
    path: 'services/email-marketing',
    component: EmailMarketing,
  },
  {
    path: 'services/lead-generation',
    component: LeadGeneration,
  },

  // =====================================
  // CONTACT
  // =====================================

  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'contact/consultation',
    component: Consultation,
  },
  {
    path: 'contact/information',
    component: ContactInformation,
  },
  {
    path: 'contact/faqs',
    component: Faqs,
  },

  // =====================================
  // ADMIN
  // =====================================

  // Public admin login page
  {
    path: 'admin/login',
    component: AdminLogin,
  },

  // Protected admin dashboard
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
  },
  {
    path: 'terms',
    component: Terms,
  },

  // =====================================
  // INVALID ROUTES
  // =====================================

  {
    path: '**',
    redirectTo: '',
  },
];
