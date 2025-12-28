import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/Category';

@Injectable({ providedIn: 'root' })
export class CategoryService {

    private api = 'http://localhost:8080/api/categories';

    constructor(private http: HttpClient) { }

    list(): Observable<Category[]> {
        return this.http.get<Category[]>(this.api);
    }

    get(id: number): Observable<Category> {
        return this.http.get<Category>(`${this.api}/${id}`);
    }

    create(c: Category): Observable<Category> {
        return this.http.post<Category>(this.api, c);
    }

    update(id: number, c: Category): Observable<any> {
        return this.http.put(`${this.api}/${id}`, c);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }
}
