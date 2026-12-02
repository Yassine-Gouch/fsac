import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AnswersService {

  private apiUrl =
    'http://localhost:5000/api/answers';

  constructor(
    private http: HttpClient
  ) {}

  addAnswer(
    data: any
  ) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.post(
      this.apiUrl,
      data,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}
