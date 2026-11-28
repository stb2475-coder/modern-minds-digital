import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './consultation.html',
  styleUrl: './consultation.scss',
})
export class Consultation {
  isSubmitted = false;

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

  constructor(private formBuilder: FormBuilder) {
    this.consultationForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      service: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  submitEnquiry(): void {
    if (this.consultationForm.invalid) {
      this.consultationForm.markAllAsTouched();
      return;
    }

    // Frontend demo only.
    // Connect this form to the backend before accepting real enquiries.
    console.log('Consultation enquiry:', this.consultationForm.value);

    this.isSubmitted = true;
  }

  resetForm(): void {
    this.consultationForm.reset();
    this.isSubmitted = false;
  }
}
