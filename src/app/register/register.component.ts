import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatRadioModule} from '@angular/material/radio';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule,MatCardModule,MatButtonModule,MatFormFieldModule
    ,MatInputModule,CommonModule,MatDatepickerModule,MatRadioModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  regFrm: FormGroup;
  submitted = false;
  
  constructor(private fb: FormBuilder,private router: Router) {
    this.regFrm = this.fb.group({
      fullName: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', Validators.required],
      dob: ['', Validators.required]
    });
  }

  onSubmit() {
    this.submitted = true;
    this.regFrm.markAllAsTouched();
    console.log(this.regFrm.value);
    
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
