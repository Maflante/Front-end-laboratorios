import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      alert('Debes completar todos los campos');
      return;
    }

    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        console.log('Login exitoso:', res);

        // 👇 Guardamos credenciales y token
        localStorage.setItem('username', this.username);
        localStorage.setItem('roles', JSON.stringify(res.roles));

        if (res.token) {
          localStorage.setItem('token', res.token);
        }

        // Navegamos al dashboard
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error en login:', err);
        alert('Credenciales incorrectas');
      }
    });
  }
}
