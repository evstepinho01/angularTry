import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { MenuService } from '../menu-service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-edit-menu',
  imports: [ReactiveFormsModule, RouterLink, CKEditorModule, Footer],
  templateUrl: './edit-menu.html',
  styleUrl: './edit-menu.css',
})
export class EditMenu implements OnInit {
  public Editor: any = ClassicEditor;
  menuService = inject(MenuService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  menuId: string = '';

  menuForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    type: new FormControl('', [Validators.required]),
    summary: new FormControl('', [Validators.required]),
    description: new FormControl('', [
      Validators.required,
      plainTextLengthValidator(10, 200)
    ]),
    price: new FormControl<number | null>(null, [Validators.required])
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.menuId = id;
      this.menuService.getItemById(id).subscribe({
        next: (item) => {
          this.menuForm.patchValue(item);
        },
        error: (err) => {
          alert('Error loading menu: ' + err.message);
          this.router.navigate(['/admin/menus/1']);
        }
      });
    }
  }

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
      const updatedMenu = {
        id: this.menuId,
        name: this.menuForm.value.name!,
        type: this.menuForm.value.type!,
        summary: this.menuForm.value.summary!,
        description: this.menuForm.value.description!,
        price: this.menuForm.value.price!
      };

      this.menuService.updateItem(updatedMenu).subscribe({
        next: () => {
          alert('Menu updated successfully!');
          this.router.navigate(['/admin/menus/1']);
        },
        error: (err) => {
          alert('Error updating menu: ' + err.message);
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
