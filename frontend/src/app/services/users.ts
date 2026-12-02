import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  getUsers() {

  if (typeof localStorage === 'undefined') {
    return this.http.get(this.apiUrl);
  }

  const token = localStorage.getItem('token') || '';

  return this.http.get(this.apiUrl, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
addUser(data: any) {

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
deleteUser(id: number) {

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

updateUser(id: number, data: any) {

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
}