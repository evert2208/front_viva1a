import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Paciente } from '../models/Paciente.interface';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private apiUrl = 'https://localhost:7275/api';
  private readonly http = inject(HttpClient);

  getPacientes(): Observable<Paciente> {
  return this.http.get<Paciente>(`${this.apiUrl}/patients`);
}

postPacientes(form: any){
  return this.http.post(`${this.apiUrl}/patients`, form)
}

putPacientes(form: any, id: number){
  return this.http.put(`${this.apiUrl}/patients/${id}`, form)
}

deletePacientes(id: number){
return this.http.delete(`${this.apiUrl}/patients/${id}`)
}

getPacienteFechaCreacion(fecha: string): Observable<Paciente[]>{
 return this.http.get<Paciente[]>(`${this.apiUrl}/patients/fechaCreacion?fecha=${fecha}`);
}

}
