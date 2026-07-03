import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Proveedor } from '../../core/models/proveedor';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

@Injectable({ providedIn: 'root' })
export class ProveedorService {
  private readonly API = `${environment.apiUrl}/api/proveedores`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort?: string) {
    return this.http.get<Page<Proveedor>>(this.API, { params: pageParams(page, size, sort) });
  }

  obtenerPorId(id: number) {
    return this.http.get<Proveedor>(`${this.API}/${id}`);
  }

  crear(data: Proveedor) {
    return this.http.post<Proveedor>(this.API, data);
  }

  actualizar(id: number, data: Proveedor) {
    return this.http.put<Proveedor>(`${this.API}/${id}`, data);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
