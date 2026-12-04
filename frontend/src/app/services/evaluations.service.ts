import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EvaluationsService {

  private apiUrl =
    'http://localhost:5000/api/evaluations';

  constructor(
    private http: HttpClient
  ) {}

  private getHeaders() {

    const token =
      localStorage.getItem('token') || '';

    return {
      Authorization:
        `Bearer ${token}`
    };

  }

  getEvaluations() {

    return this.http.get(
      this.apiUrl,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  getTeacherEvaluations() {

    return this.http.get(
      `${this.apiUrl}/teacher`,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  getMyEvaluations() {

    return this.http.get(
      `${this.apiUrl}/my-evaluations`,
      {
        headers:
          this.getHeaders()
      }
    );

  }

  addEvaluation(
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

  updateEvaluation(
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

  deleteEvaluation(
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