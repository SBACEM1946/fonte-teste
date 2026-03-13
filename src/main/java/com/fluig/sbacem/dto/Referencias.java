package com.fluig.sbacem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class Referencias {
    @JsonProperty("DESCRICAO")
    private String DESCRICAO;
    @JsonProperty("TIPOCATEGORIA")
    private String TIPOCATEGORIA;
    @JsonProperty("IDTIPOCATEG")
    private String IDTIPOCATEG;

    public String getDESCRICAO() {
        return DESCRICAO;
    }

    public void setDESCRICAO(String DESCRICAO) {
        this.DESCRICAO = DESCRICAO;
    }

    public String getTIPOCATEGORIA() {
        return TIPOCATEGORIA;
    }

    public void setTIPOCATEGORIA(String TIPOCATEGORIA) {
        this.TIPOCATEGORIA = TIPOCATEGORIA;
    }

    public String getIDTIPOCATEG() {
        return IDTIPOCATEG;
    }

    public void setIDTIPOCATEG(String IDTIPOCATEG) {
        this.IDTIPOCATEG = IDTIPOCATEG;
    }
}
