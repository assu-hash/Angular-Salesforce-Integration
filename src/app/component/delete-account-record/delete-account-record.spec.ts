import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteAccountRecord } from './delete-account-record';

describe('DeleteAccountRecord', () => {
  let component: DeleteAccountRecord;
  let fixture: ComponentFixture<DeleteAccountRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteAccountRecord],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteAccountRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
