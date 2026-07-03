import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CategoriaProducto } from '../../core/models/categoria-producto';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly API = `${environment.apiUrl}/api/categorias`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort?: string) {
    return this.http.get<Page<CategoriaProducto>>(this.API, { params: pageParams(page, size, sort) });
  }

  obtenerPorId(id: number) {
    return this.http.get<CategoriaProducto>(`${this.API}/${id}`);
  }

  crear(data: CategoriaProducto) {
    return this.http.post<CategoriaProducto>(this.API, data);
  }

  actualizar(id: number, data: CategoriaProducto) {
    return this.http.put<CategoriaProducto>(`${this.API}/${id}`, data);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
