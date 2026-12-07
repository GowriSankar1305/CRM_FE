import { Injectable } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import {
  AppDialogComponent,
  AppDialogData
} from './app-dialog.component';

@Injectable({ providedIn: 'root' })
export class AppDialogService {
  private readonly defaultConfig: MatDialogConfig<AppDialogData> = {
    width: '420px',
    maxWidth: '90vw',
    disableClose: false,
    autoFocus: true,
    restoreFocus: true
  };

  constructor(private readonly dialog: MatDialog) {}

  open(data: AppDialogData): Observable<unknown> {
    const dialogRef = this.dialog.open(AppDialogComponent, {
      ...this.defaultConfig,
      data
    });

    return dialogRef.afterClosed();
  }

  success(
    message: string,
    title = 'Success',
    buttonText = 'OK'
  ): Observable<unknown> {
    return this.open({
      title,
      message,
      type: 'success',
      buttonText
    });
  }

  error(
    message: string,
    title = 'Error',
    buttonText = 'OK'
  ): Observable<unknown> {
    return this.open({
      title,
      message,
      type: 'error',
      buttonText
    });
  }

  info(
    message: string,
    title = 'Information',
    buttonText = 'OK'
  ): Observable<unknown> {
    return this.open({
      title,
      message,
      type: 'info',
      buttonText
    });
  }

  warning(
    message: string,
    title = 'Warning',
    buttonText = 'OK'
  ): Observable<unknown> {
    return this.open({
      title,
      message,
      type: 'warning',
      buttonText
    });
  }
}
