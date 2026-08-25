import {Component, inject} from '@angular/core';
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

@Component({
  selector: 'app-reading-kanban',
  imports: [CdkDrag, AsyncPipe, UpperCasePipe, CdkDropList, CdkDropListGroup, CdkDragPlaceholder],
  templateUrl: './reading-kanban.html',
  styleUrl: './reading-kanban.css',
})
export class ReadingKanban {
  private readingItemsService = inject(ReadingItemsService);

  readingItems$ = this.readingItemsService.getAllReadingItems();

  toRead = [
    {
      id: 1,
      title: 'Designing Data-Intensive Applications',
      status: 'to_read',
    },
    {
      id: 2,
      title: 'The Craft of Research',
      status: 'to_read',
    },
  ];

  reading = [
    {
      id: 3,
      title: 'How to Read a Paper',
      status: 'reading',
    },
    {
      id: 4,
      title: 'Writing Science',
      status: 'reading',
    },
  ];

  finished = [
    {
      id: 5,
      title: 'The Visual Display of Quantitative Information',
      status: 'finished',
    },
    {
      id: 6,
      title: 'The Structure of Scientific Revolutions',
      status: 'finished',
    },
  ];

  drop(event: CdkDragDrop<({ id: number; title: string; status: string } | {
    id: number;
    title: string;
    status: string
  })[], any>) {
    if(event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      )
    }
  }
}
