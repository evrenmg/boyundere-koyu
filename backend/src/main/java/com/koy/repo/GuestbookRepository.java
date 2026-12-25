package com.koy.repo;

import com.koy.entity.GuestbookEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GuestbookRepository extends JpaRepository<GuestbookEntry, Long> {
    List<GuestbookEntry> findAllByApprovedTrueOrderByCreatedAtDesc();
    List<GuestbookEntry> findAllByOrderByApprovedAscCreatedAtDesc();
}
