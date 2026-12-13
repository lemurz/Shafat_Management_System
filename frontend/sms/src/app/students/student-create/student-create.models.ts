import { PaidStatus } from "../student-list/student-list.models";

export interface StudentCreateForm{
    name : string;
    phone_number : string;
    address : string;
    bkash_number : string;
    paid_status : PaidStatus;
    joining_date : string;
}