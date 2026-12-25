package com.koy.web;

import com.koy.entity.Villager;
import com.koy.repo.VillagerRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.time.Instant;
import java.util.List;

@RestController
public class VillagerController {
    private final VillagerRepository repo;

    public VillagerController(VillagerRepository repo) { this.repo = repo; }

    record VillagerRequest(@NotBlank @Size(max = 100) String fullName,
                           @NotBlank @Size(max = 100) String city,
                           @Size(max = 100) String family,
                           @Size(max = 100) String occupation,
                           boolean consent) {}
    record PublicVillager(Long id, String fullName, String city, String family, String occupation) {}

    @GetMapping("/api/villagers")
    public List<PublicVillager> list() {
        return repo.findAllByApprovedTrueOrderByFullNameAsc().stream()
                .map(v -> new PublicVillager(v.getId(), v.getFullName(), v.getCity(), v.getFamily(), v.getOccupation())).toList();
    }

    @PostMapping("/api/villagers") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void create(@Valid @RequestBody VillagerRequest r) {
        if (!r.consent()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Kayıt için açık rıza gereklidir");
        var v = new Villager();
        v.setFullName(r.fullName().trim()); v.setCity(r.city().trim());
        v.setFamily(blankToNull(r.family())); v.setOccupation(blankToNull(r.occupation()));
        v.setConsentAt(Instant.now());
        repo.save(v);
    }

    @GetMapping("/api/admin/villagers")
    public List<Villager> listAll() { return repo.findAllByOrderByApprovedAscCreatedAtDesc(); }

    @PutMapping("/api/admin/villagers/{id}/approve")
    public Villager approve(@PathVariable Long id) {
        var v = find(id);
        v.setApproved(true);
        return repo.save(v);
    }

    @DeleteMapping("/api/admin/villagers/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repo.delete(find(id)); }

    private Villager find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Kayıt bulunamadı"));
    }

    private static String blankToNull(String s) { return s == null || s.isBlank() ? null : s.trim(); }
}
