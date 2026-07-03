import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VentaService } from '../../../../services/venta/venta.service';
import { Venta } from '../../../../core/models/venta';
import { DetalleVenta } from '../../../../core/models/detalle-venta';

@Component({
  selector: 'app-venta-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './venta-detalle.html',
  styleUrl: './venta-detalle.scss',
})
export default class VentaDetalle implements OnInit {
  private service = inject(VentaService);
  private route = inject(ActivatedRoute);

  idVenta = 0;
  venta: Venta | null = null;
  detalles = signal<DetalleVenta[]>([]);
  displayedColumns = ['producto', 'cantidad', 'precioUnitario', 'subtotal'];

  ngOnInit() {
    this.idVenta = Number(this.route.snapshot.paramMap.get('id'));
    this.venta = (history.state?.venta as Venta) ?? null;
    this.service.obtenerDetalles(this.idVenta).subscribe((r) => this.detalles.set(r));
  }

  get total(): number {
    return this.detalles().reduce((acc, d) => acc + d.subtotal, 0);
  }
}
