import { Routes } from '@angular/router';
import { Home } from './features/Home/home/home';

export const routes: Routes = [
  {path:'' , component:Home , title:'ASIA-NEGM' },
  {path:'home' , component: Home, title:'ASIA-NEGM' }
  //  {
  //   path: 'login',
  //   loadComponent: () => import('./components/auth/login-page'),
  // },
];
