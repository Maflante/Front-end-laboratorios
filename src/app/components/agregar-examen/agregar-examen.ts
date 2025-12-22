import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-agregar-examen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar-examen.html',
  styleUrls: ['./agregar-examen.scss']
})
export class AgregarExamenComponent {
  nombre = '';
  descripcion = '';
  mensaje = '';
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  guardar() {
    if (!this.nombre || !this.descripcion) {
      this.error = 'Debes completar todos los campos';
      return;
    }

    const nuevoExamen = {
      nombre: this.nombre,
      descripcion: this.descripcion
    };

    this.http.post('http://localhost:9090/api/analisis', nuevoExamen).subscribe({
      next: () => {
        this.mensaje = 'Examen agregado correctamente';
        this.error = '';
        this.nombre = '';
        this.descripcion = '';
      },
      error: () => {
        this.error = 'Error al guardar el examen';
        this.mensaje = '';
      }
    });
  }
}
