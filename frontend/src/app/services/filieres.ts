import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class FilieresService {

  private apiUrl = 'http://localhost:5000/api/filieres';

  constructor(private http: HttpClient) {}

getFilieres() {

  const token =
    localStorage.getItem('token') || '';

  return this.http.get(
    'http://localhost:5000/api/filieres',
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}
  addFiliere(data: any) {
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
updateFiliere(id: number, data: any) {

  const token =
    localStorage.getItem('token') || '';

  return this.http.put(
    `${this.apiUrl}/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}
deleteFiliere(id: number) {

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
}