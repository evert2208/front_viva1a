import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnChanges, Output, signal } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { MessageModule } from 'primeng/message';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { PacienteService } from '../../Services/pacientes.service';
import { DialogModule } from 'primeng/dialog';


@Component({
  selector: 'app-exp-csv-modal',
  imports: [
    MessageModule,
    FormsModule,
    DatePickerModule,
    ButtonModule,
    DialogModule,
    MessageModule
  ],
  templateUrl: './exp-csv-modal.html',
  styleUrl: './exp-csv-modal.css',
})
export class ExpCsvModal implements OnChanges{

  private readonly pacienteService= inject(PacienteService);
   private readonly cdr=  inject(ChangeDetectorRef);

  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  fechaDesde: Date | null = null;
  totalRegistros: number | null = null;
  pacientes: any[] = [];
  consultando = signal(false);
  exportando = signal(false);
  intentoExportar = false;


  ngOnChanges() {
    Promise.resolve().then(() => {
    if (!this.visible) this.resetear();
  });
  }

  consultar() {
    this.intentoExportar = true;
    if (!this.fechaDesde) return;

    this.consultando.set(true);
    const fecha = this.formatDate(this.fechaDesde);

    this.pacienteService.getPacienteFechaCreacion(fecha).pipe(
      finalize(() => {this.consultando.set(false); this.cdr.detectChanges();})
    ).subscribe({
      next: (data) => {
        this.pacientes = data;
        this.totalRegistros = data.length;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  exportarCSV() {
    if (!this.pacientes.length) return;

    this.exportando.set(true);

    setTimeout(() => {
      const csv = this.generarCSV(this.pacientes);
      this.descargarArchivo(csv, `pacientes_desde_${this.formatDate(this.fechaDesde!)}.csv`);
      this.exportando.set(false);
      this.cerrar();
    }, 500);
  }

  private generarCSV(data: any[]): string {
    if (!data.length) return '';

    const headers = Object.keys(data[0]);
    const filas = data.map(row =>
      headers.map(h => {
        const val = row[h] ?? '';

        return String(val).includes(',') ? `"${val}"` : val;
      }).join(',')
    );

    return [headers.join(','), ...filas].join('\n');
  }

  private descargarArchivo(contenido: string, nombreArchivo: string) {
    const blob = new Blob(['\ufeff' + contenido],
      { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    a.click();
    URL.revokeObjectURL(url);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  cerrar() {
    this.visibleChange.emit(false);
  }

  resetear() {
    this.fechaDesde = null;
    this.totalRegistros = null;
    this.pacientes = [];
    this.intentoExportar = false;
  }
}
