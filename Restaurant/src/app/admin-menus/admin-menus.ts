import { Component, inject, OnInit } from '@angular/core';
import { MenuService } from '../menu-service';
import { AccountService } from '../account-service';
import { Menu } from '../models/menus';
import { Account } from '../models/account';
import { Router, RouterLink } from '@angular/router';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Nav } from '../nav/nav';

@Component({
  selector: 'app-admin-menus',
  imports: [RouterLink, Footer, Header, Nav],
  templateUrl: './admin-menus.html',
  styleUrl: './admin-menus.css',
})
export class AdminMenus implements OnInit {
  menuService = inject(MenuService);
  accountService = inject(AccountService);
  router = inject(Router);

  items: Menu[] = [];
  currentUser: Account | null = null;
  pageSize = 10;
  currentPage = 1;

  ngOnInit(): void {
    this.currentUser = this.accountService.getCurrentUser();
    
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.menuService.getItems().subscribe(data => {
      this.items = data;
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.items.length / this.pageSize));
  }

  get pagedItems(): Menu[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.items.slice(start, start + this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.router.navigate(['/admin/menus', this.currentPage]);
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.router.navigate(['/admin/menus', this.currentPage]);
    }
  }

  deleteMenu(menu: Menu): void {
    this.menuService.deleteItem(menu.id).subscribe(() => {
      this.items = this.items.filter(m => m.id !== menu.id);

      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      const currentPageItems = this.items.slice(start, end);

      if (currentPageItems.length === 0 && this.currentPage > 1) {
        this.currentPage--;
      }
    });
  }

  editItem(id: string): void {
    this.router.navigate(['/menus/edit', id]);
  }

  confirmDelete(menu: Menu): void {
    if (confirm(`Are you sure you want to delete "${menu.name}"?`)) {
      this.deleteMenu(menu);
    }
  }
}
