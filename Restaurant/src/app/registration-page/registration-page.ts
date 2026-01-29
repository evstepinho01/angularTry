import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../account-service';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-registration-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, Footer],
  templateUrl: './registration-page.html',
  styleUrl: './registration-page.css',
})
export class RegistrationPage {
  accountService = inject(AccountService);
  router = inject(Router);

  registrationForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]),
    phoneNumber: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+$')]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]),
  });
  get firstName(){
    return this.registrationForm.controls.firstName;
  }

  get lastName(){
    return this.registrationForm.controls.lastName;
  }

  get phoneNumber(){
    return this.registrationForm.controls.phoneNumber;
  }

  get email(){
    return this.registrationForm.controls.email;
  }

  get password(){
    return this.registrationForm.controls.password;
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      this.accountService.addItem({
        id: '',
        name: this.registrationForm.value.firstName!,
        lastName: this.registrationForm.value.lastName!,
        phoneNumber: this.registrationForm.value.phoneNumber!,
        email: this.registrationForm.value.email!,
        password: this.registrationForm.value.password!
      }).subscribe({
        next: () => {
          this.registrationForm.reset();
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Registration failed', error);
        }
      });
    }
  }
}

