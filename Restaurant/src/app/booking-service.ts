import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, map } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { Booking } from './models/bookings';

export interface Table {
  id: string;
  unavailableDates: string[];
}

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  private normalizeDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  getTables(): Observable<Table[]> {
    return this.http.get<Table[]>(`${this.apiUrl}/tables`);
  }

  getBookings(userId: string): Observable<Booking[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bookings`).pipe(
      map(bookings => 
        bookings
          .filter((b) => b.customerId === userId)
          .map(b => ({
            ...b,
            bookingDate: new Date(b.bookingDate)
          }))
      )
    );
  }

  addBooking(tableId: string, date: Date, userId: string): Observable<Booking> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const normalized = this.normalizeDate(date);
    
    return this.getTables().pipe(
      map(tables => {
        const table = tables.find((t) => t.id === tableId);
        if (!table) {
          throw new Error('Table not found');
        }

        if (table.unavailableDates.includes(normalized)) {
          throw new Error('Table not available on this date');
        }
        return null;
      }),
      map(() => ({
        id: uuidv4(),
        customerId: userId,
        tableId,
        bookingDate: normalized,
        status: 'Upcoming',
      }))
    ) as any;
  }

  cancelBooking(bookingId: string): Observable<any> {
  return this.http.patch<any>(`${this.apiUrl}/bookings/${bookingId}`, {
    status: 'Cancelled'
  });
}

}
