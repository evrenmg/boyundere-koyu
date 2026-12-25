package com.koy.repo;

import com.koy.entity.Villager;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VillagerRepository extends JpaRepository<Villager, Long> {
    List<Villager> findAllByApprovedTrueOrderByFullNameAsc();
    List<Villager> findAllByOrderByApprovedAscCreatedAtDesc();
}
