import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ExamenesService {
  private apiUrl = 'http://localhost:9090/api/analisis'; // ← CORREGIDO

  constructor(private http: HttpClient) {}

  getExamenById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // opcional: listar todos
  getExamenes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}