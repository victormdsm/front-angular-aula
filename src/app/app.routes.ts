import { Routes } from '@angular/router';
import { LoginComponent } from './components/design/login/login.component';
import { PrincipalComponent } from './components/design/principal/principal.component';
import { PessoaslistComponent } from './components/pessoas/pessoaslist/pessoaslist.component';
import { PessoasdetailsComponent } from './components/pessoas/pessoasdetails/pessoasdetails.component';

export const routes: Routes = [

  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', component: LoginComponent},
  {
    path:'principal',
    component: PrincipalComponent,
    children: [
      {path: 'pessoas', component: PessoaslistComponent},
      {path: 'pessoas/:id', component: PessoasdetailsComponent},
      {path: 'pessoas/new', component: PessoasdetailsComponent}
    ]
  }
];
