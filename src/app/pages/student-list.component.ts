
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../student.model';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  template: `
    <div class="list-container">
      <h2>Student List</h2>

      <input
        type="text"
        [(ngModel)]="searchText"
        placeholder="Search by name, email or course"
        class="search-box"
      />

      @if (filteredStudents.length > 0) {

        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              @for (student of filteredStudents; track student.id) {
                <tr>
                  <td>{{ student.id }}</td>

                  @if (editingStudentId === student.id) {
                    <td>
                      <input [(ngModel)]="editName" />
                    </td>
                    <td>
                      <input type="email" [(ngModel)]="editEmail" />
                    </td>
                    <td>
                      <input [(ngModel)]="editCourse" />
                    </td>
                    <td>
                      <input type="number" min="1" [(ngModel)]="editAge" />
                    </td>
                    <td>
                      <button class="save-btn" (click)="saveEdit(student)">
                        Save
                      </button>
                      <button class="cancel-btn" (click)="cancelEdit()">
                        Cancel
                      </button>
                    </td>
                  } @else {
                    <td>{{ student.fullName }}</td>
                    <td>{{ student.email }}</td>
                    <td>{{ student.course }}</td>
                    <td>{{ student.age }}</td>
                    <td>
                      <button class="edit-btn" (click)="editStudent(student)">
                        Edit
                      </button>
                      <button class="delete-btn" (click)="deleteStudent(student)">
                        Delete
                      </button>
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>

      } @else {
        <p class="empty-message">
          No students found. Register a student to get started!
        </p>
      }

      <p class="total">
        Total Students: {{ students.length }}
      </p>
    </div>
  `,
  styles: [`
    .error {
  color: red;
  font-size: 13px;
  margin-top: 5px;
}
    .list-container {
      padding: 30px;
    }

    h2 {
      color: #2864c5;
    }

    .search-box {
      width: 100%;
      max-width: 450px;
      padding: 12px;
      margin: 15px 0 25px;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-sizing: border-box;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 750px;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: left;
    }

    th {
      background: #2864c5;
      color: white;
    }

    tr:nth-child(even) {
      background: #f5f7fa;
    }

    td input {
      width: 100%;
      min-width: 80px;
      padding: 7px;
      box-sizing: border-box;
    }

    button {
      padding: 8px 10px;
      margin: 3px;
      border: none;
      border-radius: 4px;
      color: white;
      cursor: pointer;
    }

    .edit-btn, .save-btn {
      background: #2864c5;
    }

    .delete-btn {
      background: #dc3545;
    }

    .cancel-btn {
      background: #777;
    }

    .empty-message {
      padding: 20px;
      background: #f5f7fa;
      border-radius: 5px;
    }

    .total {
      margin-top: 20px;
      font-weight: bold;
    }
  `]
})
export class StudentListComponent {

  students: Student[] = [];
  searchText = '';

  editingStudentId: number | null = null;

  editName = '';
  editEmail = '';
  editCourse = '';
  editAge: number | null = null;

  constructor(private studentService: StudentService) {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  get filteredStudents(): Student[] {
    return this.studentService.searchStudents(this.searchText);
  }

  editStudent(student: Student): void {
    this.editingStudentId = student.id;
    this.editName = student.fullName;
    this.editEmail = student.email;
    this.editCourse = student.course;
    this.editAge = student.age;
  }

  saveEdit(student: Student): void {
    if (
      !this.editName.trim() ||
      !this.editEmail.trim() ||
      !this.editCourse.trim() ||
      this.editAge === null ||
      this.editAge <= 0
    ) {
      alert('Please enter all valid student details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.editEmail.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    this.studentService.updateStudent({
      id: student.id,
      fullName: this.editName.trim(),
      email: this.editEmail.trim(),
      course: this.editCourse.trim(),
      age: this.editAge
    });

    this.loadStudents();
    this.cancelEdit();

    alert('Student updated successfully!');
  }

  cancelEdit(): void {
    this.editingStudentId = null;
    this.editName = '';
    this.editEmail = '';
    this.editCourse = '';
    this.editAge = null;
  }

  deleteStudent(student: Student): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${student.fullName}?`
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(student.id);
      this.loadStudents();

      alert('Student deleted successfully!');
    }
  }
}
