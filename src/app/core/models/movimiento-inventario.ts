import { Producto } from './producto';

export interface MovimientoInventario {
  idMovimiento?: number;
  producto: Producto;
  tipo: 'ENTRADA' | 'SALIDA' | 'AJUSTE';
  cantidad: number;
  stockAnterior?: number;
  stockNuevo?: number;
  observacion?: string;
  fechaCreacion?: string;
}
