package com.civiccare.repository;

import java.util.List;
import com.civiccare.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByLocation(String location);

    List<Complaint> findByStatus(String status);

    List<Complaint> findByCategory(String category);

    List<Complaint> findByPriority(String priority);

    List<Complaint> findByUserId(Long userId);

    List<Complaint> findAllByOrderByIdDesc();

    List<Complaint> findByTitleContainingIgnoreCase(String title);

    List<Complaint> findByTitleAndLocation(
            String title,
            String location);

    List<Complaint> findAllByOrderBySupportCountDesc();

    Complaint findByTrackingNumber(String trackingNumber);

    long countByStatus(String status);

    long countByCategory(String category);

    long countByLocation(String location);

    long countByAssignedDepartment(String department);

    long countByAssignedDepartmentAndStatus(
            String department,
            String status);



    @Query("""
SELECT c.location
FROM Complaint c
GROUP BY c.location
ORDER BY COUNT(c) DESC
LIMIT 1
""")


    String getTopReportedLocation();

    @Query("""
       SELECT c.assignedDepartment
       FROM Complaint c
       WHERE c.status = 'RESOLVED'
       GROUP BY c.assignedDepartment
       ORDER BY COUNT(c) DESC
       LIMIT 1
       """)
    String findBestDepartment();
}