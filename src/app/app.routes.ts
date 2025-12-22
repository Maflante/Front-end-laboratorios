import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { GestionUsuariosComponent } from './components/gestion-usuarios/gestion-usuarios';
import { BuscarExamenesComponent } from './components/buscar-examenes/buscar-examenes';
import { AgregarExamenComponent } from './components/agregar-examen/agregar-examen';
import { AgregarLaboratorioComponent } from './components/agregar-laboratorio/agregar-laboratorio';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },  
  { path: 'usuarios/gestion', component: GestionUsuariosComponent },
  { path: 'examenes/buscar', component: BuscarExamenesComponent },
  { path: 'examenes/agregar', component: AgregarExamenComponent },
  { path: 'examenes/laboratorio', component: AgregarLaboratorioComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
