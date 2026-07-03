import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ProductoService } from '../../../../services/producto/producto.service';
import { InventarioService } from '../../../../services/inventario/inventario.service';
import { Producto } from '../../../../core/models/producto';

@Component({
  selector: 'app-nuevo-movimiento-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule],
  templateUrl: './nuevo-movimiento-dialog.html',
  styleUrl: './nuevo-movimiento-dialog.scss',
})
export class NuevoMovimientoDialog implements OnInit {
  private productoService = inject(ProductoService);
  private inventarioService = inject(InventarioService);
  private dialogRef = inject(MatDialogRef<NuevoMovimientoDialog>);

  productos = signal<Producto[]>([]);
  idProducto: number | null = null;
  tipo: 'ENTRADA' | 'SALIDA' | 'AJUSTE' = 'ENTRADA';
  cantidad = 1;
  observacion = '';
  guardando = signal(false);
  error = signal('');

  ngOnInit() {
    this.productoService.listar(0, 200).subscribe((page) => this.productos.set(page.content));
  }

  get esValido(): boolean {
    return !!this.idProducto && this.cantidad > 0;
  }

  guardar() {
    if (!this.esValido) return;
    this.guardando.set(true);
    this.error.set('');
    this.inventarioService
      .registrar({ producto: { idProducto: this.idProducto! }, tipo: this.tipo, cantidad: this.cantidad, observacion: this.observacion || undefined })
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: () => {
          this.guardando.set(false);
          this.error.set('No se pudo registrar el movimiento.');
        },
      });
  }
}
