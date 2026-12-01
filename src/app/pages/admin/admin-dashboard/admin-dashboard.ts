import { Component, inject, OnInit, OnDestroy, signal, PLATFORM_ID } from '@angular/core';

import { DatePipe, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

import { interval, startWith, switchMap, catchError, of, Subscription } from 'rxjs';

import { AuthService } from '../../../core/services/auth.service';

import {
  SupportEnquiryService,
  SupportEnquiry,
} from '../../../core/services/support-enquiry.service';

import { ContactEnquiryService, ContactEnquiry } from '../../../core/services/contact-enquiry';

import {
  ConsultationEnquiryService,
  ConsultationEnquiry,
} from '../../../core/services/consultation-enquiry';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private supportEnquiryService = inject(SupportEnquiryService);
  private contactEnquiryService = inject(ContactEnquiryService);
  private consultationEnquiryService = inject(ConsultationEnquiryService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private supportSubscription?: Subscription;
  private contactSubscription?: Subscription;
  private consultationSubscription?: Subscription;

  admin = this.authService.getAdmin();

  currentYear = new Date().getFullYear();

  activeSection = 'overview';

  // ==========================================
  // SUPPORT ENQUIRY STATE
  // ==========================================

  supportEnquiries = signal<SupportEnquiry[]>([]);
  supportEnquiryCount = signal(0);
  isSupportLoading = signal(true);
  supportError = signal('');

  // ==========================================
  // CONTACT ENQUIRY STATE
  // ==========================================

  contactEnquiries = signal<ContactEnquiry[]>([]);
  contactEnquiryCount = signal(0);
  isContactLoading = signal(true);
  contactError = signal('');

  // ==========================================
  // CONSULTATION ENQUIRY STATE
  // ==========================================

  consultationEnquiries = signal<ConsultationEnquiry[]>([]);
  consultationEnquiryCount = signal(0);
  isConsultationLoading = signal(true);
  consultationError = signal('');

  // ==========================================
  // INITIALIZE DASHBOARD
  // ==========================================

  ngOnInit(): void {
    // Do not make protected API requests during SSR/prerendering.
    // Enquiry retrieval should happen only in the user's browser.
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.loadSupportEnquiries();
    this.loadContactEnquiries();
    this.loadConsultationEnquiries();
  }

  // ==========================================
  // LOAD SUPPORT ENQUIRIES
  // ==========================================

  loadSupportEnquiries(): void {
    this.supportSubscription?.unsubscribe();

    this.isSupportLoading.set(true);
    this.supportError.set('');

    this.supportSubscription = interval(15000)
      .pipe(
        startWith(0),
        switchMap(() =>
          this.supportEnquiryService.getEnquiries(1, 100).pipe(
            catchError((error) => {
              console.error('Unable to retrieve support enquiries:', error);
              return of(null);
            }),
          ),
        ),
      )
      .subscribe((response) => {
        this.isSupportLoading.set(false);

        if (!response || !response.success) {
          this.supportError.set('Unable to load support enquiries. Please try again.');
          return;
        }

        this.supportEnquiries.set(response.enquiries);
        this.supportEnquiryCount.set(response.total);
        this.supportError.set('');
      });
  }

  // ==========================================
  // LOAD CONTACT ENQUIRIES
  // ==========================================

  loadContactEnquiries(): void {
    this.contactSubscription?.unsubscribe();

    this.isContactLoading.set(true);
    this.contactError.set('');

    this.contactSubscription = interval(15000)
      .pipe(
        startWith(0),
        switchMap(() =>
          this.contactEnquiryService.getEnquiries(1, 100).pipe(
            catchError((error) => {
              console.error('Unable to retrieve contact enquiries:', error);
              return of(null);
            }),
          ),
        ),
      )
      .subscribe((response) => {
        this.isContactLoading.set(false);

        if (!response || !response.success) {
          this.contactError.set('Unable to load contact enquiries. Please try again.');
          return;
        }

        this.contactEnquiries.set(response.enquiries);
        this.contactEnquiryCount.set(response.total);
        this.contactError.set('');
      });
  }

  // ==========================================
  // LOAD CONSULTATION ENQUIRIES
  // ==========================================

  loadConsultationEnquiries(): void {
    this.consultationSubscription?.unsubscribe();

    this.isConsultationLoading.set(true);
    this.consultationError.set('');

    this.consultationSubscription = interval(15000)
      .pipe(
        startWith(0),
        switchMap(() =>
          this.consultationEnquiryService.getEnquiries(1, 100).pipe(
            catchError((error) => {
              console.error('Unable to retrieve consultation enquiries:', error);
              return of(null);
            }),
          ),
        ),
      )
      .subscribe((response) => {
        this.isConsultationLoading.set(false);

        if (!response || !response.success) {
          this.consultationError.set('Unable to load consultation enquiries. Please try again.');
          return;
        }

        this.consultationEnquiries.set(response.enquiries);
        this.consultationEnquiryCount.set(response.total);
        this.consultationError.set('');
      });
  }

  // ==========================================
  // MANUAL REFRESH
  // ==========================================

  refreshSupportEnquiries(): void {
    this.loadSupportEnquiries();
  }

  refreshContactEnquiries(): void {
    this.loadContactEnquiries();
  }

  refreshConsultationEnquiries(): void {
    this.loadConsultationEnquiries();
  }

  // ==========================================
  // DASHBOARD NAVIGATION
  // ==========================================

  selectSection(section: string): void {
    this.activeSection = section;

    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  // ==========================================
  // ADMIN LOGOUT
  // ==========================================

  logout(): void {
    this.supportSubscription?.unsubscribe();
    this.contactSubscription?.unsubscribe();
    this.consultationSubscription?.unsubscribe();

    this.authService.logout();

    this.router.navigateByUrl('/admin/login', {
      replaceUrl: true,
    });
  }

  // ==========================================
  // CLEANUP
  // ==========================================

  ngOnDestroy(): void {
    this.supportSubscription?.unsubscribe();
    this.contactSubscription?.unsubscribe();
    this.consultationSubscription?.unsubscribe();
  }
}
