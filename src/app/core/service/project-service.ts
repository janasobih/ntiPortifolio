import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProject } from '../model/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/project';

  getProject() {
    return this.http.get<IProject[]>(this.apiURL);
  }
}
