import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CategoriaService } from '../../../services/categoria/categoria.service';
import { CategoriaProducto } from '../../../core/models/categoria-producto';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
  ],
  templateUrl: './categorias.html',
  styleUrl: './categorias.scss',
})
export default class Categorias implements OnInit {
  private service = inject(CategoriaService);

  data = signal<CategoriaProducto[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 10;
  filtro = '';
  displayedColumns = ['id', 'nombre', 'descripcion', 'estado', 'acciones'];

  get filtrados(): CategoriaProducto[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((c) => c.nombre.toLowerCase().includes(term));
  }

  ngOnInit() {
    this.listar();
  }

  listar() {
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

  eliminar(id: number) {
    if (confirm('¿Eliminar categoría?')) this.service.eliminar(id).subscribe(() => this.listar());
  }
}
