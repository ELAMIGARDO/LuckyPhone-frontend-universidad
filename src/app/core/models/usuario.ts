import { Rol } from './rol';

export interface Usuario {
  idUsuario?: number;
  nombre: string;
  usuario: string;
  password?: string;
  estado: boolean;
  rol: Rol;
  fechaCreacion?: string;
}
