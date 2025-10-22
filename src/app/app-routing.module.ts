import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {path: 'public', loadChildren: () => import('./modules/public/public.module').then(m => m.PublicModule)},
  {path: '**', redirectTo: 'public/login'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
