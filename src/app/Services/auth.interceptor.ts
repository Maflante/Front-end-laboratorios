import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

export function authInterceptor(req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> {
  const basicToken = localStorage.getItem('basicToken');
  const bearerToken = localStorage.getItem('token');

  let authReq = req;

  if (bearerToken) {
    authReq = req.clone({ setHeaders: { Authorization: `Bearer ${bearerToken}` } });
  } else if (basicToken) {
    authReq = req.clone({ setHeaders: { Authorization: `Basic ${basicToken}` } });
  }

  return next(authReq);
}
