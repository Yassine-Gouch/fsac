import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { EvaluationsService }
from '../../services/evaluations.service';
import {
  ChangeDetectorRef
} from '@angular/core';
@Component({
  selector: 'app-question-evaluations',
  standalone: true,
  imports: [CommonModule],
  templateUrl:
    './question-evaluations.html',
  styleUrl:
    './question-evaluations.scss'
})
export class QuestionEvaluations
implements OnInit {

  evaluations: any[] = [];

 constructor(
  private evaluationsService:
  EvaluationsService,

  private router:
  Router,

  private cdr:
  ChangeDetectorRef
) {}

  ngOnInit(): void {

    this.loadEvaluations();

  }

 loadEvaluations() {

  this.evaluationsService
    .getTeacherEvaluations()
    .subscribe({

      next: (res: any) => {

  this.evaluations = res;

  this.cdr.detectChanges();

},
      error: (err) => {

        console.log(err);

      }

    });

}

  manageQuestions(
    evaluationId: number
  ) {

    this.router.navigate([
      '/evaluations',
      evaluationId,
      'questions'
    ]);

  }

}