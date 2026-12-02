import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ResultsService {

  private apiUrl =
    'http://localhost:5000/api/results';

  constructor(
    private http: HttpClient
  ) {}

  getResult(
    attemptId: number
  ) {

    const token =
      localStorage.getItem(
        'token'
      ) || '';

    return this.http.get(
      `${this.apiUrl}/${attemptId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}