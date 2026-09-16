import { Component, OnInit } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule,MatButtonModule,
    MatInputModule,MatFormFieldModule,
    ReactiveFormsModule,CommonModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  loginForm: FormGroup;
  constructor(private fb: FormBuilder,private router: Router)  {
    this.loginForm = this.fb.group({
      username: ['',Validators.required],
      password: ['',Validators.required]
    });
  }
  ngOnInit(): void {
    
  }

  onSubmit() : void  {
    console.log(this.loginForm);
  }

  goToSignUp(): void  {
    this.router.navigate(['/register']);
  }

  takeToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
