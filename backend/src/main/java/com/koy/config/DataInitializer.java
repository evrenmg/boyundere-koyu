package com.koy.config;

import com.koy.entity.AdminUser;
import com.koy.repo.AdminUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner createAdmin(AdminUserRepository repo, PasswordEncoder encoder,
                                  @Value("${app.admin.username}") String username,
                                  @Value("${app.admin.password}") String password) {
        return args -> {
            // Tek yönetici hesabı vardır; ayarlar değişirse mevcut hesap güncellenir, eski bilgiler geçersiz olur.
            var u = repo.findByUsername(username)
                    .or(() -> repo.findAll().stream().findFirst())
                    .orElseGet(AdminUser::new);
            if (!username.equals(u.getUsername()) || !encoder.matches(password, u.getPasswordHash())) {
                u.setUsername(username);
                u.setPasswordHash(encoder.encode(password));
                repo.save(u);
            }
        };
    }
}
