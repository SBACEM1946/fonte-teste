package com.fluig.sbacem.dto;

import java.util.List;

public class Coletivo {

    private String nome, codTipoColetivo, tipoColetivo, coletivoNacional;
    private List<Participante> participantes;

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getCodTipoColetivo() {
        return codTipoColetivo;
    }

    public void setCodTipoColetivo(String codTipoColetivo) {
        this.codTipoColetivo = codTipoColetivo;
    }

    public String getTipoColetivo() {
        return tipoColetivo;
    }

    public void setTipoColetivo(String tipoColetivo) {
        this.tipoColetivo = tipoColetivo;
    }

    public List<Participante> getParticipantes() {
        return participantes;
    }

    public void setParticipantes(List<Participante> participantes) {
        this.participantes = participantes;
    }

}
