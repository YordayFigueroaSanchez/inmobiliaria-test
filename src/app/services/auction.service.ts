import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuctionCard, ApiResponse } from '../models/real-estate.model';

@Injectable({
  providedIn: 'root'
})
export class AuctionService {
  private readonly apiUrl = '/api/upcoming-auctions';
  // made configurable (non-readonly) so tests can reduce delays
  public maxRetries = 3;
  public retryDelay = 1000; // ms

  constructor(private http: HttpClient) {}

  /**
   * Obtiene la lista de remates próximos
   * @returns Observable de remates próximos
   */
  getUpcomingAuctions(): Observable<AuctionCard[]> {
    return this.http.get<ApiResponse<AuctionCard>>(this.apiUrl).pipe(
      map(response => response.data),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Obtiene remates próximos con fallback
   * Retorna array vacío si hay error después de reintentos
   */
  getUpcomingAuctionsWithFallback(): Observable<AuctionCard[]> {
    return this.http.get<ApiResponse<AuctionCard>>(this.apiUrl).pipe(
      map(response => response.data),
      catchError(() => {
        console.warn('Error loading upcoming auctions, returning empty array');
        return of([]);
      })
    );
  }

  /**
   * Calcula el estado del remate basado en fecha y hora actual
   */
  calculateAuctionStatus(date: string, startTime: string, endTime: string): 'HOY' | 'PRÓXIMAMENTE' | 'EN CURSO' {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    // Parse date as YYYY-MM-DD to avoid timezone issues
    const parts = String(date).split('-').map(n => parseInt(n, 10));
    const auctionDateNormalized = parts.length >= 3
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date(date);

    // Comparar fechas
    // Verificar si está en progreso (construir datetimes locales desde partes)
    const startDateTime = parts.length >= 3 ? new Date(parts[0], parts[1] - 1, parts[2], parseInt(startTime.split(':')[0], 10), parseInt(startTime.split(':')[1] || '0', 10)) : new Date(`${date}T${startTime}`);
    const endDateTime = parts.length >= 3 ? new Date(parts[0], parts[1] - 1, parts[2], parseInt(endTime.split(':')[0], 10), parseInt(endTime.split(':')[1] || '0', 10)) : new Date(`${date}T${endTime}`);
    if (now >= startDateTime && now <= endDateTime) {
      return 'EN CURSO';
    }

    // Si la fecha coincide con hoy, marcar HOY
    if (auctionDateNormalized.getTime() === today.getTime()) {
      return 'HOY';
    }

    const daysUntilAuction = Math.ceil((auctionDateNormalized.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (daysUntilAuction > 0 && daysUntilAuction <= 7) {
      return 'PRÓXIMAMENTE';
    }

    return 'PRÓXIMAMENTE';
  }

  /**
   * Determina si un error es reintentable
   */
  private isRetryableError(error: any): boolean {
    if (error instanceof HttpErrorResponse) {
      return error.status >= 500 || error.status === 0;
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

    console.error('AuctionService error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
