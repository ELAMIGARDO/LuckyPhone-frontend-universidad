import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ProductoService } from '../../../services/producto/producto.service';
import { Producto } from '../../../core/models/producto';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule, MatPaginatorModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export default class Catalogo implements OnInit {
  private service = inject(ProductoService);
  data = signal<Producto[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 12;
  filtro = '';

  get productosFiltrados(): Producto[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((p) => p.nombre.toLowerCase().includes(term));
  }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.listarPublico(this.pageIndex, this.pageSize).subscribe((page) => {
      this.data.set(page.content);
      this.totalElements.set(page.totalElements);
    });
  }

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.cargar();
  }
}
