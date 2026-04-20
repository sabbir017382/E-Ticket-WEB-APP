import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateTicketComponent } from './create-ticket/create-ticket.component';
import { TicketListComponent } from './ticket-list/ticket-list.component';
import { TicketCardComponent } from './ticket-card/ticket-card.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    CreateTicketComponent,
    TicketListComponent,
    TicketCardComponent,
  ],
  imports: [CommonModule, FormsModule, RouterModule],
})
export class ModulesModule {}
