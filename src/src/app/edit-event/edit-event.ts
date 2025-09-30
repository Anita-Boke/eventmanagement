import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { EventService } from '../event/event.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-edit-event',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './edit-event.html',
})
export class EditEventComponent implements OnInit {
  editEventForm: FormGroup;
  eventId: number | null = null;
  error: string | null = null;
  success: string | null = null;
  originalEvent: any = null;

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.editEventForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required],
      expiryDate: ['', Validators.required]
    });
    this.originalEvent = null; // Initialize originalEvent
  }

  ngOnInit(): void {
    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.eventId) {
      this.eventService.getEventById(this.eventId).subscribe({
        next: (event) => {
          if (event) {
            this.originalEvent = event;
            this.editEventForm.patchValue({
              name: event.name,
              description: event.description,
              date: event.date,
              location: event.location,
              expiryDate: event.expiryDate
            });
          }
        },
        error: () => {
          this.error = 'Failed to load event.';
        }
      });
    }
  }

  onSubmit() {
    if (this.editEventForm.valid && this.eventId && this.originalEvent) {
      // Merge unchanged fields from originalEvent
      const updatedEvent = {
        ...this.originalEvent,
        ...this.editEventForm.value
      };
      this.eventService.updateEvent(this.eventId, updatedEvent).subscribe({
        next: () => {
          this.success = 'Event updated successfully!';
          this.router.navigate(['/event-list']);
        },
        error: () => {
          this.error = 'Failed to update event.';
        }
      });
    } else {
      this.error = 'Please fill all required fields.';
    }
  }

  goToEventList() {
    this.router.navigate(['/event-list']);
  }
}
