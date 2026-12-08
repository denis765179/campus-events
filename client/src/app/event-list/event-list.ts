import { Component, computed, inject, signal } from '@angular/core';
import { CampusEvent } from '../campus-event';
import { EventApi } from '../event-api';
import { EventCard } from '../event-card/event-card';
import { EventStats } from '../event-stats';
import { EventSummary } from '../event-summary/event-summary';
@Component({
  imports: [EventCard, EventSummary],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {
  private api = inject(EventApi);
  
  events = signal<CampusEvent[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  search = signal('');
  stats = signal<EventStats | null>(null);


  constructor() {
    this.load(this.search());
    this.api.getStats().subscribe({
    next: (s) => this.stats.set(s),
    error: () => this.stats.set(null),
});
  }

  load(search: string){
    this.api.getAll(search.toLocaleLowerCase()).subscribe({
      next: (events) => {
        this.events.set(events);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load events. Is the server running?');
        this.loading.set(false);
      },
    });
  }
  onSearch(e: Event) {
  const text = (e.target as HTMLInputElement).value;
  this.search.set(text);
  this.load(text);
}
}