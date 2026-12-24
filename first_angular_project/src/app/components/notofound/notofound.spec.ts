import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Notofound } from './notofound';

describe('Notofound', () => {
  let component: Notofound;
  let fixture: ComponentFixture<Notofound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notofound],
    }).compileComponents();

    fixture = TestBed.createComponent(Notofound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
