import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-agregar-laboratorio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar-laboratorio.html',
  styleUrls: ['./agregar-laboratorio.scss']
})
export class AgregarLaboratorioComponent {
  nombre = '';
  capacidad: number | null = null;
  estado = 'Activo';
  mensaje = '';
  error = '';

  constructor(private http: HttpClient) {}

  guardar() {
    if (!this.nombre || !this.capacidad) {
      this.error = 'Debes completar todos los campos';
      return;
    }

    const nuevoLaboratorio = {
      nombre: this.nombre,
      capacidad: this.capacidad,
      estado: this.estado
    };

    this.http.post('http://localhost:9090/api/laboratorios', nuevoLaboratorio).subscribe({
      next: () => {
        this.mensaje = 'Laboratorio agregado correctamente';
        this.error = '';
        this.nombre = '';
        this.capacidad = null;
        this.estado = 'Activo';
      },
      error: () => {
        this.error = 'Error al guardar el laboratorio';
        this.mensaje = '';
      }
    });
  }
}