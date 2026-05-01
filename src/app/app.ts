import { Component, OnInit, inject } from '@angular/core';
import { UserData } from './user';
import { User } from './service/user';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private userService = inject(User);

  title = 'List Of dummy users';
  users: UserData[] = [];

  ngOnInit(): void {
    this.userService.getUsers().subscribe((res) => {
      this.users = res;
    });
  }
}
