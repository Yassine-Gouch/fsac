import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherDashboardService {

  private apiUrl =
    'http://localhost:5000/api/teacher-dashboard/stats';

  constructor(
    private http: HttpClient
  ) {}

  getStats() {

    const token =
      localStorage.getItem('token') || '';

    return this.http.get(
      this.apiUrl,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

}