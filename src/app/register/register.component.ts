import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatRadioModule} from '@angular/material/radio';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { AppDialogService } from '../shared/dialog/app-dialog.service';
import { RegisterApiService } from './register-api.service';
import { Gender, RegisterRequest, RegisterResponse } from './register.models';

interface RegisterForm {
  fullName: FormControl<string>;
  username: FormControl<string>;
  password: FormControl<string>;
  mobile: FormControl<string>;
  email: FormControl<string>;
  gender: FormControl<Gender | ''>;
  dob: FormControl<Date | ''>;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule,MatCardModule,MatButtonModule,MatFormFieldModule
    ,MatInputModule,CommonModule,MatDatepickerModule,MatRadioModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  readonly regFrm: FormGroup<RegisterForm>;
  submitted = false;
  registering = false;
  submitError = '';
  
  constructor(
    private router: Router,
    private readonly registerApi: RegisterApiService,
    private readonly dialog: AppDialogService
  ) {
    this.regFrm = new FormGroup<RegisterForm>({
      fullName: new FormControl('', { nonNullable: true, validators: Validators.required }),
      username: new FormControl('', { nonNullable: true, validators: Validators.required }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(6)]
      }),
      mobile: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern(/^\d{10}$/)]
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email]
      }),
      gender: new FormControl<Gender | ''>('', {
        nonNullable: true,
        validators: Validators.required
      }),
      dob: new FormControl<Date | ''>('', {
        nonNullable: true,
        validators: Validators.required
      })
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.submitError = '';
    this.regFrm.markAllAsTouched();

    if (this.regFrm.invalid || this.registering) {
      return;
    }

    const value = this.regFrm.getRawValue();
    if (!value.gender || !value.dob) {
      return;
    }

    const request: RegisterRequest = {
      fullName: value.fullName.trim(),
      username: value.username.trim(),
      password: value.password,
      mobile: value.mobile.trim(),
      email: value.email.trim(),
      gender: value.gender,
      dob: this.formatDate(value.dob)
    };

    this.registering = true;
    this.registerApi.register(request)
      .pipe(finalize(() => this.registering = false))
      .subscribe({
        next: (response: RegisterResponse) => {
          const message = response?.message?.trim()
            || 'Your account was registered successfully.';

          this.dialog.success(message).subscribe(() => {
            void this.router.navigate(['/login']);
          });
        },
        error: (error: HttpErrorResponse) => {
          this.submitError = this.getSubmitError(error);
          this.dialog.error(this.submitError).subscribe();
        }
      });
  }

  private formatDate(value: Date | string): string {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      return typeof value === 'string' ? value : '';
    }

    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private getSubmitError(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Unable to reach the registration service. Please try again.';
    }
    if (error.status === 409) {
      return 'An account with this username or email already exists.';
    }
    if (error.status === 400) {
      const message = error.error?.message;
      return typeof message === 'string'
        ? message
        : 'Please correct the information and try again.';
    }
    return 'Registration could not be completed. Please try again.';
  }

  getControl(name: string) {
    return this.regFrm.get(name);
  }

  showError(name: string) {
    const c = this.getControl(name);
    return !!(c && c.invalid && (c.touched || this.submitted));
  }

  getErrorMessage(name: string) {
    const c = this.getControl(name);
    if (!c || !c.errors) return '';
    if (c.errors['required']) return 'This field is required';
    if (c.errors['minlength']) return `Minimum ${c.errors['minlength'].requiredLength} characters`;
    if (c.errors['email']) return 'Enter a valid email';
    if (c.errors['pattern']) return 'Invalid format';
    return 'Invalid value';
  }

  goToLogin() : void  {
    this.router.navigate(['/login']);
  }
}
