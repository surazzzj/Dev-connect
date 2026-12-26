package com.devconnect.backend.controller;

import com.devconnect.backend.service.CloudinaryService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/upload")
public class UploadController {

    private final CloudinaryService cloudinaryService;

    public UploadController(CloudinaryService cloudinaryService) {
        this.cloudinaryService = cloudinaryService;
    }


    @PostMapping
    public String uploadImage(
            @RequestParam("file") MultipartFile file) {

        System.out.println("UPLOAD API HIT");

        return cloudinaryService.uploadFile(file);
    }
}