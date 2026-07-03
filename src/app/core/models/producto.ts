import { CategoriaProducto } from './categoria-producto';
import { Proveedor } from './proveedor';

export interface Producto {
  idProducto?: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  codigoBarras?: string;
  estado: boolean;
  categoria: CategoriaProducto;
  proveedor?: Proveedor;
  fechaCreacion?: string;
}
