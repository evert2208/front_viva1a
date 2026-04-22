import { Routes } from '@angular/router';
import { Pacientes } from './pacientes/pacientes';

export const routes: Routes = [
    { path: '', redirectTo: 'Pacientes', pathMatch: 'full' },
    { path: 'Pacientes', component: Pacientes },
    { path: '**', redirectTo: 'Pacientes' }
];
