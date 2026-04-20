import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateTicketComponent } from './modules/create-ticket/create-ticket.component';
import { TicketListComponent } from './modules/ticket-list/ticket-list.component';
import { TicketCardComponent } from './modules/ticket-card/ticket-card.component';

const routes: Routes = [
  { path: '', redirectTo: 'create-ticket', pathMatch: 'full' },

  { path: 'ticket-list', component: TicketListComponent },
  { path: 'create-ticket', component: CreateTicketComponent },
  { path: 'create-ticket/:id', component: CreateTicketComponent },
  { path: 'ticket-card/:id', component: TicketCardComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
