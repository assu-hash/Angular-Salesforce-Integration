import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APIComponent } from './apicomponent';

describe('APIComponent', () => {
  let component: APIComponent;
  let fixture: ComponentFixture<APIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [APIComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(APIComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
