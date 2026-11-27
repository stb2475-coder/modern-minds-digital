import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeadGeneration } from './lead-generation';

describe('LeadGeneration', () => {
  let component: LeadGeneration;
  let fixture: ComponentFixture<LeadGeneration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadGeneration],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadGeneration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
