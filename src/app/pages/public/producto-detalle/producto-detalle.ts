import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ProductoService } from '../../../services/producto/producto.service';
import { Producto } from '../../../core/models/producto';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.scss',
})
export default class ProductoDetalle implements OnInit {
  private service = inject(ProductoService);
  private route = inject(ActivatedRoute);
  producto = signal<Producto | undefined>(undefined);

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.service.obtenerPublicoPorId(id).subscribe((r) => this.producto.set(r));
  }
}
