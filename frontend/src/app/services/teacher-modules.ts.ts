import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherAssignmentsService {

  private apiUrl =
    'http://localhost:5000/api/teacher-assignments';

  constructor(
    private http: HttpClient
  ) {}

  getAssignments() {

    const token =
      localStorage.getItem('token') || '';

    return this.http.get(
      this.apiUrl,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

  }

  addAssignment(data: any) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.post(
      this.apiUrl,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

  }
getModulesByFiliere(
  filiereId: number
) {

  const token =
    localStorage.getItem('token') || '';

  return this.http.get(
    `http://localhost:5000/api/filiere-modules/filiere/${filiereId}`,
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}
  deleteAssignment(id: number) {

    const token =
      localStorage.getItem('token') || '';

    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

  }
getMyModules() {

  const token =
    localStorage.getItem('token') || '';

  return this.http.get(
    'http://localhost:5000/api/teacher-assignments/my-modules',
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}
}