package com.sms.core.dto;

import com.sms.core.models.PaidStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotNull;

public record UpdatePaidStatusRequest (
    @NotNull
    PaidStatus paidStatus
){

}
