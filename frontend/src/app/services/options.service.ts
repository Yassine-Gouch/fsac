import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OptionsService {

  private apiUrl =
    'http://localhost:5000/api/options';

  constructor(
    private http: HttpClient
  ) {}

  getOptionsByQuestion(
    questionId: number
  ) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.get(
      `${this.apiUrl}/question/${questionId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}