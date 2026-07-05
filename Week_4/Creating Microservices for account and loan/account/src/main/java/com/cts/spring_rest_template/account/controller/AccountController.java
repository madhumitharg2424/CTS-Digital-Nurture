package com.cts.spring_rest_template.account.controller;

import com.cts.spring_rest_template.account.model.Account;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AccountController {

    @GetMapping("/account")
    public Account getAccount() {

        return new Account(
                1001,
                "Savings"
        );
    }
}