import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import dateValidator from '../../validators/date-validator';

@Component({
  selector: 'app-main',
  imports: [ReactiveFormsModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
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
