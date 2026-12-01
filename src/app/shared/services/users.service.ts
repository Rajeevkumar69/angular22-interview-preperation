import { Service } from '@angular/core';
import { USERS } from '../constants/users.constant';

@Service()
export class UsersService {
     public users: any = USERS;

     public getUsers() {
          return this.users;
     }
}
