package com.koy.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;

/** Bir REST servis çağrısının kaydı. */
@Entity @Getter @Setter
@Table(indexes = @Index(name = "idx_service_log_created_at", columnList = "createdAt"))
public class ServiceLog {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private Instant createdAt;
    /** Giriş yapan yönetici; ziyaretçilerde "anonim". */
    @Column(nullable = false)
    private String username;
    private String httpMethod;
    @Column(columnDefinition = "TEXT")
    private String path;
    /** Örn. GalleryController.upload */
    @Column(nullable = false)
    private String operation;
    @Column(nullable = false)
    private long durationMs;
    @Column(nullable = false)
    private boolean success;
    @Column(columnDefinition = "TEXT")
    private String error;
}
