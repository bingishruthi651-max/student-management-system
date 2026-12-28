
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="form-container">
      <h2>Register a New Student</h2>

      <form #studentForm="ngForm" (ngSubmit)="registerStudent()">

        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          [(ngModel)]="fullName"
          placeholder="Enter full name"
          required
        />

       <label>Email</label>
<input
  type="email"
  name="email"
  [(ngModel)]="email"
  placeholder="Enter email address"
  required
  email
  #emailField="ngModel"
/>

@if (emailField.invalid && emailField.touched) {
  <p class="error">Please enter a valid email address.</p>
}

        <label>Course</label>
        <input
          type="text"
          name="course"
          [(ngModel)]="course"
          placeholder="Enter course"
          required
        />

        <label>Age</label>
        <input
          type="number"
          name="age"
          [(ngModel)]="age"
          placeholder="Enter age"
          min="1"
          required
        />

        <button type="submit" [disabled]="studentForm.invalid">
          Register Student
        </button>

      </form>

      @if (successMessage) {
        <p class="success">{{ successMessage }}</p>
      }

      <a routerLink="/students">View Student List</a>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 500px;
      margin: 40px auto;
      padding: 25px;
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px #ddd;
    }

    h2 {
      color: #2864c5;
    }

    label {
      display: block;
      margin-top: 15px;
      font-weight: bold;
    }

    input {
      width: 100%;
      padding: 11px;
      margin-top: 7px;
      box-sizing: border-box;
      border: 1px solid #ccc;
      border-radius: 5px;
    }

    button {
      width: 100%;
      padding: 12px;
      margin-top: 25px;
      background: #2864c5;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    button:disabled {
      background: #999;
      cursor: not-allowed;
    }

    .error {
      color: #dc3545;
      font-size: 13px;
      margin-top: 5px;
    }

    .success {
      color: green;
      font-weight: bold;
    }

    a {
      display: inline-block;
      margin-top: 15px;
      color: #2864c5;
    }
  `]
})
export class AddStudentComponent {

  fullName = '';
  email = '';
  course = '';
  age: number | null = null;

  successMessage = '';

  constructor(private studentService: StudentService) {}

  registerStudent(): void {
    if (
      !this.fullName.trim() ||
      !this.email.trim() ||
      !this.course.trim() ||
      this.age === null ||
      this.age <= 0
    ) {
      return;
    }

    this.studentService.addStudent({
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      course: this.course.trim(),
      age: this.age
    });

    this.successMessage = 'Student registered successfully!';

    this.fullName = '';
    this.email = '';
    this.course = '';
    this.age = null;
  }
}
