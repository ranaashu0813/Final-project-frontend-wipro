import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <h1>Marriage Hall Booking</h1>
    <nav>
      <a routerLink="/">Login</a>
      <a routerLink="/halls" *ngIf="isLoggedIn()">Halls</a>
      <a routerLink="/bookings" *ngIf="isLoggedIn()">Bookings</a>
      <button (click)="logout()" *ngIf="isLoggedIn()">Logout</button>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(private router: Router) {}
  isLoggedIn() { return localStorage.getItem('loggedIn') === 'true'; }
  logout() {
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/']);
  }
}
