package com.civiccare.repository;

import java.util.List;
import com.civiccare.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByLocation(String location);
    List<Complaint> findByStatus(String status);
}