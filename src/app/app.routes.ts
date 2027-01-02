import { Routes } from '@angular/router';
import { routeResolver } from './shared/resolvers/route.resolver';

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
          path: 'dynamic-users',
          loadComponent: () => import('./components/users-api-data/users-api-data').then((c) => c.UsersApiData)
     },
     {
          path: 'toogle-data',
          loadComponent: () => import('./components/toogle-data/toogle-data').then((c) => c.ToogleData)
     },
     {
          path: 'user-details/:id',
          loadComponent: () => import('./components/user-details/user-details').then(c => c.UserDetails),
          resolve: {
               userData: routeResolver
          }
     },
     {
          path: '**',
          loadComponent: () => import('./components/error-page/error-page').then((c) => c.ErrorPage)
     }
];