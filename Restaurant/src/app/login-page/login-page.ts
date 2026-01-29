import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { AccountService } from '../account-service';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink, Footer],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.css'],
})
export class LoginPage {
 accountService = inject(AccountService);
  router = inject(Router);
  loginForm = new FormGroup({
  email: new FormControl('',[Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required])
 });
 get email(){
  return this.loginForm.controls.email;
 }
 get password(){
  return this.loginForm.controls.password;
 }
  onSubmit() {
    if (this.loginForm.valid) {
      this.accountService.signIn(
        this.loginForm.value.email!,
        this.loginForm.value.password!
      ).subscribe({
        next: (accounts) => {
          if (accounts && accounts.length > 0) {
            const user = accounts[0];
            this.accountService.setCurrentUser(user);
            this.loginForm.reset();
            if (user.isadmin) {
              this.router.navigate(['/admin/menus/1']);
            } else {
              this.router.navigate(['/user/bookings/1']);
            }
          }
        },
        error: (error) => {
          console.error('Login failed', error);
        }
      });
    }
  }
}
