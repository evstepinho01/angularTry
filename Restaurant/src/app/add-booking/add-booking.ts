import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BookingService } from '../booking-service';
import { AccountService } from '../account-service';
import { Account } from '../models/account';
import { Footer } from '../footer/footer';


@Component({
  selector: 'app-add-booking',
  imports: [ReactiveFormsModule, RouterLink, Footer],
  templateUrl: './add-booking.html',
  styleUrl: './add-booking.css',
})
export class AddBooking implements OnInit {
  bookingService = inject(BookingService);
  accountService = inject(AccountService);
  router = inject(Router);
  http = inject(HttpClient);

  currentUser: Account | null = null;
  tables: { id: string; unavailableDates: string[] }[] = [];
  minDate: string = '';

  bookingForm = new FormGroup({
    bookingDate: new FormControl('', [Validators.required]),
    tableId: new FormControl('', [Validators.required])
  });

  get bookingDate() {
    return this.bookingForm.controls.bookingDate;
  }

  get tableId() {
    return this.bookingForm.controls.tableId;
  }

  ngOnInit(): void {
    this.currentUser = this.accountService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.setMinDate();
  }

  private setMinDate(): void {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    this.minDate = `${year}-${month}-${day}`;
  }

  private normalizeDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  onDateChange() {
    const dateValue = this.bookingForm.value.bookingDate;
    if (!dateValue) {
      this.tables = [];
      this.bookingForm.patchValue({ tableId: '' });
      return;
    }

    const normalized = this.normalizeDate(new Date(dateValue));

    this.bookingService.getTables().subscribe({
      next: (allTables) => {
        this.tables = allTables.filter(
          (t) => !t.unavailableDates.includes(normalized)
        );
        this.bookingForm.patchValue({ tableId: '' });
      }
    });
  }

  onSubmit() {
    if (this.bookingForm.valid && this.currentUser) {
      const tableId = this.bookingForm.value.tableId!;
      const bookingDate = new Date(this.bookingForm.value.bookingDate!);
      const normalizedDate = this.normalizeDate(bookingDate);
  
      this.bookingService.addBooking(tableId, bookingDate, this.currentUser.id).subscribe({
        next: (newBooking) => {
          const bookingToSave = {
            id: newBooking.id,
            customerId: newBooking.customerId,
            tableId: newBooking.tableId,
            bookingDate: newBooking.bookingDate,
            status: newBooking.status
          };
  
          this.http.post('http://localhost:3000/bookings', bookingToSave).subscribe({
            next: () => {
              
              this.http.get<any>(`http://localhost:3000/tables/${tableId}`).subscribe({
                next: (table) => {
                  const updatedTable = {
                    ...table,
                    unavailableDates: [...table.unavailableDates, normalizedDate]
                  };
  
                  this.http.put(`http://localhost:3000/tables/${tableId}`, updatedTable).subscribe({
                    next: () => {
                      this.bookingForm.reset();
                      this.tables = [];
                      this.router.navigate(['/user/bookings/1']);
                    },
                    error: (err) => alert('Error updating table: ' + err.message)
                  });
                },
                error: (err) => alert('Error fetching table: ' + err.message)
              });
            },
            error: (err) => alert('Error saving booking: ' + err.message)
          });
        },
        error: (err) => alert(err.message)
      });
    }
  }
  
}
