import { Component, EventEmitter, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-lead',
  standalone: true,
  imports: [MatCardModule,MatInputModule,
    MatFormFieldModule,MatSelectModule,MatIconModule,MatButtonModule,CommonModule],
  templateUrl: './create-lead.component.html',
  styleUrl: './create-lead.component.css'
})
export class CreateLeadComponent {

  @Output() childData = new EventEmitter<boolean>();
  showCreateLead: boolean = false;

  cancelCreateLead() : void {
    this.childData.emit(this.showCreateLead);
  }

  saveNewLead() : void  {
    window.alert('saving.......');
  }

}
