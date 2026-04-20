import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Ticket } from '../model/ticket';

@Injectable({
  providedIn: 'root',
})
export class TicketServiceService {
  constructor(private http: HttpClient) {}
  private apiUrl = 'http://localhost:8080/tickets';

  getTickets() {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  createTicket(ticket: Ticket) {
    return this.http.post<Ticket>(this.apiUrl, ticket);
  }
  updateTicket(id: number, ticket: Ticket) {
    return this.http.put<Ticket>(`${this.apiUrl}/${id}`, ticket);
  }

  deleteTicket(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
