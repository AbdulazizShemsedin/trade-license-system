package org.tradeLicenseSystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TradeLicenseApp {
    public static void main(String[] args) {
        SpringApplication.run(TradeLicenseApp.class, args);

        System.out.printf("Hello and welcome!");

        for (int i = 1; i <= 5; i++) {
            System.out.println("i = " + i);
        }
    }
}