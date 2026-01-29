import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../booking-service';
import { AccountService } from '../account-service';
import { Booking } from '../models/bookings';
import { Account } from '../models/account';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Nav } from '../nav/nav';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-bookings',
  imports: [DatePipe, RouterLink, Footer, Header, Nav],
  templateUrl: './user-bookings.html',
  styleUrl: './user-bookings.css',
})
export class UserBookings implements OnInit {
  bookingService = inject(BookingService);
  accountService = inject(AccountService);
  http = inject(HttpClient);
  constructor(private router: Router) {}

  bookings: Booking[] = [];
  currentUser: Account | null = null;
  pageSize = 10;
  currentPage = 1;

  ngOnInit(): void {
    this.currentUser = this.accountService.getCurrentUser();
    
    if (this.currentUser == null) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.bookingService.getBookings(this.currentUser.id).subscribe(data => { 
      this.bookings = data;
    });
  }

  get userName(): string {
    return this.currentUser ? `${this.currentUser.name} ${this.currentUser.lastName}` : 'User';
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.bookings.length / this.pageSize));
  }

  get pagedBookings(): Booking[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.bookings.slice(start, start + this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.router.navigate(['/user/bookings', this.currentPage]);
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.router.navigate(['/user/bookings', this.currentPage]);
    }
  }

  cancelBooking(booking: Booking): void {
    this.bookingService.cancelBooking(booking.id).subscribe(() => {
      this.bookings = this.bookings.map(b =>
        b.id === booking.id ? { ...b, status: 'Cancelled' } : b
      );
  
      const normalizedDate = this.normalizeDate(new Date(booking.bookingDate));
  
      this.http.get<any>(`http://localhost:3000/tables/${booking.tableId}`).subscribe({
        next: (table) => {
          if (table.unavailableDates.includes(normalizedDate)) {
            const updatedTable = {
              ...table,
              unavailableDates: table.unavailableDates.filter(
                (d: string) => d !== normalizedDate
              )
            };
  
            this.http.put(`http://localhost:3000/tables/${booking.tableId}`, updatedTable).subscribe({
              next: () => {
              },
              error: (err) => {
                alert('Error updating table availability: ' + err.message);
              }
            });
          }
        },
        error: (err) => {
          alert('Error fetching table: ' + err.message);
        }
      });
    });
  }

  private normalizeDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  confirmCancel(booking: Booking): void {
    if (confirm(`Are you sure you want to cancel booking for table ${booking.tableId} on ${booking.bookingDate.toDateString()}?`)) {
      this.cancelBooking(booking);
    }
  }
}
