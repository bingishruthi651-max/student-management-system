
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <div class="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to the Student Management System!</p>

      <div class="stat-card">
        <h3>Total Students</h3>
        <p class="count">{{ totalStudents }}</p>
      </div>

      <a routerLink="/add-student" class="add-link">
        Register New Student
      </a>

      <a routerLink="/students" class="list-link">
        View Student List
      </a>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 30px;
    }

    h2 {
      color: #2864c5;
    }

    .stat-card {
      background: #eef4ff;
      padding: 25px;
      width: 220px;
      margin: 25px 0;
      border-radius: 10px;
    }

    .count {
      font-size: 35px;
      font-weight: bold;
      color: #2864c5;
      margin: 0;
    }

    a {
      display: inline-block;
      padding: 12px 18px;
      margin: 10px 10px 0 0;
      background: #2864c5;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }
  `]
})
export class DashboardComponent {

  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }
}
