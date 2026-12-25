import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ApiService {
     private http = inject(HttpClient);
     private apiUrl: string = 'https://jsonplaceholder.typicode.com/posts';

     public getUsers() {
          return this.http.get(this.apiUrl);
     }
}