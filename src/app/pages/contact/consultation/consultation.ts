import { Component, inject, signal } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { ConsultationEnquiryService } from '../../../core/services/consultation-enquiry';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './consultation.html',
  styleUrl: './consultation.scss',
})
export class Consultation {
  private formBuilder = inject(FormBuilder);

  private consultationEnquiryService = inject(ConsultationEnquiryService);

  isSubmitted = signal(false);

  isSubmitting = signal(false);

  submitError = signal('');

  services = [
    'Website Design & Development',
    'Search Engine Optimization',
    'Google Ads & PPC',
    'Social Media Marketing',
    'Email Marketing',
    'Lead Generation & Marketing Automation',
    'Multiple Services',
    'Not Sure Yet',
  ];

  consultationForm;

  constructor() {
    this.consultationForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],

      email: ['', [Validators.required, Validators.email]],

      company: [''],

      service: ['', Validators.required],

      message: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  submitEnquiry(): void {
    this.submitError.set('');

    if (this.isSubmitting()) {
      return;
    }

    if (this.consultationForm.invalid) {
      this.consultationForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const formValue = this.consultationForm.getRawValue();

    const enquiryData = {
      name: String(formValue.name ?? '').trim(),

      email: String(formValue.email ?? '')
        .trim()
        .toLowerCase(),

      company: String(formValue.company ?? '').trim(),

      service: String(formValue.service ?? '').trim(),

      message: String(formValue.message ?? '').trim(),
    };

    this.consultationEnquiryService
      .submitEnquiry(enquiryData)
      .pipe(
        finalize(() => {
          this.isSubmitting.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.isSubmitted.set(true);

            this.consultationForm.reset();
          } else {
            this.submitError.set('Unable to submit your enquiry. Please try again.');
          }
        },

        error: (error) => {
          console.error('Consultation enquiry submission failed:', error);

          this.submitError.set(
            error.error?.message || 'Something went wrong. Please try again later.',
          );
        },
      });
  }

  resetForm(): void {
    this.consultationForm.reset();

    this.submitError.set('');

    this.isSubmitted.set(false);
  }
}
