import { Injectable } from '@angular/core';
import { Menu } from './models/menus';
import { v4 as uuidv4 } from 'uuid';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getItems(): Observable<Menu[]> {
    return this.http.get<Menu[]>(`${this.apiUrl}/menus`);
  }

  getItemById(id: string): Observable<Menu> {
    return this.http.get<Menu>(`${this.apiUrl}/menus/${id}`);
  }

  addItem(item: Menu): Observable<Menu> {
    const newItem = {
      ...item,
      id: uuidv4()
    };
    return this.http.post<Menu>(`${this.apiUrl}/menus`, newItem);
  }

  updateItem(item: Menu): Observable<Menu> {
    return this.http.put<Menu>(`${this.apiUrl}/menus/${item.id}`, item);
  }

  deleteItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/menus/${id}`);
  }
}

