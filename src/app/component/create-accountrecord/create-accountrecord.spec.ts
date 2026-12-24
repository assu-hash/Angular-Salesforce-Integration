import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateAccountrecord } from './create-accountrecord';

describe('CreateAccountrecord', () => {
  let component: CreateAccountrecord;
  let fixture: ComponentFixture<CreateAccountrecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAccountrecord],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateAccountrecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
