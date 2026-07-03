import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Usuario } from '../../core/models/usuario';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

// El backend siempre responde con UsuarioResponseDTO: el rol viaja como
// nombre de rol en texto plano (p.ej. "ADMIN"), no como el objeto Rol.
export interface UsuarioResponse extends Omit<Usuario, 'rol'> {
  rol: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly API = `${environment.apiUrl}/api/usuarios`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort?: string) {
    return this.http.get<Page<UsuarioResponse>>(this.API, { params: pageParams(page, size, sort) });
  }

  obtenerPorId(id: number) {
    return this.http.get<UsuarioResponse>(`${this.API}/${id}`);
  }

  crear(data: Usuario) {
    return this.http.post<UsuarioResponse>(this.API, data);
  }

  actualizar(id: number, data: Usuario) {
    return this.http.put<UsuarioResponse>(`${this.API}/${id}`, data);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
