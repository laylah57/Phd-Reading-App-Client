import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export default function dateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }

    const dateValue = new Date(control.value);
    const today = new Date();

    return dateValue > today ? { invalidDate: true } : null;
  };
}
