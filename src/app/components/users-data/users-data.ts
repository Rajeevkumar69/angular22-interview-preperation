import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../shared/services/users.service';

@Component({
  imports: [CommonModule],
  selector: 'app-users-data',
  styleUrl: './users-data.scss',
  templateUrl: './users-data.html',
})
export class UsersData implements OnInit {
  private usersService = inject(UsersService);
  public users: any;

  constructor() { }

  ngOnInit(): void {
    this.getAllUsers();
  }

  public getAllUsers() {
    this.users = this.usersService.getUsers();
  }
}
