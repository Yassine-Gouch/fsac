import { Component, OnInit }
from '@angular/core';

import { CommonModule }
from '@angular/common';
import { AttemptsService }
from '../../services/attempts';
import { EvaluationsService }
from '../../services/evaluations.service';
import {
  ChangeDetectorRef
} from '@angular/core';

import { Router }
from '@angular/router';
@Component({
  selector: 'app-student-evaluations',
  standalone: true,
  imports: [CommonModule],
  templateUrl:
  './student-evaluations.html',
  styleUrls: [
    './student-evaluations.scss'
  ]
})
export class StudentEvaluations
implements OnInit {

  evaluations: any[] = [];
submittedEvaluations:
number[] = [];
  constructor(
    private evaluationsService:
    EvaluationsService,
     private cdr:
    ChangeDetectorRef,
     private router:
    Router,
     private attemptsService:
    AttemptsService
  ) {}

  ngOnInit(): void {
 this.loadAttempts();
    this.loadEvaluations();

  }
loadAttempts() {

  this.attemptsService
    .getMyAttempts()
    .subscribe({

      next: (res: any) => {

        console.log(
          'ATTEMPTS',
          res
        );

        this.submittedEvaluations =
          res.map(
            (x: any) =>
              x.evaluation_id
          );

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}
  loadEvaluations() {

   this.evaluationsService
  .getMyEvaluations()
  .subscribe({
   next: (res: any) => {

  console.log(
    'MY EVALUATIONS',
    res
  );

  this.evaluations = [...res];

  this.cdr.detectChanges();

},
  });

  }
  startExam(
  evaluation: any
) {

  this.attemptsService
    .createAttempt({

      evaluation_id:
        evaluation.id

    })
    .subscribe({

      next: (res: any) => {

        this.router.navigate([

          '/student-exam',

          evaluation.id,

          res.attempt_id

        ]);

      },

      error: (err: any) => {

        alert(

          err.error.message ||

          'You already submitted this evaluation'

        );

      }

    });

}
}