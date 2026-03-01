import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuctionService } from '../../services/auction.service';
import { AuctionCard } from '../../models/real-estate.model';

@Component({
  selector: 'app-auction-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section aria-label="Próximos remates" class="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Próximos Remates
          </h2>
          <p class="text-gray-600 text-lg">Participa en nuestras subastas inmobiliarias</p>
        </div>

        <!-- Carousel Container or Skeleton -->
        <div *ngIf="auctions().length > 0 || isLoading(); else emptyState">
          
          <!-- Skeleton Loaders -->
          <div *ngIf="isLoading()" class="col-span-full">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="status" aria-label="Cargando remates">
              <ng-container *ngFor="let item of [1, 2, 3, 4]">
                <div class="rounded-lg overflow-hidden bg-white shadow-sm animate-pulse border border-gray-200">
                  <div class="aspect-video bg-gray-300"></div>
                  <div class="p-4 space-y-3">
                    <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div class="h-3 bg-gray-300 rounded w-1/2"></div>
                    <div class="h-3 bg-gray-300 rounded w-2/3"></div>
                  </div>
                </div>
              </ng-container>
            </div>
          </div>

          <!-- Auction Cards Grid -->
          <div
            *ngIf="!isLoading()"
            role="region"
            [attr.aria-live]="'off'"
            [attr.aria-label]="'Listado de ' + auctions().length + ' remates próximos'"
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <article
              *ngFor="let auction of auctions(); let idx = index"
              role="article"
              class="rounded-lg overflow-hidden bg-white shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300"
            >
              
              <!-- Auction Image -->
              <div class="relative aspect-video overflow-hidden bg-gray-200 group">
                <img
                  [src]="auction.mainImage"
                  [alt]="'Imagen del remate: ' + auction.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />

                <!-- Status Badge with Dynamic Color -->
                <div
                  [ngClass]="getStatusBadgeClass(auction.status)"
                  class="absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold"
                  [attr.aria-label]="'Estado del remate: ' + auction.status"
                >
                  {{ auction.status }}
                </div>
              </div>

              <!-- Auction Info -->
              <div class="p-4">
                <!-- Auction Title -->
                <h3 class="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
                  {{ auction.title }}
                </h3>

                <!-- Location -->
                <p class="text-sm text-gray-500 mb-3" aria-label="Ubicación del remate">
                  📍 {{ auction.location }}
                </p>

                <!-- Date & Time -->
                <div class="text-sm text-gray-700 mb-3 border-t pt-3">
                  <p class="font-semibold" aria-label="Fecha">📅 {{ formatDate(auction.date) }}</p>
                  <p class="text-gray-600" aria-label="Hora">⏰ {{ auction.time }}</p>
                </div>

                <!-- Property Count -->
                <div
                  class="bg-primary-50 text-primary-900 px-2 py-1 rounded text-xs font-semibold mb-3 text-center"
                  aria-label="Cantidad de propiedades"
                >
                  {{ auction.propertyCount }} propiedad{{ auction.propertyCount > 1 ? 'es' : '' }}
                </div>

                <!-- Action Button -->
                <button
                  [routerLink]="['/auctions', auction.id]"
                  class="w-full py-2 px-4 bg-primary-900 text-white font-semibold rounded-lg hover:bg-primary-800 transition-colors duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
                  [attr.aria-label]="'Ver detalles del remate: ' + auction.title"
                >
                  Ver Detalles
                </button>
              </div>
            </article>
          </div>

          <!-- Carousel Navigation (for mobile) -->
          <div
            *ngIf="!isLoading() && auctions().length > 0"
            role="navigation"
            aria-label="Navegación de carrusel de remates"
            class="flex justify-center gap-4 mt-8 md:hidden"
          >
            <button
              (click)="previousAuction()"
              [disabled]="currentIndex() === 0"
              class="px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
              aria-label="Ver remates anteriores"
            >
              ← Anterior
            </button>
            <button
              (click)="nextAuction()"
              [disabled]="currentIndex() >= auctions().length - 1"
              class="px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
              aria-label="Ver siguientes remates"
            >
              Siguiente →
            </button>
          </div>
        </div>

        <!-- Empty State -->
        <ng-template #emptyState>
          <div class="text-center py-12" role="status">
            <div class="text-5xl mb-4" aria-hidden="true">🔨</div>
            <p class="text-lg text-gray-600 mb-4">
              No hay remates próximos en este momento
            </p>
            <button
              (click)="retry()"
              class="px-6 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900"
              aria-label="Reintentar cargar remates"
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
export class AuctionCarouselComponent implements OnInit {
  auctions = signal<AuctionCard[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);
  currentIndex = signal(0);

  constructor(private auctionService: AuctionService) {}

  ngOnInit(): void {
    this.loadAuctions();
  }

  loadAuctions(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.auctionService.getUpcomingAuctionsWithFallback().subscribe({
      next: (data) => {
        this.auctions.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading auctions:', err);
        this.error.set('Error al cargar remates');
        this.auctions.set([]);
        this.isLoading.set(false);
      }
    });
  }

  retry(): void {
    this.loadAuctions();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'HOY':
        return 'bg-red-500 text-white';
      case 'EN CURSO':
        return 'bg-green-500 text-white';
      case 'PRÓXIMAMENTE':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  }

  formatDate(date: string): string {
    try {
      const d = new Date(date);
      return new Intl.DateTimeFormat('es-UY', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(d);
    } catch {
      return date;
    }
  }

  nextAuction(): void {
    const index = this.currentIndex() + 1;
    if (index < this.auctions().length) {
      this.currentIndex.set(index);
    }
  }

  previousAuction(): void {
    const index = this.currentIndex() - 1;
    if (index >= 0) {
      this.currentIndex.set(index);
    }
  }
}
