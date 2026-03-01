import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-6">Resultados de Búsqueda</h1>
        <p class="text-gray-600">Búsqueda: {{ searchQuery | json }}</p>
        <!-- Search results will be implemented here -->
      </div>
    </div>
  `,
  styles: []
})
export class SearchComponent {
  searchQuery: any = {};

  constructor(private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params;
    });
  }
}
