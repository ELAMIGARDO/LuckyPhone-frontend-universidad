import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProductoService } from '../../../services/producto/producto.service';
import { CategoriaService } from '../../../services/categoria/categoria.service';
import { ProveedorService } from '../../../services/proveedor/proveedor.service';
import { AuthService } from '../../../services/auth/auth.service';
import { Producto } from '../../../core/models/producto';
import { CategoriaProducto } from '../../../core/models/categoria-producto';
import { Proveedor } from '../../../core/models/proveedor';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
})
export default class Productos implements OnInit {
  private service = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private proveedorService = inject(ProveedorService);
  auth = inject(AuthService);

  data = signal<Producto[]>([]);
  totalElements = signal(0);
  categorias = signal<CategoriaProducto[]>([]);
  proveedores = signal<Proveedor[]>([]);
  pageIndex = 0;
  pageSize = 10;
  displayedColumns = ['id', 'nombre', 'precio', 'stock', 'categoria', 'estado', 'acciones'];

  nombre = '';
  idCategoria: number | null = null;
  idProveedor: number | null = null;
  precioMin: number | null = null;
  precioMax: number | null = null;
  codigoBarras = '';
  stockMenorQue: number | null = null;

  ngOnInit() {
    this.categoriaService.listar(0, 100, 'nombre').subscribe((page) => this.categorias.set(page.content));
    this.proveedorService.listar(0, 100, 'nombreEmpresa').subscribe((page) => this.proveedores.set(page.content));
    this.cargar();
  }

  private hayFiltros(): boolean {
    return !!(
      this.nombre.trim() ||
      this.idCategoria ||
      this.idProveedor ||
      this.precioMin != null ||
      this.precioMax != null ||
      this.codigoBarras.trim() ||
      this.stockMenorQue != null
    );
  }

  cargar() {
    const request = this.hayFiltros()
      ? this.service.buscar(
          {
            nombre: this.nombre.trim() || undefined,
            idCategoria: this.idCategoria ?? undefined,
            idProveedor: this.idProveedor ?? undefined,
            precioMin: this.precioMin ?? undefined,
            precioMax: this.precioMax ?? undefined,
            codigoBarras: this.codigoBarras.trim() || undefined,
            stockMenorQue: this.stockMenorQue ?? undefined,
          },
          this.pageIndex,
          this.pageSize,
        )
      : this.service.listar(this.pageIndex, this.pageSize);

    request.subscribe((page) => {
      this.data.set(page.content);
      this.totalElements.set(page.totalElements);
    });
  }

  buscar() {
    this.pageIndex = 0;
    this.cargar();
  }

  limpiarFiltros() {
    this.nombre = '';
    this.idCategoria = null;
    this.idProveedor = null;
    this.precioMin = null;
    this.precioMax = null;
    this.codigoBarras = '';
    this.stockMenorQue = null;
    this.buscar();
  }

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.cargar();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar producto?')) {
      this.service.eliminar(id).subscribe(() => this.cargar());
    }
  }
}
