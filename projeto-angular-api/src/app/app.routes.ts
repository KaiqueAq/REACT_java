import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Usuarios } from './pages/usuarios/usuarios';
import { Cadastrar } from './pages/cadastrar/cadastrar';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'listar-usuarios', component: Usuarios },
  { path: 'cadastrar-usuario', component: Cadastrar },
];
