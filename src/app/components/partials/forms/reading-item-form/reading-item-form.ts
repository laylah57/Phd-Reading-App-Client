import { Component, inject, input, OnInit, output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ReadingItemsService } from '../../../../services/reading-items/reading-items';
import { CreateReadingItemRequest } from '../../../../interfaces/CreateReadingItemRequest';
import { ReadingItem } from '../../../../interfaces/ReadingItem';
import { UpdateReadingItemRequest } from '../../../../interfaces/UpdateReadingItemRequest';

@Component({
  selector: 'app-reading-item-form',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './reading-item-form.html',
  styleUrl: './reading-item-form.css',
})
export class ReadingItemForm implements OnInit {
  private readingItemsService = inject(ReadingItemsService);

  readingItem = input<ReadingItem>();

  submitted = output();

  ngOnInit() {
    this.addReadingItemForm.patchValue({
      title: this.readingItem()?.title,
      subtitle: this.readingItem()?.subtitle,
      yearPublished: this.readingItem()?.year_published,
      firstName: this.readingItem()?.authors[0]?.first_name,
      lastName: this.readingItem()?.authors[0]?.last_name,
      type: this.readingItem()?.type,
      tags: this.readingItem()
        ?.tags.map((tag) => tag.name)
        .join(', '),
    });
  }

  addReadingItemForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(1), Validators.maxLength(150)],
    }),
    subtitle: new FormControl('', [Validators.minLength(10), Validators.maxLength(30)]),
    yearPublished: new FormControl<number | null>(null),
    firstName: new FormControl('', [Validators.minLength(2), Validators.maxLength(30)]),
    lastName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
    }),
    type: new FormControl('', [Validators.minLength(2), Validators.maxLength(30)]),
    tags: new FormControl('', [Validators.minLength(5), Validators.maxLength(30)]),
  });

  buildTagArray(tags: string | null): { name: string }[] {
    if (!tags) {
      return [];
    }

    return tags.split(',').map((tagName) => ({ name: tagName }));
  }

  onSubmit() {
    const formValues = this.addReadingItemForm.getRawValue();
    const readingItem: CreateReadingItemRequest = {
      title: formValues.title,
      subtitle: formValues.subtitle,
      year_published: formValues.yearPublished,
      authors: [
        {
          first_name: formValues.firstName,
          last_name: formValues.lastName,
        },
      ],
      tags: this.buildTagArray(formValues.tags),
    };

    if (this.readingItem()?.id) {
      this.updateReadingItem(this.readingItem()?.id, readingItem);
    } else {
      this.createReadingItem(readingItem);
    }
  }

  createReadingItem(readingItem: CreateReadingItemRequest) {
    this.readingItemsService.createReadingItem(readingItem).subscribe({
      next: () => {
        this.submitted.emit();
      },
      error: (error) => {
        console.error('Create failed:', error);
      },
    });
  }

  updateReadingItem(id: number | undefined, readingItem: CreateReadingItemRequest) {
    this.readingItemsService.updateReadingItem(id, readingItem).subscribe({
      next: () => {
        this.submitted.emit();
      },
      error: (error) => console.error('Update failed:', error),
    });
  }
}
