package com.fluig.sbacem.dto;

import org.springframework.web.multipart.MultipartFile;

public class TermoUsoObra {

    private MultipartFile[] uploadTermo;

    public MultipartFile[] getUploadTermo() {
        return uploadTermo;
    }

    public void setUploadTermo(MultipartFile[] uploadTermo) {
        this.uploadTermo = uploadTermo;
    }
}
