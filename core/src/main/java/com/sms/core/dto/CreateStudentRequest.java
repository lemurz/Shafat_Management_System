package com.sms.core.dto;
import java.time.LocalDate;

import com.sms.core.models.PaidStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record CreateStudentRequest (
    @NotBlank
    String name,

    @NotBlank
    @Pattern(regexp = "^(?:0|\\+880)1[3-9][0-9]{8}$")
    String phoneNumber,

    @NotBlank
    @Pattern(regexp = "^(?:0|\\+880)1[3-9][0-9]{8}$")
    String bkashNumber,

    @NotBlank
    String address,

    @NotNull
    PaidStatus paidStatus,

    @NotNull
    LocalDate joiningDate
){

}
