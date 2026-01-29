import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccountService } from '../account-service';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home-panel',
  standalone: true,
  imports: [RouterLink, Footer],
  templateUrl: './home-panel.html',
  styleUrl: './home-panel.css',
})
export class HomePanel implements OnInit {
  accountService = inject(AccountService);

  ngOnInit(): void {
    this.accountService.clearCurrentUser();
  }
}
