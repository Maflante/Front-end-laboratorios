import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,FormsModule, RouterLink], // ← IMPORTANTE
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {
  username = '';
  password = '';
  rolId = 2;

  constructor(private authService: AuthService) {}

  register() {
    const user = {
      username: this.username,
      password: this.password,
      rol: { id: this.rolId }
    };

    this.authService.register(user).subscribe({
      next: () => alert('Usuario registrado'),
      error: () => alert('Error al registrar')
    });
  }
}