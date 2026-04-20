export interface Ticket {
  id?: number;

  // Passenger Info
  fullName: string;
  phone: string;
  email: string;
  gender?: string;
  nid?: string;

  // Trip Info
  from: string;
  to: string;
  journeyDate: string;
  returnDate?: string;
  busType: string;
  seats: number;

  // Seat
  seatNumber: string;
  seatType: string;

  // Bus Info
  busName: string;
  departureTime: string;
  arrivalTime: string;
  boardingPoint: string;
  droppingPoint: string;
}
