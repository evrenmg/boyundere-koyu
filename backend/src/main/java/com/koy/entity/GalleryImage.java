package com.koy.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;

@Entity @Getter @Setter
public class GalleryImage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(length = 200)
    private String title;
    @Column(nullable = false)
    private String fileName;
    private Instant createdAt;

    @PrePersist void onCreate() { createdAt = Instant.now(); }
}
