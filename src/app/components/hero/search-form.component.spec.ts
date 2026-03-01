import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SearchFormComponent } from './search-form.component';

describe('SearchFormComponent', () => {
  let component: SearchFormComponent;
  let fixture: ComponentFixture<SearchFormComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [SearchFormComponent, FormsModule],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Operation Selection', () => {
    it('should select VENTA operation', () => {
      component.selectOperation('VENTA');
      expect(component.selectedOperation()).toBe('VENTA');
    });

    it('should select ALQUILER operation', () => {
      component.selectOperation('ALQUILER');
      expect(component.selectedOperation()).toBe('ALQUILER');
    });

    it('should select REMATE operation', () => {
      component.selectOperation('REMATE');
      expect(component.selectedOperation()).toBe('REMATE');
    });

    it('should have no operation selected initially', () => {
      expect(component.selectedOperation()).toBeNull();
    });
  });

  describe('Form Submission', () => {
    it('should not submit if no operation selected', () => {
      component.selectedOperation.set(null);
      component.location = 'Montevideo';
      
      component.submitSearch();
      
      expect(mockRouter.navigate).not.toHaveBeenCalled();
    });

    it('should submit with operation only', () => {
      component.selectOperation('VENTA');
      component.location = '';
      
      component.submitSearch();
      
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/search'], {
        queryParams: {
          operation: 'venta'
        }
      });
    });

    it('should submit with operation and location', () => {
      component.selectOperation('ALQUILER');
      component.location = 'Montevideo';
      
      component.submitSearch();
      
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/search'], {
        queryParams: {
          operation: 'alquiler',
          location: 'Montevideo'
        }
      });
    });

    it('should trim location value', () => {
      component.selectOperation('VENTA');
      component.location = '  Maldonado  ';
      
      component.submitSearch();
      
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/search'], {
        queryParams: {
          operation: 'venta',
          location: 'Maldonado'
        }
      });
    });

    it('should not include empty location in query params', () => {
      component.selectOperation('REMATE');
      component.location = '';
      
      component.submitSearch();
      
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/search'], {
        queryParams: {
          operation: 'remate'
        }
      });
    });
  });

  describe('Location Input', () => {
    it('should update location signal', () => {
      component.location = 'Canelones';
      expect(component.location).toBe('Canelones');
    });

    it('should allow empty location', () => {
      component.location = '';
      expect(component.location).toBe('');
    });
  });

  describe('Operation Types', () => {
    it('should have three operation types', () => {
      expect(component.operationTypes.length).toBe(3);
    });

    it('should include VENTA, ALQUILER, REMATE', () => {
      expect(component.operationTypes).toContain('VENTA');
      expect(component.operationTypes).toContain('ALQUILER');
      expect(component.operationTypes).toContain('REMATE');
    });
  });
});
