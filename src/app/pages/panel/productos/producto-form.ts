import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ProductoService } from '../../../services/producto/producto.service';
import { CategoriaService } from '../../../services/categoria/categoria.service';
import { ProveedorService } from '../../../services/proveedor/proveedor.service';
import { CategoriaProducto } from '../../../core/models/categoria-producto';
import { Proveedor } from '../../../core/models/proveedor';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.scss',
})
export default class ProductoForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProductoService);
  private catService = inject(CategoriaService);
  private provService = inject(ProveedorService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  editId?: number;
  categorias = signal<CategoriaProducto[]>([]);
  proveedores = signal<Proveedor[]>([]);

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    descripcion: [''],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    codigoBarras: [''],
    estado: [true],
    idCategoria: [0, Validators.required],
    idProveedor: [null as number | null],
  });

  guardarError = signal('');

  ngOnInit() {
    this.catService.listar(0, 100).subscribe((page) => this.categorias.set(page.content));
    this.provService.listar(0, 100).subscribe((page) => this.proveedores.set(page.content));
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      this.service.obtenerPorId(this.editId).subscribe((p) =>
        this.form.patchValue({ ...p, idCategoria: p.categoria?.idCategoria, idProveedor: p.proveedor?.idProveedor ?? null } as any),
      );
    }
  }

  guardar() {
    if (this.form.invalid) return;
    this.guardarError.set('');
    const { idCategoria, idProveedor, ...rest } = this.form.getRawValue();
    const value: any = { ...rest, categoria: { idCategoria }, proveedor: idProveedor ? { idProveedor } : null };
    const obs = this.editId ? this.service.actualizar(this.editId, value) : this.service.crear(value);
    obs.subscribe({
      next: () => this.router.navigate(['/panel/productos']),
      error: () => this.guardarError.set('No se pudo guardar el producto.'),
    });
  }
}
