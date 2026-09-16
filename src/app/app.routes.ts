import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LeadComponent } from './lead/lead.component';
import { AccountComponent } from './account/account.component';
import { ContactComponent } from './contact/contact.component';
import { DealComponent } from './deal/deal.component';
import { TaskComponent } from './task/task.component';
import { MeetingComponent } from './meeting/meeting.component';

export const routes: Routes = [
    {path: '',component: LoginComponent},
    {path: 'login',component: LoginComponent},
    {path: 'register',component: RegisterComponent},
    {path: 'dashboard',component: DashboardComponent},
    {path: 'leads',component: LeadComponent},
    {path: 'accounts',component: AccountComponent},
    {path: 'contacts',component: ContactComponent},
    {path: 'deals',component: DealComponent},
    {path: 'tasks',component: TaskComponent},
    {path: 'meetings',component: MeetingComponent}
];
