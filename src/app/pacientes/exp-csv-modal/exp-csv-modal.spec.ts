import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpCsvModal } from './exp-csv-modal';

describe('ExpCsvModal', () => {
  let component: ExpCsvModal;
  let fixture: ComponentFixture<ExpCsvModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpCsvModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpCsvModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
