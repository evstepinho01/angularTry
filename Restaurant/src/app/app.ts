import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from "@angular/router";
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet, RouterModule, CKEditorModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Restaurant');
}