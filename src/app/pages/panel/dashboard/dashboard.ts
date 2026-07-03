import { Component, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ProductoService } from '../../../services/producto/producto.service';
import { VentaService } from '../../../services/venta/venta.service';
import { UsuarioService } from '../../../services/usuario/usuario.service';

const STOCK_BAJO_UMBRAL = 5;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export default class Dashboard implements OnInit {
  private productoService = inject(ProductoService);
  private ventaService = inject(VentaService);
  private usuarioService = inject(UsuarioService);

  totalProductos = signal<number | null>(null);
  totalVentas = signal<number | null>(null);
  totalUsuarios = signal<number | null>(null);
  stockBajo = signal<number | null>(null);

  ngOnInit() {
    this.productoService.listar(0, 1).subscribe((page) => this.totalProductos.set(page.totalElements));
    this.ventaService.listar(0, 1).subscribe((page) => this.totalVentas.set(page.totalElements));
    this.usuarioService.listar(0, 1).subscribe((page) => this.totalUsuarios.set(page.totalElements));
    this.productoService.buscar({ stockMenorQue: STOCK_BAJO_UMBRAL }, 0, 1).subscribe((page) => this.stockBajo.set(page.totalElements));
  }
}
