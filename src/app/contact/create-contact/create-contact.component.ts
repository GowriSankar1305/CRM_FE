import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create-contact',
  standalone: true,
  imports: [MatCardModule,MatInputModule,
      MatFormFieldModule,MatSelectModule,
      MatIconModule,MatButtonModule,CommonModule],
  templateUrl: './create-contact.component.html',
  styleUrl: './create-contact.component.css'
})
export class CreateContactComponent {

  @Output() childData = new EventEmitter<boolean>();
  showCreateContact: boolean = false;

  cancelCreateContact() : void {
    this.childData.emit(this.showCreateContact);
  }

  saveNewContact() : void  {
    window.alert('saving.......');
  }
}
