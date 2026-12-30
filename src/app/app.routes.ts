import { Routes } from '@angular/router';
import { Home } from './features/Home/home/home';
import { Wildcard } from './features/wildcard/wildcard/wildcard';

export const routes: Routes = [
  {path:'' , component:Home , title:'ASIA-NEGM' },
  {path:'home' , component: Home, title:'ASIA-NEGM' },
    {
     path: 'about',
   loadComponent: () => import('./features/about/about/about') .then(m => m.About), title:"About ASIA ",
  },
    {
     path: 'contact',
   loadComponent: () => import('./features/contact/contect/contect') .then(m => m.Contect), title:"Contect with Asia ",
  },
    {
     path: 'joureny',
   loadComponent: () => import('./features/journey/journey/journey') .then(m => m.Journey), title:"MY Journey ",
  },
    {
     path: 'projects',
   loadComponent: () => import('./features/projects/projects/projects') .then(m => m.Projects), title:"MY Projects ",
  },
    {
     path: 'skills',
   loadComponent: () => import('./features/skills/skills/skills') .then(m => m.Skills), title:"MY Skills ",
  },
    {
     path: '**',
   loadComponent: () => import('./features/wildcard/wildcard/wildcard') .then(m => m.Wildcard), title:"Error 404 ",
  },
];
