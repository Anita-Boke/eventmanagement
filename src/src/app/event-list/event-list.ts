// ...existing code...
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService, Event } from '../event/event.service';
import { AuthService } from '../auth/auth';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { RouterModule, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatButtonToggleModule, RouterModule, HttpClientModule, FormsModule, NavbarComponent],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss'
})
export class EventListComponent implements OnInit {
  constructor(private eventService: EventService, private auth: AuthService, private router: Router) {}

  onEditEvent(eventId: number) {
    this.router.navigate(['/edit-event', eventId]);
  }
  applyToEvent(event: Event) {
    // Example: send application to backend
    if (!this.user || !event.id) return;
    // Replace with your backend API endpoint and logic
  fetch(`/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: this.user.id, eventId: event.id, eventTitle: event.name, status: 'Applied' })
    })
      .then(res => res.json())
      .then(() => alert('Application submitted!'))
      .catch(() => alert('Failed to apply.'));
  }
  events: Event[] = [];
  user: any = null;
  filter: string = 'active';
  loading = true;
  error = '';

  onImageError(event: any) {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/placeholder-image.png';
  }

  // ...existing code...

  ngOnInit() {
    this.user = this.auth.getUser();
    if (this.user && !this.user.role) {
      this.user.role = 'user';
    }
    this.eventService.getEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load events.';
        this.loading = false;
      }
    });
  }

  deleteEvent(eventId: number) {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(eventId).subscribe({
        next: () => {
          this.events = this.events.filter(e => e.id !== eventId);
        },
        error: () => {
          alert('Failed to delete event.');
        }
      });
    }
  }

  get filteredEvents() {
    const now = new Date();
    if (this.filter === 'active') {
      return this.events.filter(e => {
        const expiry = e.expiryDate ? new Date(e.expiryDate) : new Date(e.date);
        return expiry >= now;
      });
    }
    if (this.filter === 'expired') {
      return this.events.filter(e => {
        const expiry = e.expiryDate ? new Date(e.expiryDate) : new Date(e.date);
        return expiry < now;
      });
    }
    if (this.filter === 'my' && this.user?.role === 'organizer') {
      return this.events.filter(e => e.organizerId === this.user.id);
    }
    return this.events;
  }

  getApplicationStatus(event: any): string {
    // Replace with real application status logic if available
    // Example: return 'Applied' or 'Not Applied' based on user applications
    return 'Open';
  }
}
