import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ticket } from 'src/app/model/ticket';
import { TicketServiceService } from '../../services/ticket-service.service';

@Component({
  selector: 'app-ticket-card',
  templateUrl: './ticket-card.component.html',
})
export class TicketCardComponent implements OnInit {
  ticketCard: Ticket | null = null;

  constructor(
    private service: TicketServiceService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchTicket(+id);
    }
  }

  fetchTicket(id: number) {
    this.service.getTickets().subscribe((tickets) => {
      const ticket = tickets.find((t) => t.id === id);
      if (ticket) this.ticketCard = { ...ticket };
    });
  }

  removeTicket(id: any) {
    this.service.deleteTicket(id).subscribe(() => {
      this.ticketCard = null;
    });
  }
}
