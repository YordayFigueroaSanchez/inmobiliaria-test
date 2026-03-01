import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-6">Detalle de Propiedad</h1>
        <p class="text-gray-600">ID: {{ propertyId }}</p>
        <!-- Property details will be implemented here -->
      </div>
    </div>
  `,
  styles: []
})
export class PropertyDetailComponent {
  propertyId: string | null = null;

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe(params => {
      this.propertyId = params['id'];
    });
  }
}
