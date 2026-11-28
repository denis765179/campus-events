import { Component, computed, input} from '@angular/core';
import { CampusEvent } from '../campus-event';
@Component({
  imports: [],
  selector: 'app-event-summary',
  styleUrl: './event-summary.css',
  templateUrl: './event-summary.html',
})
export class EventSummary {
  events = input.required<CampusEvent[]>();
  count = computed(() =>{
    return this.events().length;
  });
  totalCapacity = computed(() =>{
  return this.events().reduce((total, item) => total += item.capacity, 0);
  });
  nextTitle = computed(() =>{
    const upcoming = this.events().filter((e) => new Date(e.date) >= new Date());
    const sorted = upcoming.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sorted[0]?.title;
  });
}