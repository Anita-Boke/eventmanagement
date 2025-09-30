import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private getApiUrl(): string {
    return '/users';
  }
  private tokenKey = 'event_token';
  private userKey = 'event_user';

  constructor(public http: HttpClient, public router: Router) {}

  // ...existing code...

  login(data: { email: string; password: string }) {
  this.http.get<any[]>(`${this.getApiUrl()}?email=${data.email}&password=${data.password}`)
      .subscribe(users => {
        if (users.length) {
          localStorage.setItem(this.tokenKey, 'mock-token');
          localStorage.setItem(this.userKey, JSON.stringify(users[0]));
          this.router.navigate(['/organizer-dashboard']);
        } else {
          alert('Invalid credentials');
        }
      });
  }

  /**
   * Observable-based login for responsive navigation and error handling
   */
  login$(data: { email: string; password: string }) {
  return this.http.get<any[]>(`${this.getApiUrl()}?email=${data.email}&password=${data.password}`).pipe(
      map(users => {
        if (users.length) {
          localStorage.setItem(this.tokenKey, 'mock-token');
          localStorage.setItem(this.userKey, JSON.stringify(users[0]));
          return users[0];
        }
        return null;
      })
    );
  }

  register(data: { email: string; password: string; role: string }) {
  return this.http.post(this.getApiUrl(), data);
  }

  checkUserExists(email: string) {
  return this.http.get<any[]>(`${this.getApiUrl()}?email=${email}`).pipe(
      map(users => users.length > 0)
    );
  }

  logout() {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.userKey);
    }
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    if (typeof localStorage !== 'undefined') {
      return !!localStorage.getItem(this.tokenKey);
    }
    return false;
  }

  getUser() {
    if (typeof localStorage !== 'undefined') {
      const user = localStorage.getItem(this.userKey);
      return user ? JSON.parse(user) : null;
    }
    return null;
  }
}
