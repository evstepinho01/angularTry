export interface Booking {
  id: string;
  customerId: string;
  tableId: string;
  bookingDate: Date;
  status: 'Upcoming' | 'Past' | 'Cancelled';
  orderId?: string;
}
