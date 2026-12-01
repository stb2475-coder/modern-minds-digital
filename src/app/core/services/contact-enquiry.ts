import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface ContactEnquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface ContactEnquiryResponse {
  success: boolean;
  message: string;
  enquiry: ContactEnquiry;
}

export interface ContactEnquiryListResponse {
  success: boolean;
  message: string;
  enquiries: ContactEnquiry[];
  total: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ContactEnquiryService {
  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/contact-enquiries`;

  submitEnquiry(data: {
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    budget: string;
    message: string;
  }): Observable<ContactEnquiryResponse> {
    return this.http.post<ContactEnquiryResponse>(this.apiUrl, data);
  }

  getEnquiries(page: number = 1, limit: number = 10): Observable<ContactEnquiryListResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);

    return this.http.get<ContactEnquiryListResponse>(this.apiUrl, { params });
  }
}
