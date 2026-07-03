import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ProductoService } from '../../../../services/producto/producto.service';
import { MetodoPagoService } from '../../../../services/metodo-pago/metodo-pago.service';
import { VentaService } from '../../../../services/venta/venta.service';
import { Producto } from '../../../../core/models/producto';
import { MetodoPago } from '../../../../core/models/metodo-pago';

interface LineaVenta {
  producto: Producto | null;
  cantidad: number;
}

@Component({
  selector: 'app-venta-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
  ],
  templateUrl: './venta-form.html',
  styleUrl: './venta-form.scss',
})
export default class VentaForm implements OnInit {
  private productoService = inject(ProductoService);
  private metodoPagoService = inject(MetodoPagoService);
  private ventaService = inject(VentaService);
  private router = inject(Router);

  productos = signal<Producto[]>([]);
  metodosPago = signal<MetodoPago[]>([]);
  tipoComprobante: 'BOLETA' | 'FACTURA' = 'BOLETA';
  idMetodoPago: number | null = null;
  lineas: LineaVenta[] = [{ producto: null, cantidad: 1 }];
  guardando = signal(false);
  error = signal('');

  ngOnInit() {
    this.productoService.listar(0, 200).subscribe((page) => this.productos.set(page.content));
    this.metodoPagoService.listar().subscribe((r) => this.metodosPago.set(r));
  }

  agregarLinea() {
    this.lineas.push({ producto: null, cantidad: 1 });
  }

  quitarLinea(i: number) {
    this.lineas.splice(i, 1);
  }

  subtotal(linea: LineaVenta): number {
    return linea.producto ? linea.producto.precio * (linea.cantidad || 0) : 0;
  }

  get total(): number {
    return this.lineas.reduce((acc, l) => acc + this.subtotal(l), 0);
  }

  get esValida(): boolean {
    return !!this.idMetodoPago && this.lineas.length > 0 && this.lineas.every((l) => l.producto && l.cantidad > 0);
  }

  guardar() {
    if (!this.esValida) return;
    this.guardando.set(true);
    this.error.set('');
    this.ventaService
      .crear({
        tipoComprobante: this.tipoComprobante,
        metodoPago: { idMetodoPago: this.idMetodoPago! },
        detalles: this.lineas.map((l) => ({ cantidad: l.cantidad, producto: { idProducto: l.producto!.idProducto! } })),
      })
      .subscribe({
        next: () => this.router.navigate(['/panel/ventas']),
        error: () => {
          this.guardando.set(false);
          this.error.set('No se pudo registrar la venta. Verifica el stock disponible.');
        },
      });
  }
}
