import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  HeroSectionComponent,
  FeaturedPropertiesCarouselComponent,
  AuctionCarouselComponent
} from '../../components/hero';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroSectionComponent, FeaturedPropertiesCarouselComponent, AuctionCarouselComponent],
  template: `
    <div class="w-full">
      <!-- Hero Section -->
      <app-hero-section></app-hero-section>

      <!-- Featured Properties Section -->
      <app-featured-properties-carousel></app-featured-properties-carousel>

      <!-- Auction Carousel Section -->
      <app-auction-carousel></app-auction-carousel>

      <!-- Footer placeholder -->
      <footer class="bg-gray-900 text-white py-12 px-4">
        <div class="max-w-7xl mx-auto text-center">
          <p>&copy; 2026 Oficina Ramírez. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  `,
  styles: []
})
export class HomeComponent {}
