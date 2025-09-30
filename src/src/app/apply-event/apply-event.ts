import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { EventService } from '../event/event.service';

@Component({
  selector: 'app-apply-event',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './apply-event.html',
  styleUrl: './apply-event.scss'
})
export class ApplyEventComponent {
  @Input() eventId: number | null = null;
  applyForm: FormGroup;
  success: string | null = null;
  error: string | null = null;

  constructor(private fb: FormBuilder, private eventService: EventService) {
    this.applyForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      message: ['']
    });
  }

  onSubmit() {
    if (this.applyForm.valid && this.eventId) {
      const application = {
        ...this.applyForm.value,
        eventId: this.eventId,
        appliedAt: new Date().toISOString()
      };
      this.eventService.applyToEvent(application).subscribe({
        next: () => {
          this.success = 'Application submitted!';
        },
        error: () => {
          this.error = 'Failed to submit application.';
        }
      });
    }
  }
}
