import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventStats } from '../event-stats';

@Component({
  imports: [RouterLink],
  selector: 'app-event-summary',
  styleUrl: './event-summary.css',
  templateUrl: './event-summary.html',
})
export class EventSummary {
  stats = input.required<EventStats>();
}