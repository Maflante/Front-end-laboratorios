import { Component } from '@angular/core';
imports: [CommonModule, FormsModule, RouterLink]
import { ExamenesService } from '../../Services/examenes.service';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-buscar-examenes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar-examenes.html',
  styleUrls: ['./buscar-examenes.scss']
})
export class BuscarExamenesComponent {
  examenId: number | null = null;   // 👈 aquí declaramos la propiedad
  examen: any = null;
  errorMessage = '';

  constructor(private examenesService: ExamenesService) {}

  buscar() {
    if (!this.examenId) {
      this.errorMessage = 'Debes ingresar un ID válido';
      return;
    }

    this.examenesService.getExamenById(this.examenId).subscribe({
      next: (res) => {
        this.examen = res;
        this.errorMessage = '';
      },
      error: () => {
        this.examen = null;
        this.errorMessage = 'No se encontró el examen';
      }
    });
  }
}
