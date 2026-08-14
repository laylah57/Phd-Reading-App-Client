import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  modalTitle = input<string>();
  modalHtmlId = input<string>();

  closed = output();

  closeModal() {
    this.closed.emit();
  }
}
