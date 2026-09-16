import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CreateAccountComponent } from './create-account/create-account.component';
import { CommonModule } from '@angular/common';
import { AccountListComponent } from './account-list/account-list.component';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [HeaderComponent,MatButtonModule,
    MatIconModule,MatToolbarModule,CreateAccountComponent,
  CommonModule,AccountListComponent],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css'
})
export class AccountComponent {

  showCreateAccountComponent: boolean = false;
  showAccountList: boolean = true;
  showCreateAccountBtn: boolean = true;

  goToCreateAccount() : void  {
   this.showCreateAccountComponent= true
   this.showAccountList = false;
  }

  onDataReceived(flag: boolean) : void {
    this.showCreateAccountComponent = flag;
    this.showAccountList = true;
  }

}
