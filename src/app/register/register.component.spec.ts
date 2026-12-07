/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { MatNativeDateModule } from '@angular/material/core';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';

import { RegisterComponent } from './register.component';
import { RegisterApiService } from './register-api.service';
import { RegisterResponse } from './register.models';
import { AppDialogService } from '../shared/dialog/app-dialog.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let registerSpy: jasmine.Spy;
  let dialogSuccessSpy: jasmine.Spy;
  let dialogErrorSpy: jasmine.Spy;

  beforeEach(async () => {
    registerSpy = jasmine.createSpy('register');
    registerSpy.and.returnValue(of<RegisterResponse>({
      message: 'Registration completed'
    }));

    dialogSuccessSpy = jasmine.createSpy('success');
    dialogSuccessSpy.and.returnValue(of(undefined));
    dialogErrorSpy = jasmine.createSpy('error');
    dialogErrorSpy.and.returnValue(of(undefined));

    await TestBed.configureTestingModule({
      imports: [RegisterComponent, MatNativeDateModule],
      providers: [
        provideRouter([]),
        provideNoopAnimations(),
        {
          provide: AppDialogService,
          useValue: {
            success: dialogSuccessSpy,
            error: dialogErrorSpy
          }
        },
        {
          provide: RegisterApiService,
          useValue: {
            register: registerSpy
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open a success dialog after registration', () => {
    component.regFrm.setValue({
      fullName: 'Test User',
      username: 'testuser',
      password: 'secret123',
      mobile: '9876543210',
      email: 'test@example.com',
      gender: 'male',
      dob: new Date(2000, 0, 15)
    });

    component.onSubmit();

    expect(registerSpy).toHaveBeenCalled();
    expect(dialogSuccessSpy).toHaveBeenCalled();
  });

  it('should open an error dialog when registration fails', () => {
    registerSpy.and.returnValue(throwError(() => new HttpErrorResponse({
      status: 409,
      statusText: 'Conflict'
    })));

    component.regFrm.setValue({
      fullName: 'Test User',
      username: 'testuser',
      password: 'secret123',
      mobile: '9876543210',
      email: 'test@example.com',
      gender: 'male',
      dob: new Date(2000, 0, 15)
    });

    component.onSubmit();

    expect(dialogErrorSpy).toHaveBeenCalled();
  });
});
