import { CampusEvent } from './campus-event';

export interface EventStats {
  n: number;
  totalCapacity: number;
  nextEvent: Pick<CampusEvent, 'id' | 'title' | 'date'> | null;
}