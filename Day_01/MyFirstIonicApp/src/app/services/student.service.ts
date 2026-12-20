import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  getStudent(): Student {
    return {
      name: 'Tushar',
      course: 'Ionic Development',
      skills: ['HTML', 'CSS', 'Angular', 'TypeScript'],
      completedDays: 1
    };
  }
}