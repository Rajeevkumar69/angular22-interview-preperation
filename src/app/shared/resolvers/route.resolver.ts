import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { UsersService } from '../services/users.service';

export const routeResolver: ResolveFn<any> = (route) => {
    const userService = inject(UsersService);
    const userId = route.paramMap.get('id');

    return userService.getUsersById(userId!);
};