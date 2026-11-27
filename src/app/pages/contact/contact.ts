import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  contactForm: FormGroup;

  submitted = false;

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

  constructor(private fb: FormBuilder) {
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
    this.submitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Frontend demonstration only.
    // We will connect the backend API in a later milestone.

    console.log('Contact form data:', this.contactForm.value);

    this.submitted = true;
  }
}
