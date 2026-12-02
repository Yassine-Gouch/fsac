import {
  Component,
  OnInit
} from '@angular/core';
import {
  ChangeDetectorRef
} from '@angular/core';
import { TeacherDashboardService }
from '../../services/teacher-dashboard';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EvaluationsService }
from '../../services/evaluations.service';
@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './teacher-dashboard.html',
  styleUrl: './teacher-dashboard.scss'
})
export class TeacherDashboard
implements OnInit {

  modulesCount = 0;

  filieresCount = 0;

  studentsCount = 0;

  evaluationsCount = 0;

 constructor(
  private teacherDashboardService:
    TeacherDashboardService,
    private router: Router,
  private cdr: ChangeDetectorRef,
    private evaluationsService:
  EvaluationsService
) {}
  ngOnInit(): void {

    this.loadStats();
this.loadEvaluationsCount();
  }
loadEvaluationsCount() {

  this.evaluationsService
    .getEvaluations()
    .subscribe({

      next: (res: any) => {

        console.log(
          'Evaluations Count:',
          res.length
        );

        this.evaluationsCount =
          res.length;

      },

      error: (err) => {

        console.log(err);

      }

    });

}
  loadStats() {

    this.teacherDashboardService
      .getStats()
      .subscribe({
next: (res: any) => {

  console.log(res);

  this.modulesCount =
    res.modules;

  this.filieresCount =
    res.filieres;

  this.studentsCount =
    res.students;

 

  this.cdr.detectChanges();

},

        error: (err: any) => {

          console.log(err);

        }

      });

  }
goToEvaluations() {
  this.router.navigate(['/evaluations']);
}

goToQuestions() {
  this.router.navigate(['/questions']);
}
goToDashboard() {

  this.router.navigate(
    ['/teacher']
  );

}

logout() {

  localStorage.clear();

  this.router.navigate(
    ['/']
  );

}
goToResults() {
  this.router.navigate(['/results']);
}
}