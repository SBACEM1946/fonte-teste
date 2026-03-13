package com.fluig.sbacem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class Obra {
    @JsonProperty("NOMETITULAR")
    private String NOMETITULAR;
    @JsonProperty("CPFCNPJTITULAR")
    private String CPFCNPJTITULAR;
    @JsonProperty("EMAILTITULAR")
    private String EMAILTITULAR;
    @JsonProperty("CODIGOECADTITULAR")
    private String CODIGOECADTITULAR;
    @JsonProperty("CODIGOTITULAR")
    private String CODIGOTITULAR;
    @JsonProperty("TITULO")
    private String TITULO;
    @JsonProperty("GENERO")
    private String GENERO;
    @JsonProperty("STATUS")
    private String STATUS;
    @JsonProperty("CODECAD")
    private String CODECAD;
    @JsonProperty("LETRA")
    private String LETRA;
    @JsonProperty("OBSERVACAO")
    private String OBSERVACAO;
    @JsonProperty("IDIOMA")
    private String IDIOMA;
    @JsonProperty("TERRITORIO")
    private String TERRITORIO;
    @JsonProperty("NACIONAL")
    private String NACIONAL;
    @JsonProperty("INSTRUMENTAL")
    private String INSTRUMENTAL;
    @JsonProperty("DURACAO")
    private String DURACAO;
    @JsonProperty("ARQUIVO")
    private String ARQUIVO;
    @JsonProperty("PASTA")
    private String PASTA;
    @JsonProperty("IDIDIOMA")
    private String IDIDIOMA;
    @JsonProperty("IDSIGLAPAIS")
    private String IDSIGLAPAIS;
    @JsonProperty("IDGENERO")
    private String IDGENERO;
    @JsonProperty("LINK")
    private String LINK;
    @JsonProperty("IDOBRA")
    private String IDOBRA;
    @JsonProperty("OPER")
    private String OPER;
    @JsonProperty("PARTICIPANTES")
    private List<Participante> PARTICIPANTES;
    @JsonProperty("SUBTITULOS")
    private List<SubTitulos> SUBTITULOS;
    @JsonProperty("REFERENCIAS")
    private List<Referencias> REFERENCIAS;

    public String getNOMETITULAR() {
        return NOMETITULAR;
    }

    public void setNOMETITULAR(String NOMETITULAR) {
        this.NOMETITULAR = NOMETITULAR;
    }

    public String getCPFCNPJTITULAR() {
        return CPFCNPJTITULAR;
    }

    public void setCPFCNPJTITULAR(String CPFCNPJTITULAR) {
        this.CPFCNPJTITULAR = CPFCNPJTITULAR;
    }

    public String getEMAILTITULAR() {
        return EMAILTITULAR;
    }

    public void setEMAILTITULAR(String EMAILTITULAR) {
        this.EMAILTITULAR = EMAILTITULAR;
    }

    public String getCODIGOECADTITULAR() {
        return CODIGOECADTITULAR;
    }

    public void setCODIGOECADTITULAR(String CODIGOECADTITULAR) {
        this.CODIGOECADTITULAR = CODIGOECADTITULAR;
    }

    public String getCODIGOTITULAR() {
        return CODIGOTITULAR;
    }

    public void setCODIGOTITULAR(String CODIGOTITULAR) {
        this.CODIGOTITULAR = CODIGOTITULAR;
    }

    public String getTITULO() {
        return TITULO;
    }

    public void setTITULO(String TITULO) {
        this.TITULO = TITULO;
    }

    public String getGENERO() {
        return GENERO;
    }

    public void setGENERO(String GENERO) {
        this.GENERO = GENERO;
    }

    public String getSTATUS() {
        return STATUS;
    }

    public void setSTATUS(String STATUS) {
        this.STATUS = STATUS;
    }

    public String getCODECAD() {
        return CODECAD;
    }

    public void setCODIGOECAD(String CODECAD) {
        this.CODECAD = CODECAD;
    }

    public String getLETRA() {
        return LETRA;
    }

    public void setLETRA(String LETRA) {
        this.LETRA = LETRA;
    }

    public String getOBSERVACAO() {
        return OBSERVACAO;
    }

    public void setOBSERVACAO(String OBSERVACAO) {
        this.OBSERVACAO = OBSERVACAO;
    }

    public String getIDIOMA() {
        return IDIOMA;
    }

    public void setIDIOMA(String IDIOMA) {
        this.IDIOMA = IDIOMA;
    }

    public String getTERRITORIO() {
        return TERRITORIO;
    }

    public void setTERRITORIO(String TERRITORIO) {
        this.TERRITORIO = TERRITORIO;
    }

    public String getNACIONAL() {
        return NACIONAL;
    }

    public void setNACIONAL(String NACIONAL) {
        this.NACIONAL = NACIONAL;
    }

    public String getINSTRUMENTAL() {
        return INSTRUMENTAL;
    }

    public void setINSTRUMENTAL(String INSTRUMENTAL) {
        this.INSTRUMENTAL = INSTRUMENTAL;
    }

    public String getDURACAO() {
        return DURACAO;
    }

    public void setDURACAO(String DURACAO) {
        this.DURACAO = DURACAO;
    }

    public String getARQUIVO() {
        return ARQUIVO;
    }

    public void setARQUIVO(String ARQUIVO) {
        this.ARQUIVO = ARQUIVO;
    }

    public String getPASTA() {
        return PASTA;
    }

    public void setPASTA(String PASTA) {
        this.PASTA = PASTA;
    }

    public String getIDIDIOMA() {
        return IDIDIOMA;
    }

    public void setIDIDIOMA(String IDIDIOMA) {
        this.IDIDIOMA = IDIDIOMA;
    }

    public void setCODECAD(String CODECAD) {
        this.CODECAD = CODECAD;
    }

    public String getIDSIGLAPAIS() {
        return IDSIGLAPAIS;
    }

    public void setIDSIGLAPAIS(String IDSIGLAPAIS) {
        this.IDSIGLAPAIS = IDSIGLAPAIS;
    }

    public String getIDGENERO() {
        return IDGENERO;
    }

    public void setIDGENERO(String IDGENERO) {
        this.IDGENERO = IDGENERO;
    }

    public String getLINK() {
        return LINK;
    }

    public void setLINK(String LINK) {
        this.LINK = LINK;
    }

    public String getIDOBRA() {
        return IDOBRA;
    }

    public void setIDOBRA(String IDOBRA) {
        this.IDOBRA = IDOBRA;
    }

    public String getOPER() {
        return OPER;
    }

    public void setOPER(String OPER) {
        this.OPER = OPER;
    }

    public List<Participante> getPARTICIPANTES() {
        return PARTICIPANTES;
    }

    public void setPARTICIPANTES(List<Participante> PARTICIPANTES) {
        this.PARTICIPANTES = PARTICIPANTES;
    }

    public List<SubTitulos> getSUBTITULOS() {
        return SUBTITULOS;
    }

    public void setSUBTITULOS(List<SubTitulos> SUBTITULOS) {
        this.SUBTITULOS = SUBTITULOS;
    }

    public List<Referencias> getREFERENCIAS() {
        return REFERENCIAS;
    }

    public void setREFERENCIAS(List<Referencias> REFERENCIAS) {
        this.REFERENCIAS = REFERENCIAS;
    }
}
