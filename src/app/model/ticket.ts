export interface Ticket {
  id?: number;
  fullName: string;
  phone: number;
  email: string;
  gender?: string;
  nid?: number;
  from: string;
  to: string;
  journeyDate: string;
  returnDate?: string;
  busType: string;
  seats: number;
  seatNumber: string;
  seatType: string;
  busName: string;
  departureTime: string;
  arrivalTime: string;
  boardingPoint: string;
  droppingPoint: string;
}
