import { Routes } from '@angular/router';

export const routes: Routes = [
     {
          path: '',
          loadComponent: () => import('./components/home/home').then((c) => c.Home)
     },
     {
          path: 'users',
          loadComponent: () => import('./components/users-data/users-data').then((c) => c.UsersData)
     },
     {
          path: 'dynamic-input',
          loadComponent: () => import('./components/dynamic-input/dynamic-input').then((c) => c.DynamicInput)
     },
     {
          path: '**',
          loadComponent: () => import('./components/error-page/error-page').then((c) => c.ErrorPage)
     }
];