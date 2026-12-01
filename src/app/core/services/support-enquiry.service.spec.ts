import { TestBed } from '@angular/core/testing';
import { SupportEnquiry } from './support-enquiry.service';

describe('SupportEnquiry', () => {
  let service: SupportEnquiry;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SupportEnquiry);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
