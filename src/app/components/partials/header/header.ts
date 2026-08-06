import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth } from '../../../services/auth/auth';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private auth = inject(Auth);
  public username = signal('user');

  isMenuOpen = false;

  ngOnInit() {
    this.auth.getCurrentUser().subscribe({
      next: (user) => {
        this.username.set(user.username);
      },
      error: (err) => console.error('Observer got an error: ', err),
      complete: () => console.log('Observer got a complete notification: '),
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.auth.logout();
  }
}
