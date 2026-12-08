import { Component, computed, inject, signal } from '@angular/core';
import { CampusEvent } from '../campus-event';
import { EventApi } from '../event-api';
import { EventCard } from '../event-card/event-card';

@Component({
  imports: [EventCard],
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


  constructor() {
    this.load(this.search());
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