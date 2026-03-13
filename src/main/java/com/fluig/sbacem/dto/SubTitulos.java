package com.fluig.sbacem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class SubTitulos {

    @JsonProperty("NOMEOUTRO")
    private String NOMEOUTRO;
    @JsonProperty("TIPOTITULO")
    private String TIPOTITULO;
    @JsonProperty("IDTPTITULO")
    private String IDTPTITULO;
    @JsonProperty("SITSUB")
    private String SITSUB;

    public String getNOMEOUTRO() {
        return NOMEOUTRO;
    }
    public void setNOMEOUTRO(String NOMEOUTRO) {
        this.NOMEOUTRO = NOMEOUTRO;
    }
    public String getTIPOTITULO() {
        return TIPOTITULO;
    }
    public void setTIPOTITULO(String TIPOTITULO) {
        this.TIPOTITULO = TIPOTITULO;
    }
    public String getIDTPTITULO() {
        return IDTPTITULO;
    }
    public void setIDTPTITULO(String IDTPTITULO) {
        this.IDTPTITULO = IDTPTITULO;
    }
    public String getSITSUB() {
        return SITSUB;
    }
    public void setSITSUB(String SITSUB) {
        this.SITSUB = SITSUB;
    }
}
