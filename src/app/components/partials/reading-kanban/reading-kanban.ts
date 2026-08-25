import {Component, inject, OnInit, signal} from '@angular/core';
import {
  CdkDrag,
  CdkDragDrop, CdkDragPlaceholder,
  CdkDropList,
  CdkDropListGroup,
  moveItemInArray,
  transferArrayItem
} from '@angular/cdk/drag-drop';
import {ReadingItemsService} from '../../../services/reading-items/reading-items';
import {AsyncPipe, UpperCasePipe} from '@angular/common';
import {ReadingItem} from '../../../interfaces/ReadingItem';

@Component({
  selector: 'app-reading-kanban',
  imports: [CdkDrag, AsyncPipe, UpperCasePipe, CdkDropList, CdkDropListGroup, CdkDragPlaceholder],
  templateUrl: './reading-kanban.html',
  styleUrl: './reading-kanban.css',
})
export class ReadingKanban implements OnInit {
  private readingItemsService = inject(ReadingItemsService);

  readingItems = signal<ReadingItem[]>([])
  toRead = signal<ReadingItem[]>([])
  reading = signal<ReadingItem[]>([]);
  completed = signal<ReadingItem[]>([]);

  ngOnInit() {
    this.readingItemsService.getAllReadingItems().subscribe({
      next: readingItems => {
        this.readingItems.set(readingItems);
        this.toRead.set(readingItems.filter(item => item.status === "to_read"));
        this.reading.set(readingItems.filter(item => item.status === "reading"));
        this.completed.set(readingItems.filter(item => item.status === "completed"));
      },
      error: err => console.error(err),
    })
  }

  drop(event: CdkDragDrop<ReadingItem[]>) {
    if(event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      )
      this.readingItemsService.updateReadingItemStatus(event.container.data[0].id, event.container.id).subscribe({
        error: err => console.error(err)
      })
    }
  }
}
