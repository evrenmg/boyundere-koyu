package com.koy.web;

import com.koy.entity.Announcement;
import com.koy.repo.AnnouncementRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {
    private final AnnouncementRepository repo;

    public AnnouncementController(AnnouncementRepository repo) { this.repo = repo; }

    record AnnouncementRequest(@NotBlank @Size(max = 200) String title,
                               @NotBlank String content,
                               boolean pinned) {}

    @GetMapping
    public List<Announcement> list() { return repo.findAllByOrderByPinnedDescCreatedAtDesc(); }

    @GetMapping("/{id}")
    public Announcement get(@PathVariable Long id) { return find(id); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Announcement create(@Valid @RequestBody AnnouncementRequest r) {
        return repo.save(apply(new Announcement(), r));
    }

    @PutMapping("/{id}")
    public Announcement update(@PathVariable Long id, @Valid @RequestBody AnnouncementRequest r) {
        return repo.save(apply(find(id), r));
    }

    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repo.delete(find(id)); }

    private Announcement find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Duyuru bulunamadı"));
    }

    private Announcement apply(Announcement a, AnnouncementRequest r) {
        a.setTitle(r.title()); a.setContent(r.content()); a.setPinned(r.pinned());
        return a;
    }
}
