import { Injectable }
from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentDashboardService {

  private apiUrl =
    'http://localhost:5000/api/dashboard/student';

  constructor(
    private http:
    HttpClient
  ) {}

  getDashboard() {

  const token =
    localStorage.getItem('token') || '';

  return this.http.get(
    'http://localhost:5000/api/dashboard/student',
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}
}