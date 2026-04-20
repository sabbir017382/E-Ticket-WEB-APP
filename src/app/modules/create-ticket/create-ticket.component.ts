import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/model/ticket';
import { TicketServiceService } from '../../services/ticket-service.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-create-ticket',
  templateUrl: './create-ticket.component.html',
})
export class CreateTicketComponent implements OnInit {
  ticketList: Ticket[] = [];
  editMode = false;
  currentId: any = null;
  currentTicket: Ticket = {
    fullName: '',
    phone: '',
    email: '',
    gender: '',
    nid: '',
    from: '',
    to: '',
    journeyDate: '',
    returnDate: '',
    busType: '',
    seats: 0,
    seatNumber: '',
    seatType: '',
    busName: '',
    departureTime: '',
    arrivalTime: '',
    boardingPoint: '',
    droppingPoint: '',
  };

  constructor(
    private service: TicketServiceService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.fetchTickets();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editMode = true;
      this.currentId = +id;
      this.service.getTickets().subscribe((tickets) => {
        const ticket = tickets.find((t) => t.id === this.currentId);
        if (ticket) this.currentTicket = { ...ticket };
      });
    }
  }

  fetchTickets() {
    this.service.getTickets().subscribe((res) => (this.ticketList = res));
  }

  onEdit(ticket: Ticket) {
    this.editMode = true;
    this.currentId = ticket.id;
    this.currentTicket = { ...ticket };
  }

  onSubmit() {
    const action = this.editMode
      ? this.service.updateTicket(this.currentId, this.currentTicket)
      : this.service.createTicket(this.currentTicket);

    action.subscribe(() => {
      this.fetchTickets();
      this.resetForm();
    });
  }

  // removeTicket(id: any) {
  //   this.service.deleteTicket(id).subscribe(() => this.fetchTickets());
  // }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.currentTicket = {
      fullName: '',
      phone: '',
      email: '',
      gender: '',
      nid: '',
      from: '',
      to: '',
      journeyDate: '',
      returnDate: '',
      busType: '',
      seats: 0,
      seatNumber: '',
      seatType: '',
      busName: '',
      departureTime: '',
      arrivalTime: '',
      boardingPoint: '',
      droppingPoint: '',
    };
  }
}
