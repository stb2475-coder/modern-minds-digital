import { Component, inject, signal } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { finalize } from 'rxjs';

import { ContactEnquiryService } from '../../core/services/contact-enquiry';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private fb = inject(FormBuilder);

  private contactEnquiryService = inject(ContactEnquiryService);

  contactForm: FormGroup;

  // Angular Signals
  isSubmitting = signal(false);
  isSuccess = signal(false);
  submitError = signal('');

  services = [
    'Website Design & Development',
    'Search Engine Optimization (SEO)',
    'Google Ads & PPC',
    'Social Media Marketing',
    'Email Marketing',
    'Lead Generation & Automation',
    'Multiple Services',
    'Not Sure Yet',
  ];

  budgets = [
    'Under $1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000+',
    'Not Decided',
  ];

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(7)]],
      company: [''],
      service: ['', Validators.required],
      budget: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitError.set('');
    this.isSuccess.set(false);

    if (this.isSubmitting()) {
      return;
    }

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const formValue = this.contactForm.getRawValue();

    const enquiryData = {
      name: String(formValue.name ?? '').trim(),
      email: String(formValue.email ?? '').trim(),
      phone: String(formValue.phone ?? '').trim(),
      company: String(formValue.company ?? '').trim(),
      service: String(formValue.service ?? '').trim(),
      budget: String(formValue.budget ?? '').trim(),
      message: String(formValue.message ?? '').trim(),
    };

    this.contactEnquiryService
      .submitEnquiry(enquiryData)
      .pipe(
        finalize(() => {
          this.isSubmitting.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.isSuccess.set(true);
            this.contactForm.reset();
          } else {
            this.submitError.set('Unable to submit your enquiry. Please try again.');
          }
        },

        error: (error) => {
          console.error('Contact enquiry submission failed:', error);

          this.submitError.set(
            error.error?.message || 'Something went wrong. Please try again later.',
          );
        },
      });
  }
}
