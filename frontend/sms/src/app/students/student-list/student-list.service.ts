import { HttpClient } from "@angular/common/http";
import { Injectable, inject, signal } from "@angular/core";
import { Observable, tap } from "rxjs";

import { StudentApiResponse, statusFromApi, statusToApi } from "../student-api.model";
import { PaidStatus, Student } from "./student-list.models";

@Injectable({
    providedIn: 'root'
})
export class StudentListService{
    private readonly http = inject(HttpClient);
    private readonly api = '/api/v1/students';

    private readonly students = signal<Student[]>([]);
    readonly studentsState = this.students.asReadonly();

    loadStudents(): Observable<StudentApiResponse[]> {
        return this.http.get<StudentApiResponse[]>(this.api).pipe(
            tap((response)=>{
                this.students.set(response.map((student) => this.toStudent(student)));
            }),
        );
    }

    updatePaidStatus(id: string, paid_status: PaidStatus): Observable<StudentApiResponse> {
        return this.http.patch<StudentApiResponse>(`${this.api}/${encodeURIComponent(id)}/paid_status`, { paidStatus: statusToApi[paid_status] }).pipe(
            tap((response)=>{
                const updated = this.toStudent(response);

                this.students.update((students) => 
                    students.map((student) =>
                        student.id === id ? updated : student,
                    ),
                );
            }),
        );
    }

    deleteStudent(id: string): Observable<void> {
        return this.http.delete<void>(`${this.api}/${encodeURIComponent(id)}`).pipe(
            tap(()=>{
                this.students.update((students) =>
                    students.filter((student) => 
                        student.id !== id
                    ),
                );
            }),
        );
    }

    private toStudent(response: StudentApiResponse): Student{
        const [year, month, day] = response.joiningDate.split('-').map(Number);

        return {
            id: String(response.id),
            name: response.name,
            phone_number: response.phoneNumber,
            bkash_number: response.bkashNumber,
            address: response.address,
            paid_status: response.paidStatus,
            joining_date: new Date(year, month-1, day),
        };
    }
}