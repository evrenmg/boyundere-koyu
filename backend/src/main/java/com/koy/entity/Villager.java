package com.koy.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;

/** Kişinin kendi doldurduğu köylü kaydı. Açık rıza zorunludur; yönetici onaylamadan sitede görünmez. */
@Entity @Getter @Setter
public class Villager {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100)
    private String fullName;
    @Column(nullable = false, length = 100)
    private String city;
    @Column(length = 100)
    private String family;
    @Column(length = 100)
    private String occupation;
    /** Açık rızanın verildiği an. */
    @Column(nullable = false)
    private Instant consentAt;
    private boolean approved;
    private Instant createdAt;

    @PrePersist void onCreate() { createdAt = Instant.now(); }
}
