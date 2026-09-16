import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [MatCardModule,MatIconModule,MatInputModule
    ,MatSelectModule,MatButtonModule,MatFormFieldModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.css'
})
export class CreateAccountComponent {

  @Output()  childData = new EventEmitter<boolean>();
  showCreateContact: boolean = false;
  
  cancelCreateAccount() : void {
    this.childData.emit(this.showCreateContact);
  }
}
