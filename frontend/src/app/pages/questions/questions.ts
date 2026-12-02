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
  ActivatedRoute
} from '@angular/router';

import {
  QuestionsService
} from '../../services/questions.service';
import { ChangeDetectorRef }
from '@angular/core';
@Component({
  selector: 'app-questions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './questions.html',
  styleUrl: './questions.scss'
})
export class Questions
implements OnInit {

  evaluationId = 0;

  questions: any[] = [];

  selectedId:
  number | null = null;

  question_text = '';

  question_type =
    'QCM_SINGLE';

  points = 1;
options = [
  {
    option_text: '',
    is_correct: false
  },
  {
    option_text: '',
    is_correct: false
  },
  {
    option_text: '',
    is_correct: false
  },
  {
    option_text: '',
    is_correct: false
  }
];

correctAnswer = 'TRUE';
 constructor(
  private route:
    ActivatedRoute,

  private questionsService:
    QuestionsService,

  private cdr:
    ChangeDetectorRef
) {}

 ngOnInit(): void {

  this.route.params.subscribe(
    params => {

      this.evaluationId =
        Number(params['id']);

      if (
        this.evaluationId
      ) {

        setTimeout(() => {

          this.loadQuestions();

        }, 100);

      }

    }
  );

}
loadQuestions() {

  this.questionsService
    .getQuestionsByEvaluation(
      this.evaluationId
    )
    .subscribe({

     next: (res: any) => {

  this.questions = res;

  this.cdr.detectChanges();

},

      error: (err) => {

        console.log(err);

      }

    });

}
 addQuestion() {

 if (
  !this.question_text.trim()
) {

  alert(
    'Question text is required'
  );

  return;

}

  this.questionsService
    .addQuestion({
      evaluation_id:
        this.evaluationId,

      question_text:
        this.question_text,

      question_type:
        this.question_type,

      points:
        this.points,

      options:
        this.options,

      correctAnswer:
        this.correctAnswer
    })
    .subscribe({

    next: (res) => {

  console.log(
    'SUCCESS',
    res
  );

  this.loadQuestions();

  this.resetForm();

},

      error: (err) => {

        console.log(
          'ERROR',
          err
        );

      }

    });

}
setSingleCorrect(
  index: number
) {

  this.options.forEach(
    (option, i) => {

      option.is_correct =
        i === index;

    }
  );

}
resetOptions() {

  this.options = [

    {
      option_text: '',
      is_correct: false
    },

    {
      option_text: '',
      is_correct: false
    },

    {
      option_text: '',
      is_correct: false
    },

    {
      option_text: '',
      is_correct: false
    }

  ];

}
  selectQuestion(
    question: any
  ) {

    this.selectedId =
      question.id;

    this.question_text =
      question.question_text;

    this.question_type =
      question.question_type;

    this.points =
      question.points;

  }

  updateQuestion() {

    if (!this.selectedId)
      return;

    this.questionsService
      .updateQuestion(
        this.selectedId,
        {

          question_text:
            this.question_text,

          question_type:
            this.question_type,

          points:
            this.points

        }
      )
      .subscribe(() => {

        this.loadQuestions();

        this.resetForm();

      });

  }

  deleteQuestion(
    id: number
  ) {

    this.questionsService
      .deleteQuestion(id)
      .subscribe(() => {

        this.loadQuestions();

      });

  }

  resetForm() {

    this.selectedId = null;

    this.question_text = '';

    this.question_type =
      'QCM_SINGLE';

    this.points = 1;

  }

}