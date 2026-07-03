import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { MovimientoInventario } from '../../core/models/movimiento-inventario';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly API = `${environment.apiUrl}/api/inventario`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort = 'fechaCreacion,desc') {
    return this.http.get<Page<MovimientoInventario>>(this.API, { params: pageParams(page, size, sort) });
  }

  listarPorProducto(idProducto: number, page = 0, size = 10) {
    return this.http.get<Page<MovimientoInventario>>(`${this.API}/producto/${idProducto}`, { params: pageParams(page, size) });
  }

  listarPorTipo(tipo: string, page = 0, size = 10) {
    return this.http.get<Page<MovimientoInventario>>(`${this.API}/tipo/${tipo}`, { params: pageParams(page, size) });
  }

  registrar(data: { producto: { idProducto: number }; tipo: 'ENTRADA' | 'SALIDA' | 'AJUSTE'; cantidad: number; observacion?: string }) {
    return this.http.post<MovimientoInventario>(this.API, data);
  }
}
