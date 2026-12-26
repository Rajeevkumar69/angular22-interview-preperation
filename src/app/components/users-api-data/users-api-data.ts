import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../shared/services/api.service';
import { CommonModule } from '@angular/common';
import { TextColorDirective } from '../../shared/directives/text-color.directive';
@Component({
    imports: [CommonModule, TextColorDirective],
    selector: 'app-users-api-data',
    styleUrl: './users-api-data.scss',
    templateUrl: './users-api-data.html',
})
export class UsersApiData implements OnInit {
    private apiService = inject(ApiService);

    public dynamicUsers = signal<any[]>([]);

    ngOnInit(): void {
        this.getAllUsers();
    }

    public getAllUsers() {
        this.apiService.getUsers().subscribe({
            next: ((res: any) => {
                this.dynamicUsers.set(res);
            }),
            error: ((err: any) => {
                console.log(err?.error?.message);
            })
        })
    }
}