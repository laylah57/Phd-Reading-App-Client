import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReadingItem } from '../../interfaces/ReadingItem';
import { CreateReadingItemRequest } from '../../interfaces/CreateReadingItemRequest';

@Injectable({
  providedIn: 'root',
})
export class ReadingItemsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/';

  getAllReadingItems() {
    return this.http.get<ReadingItem[]>(`${this.apiUrl}reading-items/`);
  }

  getReadingItem(id: number) {
    return this.http.get<ReadingItem>(`${this.apiUrl}reading-items/${id}/`);
  }

  createReadingItem(payload: CreateReadingItemRequest) {
    return this.http.post<ReadingItem>(`${this.apiUrl}reading-items/`, payload);
  }

  updateReadingItem(id: number | undefined, payload: CreateReadingItemRequest) {
    return this.http.put<ReadingItem>(`${this.apiUrl}reading-items/${id}/`, payload);
  }

  deleteReadingItem(id: number) {
    return this.http.delete<ReadingItem>(`${this.apiUrl}reading-items/${id}/`);
  }

  updateReadingItemStatus(id:number, status:string) {
    return this.http.patch(`${this.apiUrl}reading-items/${id}/`, {"status": status})
  }
}
