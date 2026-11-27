import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgencyOfferings } from './agency-offerings';

describe('AgencyOfferings', () => {
  let component: AgencyOfferings;
  let fixture: ComponentFixture<AgencyOfferings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgencyOfferings],
    }).compileComponents();

    fixture = TestBed.createComponent(AgencyOfferings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
