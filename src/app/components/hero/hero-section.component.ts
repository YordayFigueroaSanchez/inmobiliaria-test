import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchFormComponent } from './search-form.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, SearchFormComponent],
  template: `
    <section aria-label="Sección principal de bienvenida" class="relative w-full h-screen bg-cover bg-center overflow-hidden">
      <!-- Hero Background with Image -->
      <img
        src="https://via.placeholder.com/1920x1080?text=Oficina+Ramirez+-+Real+Estate"
        alt="Fondo del banner principal - Propiedades de Oficina Ramírez"
        class="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      <!-- Dark Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50" aria-hidden="true"></div>

      <!-- Content Container -->
      <div class="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 z-10">
        <!-- Main Content -->
        <div class="w-full max-w-4xl animate-fade-in">
          <!-- Heading -->
          <div class="text-center mb-8 sm:mb-12">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
              Bienvenido a Oficina Ramírez
            </h1>
            <p class="text-lg sm:text-xl text-gray-100 drop-shadow-md">
              Encuentra tu próxima propiedad o participa en nuestros remates
            </p>
          </div>

          <!-- Search Form with Glassmorphism -->
          <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <app-search-form></app-search-form>
          </div>
        </div>

        <!-- Scroll Indicator (optional) -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce" aria-label="Scroll para ver más contenido">
          <svg
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            ></path>
          </svg>
        </div>
      </div>

      <!-- Decorative Elements -->
      <div aria-hidden="true" class="absolute top-0 right-0 w-96 h-96 bg-primary-900/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div aria-hidden="true" class="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeroSectionComponent {}
