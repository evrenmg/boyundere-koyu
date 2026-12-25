package com.koy.web;

import com.koy.entity.GuestbookEntry;
import com.koy.repo.GuestbookRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.time.Instant;
import java.util.List;

@RestController
public class GuestbookController {
    private final GuestbookRepository repo;

    public GuestbookController(GuestbookRepository repo) { this.repo = repo; }

    record GuestbookRequest(@NotBlank @Size(max = 100) String name,
                            @NotBlank @Size(max = 1000) String message) {}
    record PublicEntry(Long id, String name, String message, Instant createdAt) {}

    @GetMapping("/api/guestbook")
    public List<PublicEntry> list() {
        return repo.findAllByApprovedTrueOrderByCreatedAtDesc().stream()
                .map(e -> new PublicEntry(e.getId(), e.getName(), e.getMessage(), e.getCreatedAt())).toList();
    }

    @PostMapping("/api/guestbook") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void create(@Valid @RequestBody GuestbookRequest r) {
        var e = new GuestbookEntry();
        e.setName(r.name().trim()); e.setMessage(r.message().trim());
        repo.save(e);
    }

    @GetMapping("/api/admin/guestbook")
    public List<GuestbookEntry> listAll() { return repo.findAllByOrderByApprovedAscCreatedAtDesc(); }

    @PutMapping("/api/admin/guestbook/{id}/approve")
    public GuestbookEntry approve(@PathVariable Long id) {
        var e = find(id);
        e.setApproved(true);
        return repo.save(e);
    }

    @DeleteMapping("/api/admin/guestbook/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repo.delete(find(id)); }

    private GuestbookEntry find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mesaj bulunamadı"));
    }
}
