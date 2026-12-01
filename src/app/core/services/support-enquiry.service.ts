import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface SupportEnquiry {
  id: number;
  name: string;
  email: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface SupportEnquiryResponse {
  success: boolean;
  message: string;
  enquiry: SupportEnquiry;
}

export interface SupportEnquiryListResponse {
  success: boolean;
  message: string;
  enquiries: SupportEnquiry[];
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
export class SupportEnquiryService {
  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/support-enquiries`;

  // PUBLIC API: Submit support enquiry
  submitEnquiry(data: {
    name: string;
    email: string;
    message: string;
  }): Observable<SupportEnquiryResponse> {
    return this.http.post<SupportEnquiryResponse>(this.apiUrl, data);
  }

  // ADMIN API: Retrieve support enquiries
  getEnquiries(page: number = 1, limit: number = 10): Observable<SupportEnquiryListResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);

    return this.http.get<SupportEnquiryListResponse>(this.apiUrl, { params });
  }
}
