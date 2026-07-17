import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { StudentCard } from '../../components/student-card/student-card';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule, StudentCard],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {

  title = 'Students List';

  studentName = '';

  isVisible = false;

  students: any[] = [];

  today = new Date();

  fees = 1500;

  constructor(private studentService: StudentService) {

  this.studentService.getStudents().subscribe(data => {
    this.students = data;
  });

}

  toggle() {
    this.isVisible = !this.isVisible;
  }

  deleteStudent(id: number) {
    this.students = this.students.filter(student => student.id !== id);
  }

}