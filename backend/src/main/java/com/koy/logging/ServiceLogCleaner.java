package com.koy.logging;

import com.koy.repo.ServiceLogRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.TimeUnit;

/** Tablo sınırsız büyümesin diye eski servis loglarını açılışta ve günde bir siler. */
@Configuration
@EnableScheduling
public class ServiceLogCleaner {
    private final ServiceLogRepository repo;
    private final int retentionDays;

    public ServiceLogCleaner(ServiceLogRepository repo, @Value("${app.service-log.retention-days}") int retentionDays) {
        this.repo = repo; this.retentionDays = retentionDays;
    }

    @Scheduled(fixedDelay = 1, timeUnit = TimeUnit.DAYS)
    public void deleteOld() { repo.deleteOlderThan(Instant.now().minus(Duration.ofDays(retentionDays))); }
}
