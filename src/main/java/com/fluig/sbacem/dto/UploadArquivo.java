package com.fluig.sbacem.dto;

import org.springframework.web.multipart.MultipartFile;

public class UploadArquivo {

    private MultipartFile uploadArquivo;

    public MultipartFile getUploadArquivo() {
        return uploadArquivo;
    }

    public void setUploadArquivo(MultipartFile uploadArquivo) {
        this.uploadArquivo = uploadArquivo;
    }
}
