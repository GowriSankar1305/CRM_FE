import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { CreateLeadComponent } from './create-lead/create-lead.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-lead',
  standalone: true,
  imports: [
     HeaderComponent,MatToolbarModule,
     MatButtonModule, MatIconModule,MatCardModule,
    CommonModule,CreateLeadComponent,MatTableModule
  ],
  templateUrl: './lead.component.html',
  styleUrl: './lead.component.css'
})
export class LeadComponent {

  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  dataSource = [
    { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
    { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
    { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
    { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
    { position: 5, name: 'Boron', weight: 10.81, symbol: 'B' },
    { position: 6, name: 'Carbon', weight: 12.011, symbol: 'C' },
    { position: 7, name: 'Nitrogen', weight: 14.007, symbol: 'N' },
    { position: 8, name: 'Oxygen', weight: 15.999, symbol: 'O' },
    { position: 9, name: 'Fluorine', weight: 18.998, symbol: 'F' },
    { position: 10, name: 'Neon', weight: 20.180, symbol: 'Ne' }
  ];
  showCreateLeadBtn: boolean = true;
  showCreateLeadComponent:  boolean = false;
  showLeadList: boolean = true;

  goToCreateLead() : void {
    this.showLeadList = false;
    this.showCreateLeadComponent = true;
  }

  onDataReceived(flag: boolean) : void {
    this.showCreateLeadComponent = flag;
    this.showLeadList = true;
  }

}
