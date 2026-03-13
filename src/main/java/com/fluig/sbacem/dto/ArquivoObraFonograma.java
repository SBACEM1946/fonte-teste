package com.fluig.sbacem.dto;

import org.springframework.web.multipart.MultipartFile;

public class ArquivoObraFonograma {

    private String titulo, nomeArquivo;

    private MultipartFile[] uploadArquivo;

    private Integer id;

    public MultipartFile[] getUploadArquivo() {
        return uploadArquivo;
    }

    public void setUploadArquivo(MultipartFile[] uploadArquivo) {
        this.uploadArquivo = uploadArquivo;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getNomeArquivo() {
        return nomeArquivo;
    }

    public void setNomeArquivo(String nomeArquivo) {
        this.nomeArquivo = nomeArquivo;
    }
}