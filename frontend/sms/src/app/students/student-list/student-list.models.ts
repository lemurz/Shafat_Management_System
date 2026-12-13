export enum PaidStatus{
    Paid = 'Paid',
    Unpaid = 'Unpaid',
    UnpaidTwoMonths = 'Unpaid (2 months)',
    UnpaidThreeMonths = 'Unpaid (3 months)',
    UnpaidOverThreeMonths = 'Unpaid (> 3 months)',
}

export interface Student{
    id: string;
    name: string;
    phone_number: string;
    bkash_number: string;
    address: string;
    paid_status: PaidStatus;
    joining_date: Date;
}

