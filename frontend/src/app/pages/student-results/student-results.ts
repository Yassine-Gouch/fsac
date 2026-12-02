import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ActivatedRoute
} from '@angular/router';

import {
  ResultsService
} from '../../services/results.service';

@Component({
  selector: 'app-student-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-results.html',
  styleUrls: ['./student-results.scss']
})
export class StudentResult
implements OnInit {

  result: any = null;

  constructor(
    private route:
      ActivatedRoute,

    private resultsService:
      ResultsService,

    private cdr:
      ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const attemptId =
      Number(
        this.route.snapshot
        .paramMap.get('id')
      );

    this.resultsService
      .getResult(
        attemptId
      )
      .subscribe({

        next: (res: any) => {

          this.result = res;

          this.cdr.detectChanges();

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }

}