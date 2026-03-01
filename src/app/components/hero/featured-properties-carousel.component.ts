import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { signal } from '@angular/core';
import { FeaturedPropertiesService } from '../../services/featured-properties.service';
import { FeaturedProperty } from '../../models/real-estate.model';

@Component({
  selector: 'app-featured-properties-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section aria-label="Propiedades destacadas" class="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Propiedades Destacadas
          </h2>
          <p class="text-gray-600 text-lg">Explorar nuestras mejores opciones</p>
        </div>

        <!-- Properties Grid or Skeleton -->
        <div *ngIf="properties().length > 0 || isLoading(); else emptyState"
             role="region"
             [attr.aria-live]="isLoading() ? 'polite' : 'off'"
             [attr.aria-label]="'Listado de ' + properties().length + ' propiedades destacadas'"
             class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <!-- Skeleton Loaders -->
          <div *ngIf="isLoading()" class="col-span-full">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ng-container *ngFor="let item of [1, 2, 3]">
                <div class="rounded-lg overflow-hidden bg-white shadow-sm animate-pulse" aria-label="Cargando propiedad">
                  <div class="aspect-video bg-gray-300"></div>
                  <div class="p-4 space-y-3">
                    <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div class="h-3 bg-gray-300 rounded w-1/2"></div>
                    <div class="h-8 bg-gray-300 rounded w-2/3"></div>
                  </div>
                </div>
              </ng-container>
            </div>
          </div>

          <!-- Property Cards -->
          <article
            *ngFor="let property of properties()"
            class="rounded-lg overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
            role="article"
          >
            
            <!-- Property Image -->
            <div class="relative aspect-video overflow-hidden bg-gray-200 group">
              <img
                [src]="property.mainImage"
                [alt]="'Imagen de ' + property.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div class="absolute top-3 right-3 bg-primary-900/80 text-white px-3 py-1 rounded-lg text-xs font-semibold" aria-label="Moneda">
                {{ property.currency }}
              </div>
            </div>

            <!-- Property Info -->
            <div class="p-4">
              <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {{ property.title }}
              </h3>

              <!-- Location -->
              <p class="text-sm text-gray-500 mb-3" aria-label="Ubicación">
                📍 {{ property.location || 'Ubicación - Uruguay' }}
              </p>

              <!-- Price -->
              <p class="text-2xl font-bold text-primary-900 mb-3" role="emphasis">
                {{ formatPrice(property.price) }}
              </p>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-4" role="list" aria-label="Características">
                <span
                  *ngFor="let tag of property.tags"
                  role="listitem"
                  class="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                >
                  {{ tag }}
                </span>
              </div>

              <!-- Stats -->
              <div class="flex gap-4 text-sm text-gray-600 mb-4 border-t pt-3" role="list" aria-label="Detalles de la propiedad">
                <div role="listitem" *ngIf="property.squareMeters" class="flex items-center gap-1">
                  <span aria-hidden="true">📐</span>
                  <span>{{ property.squareMeters }} m²</span>
                </div>
                <div role="listitem" *ngIf="property.dormitories" class="flex items-center gap-1">
                  <span aria-hidden="true">🛏️</span>
                  <span>{{ property.dormitories }} dorm.</span>
                </div>
              </div>

              <!-- Action Button -->
              <button
                [routerLink]="['/property', property.id]"
                class="w-full py-2 px-4 bg-primary-900 text-white font-semibold rounded-lg hover:bg-primary-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
                [attr.aria-label]="'Ver detalles de ' + property.title"
              >
                Ver Más
              </button>
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <ng-template #emptyState>
          <div class="text-center py-12">
            <div class="text-5xl mb-4" aria-hidden="true">🏠</div>
            <p class="text-lg text-gray-600 mb-4" role="status">
              No hay propiedades destacadas en este momento
            </p>
            <button
              (click)="retry()"
              class="px-6 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
              aria-label="Reintentar cargar propiedades"
            >
              Reintentar
            </button>
          </div>
        </ng-template>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class FeaturedPropertiesCarouselComponent implements OnInit {
  properties = signal<FeaturedProperty[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  constructor(private featuredPropertiesService: FeaturedPropertiesService) {}

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.featuredPropertiesService.getFeaturedPropertiesWithFallback().subscribe({
      next: (data) => {
        this.properties.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading featured properties:', err);
        this.error.set('Error al cargar propiedades');
        this.properties.set([]);
        this.isLoading.set(false);
      }
    });
  }

  retry(): void {
    this.loadProperties();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-UY', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }
}
