import { Component } from '@angular/core';
import {ReadingKanban} from '../../partials/reading-kanban/reading-kanban';

@Component({
  selector: 'app-home',
  imports: [
    ReadingKanban
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
