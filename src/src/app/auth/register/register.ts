import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth';
import { Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatToolbarModule } from '@angular/material/toolbar'; // <-- Added
import { MatFormFieldModule } from '@angular/material/form-field'; // <-- Added
import { MatIconModule } from '@angular/material/icon'; // <-- Added
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatButtonModule, MatCardModule, MatSelectModule, MatOptionModule, HttpClientModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  registerForm: FormGroup;
  error: string | null = null;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const { email } = this.registerForm.value;
      this.auth.checkUserExists(email).subscribe((exists: boolean) => {
        if (exists) {
          this.error = 'User with this email already exists.';
        } else {
          this.auth.register(this.registerForm.value).subscribe({
            next: () => {
              this.router.navigate(['/login']);
            },
            error: () => {
              this.error = 'Registration failed.';
            }
          });
        }
      });
    }
  }
}
