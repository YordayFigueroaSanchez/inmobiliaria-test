import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-auction-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-6">Detalle de Remate</h1>
        <p class="text-gray-600">ID: {{ auctionId }}</p>
        <!-- Auction details will be implemented here -->
      </div>
    </div>
  `,
  styles: []
})
export class AuctionDetailComponent {
  auctionId: string | null = null;

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe(params => {
      this.auctionId = params['id'];
    });
  }
}
