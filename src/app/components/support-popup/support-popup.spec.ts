import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SupportPopup } from './support-popup';

describe('SupportPopup', () => {
  let component: SupportPopup;
  let fixture: ComponentFixture<SupportPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
