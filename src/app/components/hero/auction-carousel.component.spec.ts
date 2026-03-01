import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { AuctionCarouselComponent } from './auction-carousel.component';
import { AuctionService } from '../../services/auction.service';
import { AuctionCard } from '../../models/real-estate.model';
import { of } from 'rxjs';

describe('AuctionCarouselComponent', () => {
  let component: AuctionCarouselComponent;
  let fixture: ComponentFixture<AuctionCarouselComponent>;
  let mockAuctionService: jasmine.SpyObj<AuctionService>;

  const mockAuctions: AuctionCard[] = [
    {
      id: '1',
      title: 'Remate Centro Montevideo',
      date: '2026-03-15',
      time: '14:00',
      location: 'Montevideo',
      propertyCount: 5,
      mainImage: 'img1.jpg',
      status: 'PRÓXIMAMENTE',
      department: 'Montevideo'
    },
    {
      id: '2',
      title: 'Remate Punta del Este',
      date: '2026-03-20',
      time: '16:00',
      location: 'Punta del Este',
      propertyCount: 3,
      mainImage: 'img2.jpg',
      status: 'PRÓXIMAMENTE',
      department: 'Maldonado'
    }
  ];

  beforeEach(async () => {
    mockAuctionService = jasmine.createSpyObj('AuctionService', [
      'getUpcomingAuctionsWithFallback'
    ]);

    await TestBed.configureTestingModule({
      imports: [AuctionCarouselComponent, CommonModule, RouterTestingModule],
      providers: [
        { provide: AuctionService, useValue: mockAuctionService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuctionCarouselComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Loading Data', () => {
    it('should load auctions on init', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of(mockAuctions)
      );

      fixture.detectChanges();

      expect(component.auctions().length).toBe(2);
      expect(component.isLoading()).toBe(false);
    });

    it('should show loading state initially', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of([])
      );

      expect(component.isLoading()).toBe(true);
    });

    it('should set loading to false after load', (done) => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of(mockAuctions)
      );

      component.ngOnInit();
      fixture.detectChanges();

      expect(component.isLoading()).toBe(false);
      done();
    });
  });

  describe('Carousel Navigation', () => {
    beforeEach(() => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of(mockAuctions)
      );
      component.ngOnInit();
      fixture.detectChanges();
    });

    it('should start at index 0', () => {
      expect(component.currentIndex()).toBe(0);
    });

    it('should go to next auction', () => {
      component.nextAuction();
      expect(component.currentIndex()).toBe(1);
    });

    it('should not exceed total auctions', () => {
      component.nextAuction(); // index = 1
      component.nextAuction(); // should stay at 1 or similar
      
      expect(component.currentIndex()).toBeLessThanOrEqual(mockAuctions.length - 1);
    });

    it('should go to previous auction', () => {
      component.currentIndex.set(1);
      component.previousAuction();
      expect(component.currentIndex()).toBe(0);
    });

    it('should not go below 0', () => {
      component.previousAuction();
      expect(component.currentIndex()).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Status Badge', () => {
    it('should return red badge for HOY', () => {
      const badgeClass = component.getStatusBadgeClass('HOY');
      expect(badgeClass).toBe('bg-red-500 text-white');
    });

    it('should return green badge for EN CURSO', () => {
      const badgeClass = component.getStatusBadgeClass('EN CURSO');
      expect(badgeClass).toBe('bg-green-500 text-white');
    });

    it('should return blue badge for PRÓXIMAMENTE', () => {
      const badgeClass = component.getStatusBadgeClass('PRÓXIMAMENTE');
      expect(badgeClass).toBe('bg-blue-500 text-white');
    });

    it('should return gray badge for unknown status', () => {
      const badgeClass = component.getStatusBadgeClass('UNKNOWN');
      expect(badgeClass).toBe('bg-gray-500 text-white');
    });
  });

  describe('Date Formatting', () => {
    it('should format date correctly', () => {
      const formatted = component.formatDate('2026-03-15');
      expect(formatted).toContain('2026');
    });

    it('should handle invalid date gracefully', () => {
      const formatted = component.formatDate('invalid-date');
      expect(formatted).toBe('invalid-date');
    });
  });

  describe('Error Handling', () => {
    it('should handle empty auctions list', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of([])
      );

      component.loadAuctions();
      fixture.detectChanges();

      expect(component.auctions().length).toBe(0);
    });

    it('should allow retry after error', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of(mockAuctions)
      );

      component.retry();
      fixture.detectChanges();

      expect(component.auctions().length).toBe(2);
    });
  });

  describe('Signals', () => {
    it('should have auctions signal', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of(mockAuctions)
      );

      fixture.detectChanges();

      expect(component.auctions().length).toBe(2);
    });

    it('should have isLoading signal', () => {
      expect(component.isLoading()).toBe(true);
    });

    it('should have currentIndex signal', () => {
      expect(component.currentIndex()).toBe(0);
    });

    it('should have error signal', () => {
      expect(component.error()).toBeNull();
    });
  });

  describe('Empty State', () => {
    it('should display empty state when no auctions', () => {
      mockAuctionService.getUpcomingAuctionsWithFallback.and.returnValue(
        of([])
      );

      fixture.detectChanges();

      expect(component.auctions().length).toBe(0);
    });
  });
});
