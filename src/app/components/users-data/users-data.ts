import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../../shared/services/users.service';
import { SearchBar } from '../../shared/components/search-bar/search-bar';

@Component({
  imports: [CommonModule, SearchBar],
  selector: 'app-users-data',
  styleUrl: './users-data.scss',
  templateUrl: './users-data.html',
})
export class UsersData implements OnInit {

  private usersService = inject(UsersService);

  public users: any[] = [];
  public searchText = signal('');

  ngOnInit(): void {
    this.getAllUsers();
  }

  public getAllUsers() {
    this.users = this.usersService.getUsers();
  }

  public filteredUsers() {
    const search = this.searchText().toLowerCase();

    return this.users.filter((user: any) =>
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search) ||
      user.address.home.toLowerCase().includes(search) ||
      user.address.pin.toString().includes(search)
    );
  }

  public onSearch(value: string) {
    this.searchText.set(value);
  }
}