import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

const BASE_URL = 'http://localhost:8080/';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) { }

  createTest(testDTO): Observable<any> {
    return this.http.post(BASE_URL + `api/test`, testDTO);
  }

  getAllTest(): Observable<any> {
    return this.http.get(BASE_URL + 'api/test');
  }

  addQuestionInTest(questionDTO): Observable<any> {
    return this.http.post(BASE_URL + `api/test/question`, questionDTO);
  }

  getTestQuestions(id: number): Observable<any> {
    return this.http.get(BASE_URL + `api/test/${id}`);
  }

  getTestResults(): Observable<any> {
    return this.http.get(BASE_URL + `api/test/test-results`);
  }
}
