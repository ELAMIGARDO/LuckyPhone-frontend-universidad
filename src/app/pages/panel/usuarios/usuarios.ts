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
import { UsuarioService, UsuarioResponse } from '../../../services/usuario/usuario.service';

@Component({
  selector: 'app-usuarios',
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
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export default class Usuarios implements OnInit {
  private service = inject(UsuarioService);
  data = signal<UsuarioResponse[]>([]);
  totalElements = signal(0);
  pageIndex = 0;
  pageSize = 10;
  filtro = '';
  displayedColumns = ['id', 'nombre', 'usuario', 'rol', 'estado', 'acciones'];

  get filtrados(): UsuarioResponse[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((u) => u.nombre.toLowerCase().includes(term) || u.usuario.toLowerCase().includes(term));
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

  eliminar(id: number) { if (confirm('¿Eliminar usuario?')) this.service.eliminar(id).subscribe(() => this.listar()); }
}
