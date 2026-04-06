import { Routes } from '@angular/router';
import { ClientPageComponent } from './pages/client-page/client-page.component';
import { TransactionsPageComponent } from './pages/transactions-page/transactions-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'client'
  },
  {
    path: 'client',
    component: ClientPageComponent
  },
  {
    path: 'transactions',
    component: TransactionsPageComponent
  },
  {
    path: '**',
    redirectTo: 'client'
  }
];
