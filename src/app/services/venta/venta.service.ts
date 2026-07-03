import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Venta } from '../../core/models/venta';
import { DetalleVenta } from '../../core/models/detalle-venta';
import { Page } from '../../core/models/page';
import { pageParams } from '../../core/utils/pagination.util';

export interface CrearVentaRequest {
  metodoPago: { idMetodoPago: number };
  tipoComprobante?: string;
  detalles: { cantidad: number; producto: { idProducto: number } }[];
}

@Injectable({ providedIn: 'root' })
export class VentaService {
  private readonly API = `${environment.apiUrl}/api/ventas`;

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort = 'fecha,desc') {
    return this.http.get<Page<Venta>>(this.API, { params: pageParams(page, size, sort) });
  }

  obtenerDetalles(idVenta: number) {
    return this.http.get<DetalleVenta[]>(`${this.API}/${idVenta}/detalles`);
  }

  crear(data: CrearVentaRequest) {
    return this.http.post<Venta>(this.API, data);
  }
}
