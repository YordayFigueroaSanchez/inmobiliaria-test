import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'search',
    loadComponent: () => import('./pages/search/search.component').then(m => m.SearchComponent)
  },
  {
    path: 'property/:id',
    loadComponent: () => import('./pages/property-detail/property-detail.component').then(m => m.PropertyDetailComponent)
  },
  {
    path: 'auctions',
    loadComponent: () => import('./pages/auctions/auctions.component').then(m => m.AuctionsComponent)
  },
  {
    path: 'auctions/:id',
    loadComponent: () => import('./pages/auction-detail/auction-detail.component').then(m => m.AuctionDetailComponent)
  }
];
