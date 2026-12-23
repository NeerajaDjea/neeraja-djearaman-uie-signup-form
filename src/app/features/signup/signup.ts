import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';

import { SIGNUP_FIELDS } from './signup.config';
import { SignupField } from './signup.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  private readonly fb = inject(FormBuilder);

  protected readonly fields = SIGNUP_FIELDS;
  protected readonly form = this.fb.nonNullable.record<string>({});

  constructor() {
    for (const field of this.fields) {
      this.form.addControl(field.name, this.fb.nonNullable.control('', this.getValidators(field)));
    }
  }

  private getValidators(field: SignupField): ValidatorFn[] {
    const validators: ValidatorFn[] = [];

    if (field.required) {
      validators.push(Validators.required);

      if (field.type === 'text') {
        validators.push(Validators.pattern(/\S/));
      }
    }

    if (field.type === 'email') {
      validators.push(Validators.email);
    }

    return validators;
  }
}
