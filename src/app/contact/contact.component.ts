import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { CreateContactComponent } from './create-contact/create-contact.component';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { ContactListComponent } from './contact-list/contact-list.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HeaderComponent,CreateContactComponent,
    MatIconModule,MatToolbarModule,MatButtonModule,
    CommonModule,ContactListComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  showCreateContactBtn: boolean = true;
  showCreateContactComponent:  boolean = false;
  showContactList: boolean = true;

  goToCreateContact() : void  {
    this.showContactList = false;
    this.showCreateContactComponent = true;
  }

  onDataReceived(flag: boolean) : void {
    this.showCreateContactComponent = flag;
    this.showContactList = true;
  }
}
