package com.cts.spring_rest_template.loan.model;


public class Loan {

    private int loanId;
    private String loanType;

    public Loan(int loanId, String loanType) {
        this.loanId = loanId;
        this.loanType = loanType;
    }

    public int getLoanId() {
        return loanId;
    }

    public String getLoanType() {
        return loanType;
    }
}
