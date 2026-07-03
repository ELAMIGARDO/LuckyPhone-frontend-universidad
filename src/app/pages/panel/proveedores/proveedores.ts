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
import { ProveedorService } from '../../../services/proveedor/proveedor.service';
import { Proveedor } from '../../../core/models/proveedor';

@Component({
  selector: 'app-proveedores',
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
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.scss',
})
export default class Proveedores implements OnInit {
  private service = inject(ProveedorService);
  data = signal<Proveedor[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 10;
  filtro = '';
  displayedColumns = ['id', 'empresa', 'telefono', 'direccion', 'estado', 'acciones'];

  get filtrados(): Proveedor[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((p) => p.nombreEmpresa.toLowerCase().includes(term));
  }

  ngOnInit() { this.listar(); }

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
    if (confirm('¿Eliminar?')) this.service.eliminar(id).subscribe(() => this.listar());
  }
}
