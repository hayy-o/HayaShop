import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Posts } from './posts/posts';
import { Login } from './login/login';
import { authgruad } from './services/auth.gruad';
import { NavBar } from './nav-bar/nav-bar';
import { Footer } from './footer/footer';

const routes: Routes = [
  {path:'',component:Posts},
 {path:'login',component:Login},
 {path:'posts',component:Posts ,canActivate:[authgruad]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
