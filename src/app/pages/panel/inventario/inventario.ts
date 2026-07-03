import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { InventarioService } from '../../../services/inventario/inventario.service';
import { MovimientoInventario } from '../../../core/models/movimiento-inventario';
import { NuevoMovimientoDialog } from './nuevo-movimiento-dialog/nuevo-movimiento-dialog';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    FormsModule,
  ],
  templateUrl: './inventario.html',
  styleUrl: './inventario.scss',
})
export default class Inventario implements OnInit {
  private service = inject(InventarioService);
  private dialog = inject(MatDialog);
  data = signal<MovimientoInventario[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 10;
  displayedColumns = ['id', 'producto', 'tipo', 'cantidad', 'stockAnterior', 'stockNuevo', 'fecha'];
  filtroTipo = '';
  filtro = '';

  get filtrados(): MovimientoInventario[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((m) => m.producto?.nombre?.toLowerCase().includes(term));
  }

  ngOnInit() {
    this.listar();
  }

  listar() {
    const request = this.filtroTipo
      ? this.service.listarPorTipo(this.filtroTipo, this.pageIndex, this.pageSize)
      : this.service.listar(this.pageIndex, this.pageSize);

    request.subscribe((page) => {
      this.data.set(page.content);
      this.totalElements.set(page.totalElements);
    });
  }

  onFiltroChange() {
    this.pageIndex = 0;
    this.listar();
  }

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.listar();
  }

  nuevoMovimiento() {
    this.dialog
      .open(NuevoMovimientoDialog, { width: '420px' })
      .afterClosed()
      .subscribe((ok) => {
        if (ok) this.listar();
      });
  }
}
