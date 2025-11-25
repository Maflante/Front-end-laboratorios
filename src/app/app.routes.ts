import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { GestionUsuariosComponent } from './components/gestion-usuarios/gestion-usuarios';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },  
{ path: 'usuarios/gestion', component: GestionUsuariosComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
