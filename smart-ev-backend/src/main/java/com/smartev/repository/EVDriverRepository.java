/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : JPA repository for EVDriver entity.
*/
package com.smartev.repository;

import com.smartev.entity.EVDriver;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EVDriverRepository extends JpaRepository<EVDriver, Long> {
}