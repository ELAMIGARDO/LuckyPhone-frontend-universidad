import { Producto } from './producto';

export interface DetalleVenta {
  idDetalle?: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  producto: Producto;
}
