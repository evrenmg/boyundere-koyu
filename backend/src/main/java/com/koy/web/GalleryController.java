package com.koy.web;

import com.koy.entity.GalleryImage;
import com.koy.repo.GalleryImageRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {
    private static final Map<String, String> TYPES = Map.of(
            "image/jpeg", ".jpg", "image/png", ".png", "image/webp", ".webp", "image/gif", ".gif");

    private final GalleryImageRepository repo;
    private final Path dir;

    public GalleryController(GalleryImageRepository repo, @Value("${app.upload-dir}") String uploadDir) throws IOException {
        this.repo = repo;
        this.dir = Path.of(uploadDir).toAbsolutePath();
        Files.createDirectories(dir);
    }

    @GetMapping
    public List<GalleryImage> list() { return repo.findAllByOrderByCreatedAtDesc(); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public GalleryImage upload(@RequestParam("file") MultipartFile file,
                               @RequestParam(value = "title", required = false) String title) throws IOException {
        String ext = TYPES.get(file.getContentType());
        if (ext == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sadece JPG, PNG, WEBP veya GIF yüklenebilir");
        String name = UUID.randomUUID() + ext;
        file.transferTo(dir.resolve(name));
        var img = new GalleryImage();
        img.setTitle(title); img.setFileName(name);
        return repo.save(img);
    }

    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) throws IOException {
        var img = repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        Files.deleteIfExists(dir.resolve(img.getFileName()));
        repo.delete(img);
    }
}
