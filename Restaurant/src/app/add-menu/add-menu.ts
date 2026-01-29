import { Component, inject } from '@angular/core';
import { MenuService } from '../menu-service';
import { Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-add-menu',
  imports: [ReactiveFormsModule, RouterLink, CKEditorModule, Footer,],
  templateUrl: './add-menu.html',
  styleUrl: './add-menu.css',
})
export class AddMenu {
  public Editor: any = ClassicEditor;
  menuService = inject(MenuService);
  router = inject(Router);

  menuForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(15)
    ]),
    type: new FormControl('', [
      Validators.required
    ]),
    summary: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(100)
    ]),
    description: new FormControl('', [
      Validators.required,
      plainTextLengthValidator(10, 200)
    ]),
    price: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0.1),
      Validators.max(999)
    ])
  });

  get name() {
    return this.menuForm.controls.name;
  }

  get type() {
    return this.menuForm.controls.type;
  }

  get summary() {
    return this.menuForm.controls.summary;
  }

  get description() {
    return this.menuForm.controls.description;
  }

  get price() {
    return this.menuForm.controls.price;
  }

  onSubmit() {
    if (this.menuForm.valid) {
      const newMenu = {
        id: '',
        name: this.menuForm.value.name!,
        type: this.menuForm.value.type!,
        summary: this.menuForm.value.summary!,
        description: this.menuForm.value.description!,
        price: this.menuForm.value.price!
      };

      this.menuService.addItem(newMenu).subscribe({
        next: () => {
          this.menuForm.reset();
          alert('Menu added successfully!');
          this.router.navigate(['/admin/menus/1']);
        },
        error: (err) => {
          alert('Error adding menu: ' + err.message);
        }
      });
    }
  }
}

function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, '').trim();
}

export function plainTextLengthValidator(min: number, max: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';
    const plainText = stripHtml(value);

    if (plainText.length < min) {
      return { minlength: { requiredLength: min, actualLength: plainText.length } };
    }
    if (plainText.length > max) {
      return { maxlength: { requiredLength: max, actualLength: plainText.length } };
    }
    return null;
  };
}

