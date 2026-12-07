import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { NgClass } from '@angular/common';

export type AppDialogType = 'success' | 'error' | 'info' | 'warning';

export interface AppDialogData {
  readonly title: string;
  readonly message: string;
  readonly type?: AppDialogType;
  readonly buttonText?: string;
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, NgClass],
  template: `
    <h2 mat-dialog-title [attr.data-dialog-type]="data.type ?? 'info'">
      {{ data.title }}
    </h2>

    <mat-dialog-content>
      <p>{{ data.message }}</p>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button
        mat-raised-button
        [ngClass]="buttonClass"
        type="button"
        (click)="close()">
        {{ data.buttonText ?? 'OK' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    :host {
      display: block;
      min-width: 280px;
      max-width: 420px;
    }

    [data-dialog-type='success'] {
      color: #2e7d32;
    }

    [data-dialog-type='error'] {
      color: #c62828;
    }

    [data-dialog-type='warning'] {
      color: #ef6c00;
    }

    .dialog-button-success,
    .dialog-button-error,
    .dialog-button-warning,
    .dialog-button-info {
      color: #ffffff;
    }

    .dialog-button-success {
      background-color: #2e7d32;
    }

    .dialog-button-error {
      background-color: #c62828;
    }

    .dialog-button-warning {
      background-color: #ef6c00;
    }

    .dialog-button-info {
      background-color: #1976d2;
    }
  `]
})
export class AppDialogComponent {
  readonly buttonClass: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) readonly data: AppDialogData,
    private readonly dialogRef: MatDialogRef<AppDialogComponent>
  ) {
    this.buttonClass = `dialog-button-${data.type ?? 'info'}`;
  }

  close(): void {
    this.dialogRef.close();
  }
}
