import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Producto } from '../../core/models/producto';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

export interface BuscarProductoParams {
  nombre?: string;
  idCategoria?: number;
  idProveedor?: number;
  precioMin?: number;
  precioMax?: number;
  codigoBarras?: string;
  stockMenorQue?: number;
}

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private readonly API = `${environment.apiUrl}/products`;
  private readonly PUBLIC_API = `${environment.apiUrl}/api/public/productos`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort?: string) {
    return this.http.get<Page<Producto>>(this.API, { params: pageParams(page, size, sort) });
  }

  obtenerPorId(id: number) {
    return this.http.get<Producto>(`${this.API}/${id}`);
  }

  crear(producto: Producto) {
    return this.http.post<Producto>(this.API, producto);
  }

  actualizar(id: number, producto: Producto) {
    return this.http.put<Producto>(`${this.API}/${id}`, producto);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  buscar(filtros: BuscarProductoParams, page = 0, size = 10, sort?: string) {
    let params = pageParams(page, size, sort);
    Object.entries(filtros).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params = params.set(k, v);
    });
    return this.http.get<Page<Producto>>(`${this.API}/buscar`, { params });
  }

  listarPublico(page = 0, size = 10, sort?: string) {
    return this.http.get<Page<Producto>>(this.PUBLIC_API, { params: pageParams(page, size, sort) });
  }

  obtenerPublicoPorId(id: number) {
    return this.http.get<Producto>(`${this.PUBLIC_API}/${id}`);
  }
}
