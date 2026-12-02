import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuestionEvaluations } from './question-evaluations';

describe('QuestionEvaluations', () => {
  let component: QuestionEvaluations;
  let fixture: ComponentFixture<QuestionEvaluations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionEvaluations],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionEvaluations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
