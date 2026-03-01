import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { FeaturedPropertiesCarouselComponent } from './featured-properties-carousel.component';
import { FeaturedPropertiesService } from '../../services/featured-properties.service';
import { FeaturedProperty } from '../../models/real-estate.model';
import { of, throwError } from 'rxjs';

describe('FeaturedPropertiesCarouselComponent', () => {
  let component: FeaturedPropertiesCarouselComponent;
  let fixture: ComponentFixture<FeaturedPropertiesCarouselComponent>;
  let mockFeaturedPropertiesService: jasmine.SpyObj<FeaturedPropertiesService>;

  const mockProperties: FeaturedProperty[] = [
    {
      id: '1',
      title: 'Casa Centro Montevideo',
      price: 250000,
      currency: 'USD',
      mainImage: 'img1.jpg',
      tags: ['Piscina', 'Garage'],
      squareMeters: 180,
      dormitories: 3,
      location: 'Montevideo'
    },
    {
      id: '2',
      title: 'Apartamento Punta Carretas',
      price: 500000,
      currency: 'USD',
      mainImage: 'img2.jpg',
      tags: ['Balcón'],
      squareMeters: 120,
      dormitories: 2,
      location: 'Montevideo'
    }
  ];

  beforeEach(async () => {
    mockFeaturedPropertiesService = jasmine.createSpyObj('FeaturedPropertiesService', [
      'getFeaturedPropertiesWithFallback'
    ]);

    await TestBed.configureTestingModule({
      imports: [FeaturedPropertiesCarouselComponent, CommonModule, RouterTestingModule],
      providers: [
        { provide: FeaturedPropertiesService, useValue: mockFeaturedPropertiesService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedPropertiesCarouselComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Loading Data', () => {
    it('should load properties on init', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of(mockProperties)
      );

      fixture.detectChanges();

      expect(component.properties().length).toBe(2);
      expect(component.isLoading()).toBe(false);
    });

    it('should show loading state initially', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of([])
      );

      expect(component.isLoading()).toBe(true);
    });

    it('should set loading to false after load', (done) => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of(mockProperties)
      );

        component.ngOnInit();
        fixture.detectChanges();
        expect(component.isLoading()).toBe(false);
        done();
    });
  });

  describe('Error Handling', () => {
    it('should handle errors and return empty array', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of([])
      );

      component.loadProperties();
      fixture.detectChanges();

      expect(component.properties().length).toBe(0);
      expect(component.error()).toBeNull();
    });

    it('should allow retry after error', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of(mockProperties)
      );

      component.retry();
      fixture.detectChanges();

      expect(component.properties().length).toBe(2);
    });
  });

  describe('Price Formatting', () => {
    it('should format price as currency', () => {
      const formatted = component.formatPrice(250000);
      expect(formatted).toContain('250');
      expect(formatted).toContain('000');
    });

    it('should handle zero price', () => {
      const formatted = component.formatPrice(0);
      expect(formatted).toBeTruthy();
    });

    it('should handle large prices', () => {
      const formatted = component.formatPrice(999999999);
      expect(formatted).toBeTruthy();
    });
  });

  describe('Signals', () => {
    it('should have properties signal', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of(mockProperties)
      );

      fixture.detectChanges();

      expect(component.properties().length).toBe(2);
    });

    it('should have isLoading signal', () => {
      expect(component.isLoading()).toBe(true);
    });

    it('should have error signal', () => {
      expect(component.error()).toBeNull();
    });
  });

  describe('Empty State', () => {
    it('should display empty state when no properties', () => {
      mockFeaturedPropertiesService.getFeaturedPropertiesWithFallback.and.returnValue(
        of([])
      );

      fixture.detectChanges();

      expect(component.properties().length).toBe(0);
    });
  });
});
