import { Component, inject, OnInit, ChangeDetectorRef  } from '@angular/core';
import { ViewChild } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { Table } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { PacienteService } from '../Services/pacientes.service';
import { Data, Paciente } from '../models/Paciente.interface';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { PacienteModal } from "./paciente-modal/paciente-modal";
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ExpCsvModal } from './exp-csv-modal/exp-csv-modal';

@Component({
  selector: 'app-pacientes',
  imports: [
    CardModule,
    TableModule,
    InputTextModule,
    ButtonModule,
    ToastModule,
    ProgressSpinnerModule,
    TooltipModule,
    ConfirmDialogModule,
    PacienteModal,
    ExpCsvModal
],
providers: [ConfirmationService, MessageService],
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css',
})
export class Pacientes implements OnInit{
  @ViewChild('dt') tabla!: Table;
  pacientes: Data[]=[];
  cargando=true;
  modalVisible = false;
  pacienteSeleccionado: any = null;
  modalExportar = false;
  private readonly pacienteService= inject(PacienteService);
  private readonly cdr=  inject(ChangeDetectorRef);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  ngOnInit(): void {
    this.getPacientes();
  }

  filtrar(event: Event) {
  const valor = (event.target as HTMLInputElement).value;
  this.tabla.filterGlobal(valor, 'contains');
}

  getPacientes(){
    this.cargando=true;
    this.pacienteService.getPacientes().pipe(finalize(() => this.cargando = false)).subscribe({
      next: (resp: Paciente)=>{
        this.pacientes=resp.data;
        this.cargando=false;
        this.cdr.detectChanges();

      },
      error: (err)=>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al eliminar en la bd' });
      this.cargando=false;
      }
    })
  }

  abrirModal(paciente?: any) {
  this.pacienteSeleccionado = paciente ?? null;
  this.modalVisible = true;
}

eliminarPaciente(id:number,event: Event){
   this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: 'Esta seguro que desea borrar este paciente?',
            header: 'Eliminar paciente',
            icon: 'pi pi-info-circle',
            rejectLabel: 'Cancel',
            rejectButtonProps: {
                label: 'Cancelar',
                severity: 'secondary',
                outlined: true
            },
            acceptButtonProps: {
                label: 'Eliminar',
                severity: 'danger'
            },
            accept: () => {
              this.pacienteService.deletePacientes(id).subscribe({
                next: ()=>{
                  this.messageService.add({ severity: 'success', summary: 'Eliminado!', detail: `Se elimino el registro exitosamente` });
                  this.getPacientes();
                },
                error: ()=>{this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al eliminar en la bd' });}
              });
            }
        });
    }
}
