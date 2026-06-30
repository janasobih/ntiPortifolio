import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbout } from '../model/about.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/about';

  getAbout() {
    return this.http.get<IAbout[]>(this.apiURL);
  }
}
