import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacienteModal } from './paciente-modal';

describe('PacienteModal', () => {
  let component: PacienteModal;
  let fixture: ComponentFixture<PacienteModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacienteModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PacienteModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
