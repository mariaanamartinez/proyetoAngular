import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cuadrado } from '../cuadrado/cuadrado';
import { ListaTareas } from '../lista-tareas/lista-tareas';
import { Calendario } from '../calendario/calendario';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [RouterLink, Cuadrado, ListaTareas,Calendario],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
})
export class Principal {
  mostrarCuadrado: boolean = false;
  
  abrirCuadrado() {
    this.mostrarCuadrado = true;
  }
  
  cerrarCuadrado() {
    this.mostrarCuadrado = false;
  }

  /////////////////LISTA DE TAREAS///////////////////

  mostrarLista: boolean = false;
  
  abrirLista() {
    this.mostrarLista = true;
  }
  
  cerrarLista() {
    this.mostrarLista = false;
  }

  /////////////////CALENDARIO///////////////////

  mostrarCalendario: boolean = false;
  
  abrirCalendario() {
    this.mostrarCalendario = true;
  }
  
  cerrarCalendario() {
    this.mostrarCalendario = false;
  }



}
