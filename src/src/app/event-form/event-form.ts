// ...existing code up to the first class definition...
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EventService, Event } from '../event/event.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './event-form.html',
  styleUrl: './event-form.scss'
})
export class EventForm {
  eventForm: FormGroup;
  error: string | null = null;
  success: string | null = null;
  isEditMode = false;
  eventId: number | null = null;
  user: any = null;
  applicationStatus: string = 'Not Applied';

  goToEventList() {
    this.router.navigate(['/event-list']);
  }

  constructor(private fb: FormBuilder, private eventService: EventService, private router: Router) {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required],
      expiryDate: ['', Validators.required],
      imageUrl: ['']
    });
    // Get user from localStorage or AuthService
    const userStr = localStorage.getItem('event_user');
    this.user = userStr ? JSON.parse(userStr) : null;

    // Check for edit mode
    const url = this.router.url;
    const match = url.match(/event-form\/(\d+)/);
    if (match) {
      this.isEditMode = true;
      this.eventId = +match[1];
      this.loadEvent(this.eventId);
    }
  }

  loadEvent(id: number) {
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.eventForm.patchValue({
          name: event.name,
          description: event.description,
          date: event.date,
          location: event.location,
          imageUrl: event.imageUrl || ''
        });
      },
      error: () => {
        this.error = 'Failed to load event.';
      }
    });
  }

  onImageUpload(event: any) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        this.eventForm.patchValue({ imageUrl: reader.result as string });
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  onSubmit() {
    if (this.eventForm.valid) {
      this.error = null;
      this.success = null;
      const event = this.eventForm.value;
      const user = JSON.parse(localStorage.getItem('event_user') || 'null');
      if (user && user.id) {
        event.organizerId = user.id;
      }
      if (this.isEditMode && this.eventId) {
        this.eventService.updateEvent(this.eventId, event).subscribe({
          next: () => {
            this.success = 'Event updated successfully!';
            this.router.navigate(['/event-list'], { queryParams: { reload: Date.now() } });
          },
          error: () => {
            this.error = 'Failed to update event.';
          }
        });
      } else {
        this.eventService.createEvent(event).subscribe({
          next: () => {
            this.success = 'Event created successfully!';
            this.router.navigate(['/event-list'], { queryParams: { reload: Date.now() } });
          },
          error: () => {
            this.error = 'Failed to create event.';
          }
        });
      }
    } else {
      this.error = 'Please fill all required fields.';
    }
  }
}
