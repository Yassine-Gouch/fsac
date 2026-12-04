import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';
import {

  NgZone
} from '@angular/core';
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
timeLeft = 0;

minutes = 0;

seconds = 0;

timer: any;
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
    private cdr: ChangeDetectorRef,
    private zone: NgZone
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

        // TIMER

        this.timeLeft = 60 * 60;

        this.startTimer();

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

                },

                error: (
                  err: any
                ) => {

                  console.log(err);

                }

              });

          });

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}
startTimer() {

  this.timer =
    setInterval(() => {

      if (this.timeLeft <= 0) {

        clearInterval(
          this.timer
        );

        alert(
          'Time is over. Exam submitted automatically.'
        );

        this.submitExam();

        return;

      }

      this.timeLeft--;

      this.minutes =
        Math.floor(
          this.timeLeft / 60
        );

      this.seconds =
        this.timeLeft % 60;

      this.cdr.detectChanges();

    }, 1000);

}

  selectAnswer(
    questionId: number,
    value: string
  ) {

    this.selectedAnswers[
      questionId
    ] = value;

  }
toggleAnswer(
  questionId: number,
  option: string,
  checked: boolean
) {

  if (
    !this.selectedAnswers[
      questionId
    ]
  ) {

    this.selectedAnswers[
      questionId
    ] = [];

  }

  if (checked) {

    this.selectedAnswers[
      questionId
    ].push(option);

  } else {

    this.selectedAnswers[
      questionId
    ] =
    this.selectedAnswers[
      questionId
    ].filter(
      (x: string) =>
      x !== option
    );

  }

}

submitExam() {
clearInterval(
  this.timer
);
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

    this.isSubmitted = false;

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
              Array.isArray(answer)
                ? answer.join(',')
                : answer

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

            this.isSubmitted =
              false;

          }

        });

    })

    .catch((err) => {

      console.log(err);

      this.isSubmitted =
        false;

    });

}

}