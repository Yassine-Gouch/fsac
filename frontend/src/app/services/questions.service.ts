import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QuestionsService {

  private apiUrl =
    'http://localhost:5000/api/questions';

  constructor(
    private http: HttpClient
  ) {}

  private getHeaders() {

    const token =
      localStorage.getItem(
        'token'
      ) || '';

    return {
      Authorization:
        `Bearer ${token}`
    };

  }

  getQuestions() {

    return this.http.get(
      this.apiUrl,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  getQuestionsByEvaluation(
    evaluationId: number
  ) {

    return this.http.get(
      `${this.apiUrl}/evaluation/${evaluationId}`,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  addQuestion(
    data: any
  ) {

    return this.http.post(
      this.apiUrl,
      data,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  updateQuestion(
    id: number,
    data: any
  ) {

    return this.http.put(
      `${this.apiUrl}/${id}`,
      data,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  deleteQuestion(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        headers:
          this.getHeaders()
      }
    );

  }

}