import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../model/contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/contact ';

  getContact() {
    return this.http.get<IContact[]>(this.apiURL);
  }
}
