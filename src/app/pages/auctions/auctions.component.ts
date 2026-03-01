import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auctions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-6">Remates</h1>
        <!-- Auctions list will be implemented here -->
      </div>
    </div>
  `,
  styles: []
})
export class AuctionsComponent {}
