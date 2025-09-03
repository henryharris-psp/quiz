import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {UserStorageService} from "../../auth/services/user-storage.service";

const BASE_URL = 'http://localhost:8080/';

@Injectable({
  providedIn: 'root'
})
export class TestService {

  constructor(private http: HttpClient) {}

  getAllTest(): Observable<any> {
    return this.http.get(BASE_URL + 'api/test');
  }

  getTestQuestions(id: number): Observable<any> {
    return this.http.get(BASE_URL + `api/test/${id}`);
  }

  submitTest(data: any): Observable<any> {
    return this.http.post(BASE_URL + 'api/test/submit-test', data);
  }

  getMyTestResults(): Observable<any> {
    return this.http.get(BASE_URL + `api/test/test-results/${UserStorageService.getUserId()}`);
  }
}
