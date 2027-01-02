import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../../shared/services/users.service';
import { ActivatedRoute } from '@angular/router';

@Component({
    imports: [CommonModule],
    selector: 'app-user-details',
    styleUrl: './user-details.scss',
    templateUrl: './user-details.html',
})
export class UserDetails implements OnInit {
    private route = inject(ActivatedRoute);

    public userDetailsData = signal<any>(null);

    ngOnInit(): void {
        this.userDetailsData.set(this.route.snapshot.data['userData']);
    }

    // public getUserById(userIdParam: any) {
    //     let userId = userIdParam;
    //     if (userId) {
    //         this.userService.getUsersById(userId).subscribe({
    //             next: ((res: any) => {
    //                 if (res) {
    //                     this.userDetailsData.set(res)
    //                 }
    //                 console.log(this.userDetailsData());
    //             }),
    //             error: ((err: any) => {
    //                 console.log(err?.error?.message);
    //             })
    //         })
    //     }
    // }
}