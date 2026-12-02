import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  private apiUrl =
    'http://localhost:5000/api/statistics';

  constructor(
    private http: HttpClient
  ) {}

  getStatistics(
    evaluationId: number
  ) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.get(
      `${this.apiUrl}/${evaluationId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}