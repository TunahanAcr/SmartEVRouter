/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Spring Data JPA repository for Socket entity
*/
package com.smartev.repository;

import com.smartev.entity.Socket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SocketRepository extends JpaRepository<Socket, Long> {
    List<Socket> findByChargingStationId(Long chargingStationId);
}
