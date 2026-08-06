import { Component, inject, signal } from '@angular/core';
import { ReadingItemsService } from '../../../services/reading-items/reading-items';
import { AsyncPipe, UpperCasePipe } from '@angular/common';
import getStatusLabel from '../../../utils/status-label';
import { ReadingItemForm } from '../../partials/forms/reading-item-form/reading-item-form';

@Component({
  selector: 'app-reading-items',
  imports: [AsyncPipe, UpperCasePipe, ReadingItemForm],
  templateUrl: './reading-items.html',
  styleUrl: './reading-items.css',
})
export class ReadingItems {
  private readingItemsService = inject(ReadingItemsService);

  getStatusLabel = getStatusLabel;

  showAddForm = signal(false);

  openAddForm() {
    this.showAddForm.set(true);
  }

  closeAddForm() {
    this.showAddForm.set(false);
  }

  readingItems$ = this.readingItemsService.getReadingItems();
}
