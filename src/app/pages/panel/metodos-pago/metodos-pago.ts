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
import { MetodoPagoService } from '../../../services/metodo-pago/metodo-pago.service';
import { MetodoPago } from '../../../core/models/metodo-pago';

@Component({
  selector: 'app-metodos-pago',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './metodos-pago.html',
  styleUrl: './metodos-pago.scss',
})
export default class MetodosPago implements OnInit {
  private service = inject(MetodoPagoService);
  data = signal<MetodoPago[]>([]);
  filtro = '';
  displayedColumns = ['id', 'nombre', 'estado', 'acciones'];

  get filtrados(): MetodoPago[] {
    const term = this.filtro.trim().toLowerCase();
    if (!term) return this.data();
    return this.data().filter((m) => m.nombre.toLowerCase().includes(term));
  }

  ngOnInit() { this.listar(); }
  private listar() { this.service.listar().subscribe((r) => this.data.set(r)); }

  eliminar(id: number) {
    if (confirm('¿Eliminar método de pago?')) this.service.eliminar(id).subscribe(() => this.listar());
  }
}
