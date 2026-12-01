import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { finalize } from 'rxjs';

import { SupportEnquiryService } from '../../core/services/support-enquiry.service';

@Component({
  selector: 'app-support-popup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './support-popup.html',
  styleUrl: './support-popup.scss',
})
export class SupportPopup implements OnInit, OnDestroy {
  // Popup visibility
  isVisible = signal(false);

  // Submission states
  isSubmitted = false;
  isSubmitting = false;
  submitError = '';

  private popupTimer?: ReturnType<typeof setTimeout>;

  // Support form
  supportForm;

  constructor(
    private formBuilder: FormBuilder,

    private supportEnquiryService: SupportEnquiryService,

    @Inject(PLATFORM_ID)
    private platformId: Object,
  ) {
    this.supportForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],

      email: ['', [Validators.required, Validators.email]],

      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  // Open popup after five seconds
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.popupTimer = setTimeout(() => {
        this.isVisible.set(true);
      }, 5000);
    }
  }

  // Close popup
  closePopup(): void {
    this.isVisible.set(false);
  }

  // Submit support enquiry
  submitSupportRequest(): void {
    // Prevent duplicate requests
    if (this.isSubmitting) {
      return;
    }

    // Validate form
    if (this.supportForm.invalid) {
      this.supportForm.markAllAsTouched();

      return;
    }

    this.submitError = '';

    this.isSubmitting = true;

    const enquiryData = {
      name: this.supportForm.value.name?.trim() || '',
      email: this.supportForm.value.email?.trim() || '',
      message: this.supportForm.value.message?.trim() || '',
    };

    // Send enquiry to backend
    this.supportEnquiryService
      .submitEnquiry(enquiryData)

      .pipe(
        finalize(() => {
          this.isSubmitting = false;
        }),
      )

      .subscribe({
        next: (response) => {
          if (response.success) {
            // Show success screen only after API confirms saving
            this.isSubmitted = true;

            this.supportForm.reset();
          } else {
            this.submitError = 'Unable to submit your request. Please try again.';
          }
        },

        error: (error) => {
          console.error('Support enquiry submission failed:', error);

          this.submitError =
            error.error?.message || 'Something went wrong. Please try again later.';
        },
      });
  }

  // Clear timer when component is destroyed
  ngOnDestroy(): void {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
    }
  }
}
