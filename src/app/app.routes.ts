import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/product-page/product-page.component').then(m => m.ProductPageComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about-page/about-page.component').then(m => m.AboutPageComponent),
  },
  { path: '**', redirectTo: '' },
];
