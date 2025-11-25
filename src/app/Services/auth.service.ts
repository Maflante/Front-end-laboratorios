import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:9090/api';
  private currentUser: any = null;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    const token = btoa(username + ':' + password);

    const headers = new HttpHeaders({
      Authorization: 'Basic ' + token
    });

    // Guardamos el token en localStorage para que el interceptor lo use
    localStorage.setItem('basicToken', token);

    return this.http.get(`${this.apiUrl}/auth/me`, { headers });
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios/register`, user);
  }

  setCurrentUser(user: any) {
    this.currentUser = user;
    localStorage.setItem('username', user.username);
    localStorage.setItem('roles', JSON.stringify(user.roles || []));
  }

  getCurrentUser() {
    if (this.currentUser) {
      return this.currentUser;
    }

    const storedUsername = localStorage.getItem('username');
    const storedRoles = localStorage.getItem('roles');
    if (storedUsername) {
      this.currentUser = {
        username: storedUsername,
        roles: storedRoles ? JSON.parse(storedRoles) : []
      };
      return this.currentUser;
    }

    return null;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('username');
    localStorage.removeItem('roles');
    localStorage.removeItem('basicToken');
  }
}
