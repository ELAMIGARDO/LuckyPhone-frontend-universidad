import { HttpParams } from '@angular/common/http';

export function pageParams(page = 0, size = 10, sort?: string): HttpParams {
  let params = new HttpParams().set('page', page).set('size', size);
  if (sort) params = params.set('sort', sort);
  return params;
}
