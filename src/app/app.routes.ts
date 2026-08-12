import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./products/components/products-list/products-list').then(
        (m) => m.ProductsList,
      ),
  },
  {
    path: 'products/new',
    loadComponent: () =>
      import('./products/components/products-create/products-create').then(
        (m) => m.ProductsCreate,
      ),
  },
];
