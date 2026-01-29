import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./home-panel/home-panel').then(m => m.HomePanel)
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home-panel/home-panel').then(m => m.HomePanel)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login-page/login-page').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./registration-page/registration-page').then(m => m.RegistrationPage)
  },
  {
    path: 'admintemplate',
    loadComponent: () =>
      import('./admin-page/admin-page').then(m => m.AdminPage)
  },
  {
    path: 'admin/menus/:page',
    loadComponent: () =>
      import('./admin-menus/admin-menus').then(m => m.AdminMenus)
  },
  {
    path: 'admin/add-menu',
    loadComponent: () =>
      import('./add-menu/add-menu').then(m => m.AddMenu)
  },
  {
    path: 'menus/edit/:id',
    loadComponent: () =>
      import('./edit-menu/edit-menu').then(m => m.EditMenu)
  },
  {
    path: 'user/bookings/:page',
    loadComponent: () =>
      import('./user-bookings/user-bookings').then(m => m.UserBookings)
  },
  {
    path: 'user/add-booking',
    loadComponent: () =>
      import('./add-booking/add-booking').then(m => m.AddBooking)
  }
];
