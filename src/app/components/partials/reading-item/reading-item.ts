import { Component, inject, input, output, signal } from '@angular/core';
import { ReadingItemsService } from '../../../services/reading-items/reading-items';
import { AsyncPipe } from '@angular/common';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import getStatusLabel from '../../../utils/status-label';
import { Modal } from '../modal/modal';
import { ReadingItemForm } from '../forms/reading-item-form/reading-item-form';

@Component({
  selector: 'app-reading-item',
  imports: [AsyncPipe, Modal, ReadingItemForm],
  templateUrl: './reading-item.html',
  styleUrl: './reading-item.css',
})
export class ReadingItem {
  protected readonly getStatusLabel = getStatusLabel;

  private readingItemsService = inject(ReadingItemsService);

  showDeleteConfirmation = signal(false);
  showUpdateReadingItem = signal(false);

  itemUpdated = output();

  readingItemId = input.required<number>();

  deleted = output();

  readingItem$ = toObservable(this.readingItemId).pipe(
    switchMap((id) => this.readingItemsService.getReadingItem(id)),
  );

  // Update form
  showUpdateForm() {
    this.showUpdateReadingItem.set(true);
  }

  cancelEdit() {
    this.showUpdateReadingItem.set(false);
  }

  // Confirm delete modal
  confirmDelete() {
    this.showDeleteConfirmation.set(true);
  }

  cancelDelete() {
    this.showDeleteConfirmation.set(false);
  }

  handleDelete() {
    this.readingItemsService.deleteReadingItem(this.readingItemId()).subscribe({
      next: () => {
        this.deleted.emit();
        this.showDeleteConfirmation.set(false);
      },
      error: (error) => {
        console.error('Delete failed:', error);
      },
    });
  }

  handleUpdated() {
    this.itemUpdated.emit();
    this.showUpdateReadingItem.set(false);
  }
}
