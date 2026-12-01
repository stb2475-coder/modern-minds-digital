import { TestBed } from '@angular/core/testing';
import { ContactEnquiry } from './contact-enquiry';

describe('ContactEnquiry', () => {
  let service: ContactEnquiry;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactEnquiry);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
