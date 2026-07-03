import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { VentaService } from '../../../services/venta/venta.service';
import { Venta } from '../../../core/models/venta';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatFormFieldModule, MatInputModule, MatPaginatorModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.scss',
})
export default class Ventas implements OnInit {
  private service = inject(VentaService);
  private router = inject(Router);
  data = signal<Venta[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 10;
  filtro = '';
  displayedColumns = ['id', 'fecha', 'total', 'usuario', 'metodoPago', 'estado', 'acciones'];

  get filtrados(): Venta[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter(
      (v) => v.usuario?.nombre?.toLowerCase().includes(term) || v.metodoPago?.nombre?.toLowerCase().includes(term) || v.estadoVenta?.toLowerCase().includes(term),
    );
  }

  ngOnInit() {
    this.listar();
  }

  private listar() {
    this.service.listar(this.pageIndex, this.pageSize).subscribe((page) => {
      this.data.set(page.content);
      this.totalElements.set(page.totalElements);
    });
  }

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.listar();
  }

  verDetalle(v: Venta) {
    this.router.navigate(['/panel/ventas', v.idVenta], { state: { venta: v } });
  }
}
