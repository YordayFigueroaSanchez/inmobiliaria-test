import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuctionCard, ApiResponse } from '../models/real-estate.model';
import { AuctionService } from './auction.service';

describe('AuctionService', () => {
  let service: AuctionService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuctionService]
    });

    service = TestBed.inject(AuctionService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  beforeEach(() => {
    // Speed up retry behavior in tests
    service.retryDelay = 0;
    service.maxRetries = 1;
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getUpcomingAuctions', () => {
    it('should fetch upcoming auctions successfully', (done) => {
      const mockData: ApiResponse<AuctionCard> = {
        data: [{
          id: '1',
          title: 'Remate Casa Centro',
          date: '2026-03-15',
          time: '14:00',
          location: 'Montevideo',
          propertyCount: 5,
          mainImage: 'auction.jpg',
          status: 'PRÓXIMAMENTE',
          department: 'Montevideo'
        }],
        total: 1,
        page: 1,
        pageSize: 10
      };

      service.getUpcomingAuctions().subscribe((result: AuctionCard[]) => {
        expect(result[0].title).toBe('Remate Casa Centro');
        expect(result[0].propertyCount).toBe(5);
        done();
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      expect(req.request.method).toBe('GET');
      req.flush(mockData);
    });

    it('should handle HTTP errors', (done) => {
      service.getUpcomingAuctions().subscribe(
        () => fail('should have failed with 500 error'),
        (error: any) => {
          expect(error.message).toBeTruthy();
          done();
        }
      );

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    });
  });

  describe('getUpcomingAuctionsWithFallback', () => {
    it('should return empty array on error', (done) => {
      service.getUpcomingAuctionsWithFallback().subscribe((result: AuctionCard[]) => {
        expect(result).toEqual([]);
        setTimeout(() => done(), 10);
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush('Error', { status: 500, statusText: 'Internal Server Error' });
    });

    it('should return data on success', (done) => {
      const mockData: ApiResponse<AuctionCard> = {
        data: [{
          id: '1',
          title: 'Remate Punta Carretas',
          date: '2026-03-10',
          time: '16:00',
          location: 'Montevideo',
          propertyCount: 3,
          mainImage: 'auction.jpg',
          status: 'HOY',
          department: 'Montevideo'
        }],
        total: 1,
        page: 1,
        pageSize: 10
      };

      service.getUpcomingAuctionsWithFallback().subscribe((result: AuctionCard[]) => {
        expect(result.length).toBe(1);
        expect(result[0].status).toBe('HOY');
        done();
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush(mockData);
    });
  });

  describe('calculateAuctionStatus', () => {
    it('should return "HOY" for today\'s auction', () => {
      const today = new Date();
      const dateStr = today.toISOString().split('T')[0];
      
      const status = service.calculateAuctionStatus(dateStr, '14:00', '17:00');
      expect(status).toBe('HOY');
    });

    it('should return "PRÓXIMAMENTE" for future auctions within 7 days', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 2);
      const dateStr = tomorrow.toISOString().split('T')[0];
      
      const status = service.calculateAuctionStatus(dateStr, '14:00', '17:00');
      expect(status).toBe('PRÓXIMAMENTE');
    });

    it('should return "PRÓXIMAMENTE" for auction more than 7 days away', () => {
      const future = new Date();
      future.setDate(future.getDate() + 30);
      const dateStr = future.toISOString().split('T')[0];
      
      const status = service.calculateAuctionStatus(dateStr, '14:00', '17:00');
      expect(status).toBe('PRÓXIMAMENTE');
    });

    it('should return "EN CURSO" for ongoing auction', () => {
      const today = new Date();
      const dateStr = today.toISOString().split('T')[0];
      
      const now = new Date();
      const startTime = `${String(now.getHours() - 1).padStart(2, '0')}:00`;
      const endTime = `${String(now.getHours() + 1).padStart(2, '0')}:00`;
      
      const status = service.calculateAuctionStatus(dateStr, startTime, endTime);
      expect(status).toBe('EN CURSO');
    });

    it('should return "PRÓXIMAMENTE" for future date more than 7 days', () => {
      const future = new Date();
      future.setDate(future.getDate() + 15);
      const dateStr = future.toISOString().split('T')[0];
      
      const status = service.calculateAuctionStatus(dateStr, '10:00', '12:00');
      expect(status).toBe('PRÓXIMAMENTE');
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty auction list', (done) => {
      const mockData: ApiResponse<AuctionCard> = {
        data: [], total: 0, page: 1, pageSize: 10
      };

      service.getUpcomingAuctions().subscribe((result: AuctionCard[]) => {
        expect(result.length).toBe(0);
        done();
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush(mockData);
    });

    it('should handle auctions with many properties', (done) => {
      const mockData: ApiResponse<AuctionCard> = {
        data: [{
          id: '1',
          title: 'Gran Remate',
          date: '2026-03-20',
          time: '10:00',
          location: 'Punta del Este',
          propertyCount: 100,
          mainImage: 'auction.jpg',
          status: 'PRÓXIMAMENTE',
          department: 'Maldonado'
        }],
        total: 1,
        page: 1,
        pageSize: 10
      };

      service.getUpcomingAuctions().subscribe((result: AuctionCard[]) => {
        expect(result[0].propertyCount).toBe(100);
        done();
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush(mockData);
    });

    it('should handle auction with single property', (done) => {
      const mockData: ApiResponse<AuctionCard> = {
        data: [{
          id: '1',
          title: 'Remate Pequeño',
          date: '2026-03-25',
          time: '09:00',
          location: 'Canelones',
          propertyCount: 1,
          mainImage: 'auction.jpg',
          status: 'PRÓXIMAMENTE',
          department: 'Canelones'
        }],
        total: 1,
        page: 1,
        pageSize: 10
      };

      service.getUpcomingAuctions().subscribe((result: AuctionCard[]) => {
        expect(result[0].propertyCount).toBe(1);
        done();
      });

      const req = httpTestingController.expectOne('/api/upcoming-auctions');
      req.flush(mockData);
    });
  });
});
