import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  token: string;
  rol: string;
  nombre: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = environment.apiUrl;
  private readonly TOKEN_KEY = 'lucky_token';
  private readonly ROL_KEY = 'lucky_rol';
  private readonly NOMBRE_KEY = 'lucky_nombre';

  rol = signal<string | null>(localStorage.getItem(this.ROL_KEY));
  nombre = signal<string | null>(localStorage.getItem(this.NOMBRE_KEY));

  constructor(private http: HttpClient, private router: Router) {}

  login(usuario: string, password: string) {
    return this.http.post<LoginResponse>(`${this.API}/auth/login`, { usuario, password });
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ROL_KEY);
    localStorage.removeItem(this.NOMBRE_KEY);
    this.rol.set(null);
    this.nombre.set(null);
    this.router.navigate(['/login']);
  }

  saveSession(res: LoginResponse) {
    localStorage.setItem(this.TOKEN_KEY, res.token);
    localStorage.setItem(this.ROL_KEY, res.rol);
    localStorage.setItem(this.NOMBRE_KEY, res.nombre);
    this.rol.set(res.rol);
    this.nombre.set(res.nombre);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.rol() === 'ADMIN';
  }
}
