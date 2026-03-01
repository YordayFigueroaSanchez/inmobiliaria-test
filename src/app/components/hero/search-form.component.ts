import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { OperationType } from '../../models/real-estate.model';

@Component({
  selector: 'app-search-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <form (ngSubmit)="submitSearch()" class="w-full max-w-2xl mx-auto" aria-label="Formulario de búsqueda de propiedades">
      <!-- Operation Type Selection -->
      <fieldset class="mb-6">
        <legend class="block text-sm font-medium text-gray-700 mb-3">Tipo de operación</legend>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            *ngFor="let operation of operationTypes"
            (click)="selectOperation(operation)"
            [class.selected]="selectedOperation() === operation"
            [attr.aria-pressed]="selectedOperation() === operation"
            [attr.aria-label]="'Buscar ' + (operation === 'VENTA' ? 'propiedades en venta' : operation === 'ALQUILER' ? 'propiedades en alquiler' : 'remates')"
            class="py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 backdrop-blur-md border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
            [ngClass]="{
              'bg-primary-900 text-white border-primary-700 shadow-lg scale-105': selectedOperation() === operation,
              'bg-white/30 text-gray-800 border-white/20 hover:shadow-md hover:scale-102': selectedOperation() !== operation
            }"
          >
            {{ operation === 'VENTA' ? '🏠 Venta' : operation === 'ALQUILER' ? '🔑 Alquiler' : '🔨 Remate' }}
          </button>
        </div>
      </fieldset>

      <!-- Department/Location Input -->
      <div class="mb-6">
        <label for="location" class="block text-sm font-medium text-gray-700 mb-2">
          Departamento (opcional)
        </label>
        <input
          id="location"
          type="text"
          [(ngModel)]="location"
          name="location"
          placeholder="Ej: Montevideo, Maldonado..."
          class="w-full px-4 py-3 rounded-lg backdrop-blur-md bg-white/40 border border-white/20 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-900 focus:border-transparent transition-all"
          aria-label="Selecciona un departamento"
          aria-describedby="location-hint"
        />
        <p id="location-hint" class="text-xs text-gray-600 mt-1">Busca en un departamento específico</p>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        [disabled]="!selectedOperation()"
        class="w-full py-3 px-6 rounded-lg font-semibold text-white bg-primary-900 hover:bg-primary-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
        [attr.aria-label]="(selectedOperation() ?? '') ? 'Buscar propiedades de ' + (selectedOperation() ?? '').toLowerCase() : 'Selecciona un tipo de operación primero'"
      >
        🔍 Buscar Propiedades
      </button>
    </form>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SearchFormComponent {
  readonly operationTypes: OperationType[] = ['VENTA', 'ALQUILER', 'REMATE'];
  selectedOperation = signal<OperationType | null>(null);
  location = '';

  constructor(private router: Router) {}

  selectOperation(operation: OperationType): void {
    this.selectedOperation.set(operation);
  }

  submitSearch(): void {
    const operation = this.selectedOperation();
    if (!operation) {
      return;
    }

    const queryParams: any = {
      operation: operation.toLowerCase(),
    };

    if (this.location.trim()) {
      queryParams.location = this.location.trim();
    }

    this.router.navigate(['/search'], { queryParams });
  }
}
