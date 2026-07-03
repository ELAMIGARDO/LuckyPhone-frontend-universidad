import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { UsuarioService } from '../../../../services/usuario/usuario.service';
import { RolService } from '../../../../services/rol/rol.service';
import { Rol } from '../../../../core/models/rol';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.scss',
})
export default class UsuarioForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(UsuarioService);
  private rolService = inject(RolService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  editId?: number;
  roles = signal<Rol[]>([]);

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    usuario: ['', Validators.required],
    password: [''],
    estado: [true],
    idRol: [0, Validators.required],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.editId = id ? +id : undefined;

    this.rolService.listar().subscribe((roles) => {
      this.roles.set(roles);
      if (this.editId) {
        this.service.obtenerPorId(this.editId).subscribe((u) => {
          const rol = roles.find((r) => r.nombreRol === u.rol);
          this.form.patchValue({ ...u, idRol: rol?.idRol ?? 0 });
        });
      }
    });
  }

  guardar() {
    if (this.form.invalid) return;
    const { idRol, ...rest } = this.form.getRawValue();
    const value: any = { ...rest, rol: { idRol } };
    if (this.editId) delete value.password;
    const obs = this.editId ? this.service.actualizar(this.editId, value) : this.service.crear(value);
    obs.subscribe(() => this.router.navigate(['/panel/usuarios']));
  }
}
