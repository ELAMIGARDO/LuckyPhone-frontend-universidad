import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ProveedorService } from '../../../../services/proveedor/proveedor.service';

@Component({
  selector: 'app-proveedor-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './proveedor-form.html',
  styleUrl: './proveedor-form.scss',
})
export default class ProveedorForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProveedorService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  editId?: number;

  form = this.fb.nonNullable.group({
    nombreEmpresa: ['', Validators.required],
    telefono: [''],
    direccion: [''],
    estado: [true],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      this.service.obtenerPorId(this.editId).subscribe((p) => this.form.patchValue(p));
    }
  }

  guardar() {
    if (this.form.invalid) return;
    const obs = this.editId
      ? this.service.actualizar(this.editId, this.form.getRawValue())
      : this.service.crear(this.form.getRawValue());
    obs.subscribe(() => this.router.navigate(['/panel/proveedores']));
  }
}
