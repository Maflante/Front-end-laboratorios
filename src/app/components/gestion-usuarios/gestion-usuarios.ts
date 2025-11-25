import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { UsuariosService } from '../../Services/usuarios.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-gestion-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-usuarios.html',
  styleUrls: ['./gestion-usuarios.scss']
})
export class GestionUsuariosComponent implements OnInit {
  roles: string[] = [];
  usuarios: Usuario[] = [];

  // catálogo de roles disponibles para el select
  rolesDisponibles = [
    { id: 1, nombre: 'ADMINISTRADOR' },
    { id: 2, nombre: 'TRABAJADOR' }
  ];

  // nuevo usuario con estructura correcta
  nuevoUsuario: Usuario = {
    username: '',
    password: '',
    rol: { id: 0, nombre: '' }
  };

  editarUsuarioModel: Usuario | null = null;
  buscarId: number | null = null;

  constructor(private usuariosService: UsuariosService, private router: Router) {}

  ngOnInit(): void {
    const storedRoles = localStorage.getItem('roles');
    this.roles = storedRoles ? JSON.parse(storedRoles) : [];

    if (!this.isAdmin()) {
      alert('Acceso denegado: solo administradores pueden gestionar usuarios.');
      this.router.navigate(['/dashboard']);
    } else {
      this.listar();
    }
  }

  isAdmin(): boolean {
    return this.roles.some(r => r === 'ADMINISTRADOR');
  }

  isWorker(): boolean {
    return this.roles.some(r => r === 'TRABAJADOR');
  }

  listar(): void {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: (err: HttpErrorResponse) => this.mostrarError('listar usuarios', err)
    });
  }

  buscarPorId(): void {
    if (!this.buscarId) return;
    this.usuariosService.getUsuarioById(this.buscarId).subscribe({
      next: (u) => this.usuarios = u ? [u] : [],
      error: (err: HttpErrorResponse) => this.mostrarError('buscar usuario por ID', err)
    });
  }

  agregar(): void {
    this.usuariosService.crearUsuario(this.nuevoUsuario).subscribe({
      next: () => {
        this.listar();
        this.nuevoUsuario = { username: '', password: '', rol: { id: 0, nombre: '' } };
      },
      error: (err: HttpErrorResponse) => this.mostrarError('crear usuario', err)
    });
  }

  prepararEdicion(u: Usuario): void {
    // al editar, mantenemos la estructura correcta
    this.editarUsuarioModel = { ...u, password: '' };
  }

  confirmarEdicion(): void {
    if (!this.editarUsuarioModel) return;
    const { id, ...rest } = this.editarUsuarioModel;
    this.usuariosService.editarUsuario(id!, rest as Usuario).subscribe({
      next: () => {
        this.editarUsuarioModel = null;
        this.listar();
      },
      error: (err: HttpErrorResponse) => this.mostrarError('editar usuario', err)
    });
  }

  eliminar(id: number): void {
    this.usuariosService.eliminarUsuario(id).subscribe({
      next: () => this.listar(),
      error: (err: HttpErrorResponse) => this.mostrarError('eliminar usuario', err)
    });
  }

  private mostrarError(accion: string, err: HttpErrorResponse): void {
    console.error(`Error al ${accion}`, err.status, err.message, err.error);
    alert(`No se pudo ${accion}. Código: ${err.status}`);
  }
}
