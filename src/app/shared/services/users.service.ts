import { inject, Service } from '@angular/core';
import { USERS } from '../constants/users.constant';
import { HttpClient } from '@angular/common/http';

@Service()
export class UsersService {
     private http = inject(HttpClient);
     public users: any = USERS;
     protected apiUrl: string = 'https://jsonplaceholder.typicode.com';

     public getUsers() {
          return this.users;
     }

     public getUsersById(userId: string) {
          return this.http.get<any>(`${this.apiUrl}/users/${userId}`);
     }
}