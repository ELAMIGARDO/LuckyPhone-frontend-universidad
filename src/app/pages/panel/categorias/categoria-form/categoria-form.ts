import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CategoriaService } from '../../../../services/categoria/categoria.service';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.scss',
})
export default class CategoriaForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(CategoriaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  editId?: number;

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    descripcion: [''],
    estado: [true],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      this.service.obtenerPorId(this.editId).subscribe((c) => this.form.patchValue(c));
    }
  }

  guardar() {
    if (this.form.invalid) return;
    const obs = this.editId
      ? this.service.actualizar(this.editId, this.form.getRawValue())
      : this.service.crear(this.form.getRawValue());
    obs.subscribe(() => this.router.navigate(['/panel/categorias']));
  }
}
