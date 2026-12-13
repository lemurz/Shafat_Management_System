import { Injectable, inject } from "@angular/core";
import { StudentCreateForm } from "./student-create.models";
import { Observable } from "rxjs";

import { StudentApiResponse, statusToApi } from "../student-api.model";
import { HttpClient } from "@angular/common/http";
import { Student } from "../student-list/student-list.models";

@Injectable({
    providedIn: 'root'
})
export class StudentCreateService{

    private readonly http = inject(HttpClient);
    private readonly api = '/api/v1/students';

    createStudent(student: StudentCreateForm): Observable<StudentApiResponse>{
        
        return this.http.post<StudentApiResponse>(
            this.api,
            {
                name: student.name,
                phoneNumber: student.phone_number,
                bkashNumber: student.bkash_number,
                address: student.address,
                paidStatus: statusToApi[student.paid_status],
                joiningDate: student.joining_date,
            }
        );

    }
}