import { Routes } from '@angular/router';

export const routes: Routes = [
     {
          path: 'users',
          loadComponent: () => import('./components/users-data/users-data').then((c) => c.UsersData)
     },
     {
          path: 'dynamic-input',
          loadComponent: () => import('./components/dynamic-input/dynamic-input').then((c) => c.DynamicInput)
     }
];