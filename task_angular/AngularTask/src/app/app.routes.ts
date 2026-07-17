import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Student } from './pages/student/student';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { authGuard } from './guards/auth-guard';
import { Login } from './pages/login/login';
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: Student ,canActivate: [authGuard]},
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'login', component: Login }
];