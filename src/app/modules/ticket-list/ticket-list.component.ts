import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/model/ticket';
import { TicketServiceService } from '../../services/ticket-service.service';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
})
export class TicketListComponent implements OnInit {
  ticketList: Ticket[] = [];

  constructor(private service: TicketServiceService) {}

  ngOnInit(): void {
    this.fetchTickets();
  }

  fetchTickets() {
    this.service.getTickets().subscribe((res) => (this.ticketList = res));
  }

  removeTicket(id: any) {
    this.service.deleteTicket(id).subscribe(() => this.fetchTickets());
  }
}
