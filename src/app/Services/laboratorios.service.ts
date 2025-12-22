// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class LaboratoriosService {
//   private apiUrl = 'http://localhost:9090/api/laboratorios';

//   constructor(private http: HttpClient) {}

//   getLaboratorioById(id: number): Observable<any> {
//     return this.http.get<any>(`${this.apiUrl}/${id}`);
//   }

//   getLaboratorios(): Observable<any[]> {
//     return this.http.get<any[]>(this.apiUrl);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LaboratoriosService {
  private apiUrl = 'http://localhost:9090/api/laboratorios';

  constructor(private http: HttpClient) {}

  getLaboratorios(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
