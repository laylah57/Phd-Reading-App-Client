import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import dateValidator from '../../../../validators/date-validator';

@Component({
  selector: 'app-reading-item-form',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './reading-item-form.html',
  styleUrl: './reading-item-form.css',
})
export class ReadingItemForm {
  addReadingItemForm = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(30),
    ]),
    subtitle: new FormControl('', [Validators.minLength(10), Validators.maxLength(30)]),
    yearPublished: new FormControl<Date | null>(null, [dateValidator()]),
    firstName: new FormControl('', [Validators.minLength(2), Validators.maxLength(30)]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
    ]),
    tags: new FormControl('', [Validators.minLength(5), Validators.maxLength(30)]),
  });

  onSubmit() {
    console.log(this.addReadingItemForm.value);
  }
}
