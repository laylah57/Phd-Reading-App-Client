import { Component, inject } from '@angular/core';
import { ReadingItemsService } from '../../../services/reading-items/reading-items';
import { AsyncPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-reading-items',
  imports: [AsyncPipe, UpperCasePipe],
  templateUrl: './reading-items.html',
  styleUrl: './reading-items.css',
})
export class ReadingItems {
  private readingItemsService = inject(ReadingItemsService);

  readingItems$ = this.readingItemsService.getReadingItems();
}
