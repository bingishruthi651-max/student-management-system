
import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard.component';
import { AddStudentComponent } from './pages/add-student.component';
import { StudentListComponent } from './pages/student-list.component';

export const routes: Routes = [

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: DashboardComponent },

  { path: 'add-student', component: AddStudentComponent },

  { path: 'students', component: StudentListComponent },

  { path: '**', redirectTo: 'dashboard' }

];
