package com.fluig.sbacem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class Participante {
    @JsonProperty("NOMPART")
    private String NOMPART;
    @JsonProperty("CPFCNPJ")
    private String CPFCNPJ;
    @JsonProperty("CDECADPART")
    private String CDECADPART;
    @JsonProperty("PSEUDO")
    private String PSEUDO;
    @JsonProperty("TIPOSBACEM")
    private String TIPOSBACEM;
    @JsonProperty("TIPOPESSOA")
    private String TIPOPESSOA;
    @JsonProperty("CODIGO")
    private String CODIGO;
    @JsonProperty("IDPARTICIPANTE")
    private String IDPARTICIPANTE;
    @JsonProperty("PERCEN")
    private Float PERCEN;
    @JsonProperty("IDCATEGAUT")
    private String IDCATEGAUT;
    @JsonProperty("CDCATEGAUT")
    private String CDCATEGAUT;
    @JsonProperty("DSCATEG")
    private String DSCATEG;
    @JsonProperty("IDCATEG")
    private String IDCATEG;
    @JsonProperty("CODINSTRUMENTO")
    private String CODINSTRUMENTO;
    @JsonProperty("INSTRUMENTO")
    private String INSTRUMENTO;
    @JsonProperty("LINK")
    private String LINK;

    public String getNOMPART() {
        return NOMPART;
    }

    public void setNOMPART(String NOMPART) {
        this.NOMPART = NOMPART;
    }

    public String getCPFCNPJ() {
        return CPFCNPJ;
    }

    public void setCPFCNPJ(String CPFCNPJ) {
        this.CPFCNPJ = CPFCNPJ;
    }

    public String getCDECADPART() {
        return CDECADPART;
    }

    public void setCDECADPART(String CDECADPART) {
        this.CDECADPART = CDECADPART;
    }

    public String getPSEUDO() {
        return PSEUDO;
    }

    public void setPSEUDO(String PSEUDO) {
        this.PSEUDO = PSEUDO;
    }

    public String getTIPOSBACEM() {
        return TIPOSBACEM;
    }

    public void setTIPOSBACEM(String TIPOSBACEM) {
        this.TIPOSBACEM = TIPOSBACEM;
    }

    public String getTIPOPESSOA() {
        return TIPOPESSOA;
    }

    public void setTIPOPESSOA(String TIPOPESSOA) {
        this.TIPOPESSOA = TIPOPESSOA;
    }

    public String getCODIGO() {
        return CODIGO;
    }

    public void setCODIGO(String CODIGO) {
        this.CODIGO = CODIGO;
    }

    public String getIDPARTICIPANTE() {
        return IDPARTICIPANTE;
    }

    public void setIDPARTICIPANTE(String IDPARTICIPANTE) {
        this.IDPARTICIPANTE = IDPARTICIPANTE;
    }

    public Float getPERCEN() {
        return PERCEN;
    }

    public void setPERCEN(Float PERCEN) {
        this.PERCEN = PERCEN;
    }

    public String getCDCATEGAUT() {
        return CDCATEGAUT;
    }

    public void setCDCATEGAUT(String CDCATEGAUT) {
        this.CDCATEGAUT = CDCATEGAUT;
    }

    public String getIDCATEGAUT() {
        return IDCATEGAUT;
    }

    public void setIDCATEGAUT(String IDCATEGAUT) {
        this.IDCATEGAUT = IDCATEGAUT;
    }

    public String getDSCATEG() {
        return DSCATEG;
    }

    public void setDSCATEG(String DSCATEG) {
        this.DSCATEG = DSCATEG;
    }

    public String getIDCATEG() {
        return IDCATEG;
    }

    public void setIDCATEG(String IDCATEG) {
        this.IDCATEG = IDCATEG;
    }

    public String getCODINSTRUMENTO() {
        return CODINSTRUMENTO;
    }

    public void setCODINSTRUMENTO(String CODINSTRUMENTO) {
        this.CODINSTRUMENTO = CODINSTRUMENTO;
    }

    public String getINSTRUMENTO() {
        return INSTRUMENTO;
    }

    public void setINSTRUMENTO(String INSTRUMENTO) {
        this.INSTRUMENTO = INSTRUMENTO;
    }

    public String getLINK() {
        return LINK;
    }

    public void setLINK(String LINK) {
        this.LINK = LINK;
    }
}
