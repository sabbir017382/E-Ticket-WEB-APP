import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/model/ticket';
import { TicketServiceService } from '../../services/ticket-service.service';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
})
export class TicketListComponent implements OnInit {
  ticketList: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  searchControl = new FormControl();

  constructor(private service: TicketServiceService) {}

  ngOnInit(): void {
    this.fetchTickets();
    this.handleSearch();
  }

  fetchTickets() {
    this.service.getTickets().subscribe((res) => (this.ticketList = res));
  }

  handleSearch() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(100),
        distinctUntilChanged(),
        map((searchText: string) => {
          if (!searchText) return this.ticketList;

          searchText = searchText.toLowerCase();

          return this.ticketList.filter(
            (ticket) =>
              ticket.fullName.toLowerCase().includes(searchText) ||
              ticket.phone.toString().includes(searchText),
          );
        }),
      )
      .subscribe((filtered) => {
        this.filteredTickets = filtered;
      });
  }

  removeTicket(id: any) {
    this.service.deleteTicket(id).subscribe(() => this.fetchTickets());
  }
}
