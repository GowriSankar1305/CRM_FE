import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RegisterRequest, RegisterResponse } from './register.models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RegisterApiService {
  private readonly registerUrl = `${environment.apiBaseUrl.replace(/\/$/, '')}/auth/user/register`;

  constructor(private readonly http: HttpClient) {}

  register(request: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(this.registerUrl, request);
  }
}
