import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiAccessService {
  private baseUrl = 'http://localhost:8080/admin/api-access'; // Update with your backend URL

  constructor(private http: HttpClient) {}

  // ✅ Fetch accessible APIs for a specific user
  getUserApiAccess(username: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/user-access/${username}`);
  }

  assignApiAccess(username: string, apiEndpoint: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/assign`, { username, apiEndpoint });
  }

  revokeApiAccess(accessId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/revoke`, { accessId });
  }
}
