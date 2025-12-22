import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';


type Role = 'ADMINISTRADOR' | 'TRABAJADOR' | string;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  username: string = '';
  roles: Role[] = [];
  showMenu: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // 1) Intentar cargar desde AuthService (si expone currentUser)
    const user = this.authService.getCurrentUser?.();
    if (user) {
      this.username = user.username ?? '';
      this.roles = this.normalizeRoles(user.roles ?? []);
    }

    // 2) Fallback a localStorage si no hay roles aún
    if (!this.roles.length) {
      const storedRoles = localStorage.getItem('roles');
      try {
        const parsed = storedRoles ? JSON.parse(storedRoles) : [];
        this.roles = this.normalizeRoles(parsed);
      } catch {
        this.roles = [];
      }
    }
    

    // 3) Log para verificar
    console.log('Dashboard roles:', this.roles);
  }

  private normalizeRoles(input: Role[]): Role[] {
    // Acepta formatos como ["ADMIN"], ["ROLE_ADMIN"], objetos, etc.
    return (input ?? [])
      .map(r => {
        if (!r) return '';
        if (typeof r === 'string') return r.toUpperCase();
        // Si viene como objeto {name: 'ADMIN'} o {authority: 'ROLE_ADMIN'}
        const maybe = (r as any).name ?? (r as any).authority ?? '';
        return String(maybe).toUpperCase();
      })
      .filter(r => !!r);
  }

  getInitial(): string {
    return this.username ? this.username.charAt(0).toUpperCase() : '';
  }

  toggleMenu(): void {
    this.showMenu = !this.showMenu;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean {
    // Soporta "ADMIN" y "ROLE_ADMIN"
    return this.roles.some(r => r === 'ADMINISTRADOR');
  }

  isWorker(): boolean {
    // Soporta "TRABAJADOR" y "ROLE_TRABAJADOR"
    return this.roles.some(r => r === 'TRABAJADOR');
  }
    irAGestionUsuarios(): void {
    if (this.isAdmin()) {
      this.router.navigate(['/usuarios/gestion']);
    } else {
      alert('Acceso denegado: solo administradores pueden gestionar usuarios.');
    }
    
  }
    irABuscarExamenes() {    
      if (this.isAdmin()) {
    this.router.navigate(['/examenes/buscar']);
        } else {
      alert('Acceso denegado: solo administradores pueden gestionar usuarios.');
    }
  }
    irAAgregarExamen() {
            if (this.isAdmin()) {
    this.router.navigate(['/examenes/agregar']);
            } else {
      alert('Acceso denegado: solo administradores pueden gestionar usuarios.');
    }
  }
  irAAgregarLaboratorio() {
            if (this.isAdmin()) {
    this.router.navigate(['/examenes/laboratorio']);
            } else {
      alert('Acceso denegado: solo administradores pueden gestionar usuarios.');
    }
  }

}
