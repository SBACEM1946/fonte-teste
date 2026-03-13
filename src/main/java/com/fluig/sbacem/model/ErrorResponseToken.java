package com.fluig.sbacem.model;

public class ErrorResponseToken {
    private String mensagem;
    private int status;

    public ErrorResponseToken(String mensagem, int status) {
        this.mensagem = mensagem;
        this.status = status;
    }

    public String getMensagem() {
        return mensagem;
    }

    public int getStatus() {
        return status;
    }

    public void setMensagem(String mensagem) {
        this.mensagem = mensagem;
    }

    public void setStatus(int status) {
        this.status = status;
    }
}
