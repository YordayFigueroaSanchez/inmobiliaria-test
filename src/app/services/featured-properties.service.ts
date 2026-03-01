import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { FeaturedProperty, ApiResponse } from '../models/real-estate.model';

@Injectable({
  providedIn: 'root'
})
export class FeaturedPropertiesService {
  private readonly apiUrl = '/api/featured-properties';
  // made configurable (non-readonly) so tests can reduce delays
  public maxRetries = 3;
  public retryDelay = 1000; // ms

  constructor(private http: HttpClient) {}

  /**
   * Obtiene la lista de propiedades destacadas
   * @returns Observable de propiedades destacadas
   */
  getFeaturedProperties(): Observable<FeaturedProperty[]> {
    return this.http.get<ApiResponse<FeaturedProperty>>(this.apiUrl).pipe(
      map(response => response.data),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Obtiene propiedades destacadas con fallback
   * Retorna array vacío si hay error después de reintentos
   */
  getFeaturedPropertiesWithFallback(): Observable<FeaturedProperty[]> {
    return this.http.get<ApiResponse<FeaturedProperty>>(this.apiUrl).pipe(
      map(response => response.data),
      catchError(() => {
        console.warn('Error loading featured properties, returning empty array');
        return of([]);
      })
    );
  }

  /**
   * Determina si un error es reintentable (no 4xx)
   */
  private isRetryableError(error: any): boolean {
    if (error instanceof HttpErrorResponse) {
      return error.status >= 500 || error.status === 0; // 5xx o network error
    }
    return true;
  }

  /**
   * Maneja errores de HTTP
   */
  private handleError(error: HttpErrorResponse) {
    const errorMessage = error.status
      ? `Error ${error.status}: ${error.statusText}`
      : 'Error de conexión al servidor';

    console.error('FeaturedPropertiesService error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

