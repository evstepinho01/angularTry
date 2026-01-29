import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { v4 as uuidv4 } from 'uuid';
import { Observable } from 'rxjs';
import { Account } from './models/account';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private apiUrl = 'http://localhost:3000/accounts';
  private currentUser: Account | null = null;
  private readonly STORAGE_KEY = 'currentUser';

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        this.currentUser = JSON.parse(stored);
      } catch (e) {
        localStorage.removeItem(this.STORAGE_KEY);
      }
    }
  }

  getItems(): Observable<Account[]> {
    return this.http.get<Account[]>(this.apiUrl);
  }

  addItem(item: Account): Observable<Account> {
    item.id = uuidv4();
    item.isadmin = false;
    return this.http.post<Account>(this.apiUrl, item);
  }

  signIn(email: string, password: string): Observable<Account[] | null> {
    return this.http.get<Account[]>(
      `${this.apiUrl}?email=${email}&password=${password}`
    );
  }

  setCurrentUser(user: Account): void {
    this.currentUser = user;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  getCurrentUser(): Account | null {
    return this.currentUser;
  }

  clearCurrentUser(): void {
    this.currentUser = null;
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
