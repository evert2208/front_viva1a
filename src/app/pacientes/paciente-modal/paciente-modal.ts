import { Component, EventEmitter, inject, Input, OnChanges, OnInit, Output, signal  } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { PacienteService } from '../../Services/pacientes.service';
import { finalize } from 'rxjs';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-paciente-modal',
  imports: [
    ReactiveFormsModule,
    DialogModule,
    DatePickerModule,
    SelectModule,
    InputTextModule,
    ButtonModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './paciente-modal.html',
  styleUrl: './paciente-modal.css',
})
export class PacienteModal implements OnInit, OnChanges {

  @Input() visible = false;
  @Input() paciente: any = null;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() onGuardar = new EventEmitter<any>();
  form!: FormGroup;
  esEdicion = false;
  tiposDocumento = ['CC', 'CE', 'Pasaporte', 'TI'];
  guardando= signal(false);;
  private readonly fb= inject(FormBuilder);
  private readonly pacienteService= inject(PacienteService);
   private messageService = inject(MessageService);

   ngOnInit(): void {
    this.form = this.fb.group({
      documentType:   ['', Validators.required],
      documentNumber: ['', Validators.required],
      firstName:      ['', Validators.required],
      lastName:       ['', Validators.required],
      birthDate:      ['', Validators.required],
      phoneNumber:    ['', Validators.required],
      email:          ['', [Validators.required, Validators.email]]
    });
  }

  ngOnChanges() {
    if (this.visible) {
      this.esEdicion = !!this.paciente;
      this.form.reset();

      if (this.paciente) {
        this.form.patchValue(this.paciente);
      }
    }
  }

  invalid(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control?.invalid && control?.touched);
  }

  guardar() {
    if (this.form.invalid) {
      return;
    }
    this.guardando.set(true);
    const payload = {
      ...this.form.value,
      birthDate: this.formatDate(this.form.value.birthDate)
    };

    if(this.paciente==null){
      this.pacienteService.postPacientes(payload).pipe(
      finalize(() => this.guardando.set(false))).subscribe({
        next: (resp:any)=> {
          this.messageService.add({ severity: 'success', summary: 'Guardado Exitoso!', detail: `Se guardo exitosamente. id # ${resp.patientId}` });
          this.onGuardar.emit(true);
          this.cerrar();
        },
        error: (err)=>{
           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar en la bd' });
        }
      })
    }else {
      this.pacienteService.putPacientes(payload,this.paciente.patientId).pipe(
      finalize(() => this.guardando.set(false))).subscribe({
        next: ()=> {
          this.messageService.add({ severity: 'success', summary: 'Guardado Exitoso!', detail: `Se Actualizo exitosamente` });
          this.onGuardar.emit(true);
          this.cerrar();
        },
        error: ()=>{
           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar en la bd' });
        }
      })
    }

  }

  cerrar() {
    this.visibleChange.emit(false);
    this.form.reset();
  }

  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

}
