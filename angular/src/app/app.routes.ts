import { Routes } from '@angular/router';
import { ComingSoon } from './coming-soon/coming-soon';

export const routes: Routes = [
  { path: '', component: ComingSoon },
  // Step 1A-B: the type test and wordmark lanes, decided at the 1A-C gate.
  { path: 'type', title: 'Type test', loadComponent: () => import('./type/type-test').then((m) => m.TypeTest) },
  // Any other path keeps showing the coming-soon, as before the router (Pages serves it as 404.html).
  { path: '**', component: ComingSoon },
];
