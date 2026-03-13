package com.fluig.sbacem.dto;

public class PasswordRecovery {
    private int documentid;
    private String uuid, criacao, email, cpfcnpj;
    public String getUuid() {
        return uuid;
    }
    public void setUuid(String uuid) {
        this.uuid = uuid;
    }
    public String getCriacao() {
        return criacao;
    }
    public void setCriacao(String criacao) {
        this.criacao = criacao;
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public int getDocumentid() {
        return documentid;
    }
    public void setDocumentid(int documentid) {
        this.documentid = documentid;
    }

    public String getCpfcnpj() {
        return cpfcnpj;
    }

    public void setCpfcnpj(String cpfcnpj) {
        this.cpfcnpj = cpfcnpj;
    }
}
