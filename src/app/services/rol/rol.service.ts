import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Rol } from '../../core/models/rol';

@Injectable({ providedIn: 'root' })
export class RolService {
  private readonly API = `${environment.apiUrl}/api/roles`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Rol[]>(this.API);
  }
}
