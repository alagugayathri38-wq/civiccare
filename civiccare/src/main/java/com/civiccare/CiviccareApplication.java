package com.civiccare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;


@SpringBootApplication
public class CiviccareApplication {
	public static void main(String[] args) {
		SpringApplication.run(CiviccareApplication.class, args);
	}
}