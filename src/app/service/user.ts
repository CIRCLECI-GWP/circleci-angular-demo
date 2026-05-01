import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { UserData } from '../user';

@Injectable({
  providedIn: 'root',
})
export class User {
  private httpClient = inject(HttpClient);
  apiURL = 'https://jsonplaceholder.typicode.com/users';

  getUsers() {
    return this.httpClient.get<UserData[]>(this.apiURL);
  }
}
