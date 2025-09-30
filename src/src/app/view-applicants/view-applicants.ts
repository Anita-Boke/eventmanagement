import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-applicants',
  standalone: true,
  imports: [CommonModule, MatCardModule, HttpClientModule],
  templateUrl: './view-applicants.html',
  styleUrl: './view-applicants.scss'
})
export class ViewApplicantsComponent implements OnInit {
  applicants: any[] = [];
  user: any = null;
  eventId: number | null = null;

  constructor(private http: HttpClient, private auth: AuthService, private route: ActivatedRoute) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadApplicants();
  }

  loadApplicants() {
    let url = '/applications';
    if (this.eventId) {
      url += `?eventId=${this.eventId}`;
    }
    this.http.get<any[]>(url)
      .subscribe(apps => this.applicants = apps);
  }
}
