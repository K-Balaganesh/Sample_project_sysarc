import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:4700/auth'; // Update with your backend URL

  constructor(private http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

  saveToken(token: string): void {
    localStorage.setItem('jwtToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  logout(): void {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('role');
  }
  getUsername(): string {
    const user = localStorage.getItem('user'); // Assuming user info is stored in localStorage
    return user ? JSON.parse(user).username : '';
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('token'); // Assume JWT is stored in localStorage
    return token !== null; // Returns true if token exists
  }
}
