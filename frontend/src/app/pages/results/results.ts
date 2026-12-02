import {
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  StatisticsService
} from '../../services/statistics.service';

import {
  EvaluationsService
} from '../../services/evaluations.service';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './results.html',
  styleUrl: './results.scss'
})
export class ResultsComponent
implements OnInit {

  evaluations: any[] = [];

  selectedEvaluationId: number = 0;

  stats: any = null;

  constructor(
    private statisticsService:
      StatisticsService,

    private evaluationsService:
      EvaluationsService
  ) {}

  ngOnInit(): void {

    this.loadEvaluations();

  }

loadEvaluations() {

  this.evaluationsService
    .getEvaluations()
    .subscribe({

      next: (res: any) => {

        console.log(
          'EVALUATIONS',
          res
        );

        this.evaluations = [...res];

      },

      error: (err) => {

        console.log(err);

      }

    });

}

  loadStatistics() {

    if (
      !this.selectedEvaluationId
    ) {
      return;
    }

    this.statisticsService
      .getStatistics(
        this.selectedEvaluationId
      )
      .subscribe({

        next: (res: any) => {

          this.stats = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}