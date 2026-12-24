import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GetByID } from './get-by-id';

describe('GetByID', () => {
  let component: GetByID;
  let fixture: ComponentFixture<GetByID>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetByID],
    }).compileComponents();

    fixture = TestBed.createComponent(GetByID);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
