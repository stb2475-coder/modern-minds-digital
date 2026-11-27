import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-support-popup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './support-popup.html',
  styleUrl: './support-popup.scss',
})
export class SupportPopup implements OnInit, OnDestroy {
  isVisible = signal(false);
  isSubmitted = false;

  private popupTimer?: ReturnType<typeof setTimeout>;

  supportForm;

  constructor(
    private formBuilder: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    this.supportForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.popupTimer = setTimeout(() => {
        this.isVisible.set(true);
      }, 5000);
    }
  }

  closePopup(): void {
    this.isVisible.set(false);
  }

  submitSupportRequest(): void {
    if (this.supportForm.invalid) {
      this.supportForm.markAllAsTouched();
      return;
    }

    console.log('Support request:', this.supportForm.value);

    this.isSubmitted = true;
    this.supportForm.reset();
  }

  ngOnDestroy(): void {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
    }
  }
}
