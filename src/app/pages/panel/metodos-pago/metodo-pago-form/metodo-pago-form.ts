import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MetodoPagoService } from '../../../../services/metodo-pago/metodo-pago.service';

@Component({
  selector: 'app-metodo-pago-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './metodo-pago-form.html',
  styleUrl: './metodo-pago-form.scss',
})
export default class MetodoPagoForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(MetodoPagoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  editId?: number;

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    estado: [true],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      this.service.listar().subscribe((lista) => {
        const m = lista.find((x) => x.idMetodoPago === this.editId);
        if (m) this.form.patchValue(m);
      });
    }
  }

  guardar() {
    if (this.form.invalid) return;
    const obs = this.editId
      ? this.service.actualizar(this.editId, this.form.getRawValue())
      : this.service.crear(this.form.getRawValue());
    obs.subscribe(() => this.router.navigate(['/panel/metodos-pago']));
  }
}
