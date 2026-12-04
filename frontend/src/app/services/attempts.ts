import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AttemptsService {

  private apiUrl =
    'http://localhost:5000/api/attempts';

  constructor(
    private http: HttpClient
  ) {}

  createAttempt(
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
getMyAttempts() {

  const token =
    localStorage.getItem('token') || '';

  return this.http.get(
    `${this.apiUrl}/my`,
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}
  submitAttempt(
    id: number
  ) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.put(
      `${this.apiUrl}/${id}/submit`,
      {},
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}