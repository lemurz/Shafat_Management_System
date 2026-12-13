import { PaidStatus } from "./student-list/student-list.models";

export type ApiPaidStatus =
    | 'PAID'
    | 'UNPAID'
    | 'UNPAID_TWO_MONTHS'
    | 'UNPAID_THREE_MONTHS'
    | 'UNPAID_OVER_THREE_MONTHS';

export interface StudentApiResponse{
    id: number;
    name: string;
    phoneNumber: string;
    bkashNumber: string;
    address: string;
    paidStatus: PaidStatus;
    joiningDate: string;
}

export const statusToApi : Record<PaidStatus, ApiPaidStatus> = {
    [PaidStatus.Paid] : 'PAID',
    [PaidStatus.Unpaid] : 'UNPAID',
    [PaidStatus.UnpaidTwoMonths] : 'UNPAID_TWO_MONTHS',
    [PaidStatus.UnpaidThreeMonths] : 'UNPAID_THREE_MONTHS',
    [PaidStatus.UnpaidOverThreeMonths] : 'UNPAID_OVER_THREE_MONTHS',
};

export const statusFromApi : Record<ApiPaidStatus, PaidStatus> = {
    'PAID' : PaidStatus.Paid,
    'UNPAID' : PaidStatus.Unpaid,
    'UNPAID_TWO_MONTHS' : PaidStatus.UnpaidTwoMonths,
    'UNPAID_THREE_MONTHS' : PaidStatus.UnpaidThreeMonths,
    'UNPAID_OVER_THREE_MONTHS' : PaidStatus.UnpaidOverThreeMonths,
};