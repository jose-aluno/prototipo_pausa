import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: 'inicio', component: Home },
  { path: 'sessao', loadComponent: () => import('./session/session').then((m) => m.Session) },
  {
    path: 'pausas',
    loadComponent: () => import('./activities/activities').then((m) => m.Activities),
  },
  { path: 'ritual', loadComponent: () => import('./ritual/ritual').then((m) => m.Ritual) },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: '**', redirectTo: 'inicio' },
];
