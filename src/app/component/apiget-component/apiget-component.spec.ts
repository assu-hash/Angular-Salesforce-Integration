import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APIGetComponent } from './apiget-component';

describe('APIGetComponent', () => {
  let component: APIGetComponent;
  let fixture: ComponentFixture<APIGetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [APIGetComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(APIGetComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
