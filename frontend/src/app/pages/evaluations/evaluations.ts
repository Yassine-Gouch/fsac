import {
  Component,
  OnInit
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import { EvaluationsService }
from '../../services/evaluations.service';

import { TeacherAssignmentsService }
from '../../services/teacher-modules.ts';
import { Router }
from '@angular/router';
import { ChangeDetectorRef }
from '@angular/core';
@Component({
  selector: 'app-evaluations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './evaluations.html',
  styleUrl: './evaluations.scss'
})
export class Evaluations
implements OnInit {

  evaluations: any[] = [];

  teacherModules: any[] = [];

  selectedId:
  number | null = null;

  title = '';

  type = 'CONTROLE';

  description = '';

  duration = 60;

  total_score = 20;

  start_date = '';

  end_date = '';

  module_id = '';

 constructor(
  private evaluationsService:
  EvaluationsService,

  private teacherModulesService:
  TeacherAssignmentsService,

  private router: Router,
  private cdr: ChangeDetectorRef
) {}
  ngOnInit(): void {

    this.loadEvaluations();

    this.loadTeacherModules();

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

  loadTeacherModules() {

    this.teacherModulesService
      .getMyModules()
      .subscribe((res: any) => {

        this.teacherModules = res;

      });

  }

  addEvaluation() {

    this.evaluationsService
      .addEvaluation({

        title: this.title,

        type: this.type,

        description:
          this.description,

        duration:
          this.duration,

        total_score:
          this.total_score,

        start_date:
          this.start_date,

        end_date:
          this.end_date,

        module_id:
          this.module_id

      })
      .subscribe({

        next: () => {

          this.loadEvaluations();

          this.resetForm();

        }

      });

  }

  selectEvaluation(
    evaluation: any
  ) {

    this.selectedId =
      evaluation.id;

    this.title =
      evaluation.title;

    this.type =
      evaluation.type;

    this.description =
      evaluation.description;

    this.duration =
      evaluation.duration;

    this.total_score =
      evaluation.total_score;

    this.start_date =
      evaluation.start_date
      ?.substring(0,10);

    this.end_date =
      evaluation.end_date
      ?.substring(0,10);

    this.module_id =
      evaluation.module_id;

  }
openQuestions(
  evaluationId: number
) {

  this.router.navigate([
    '/evaluations',
    evaluationId,
    'questions'
  ]);

}
  updateEvaluation() {

    if (!this.selectedId)
      return;

    this.evaluationsService
      .updateEvaluation(
        this.selectedId,
        {

          title: this.title,

          type: this.type,

          description:
            this.description,

          duration:
            this.duration,

          total_score:
            this.total_score,

          start_date:
            this.start_date,

          end_date:
            this.end_date,

          module_id:
            this.module_id

        }
      )
      .subscribe(() => {

        this.loadEvaluations();

        this.resetForm();

      });

  }

  deleteEvaluation(
    id: number
  ) {

    this.evaluationsService
      .deleteEvaluation(id)
      .subscribe(() => {

        this.loadEvaluations();

      });

  }

  resetForm() {

    this.selectedId = null;

    this.title = '';

    this.type = 'CONTROLE';

    this.description = '';

    this.duration = 60;

    this.total_score = 20;

    this.start_date = '';

    this.end_date = '';

    this.module_id = '';

  }

}