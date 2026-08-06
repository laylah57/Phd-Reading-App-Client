import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReadingItem } from '../../interfaces/ReadingItem';

@Injectable({
  providedIn: 'root',
})
export class ReadingItemsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/';

  getReadingItems() {
    return this.http.get<ReadingItem[]>(`${this.apiUrl}reading-items/`);
  }
}
