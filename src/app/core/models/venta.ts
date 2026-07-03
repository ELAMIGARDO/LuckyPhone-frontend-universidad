import { Usuario } from './usuario';
import { MetodoPago } from './metodo-pago';

export interface Venta {
  idVenta?: number;
  fecha: string;
  total: number;
  tipoComprobante?: string;
  estadoVenta: string;
  usuario: Usuario;
  metodoPago: MetodoPago;
}
