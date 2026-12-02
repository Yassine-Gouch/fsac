import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  QuestionsService
} from '../../services/questions.service';

import {
  OptionsService
} from '../../services/options.service';

import {
  AnswersService
} from '../../services/answers.service';

import {
  AttemptsService
} from '../../services/attempts';

@Component({
  selector: 'app-student-exam',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-exam.html',
  styleUrls: ['./student-exam.scss']
})
export class StudentExam
implements OnInit {

  evaluationId = 0;
  attemptId = 0;

  questions: any[] = [];

  selectedAnswers: any = {};

  isSubmitted = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private questionsService: QuestionsService,
    private optionsService: OptionsService,
    private answersService: AnswersService,
    private attemptsService: AttemptsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.evaluationId =
      Number(
        this.route.snapshot.paramMap.get(
          'evaluationId'
        )
      );

    this.attemptId =
      Number(
        this.route.snapshot.paramMap.get(
          'attemptId'
        )
      );

    this.loadQuestions();

  }

  loadQuestions() {

    this.questionsService
      .getQuestionsByEvaluation(
        this.evaluationId
      )
      .subscribe({

        next: (res: any) => {

          this.questions = [...res];

          this.questions.forEach(
            (question: any) => {

              this.optionsService
                .getOptionsByQuestion(
                  question.id
                )
                .subscribe({

                  next: (
                    options: any
                  ) => {

                    question.options =
                      options;

                    this.cdr.detectChanges();

                  }

                });

            });

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }

  selectAnswer(
    questionId: number,
    value: string
  ) {

    this.selectedAnswers[
      questionId
    ] = value;

  }

  submitExam() {

    if (this.isSubmitted) {
      return;
    }

    this.isSubmitted = true;

    const entries =
      Object.entries(
        this.selectedAnswers
      );

    if (entries.length === 0) {
      alert(
        'Select at least one answer'
      );
      return;
    }

    const promises =
      entries.map(
        ([questionId, answer]) => {

          return this.answersService
            .addAnswer({

              attempt_id:
                this.attemptId,

              question_id:
                Number(
                  questionId
                ),

              selected_answer:
                answer

            })
            .toPromise();

        }
      );

    Promise.all(promises)
      .then(() => {

        this.attemptsService
          .submitAttempt(
            this.attemptId
          )
          .subscribe({

            next: () => {

              this.router.navigate([
                '/student-result',
                this.attemptId
              ]);

            },

            error: (err: any) => {

              console.log(err);

            }

          });

      })
      .catch((err) => {

        console.log(err);

      });

  }

}