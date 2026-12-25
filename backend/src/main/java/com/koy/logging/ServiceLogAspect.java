package com.koy.logging;

import com.koy.entity.ServiceLog;
import com.koy.repo.ServiceLogRepository;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.web.server.ResponseStatusException;
import java.time.Instant;

/**
 * com.koy.web altındaki tüm REST servis çağrılarını service_log tablosuna yazar.
 * Parametre değerleri bilerek kaydedilmez: şifre ve kişisel veri içerebilirler.
 */
@Aspect
@Component
public class ServiceLogAspect {
    private static final Logger log = LoggerFactory.getLogger(ServiceLogAspect.class);
    private final ServiceLogRepository repo;

    public ServiceLogAspect(ServiceLogRepository repo) { this.repo = repo; }

    @Around("execution(public * com.koy.web..*(..)) && within(@org.springframework.web.bind.annotation.RestController *)")
    public Object logCall(ProceedingJoinPoint call) throws Throwable {
        Instant startedAt = Instant.now();
        long start = System.nanoTime();
        Throwable failure = null;
        try {
            return call.proceed();
        } catch (Throwable t) {
            failure = t;
            throw t;
        } finally {
            save(call, startedAt, (System.nanoTime() - start) / 1_000_000, failure);
        }
    }

    /** Log yazılamazsa servis çağrısı bundan etkilenmez. */
    private void save(ProceedingJoinPoint call, Instant startedAt, long durationMs, Throwable failure) {
        try {
            var entry = new ServiceLog();
            entry.setCreatedAt(startedAt);
            entry.setUsername(currentUser());
            entry.setOperation(call.getSignature().getDeclaringType().getSimpleName() + "." + call.getSignature().getName());
            entry.setDurationMs(durationMs);
            entry.setSuccess(failure == null);
            entry.setError(describe(failure));
            if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes attrs) {
                entry.setHttpMethod(attrs.getRequest().getMethod());
                entry.setPath(attrs.getRequest().getRequestURI());
            }
            repo.save(entry);
        } catch (Exception e) {
            log.warn("Servis logu kaydedilemedi: {}", call.getSignature().toShortString(), e);
        }
    }

    private static String currentUser() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        return auth == null || auth instanceof AnonymousAuthenticationToken ? "anonim" : auth.getName();
    }

    /** Beklenmeyen hatalarda yalnızca hata türü yazılır; mesajı kullanıcı verisi içerebilir. */
    private static String describe(Throwable t) {
        if (t == null) return null;
        if (t instanceof ResponseStatusException e) {
            return e.getStatusCode().value() + (e.getReason() == null ? "" : " " + e.getReason());
        }
        return t.getClass().getName();
    }
}
