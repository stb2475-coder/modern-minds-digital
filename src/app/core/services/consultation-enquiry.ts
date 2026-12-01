import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface ConsultationEnquiry {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface ConsultationEnquiryResponse {
  success: boolean;
  message: string;
  enquiry: ConsultationEnquiry;
}

export interface ConsultationEnquiryListResponse {
  success: boolean;
  message: string;
  enquiries: ConsultationEnquiry[];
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
export class ConsultationEnquiryService {
  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/consultation-enquiries`;

  submitEnquiry(data: {
    name: string;
    email: string;
    company: string;
    service: string;
    message: string;
  }): Observable<ConsultationEnquiryResponse> {
    return this.http.post<ConsultationEnquiryResponse>(this.apiUrl, data);
  }

  getEnquiries(page: number = 1, limit: number = 10): Observable<ConsultationEnquiryListResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);

    return this.http.get<ConsultationEnquiryListResponse>(this.apiUrl, { params });
  }
}
