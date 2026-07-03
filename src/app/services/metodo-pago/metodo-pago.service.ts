import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { MetodoPago } from '../../core/models/metodo-pago';

@Injectable({ providedIn: 'root' })
export class MetodoPagoService {
  private readonly API = `${environment.apiUrl}/api/metodos-pago`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<MetodoPago[]>(this.API);
  }

  crear(data: MetodoPago) {
    return this.http.post<MetodoPago>(this.API, data);
  }

  actualizar(id: number, data: MetodoPago) {
    return this.http.put<MetodoPago>(`${this.API}/${id}`, data);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
