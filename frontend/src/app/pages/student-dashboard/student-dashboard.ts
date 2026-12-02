import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentDashboardService }
from '../../services/student-dashboard.service';
import { Router }
from '@angular/router';
import {
  ChangeDetectorRef
} from '@angular/core';
@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl:
    './student-dashboard.html',
  styleUrl:
    './student-dashboard.scss'
})
export class StudentDashboard
implements OnInit {

  modules = 0;
  evaluations = 0;
  attempts = 0;
  average_score = 0;

  constructor(
  private dashboardService:
  StudentDashboardService,

  private cdr:
  ChangeDetectorRef,
  private router:
  Router
) {}

  ngOnInit(): void {

    this.loadStats();

  }
goToEvaluations() {

  this.router.navigate([
    '/student-evaluations'
  ]);

}

goToResults() {

  this.router.navigate([
    '/student-results'
  ]);

}

goToProfile() {

  this.router.navigate([
    '/student-profile'
  ]);

}

logout() {

  localStorage.clear();

  this.router.navigate([
    '/'
  ]);

}
  loadStats() {

  this.dashboardService
    .getDashboard()
    .subscribe({

      next: (res: any) => {

        console.log(
          'STUDENT DASHBOARD',
          res
        );

        this.modules =
          res.modules;

        this.evaluations =
          res.evaluations;

        this.attempts =
          res.attempts;

        this.average_score =
          res.average_score;
this.cdr.detectChanges();

      },

      error: (err) => {

        console.log(err);

      }

    });

}
}