import { Routes } from '@angular/router';
import { Layout } from './components/partials/layout/layout';
import { Login } from './components/pages/login/login';
import { authGuard } from './guards/auth-guard';
import { Home } from './components/pages/home/home';
import { ReadingItems } from './components/pages/reading-items/reading-items';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'reading-items',
        component: ReadingItems,
      },
    ],
  },
];
