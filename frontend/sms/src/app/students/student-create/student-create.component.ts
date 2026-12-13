import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { StudentCreateService } from './student-create.service';
import { StudentCreateForm } from './student-create.models';

import { PaidStatus } from '../student-list/student-list.models';

@Component({
  selector: 'app-student-create',
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './student-create.html',
  styleUrl: './student-create.css',
})
export class StudentCreate{
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly studentService = inject(StudentCreateService);

  readonly paidStatuses = Object.values(PaidStatus);
  readonly saving = signal(false);
  readonly message = signal('');

  form = this.formBuilder.group({
    name: ['', [Validators.required]],
    phone_number : ['', [Validators.required, Validators.pattern(/^(?:0|\+880)1[3-9][0-9]{8}$/)]],
    address: ['', [Validators.required]],
    bkash_number : ['', [Validators.required, Validators.pattern(/^(?:0|\+880)1[3-9][0-9]{8}$/)]],
    paid_status : ['', [Validators.required]],
    joining_date : ['', [Validators.required]],
  })

  submit(): void{
    this.message.set('');

    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    if(this.saving() === true){
      return;
    }

    const formValue = this.form.getRawValue();
    const paidStatus = this.paidStatuses.find(
      (status) => status === formValue.paid_status,
    );

    if(!paidStatus){
      this.message.set("Set a paid status!")
      return;
    }

    const student : StudentCreateForm = {
      ...formValue,
      paid_status : paidStatus,
    }
    
    this.saving.set(true);

    this.studentService
        .createStudent(student)
        .pipe(finalize(()=>{
          this.saving.set(false);
        }))
        .subscribe({
          next:()=>{
            this.form.reset();
            this.message.set("Student added successfully");
          },
          error:()=>{
            this.message.set("Failed to create student");
          }
        })
  }


}
