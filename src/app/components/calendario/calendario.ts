import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, signal } from '@angular/core';


@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [NgIf],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css',
})
export class Calendario {
  @Input() visible: boolean = false;  // Para controlar desde afuera
  @Output() cerrar = new EventEmitter<void>();  // Para notificar al padre

  cerrarCalendario() {
    this.cerrar.emit();  // Avisa al componente padre
  }

  ///////////////////////////////////////////////////

  month_names = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  currentDate = new Date();
  currentMonth = signal(this.currentDate.getMonth());
  currentYear = signal(this.currentDate.getFullYear());

  get daysInMonth(): number[] {
    const daysCount = new Date(this.currentYear(), this.currentMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(this.currentYear(), this.currentMonth(), 1).getDay();
    const days = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(0); // Días vacíos
    }

    for (let i = 1; i <= daysCount; i++) {
      days.push(i);
    }

    return days;
  }

  previousYear() {
    this.currentYear.update(y => y - 1);
  }

  nextYear() {
    this.currentYear.update(y => y + 1);
  }

  showMonthSelector = false;

  selectMonth(month: number) {
    this.currentMonth.set(month);
  }

  isToday(day: number): boolean {
    const today = new Date();
    return day === today.getDate() &&
      this.currentMonth() === today.getMonth() &&
      this.currentYear() === today.getFullYear();
  }


}
