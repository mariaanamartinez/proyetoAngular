import { Routes } from '@angular/router';
import { Principal } from './components/principal/principal';
import { Calendario } from './components/calendario/calendario';
import { Presentacion } from './components/presentacion/presentacion';
import { Inicio } from './components/inicio/inicio';
import { Registro } from './components/registro/registro';
import { Cuestionario1 } from './components/cuestionario/cuestionario1/cuestionario1';
import { Cuestionario2 } from './components/cuestionario/cuestionario2/cuestionario2';

export const routes: Routes = [
    {path: 'inicio', component:Inicio},
    {path: 'registro', component:Registro},
    {path: 'cuestionario1', component:Cuestionario1},
    {path: 'cuestionario2', component:Cuestionario2},
    {path: 'principal', component:Principal},
    {path: 'calendario', component:Calendario},
    {path: 'presentacion', component: Presentacion },
    {path: '', component: Presentacion },
];
