import { Component, inject, signal, computed, DestroyRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { SignupService } from './signup.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SIGNUP_FIELDS } from './signup.config';
import { SignupField, SubmissionStatus, SignupRequest } from './signup.model';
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
  private readonly destroyRef = inject(DestroyRef);
  protected readonly fields = SIGNUP_FIELDS;
  protected readonly form = this.fb.nonNullable.record<string>({});
  private readonly signupService = inject(SignupService);

  protected readonly status = signal<SubmissionStatus>('idle');

  protected readonly isSubmitting = computed(() => this.status() === 'submitting');
  constructor() {
    for (const field of this.fields) {
      this.form.addControl(field.name, this.fb.nonNullable.control('', this.getValidators(field)));
    }
  }
  protected submit(): void {
    if (this.form.invalid || this.isSubmitting() || this.status() === 'success') {
      return;
    }

    const { firstName = '', lastName = '', email = '' } = this.form.getRawValue();

    const payload: SignupRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    };

    this.status.set('submitting');

    this.signupService
      .signup(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.status.set('success');
        },
        error: () => {
          this.status.set('error');
        },
      });
  }
  protected resetForm(): void {
    this.form.reset();
    this.status.set('idle');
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
