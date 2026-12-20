import { Component } from '@angular/core';
import { StudentService } from './services/student.service';
import { Student } from './models/student';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  student: Student;

  constructor(private studentService: StudentService) {
    this.student = this.studentService.getStudent();
  }

}