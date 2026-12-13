import { Component, computed, inject, signal } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';

import { PaidStatus, Student } from './student-list.models';
import { StudentListService } from './student-list.service';

@Component({
  selector: 'app-student-list',
  imports: [ButtonModule, DialogModule, InputTextModule, TableModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  private readonly studentService = inject(StudentListService);

  protected readonly paidStatuses = Object.values(PaidStatus);

  protected readonly searchText = signal('');
  protected readonly statusFilter = signal<PaidStatus | ''>('');
  protected readonly firstRow = signal(0);

  protected readonly selectedStudentId = signal<string | null>(null);
  protected readonly studentToDeleteId = signal<string | null>(null);

  protected readonly message = signal('');

  constructor(){
    this.studentService.loadStudents().subscribe({
      error:()=>{
        this.message.set('Could not load students. Please try again');
      },
    });
  }

  protected readonly selectedStudent = computed(() =>
    this.studentService.studentsState().find(
      (student) => student.id === this.selectedStudentId(),
    ) ?? null,
  );

  protected readonly studentToDelete = computed(() =>
    this.studentService.studentsState().find(
      (student) => student.id === this.studentToDeleteId(),
    ) ?? null,
  );

  protected readonly filteredStudents = computed(() => {
    const search = this.searchText().trim().toLowerCase();
    const status = this.statusFilter();

    return this.studentService.studentsState().filter((student) => {
      const matchesName = student.name.toLowerCase().includes(search);
      const matchesStatus = status === '' || student.paid_status === status;

      return matchesName && matchesStatus;
    });
  });

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText.set(input.value);
    this.firstRow.set(0);
  }

  protected onStatusFilterChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const status = this.paidStatuses.find((value) => value === select.value);

    this.statusFilter.set(status ?? '');
    this.firstRow.set(0);
  }

  protected showDetails(student: Student): void {
    this.selectedStudentId.set(student.id);
  }

  protected closeDetails(): void {
    this.selectedStudentId.set(null);
  }

  protected updatePaidStatus(event: Event): void {
    const student = this.selectedStudent();
    const select = event.target as HTMLSelectElement;
    const status = this.paidStatuses.find((value) => value === select.value);

    if (!student || !status) {
      return;
    }

    const previousStatus = student.paid_status;
    this.message.set('');

    this.studentService.updatePaidStatus(student.id, status).subscribe({
      error: () => {
        select.value = previousStatus;
        this.message.set('Could not update the paid status.');
      },
    });
  }

  protected requestDelete(student: Student): void {
    this.studentToDeleteId.set(student.id);
  }

  protected cancelDelete(): void {
    this.studentToDeleteId.set(null);
  }

  protected confirmDelete(): void {
    const student = this.studentToDelete();

    if (!student) {
      return;
    }

    this.message.set('');

    this.studentService.deleteStudent(student.id).subscribe({
      next: () => {
        this.studentToDeleteId.set(null);
        this.firstRow.set(0);
        this.message.set('Student deleted.');
      },
      error: () => {
        this.message.set('Could not delete the student.');
      },
    });
  }
}