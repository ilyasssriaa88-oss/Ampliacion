import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { Productos } from './features/productos/productos';
import { Ofertas } from './features/ofertas/ofertas';
import { Contacto } from './features/contacto/contacto';
import { Login } from './features/login/login';
import { Ayuda } from './features/ayuda/ayuda';

export const routes: Routes = [
    { path: 'ayuda', component: Ayuda },
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    { path: 'productos', component: Productos },
    { path: 'ofertas', component: Ofertas },
    { path: 'contacto', component: Contacto },
    { path: '**', redirectTo: '' }
];