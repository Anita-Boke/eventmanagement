import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule, MatCardModule, HttpClientModule],
  templateUrl: './my-applications.html',
  styleUrl: './my-applications.scss'
})
export class MyApplicationsComponent {
  applications: any[] = [];
  user: any = null;

  constructor(private http: HttpClient, private auth: AuthService) {
    this.user = this.auth.getUser();
    this.loadApplications();
  }

  loadApplications() {
    if (!this.user || !this.user.id) return;
    this.http.get<any[]>(`http://localhost:3000/applications?userId=${this.user.id}`)
      .subscribe(apps => this.applications = apps);
  }
}
