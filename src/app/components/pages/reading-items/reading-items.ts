import {Component, inject, output, signal} from '@angular/core';
import { ReadingItemsService } from '../../../services/reading-items/reading-items';
import { AsyncPipe, UpperCasePipe } from '@angular/common';
import getStatusLabel from '../../../utils/status-label';
import { ReadingItemForm } from '../../partials/forms/reading-item-form/reading-item-form';
import { ReadingItem } from '../../partials/reading-item/reading-item';
import { Modal } from '../../partials/modal/modal';

@Component({
  selector: 'app-reading-items',
  imports: [AsyncPipe, UpperCasePipe, ReadingItemForm, ReadingItem, Modal],
  templateUrl: './reading-items.html',
  styleUrl: './reading-items.css',
})
export class ReadingItems {
  private readingItemsService = inject(ReadingItemsService);

  getStatusLabel = getStatusLabel;

  readingItems$ = this.readingItemsService.getAllReadingItems();

  showAddForm = signal(false);
  showReadingItem = signal(false);
  selectedReadingItemId = signal(0);

  openAddForm() {
    this.showAddForm.set(true);
  }

  closeAddForm() {
    this.showAddForm.set(false);
  }

  handleCreated() {
    this.closeAddForm();
    this.readingItems$ = this.readingItemsService.getAllReadingItems();
  }

  openReadingItem(id: number) {
    this.showReadingItem.set(true);
    this.selectedReadingItemId.set(id);
  }

  closeReadingItem() {
    this.showReadingItem.set(false);
    this.readingItems$ = this.readingItemsService.getAllReadingItems();
  }
}
