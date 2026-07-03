import { Routes } from '@angular/router';
import { authGuard, adminGuard, panelHomeGuard } from './core/guards/auth.guard';
import { PanelLayout } from './layouts/panel-layout/panel-layout';
import { PublicLayout } from './layouts/public-layout/public-layout';

export const routes: Routes = [
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' },
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: 'catalogo', loadComponent: () => import('./pages/public/catalogo/catalogo') },
      { path: 'producto/:id', loadComponent: () => import('./pages/public/producto-detalle/producto-detalle') },
    ],
  },
  { path: 'login', loadComponent: () => import('./pages/auth/login/login') },
  {
    path: 'panel',
    component: PanelLayout,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', canActivate: [panelHomeGuard], children: [] },
      { path: 'dashboard', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/dashboard/dashboard') },
      { path: 'productos', loadComponent: () => import('./pages/panel/productos/productos') },
      { path: 'productos/nuevo', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/productos/producto-form') },
      { path: 'productos/editar/:id', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/productos/producto-form') },
      { path: 'categorias', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/categorias/categorias') },
      { path: 'categorias/nueva', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/categorias/categoria-form/categoria-form') },
      { path: 'categorias/editar/:id', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/categorias/categoria-form/categoria-form') },
      { path: 'proveedores', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/proveedores/proveedores') },
      { path: 'proveedores/nuevo', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/proveedores/proveedor-form/proveedor-form') },
      { path: 'proveedores/editar/:id', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/proveedores/proveedor-form/proveedor-form') },
      { path: 'usuarios', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/usuarios/usuarios') },
      { path: 'usuarios/nuevo', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/usuarios/usuario-form/usuario-form') },
      { path: 'usuarios/editar/:id', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/usuarios/usuario-form/usuario-form') },
      { path: 'ventas', loadComponent: () => import('./pages/panel/ventas/ventas') },
      { path: 'ventas/nueva', loadComponent: () => import('./pages/panel/ventas/venta-form/venta-form') },
      { path: 'ventas/:id', loadComponent: () => import('./pages/panel/ventas/venta-detalle/venta-detalle') },
      { path: 'inventario', loadComponent: () => import('./pages/panel/inventario/inventario') },
      { path: 'metodos-pago', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/metodos-pago/metodos-pago') },
      { path: 'metodos-pago/nuevo', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/metodos-pago/metodo-pago-form/metodo-pago-form') },
      { path: 'metodos-pago/editar/:id', canActivate: [adminGuard], loadComponent: () => import('./pages/panel/metodos-pago/metodo-pago-form/metodo-pago-form') },
    ],
  },
  { path: '**', redirectTo: '/catalogo' },
];
