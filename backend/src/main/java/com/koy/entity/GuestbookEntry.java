package com.koy.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;

/** Ziyaretçi defteri mesajı. Yönetici onaylamadan sitede görünmez. */
@Entity @Getter @Setter
public class GuestbookEntry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100)
    private String name;
    @Column(nullable = false, length = 1000)
    private String message;
    private boolean approved;
    private Instant createdAt;

    @PrePersist void onCreate() { createdAt = Instant.now(); }
}
