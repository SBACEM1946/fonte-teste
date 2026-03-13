package com.fluig.sbacem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;
public class Fonograma {
    @JsonProperty("IDFONO")
    private String IDFONO;

    @JsonProperty("TITULO")
    private String TITULO;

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

    @JsonProperty("ISRC")
    private String ISRC;

    @JsonProperty("AGREGADOR")
    private String AGREGADOR;

    @JsonProperty("PROXSEQUENCIAL")
    private String PROXSEQUENCIAL;

    @JsonProperty("OBSERVACAO")
    private String OBSERVACAO;

    @JsonProperty("IDOBRA")
    private String IDOBRA;

    @JsonProperty("DESCRICAOOBRA")
    private String DESCRICAOOBRA;

    @JsonProperty("NACIONAL")
    private String NACIONAL;

    @JsonProperty("PUBLISIMULTANEA")
    private String PUBLISIMULTANEA;

    @JsonProperty("INSTRUMENTAL")
    private String INSTRUMENTAL;

    @JsonProperty("IDTERRITORIO")
    private String IDTERRITORIO;

    @JsonProperty("TERRITORIO")
    private String TERRITORIO;

    @JsonProperty("IDGENERO")
    private String IDGENERO;

    @JsonProperty("GENERO")
    private String GENERO;

    @JsonProperty("PUBLICACAO")
    private String PUBLICACAO;

    @JsonProperty("DURACAO")
    private String DURACAO;

    @JsonProperty("IDTIPOMIDIA")
    private String IDTIPOMIDIA;

    @JsonProperty("TIPOMIDIA")
    private String TIPOMIDIA;

    @JsonProperty("IDCLASSIFICACAO")
    private String IDCLASSIFICACAO;

    @JsonProperty("CLASSIFICACAO")
    private String CLASSIFICACAO;

    @JsonProperty("IDCODIGOPACOTE")
    private String IDCODIGOPACOTE;

    @JsonProperty("PACOTE")
    private String PACOTE;

    @JsonProperty("IDARRANJO")
    private String IDARRANJO;

    @JsonProperty("ARRANJO")
    private String ARRANJO;

    @JsonProperty("DESCCOMPLARRANJO")
    private String DESCCOMPLARRANJO;

    @JsonProperty("DTGRAVAORI")
    private String DTGRAVAORI;

    @JsonProperty("DTEMISSAO")
    private String DTEMISSAO;

    @JsonProperty("DTLANCAMENTO")
    private String DTLANCAMENTO;

    @JsonProperty("STATUS")
    private String STATUS;

    @JsonProperty("CODIGOECAD")
    private String CODIGOECAD;

    @JsonProperty("IDARQUIVO")
    private String IDARQUIVO;

    @JsonProperty("IDPASTA")
    private String IDPASTA;

    @JsonProperty("OPER")
    private String OPER;

    @JsonProperty("IDCOLETIVO")
    private String IDCOLETIVO;

    @JsonProperty("NOMECOLETIVO")
    private String NOMECOLETIVO;

    @JsonProperty("CDTIPOCOLETIVO")
    private String CDTIPOCOLETIVO;

    @JsonProperty("TIPOCOLETIVO")
    private String TIPOCOLETIVO;

    @JsonProperty("COLETIVONACIONAL")
    private String COLETIVONACIONAL;

    @JsonProperty("PARTICIPANTES")
    private List<Participante> PARTICIPANTES;

    @JsonProperty("PARTICIPANTESCOLETIVO")
    private List<Participante> PARTICIPANTESCOLETIVO;

    @JsonProperty("OBRA")
    private Obra OBRA;

    @JsonProperty("REFERENCIAS")
    private List<Referencias> REFERENCIAS;

    public String getIDFONO() {
        return IDFONO;
    }

    public void setIDFONO(String IDFONO) {
        this.IDFONO = IDFONO;
    }

    public String getTITULO() {
        return TITULO;
    }

    public void setTITULO(String TITULO) {
        this.TITULO = TITULO;
    }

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

    public String getISRC() {
        return ISRC;
    }

    public void setISRC(String ISRC) {
        this.ISRC = ISRC;
    }

    public String getAGREGADOR() {
        return AGREGADOR;
    }

    public void setAGREGADOR(String AGREGADOR) {
        this.AGREGADOR = AGREGADOR;
    }

    public String getPROXSEQUENCIAL() {
        return PROXSEQUENCIAL;
    }

    public void setPROXSEQUENCIAL(String PROXSEQUENCIAL) {
        this.PROXSEQUENCIAL = PROXSEQUENCIAL;
    }

    public String getOBSERVACAO() {
        return OBSERVACAO;
    }

    public void setOBSERVACAO(String OBSERVACAO) {
        this.OBSERVACAO = OBSERVACAO;
    }

    public String getIDOBRA() {
        return IDOBRA;
    }

    public void setIDOBRA(String IDOBRA) {
        this.IDOBRA = IDOBRA;
    }

    public String getDESCRICAOOBRA() {
        return DESCRICAOOBRA;
    }

    public void setDESCRICAOOBRA(String DESCRICAOOBRA) {
        this.DESCRICAOOBRA = DESCRICAOOBRA;
    }

    public String getNACIONAL() {
        return NACIONAL;
    }

    public void setNACIONAL(String NACIONAL) {
        this.NACIONAL = NACIONAL;
    }

    public String getPUBLISIMULTANEA() {
        return PUBLISIMULTANEA;
    }

    public void setPUBLISIMULTANEA(String PUBLISIMULTANEA) {
        this.PUBLISIMULTANEA = PUBLISIMULTANEA;
    }

    public String getINSTRUMENTAL() {
        return INSTRUMENTAL;
    }

    public void setINSTRUMENTAL(String INSTRUMENTAL) {
        this.INSTRUMENTAL = INSTRUMENTAL;
    }

    public String getIDTERRITORIO() {
        return IDTERRITORIO;
    }

    public void setIDTERRITORIO(String IDTERRITORIO) {
        this.IDTERRITORIO = IDTERRITORIO;
    }

    public String getTERRITORIO() {
        return TERRITORIO;
    }

    public void setTERRITORIO(String TERRITORIO) {
        this.TERRITORIO = TERRITORIO;
    }

    public String getIDGENERO() {
        return IDGENERO;
    }

    public void setIDGENERO(String IDGENERO) {
        this.IDGENERO = IDGENERO;
    }

    public String getGENERO() {
        return GENERO;
    }

    public void setGENERO(String GENERO) {
        this.GENERO = GENERO;
    }

    public String getPUBLICACAO() {
        return PUBLICACAO;
    }

    public void setPUBLICACAO(String PUBLICACAO) {
        this.PUBLICACAO = PUBLICACAO;
    }

    public String getDURACAO() {
        return DURACAO;
    }

    public void setDURACAO(String DURACAO) {
        this.DURACAO = DURACAO;
    }

    public String getIDTIPOMIDIA() {
        return IDTIPOMIDIA;
    }

    public void setIDTIPOMIDIA(String IDTIPOMIDIA) {
        this.IDTIPOMIDIA = IDTIPOMIDIA;
    }

    public String getTIPOMIDIA() {
        return TIPOMIDIA;
    }

    public void setTIPOMIDIA(String TIPOMIDIA) {
        this.TIPOMIDIA = TIPOMIDIA;
    }

    public String getIDCLASSIFICACAO() {
        return IDCLASSIFICACAO;
    }

    public void setIDCLASSIFICACAO(String IDCLASSIFICACAO) {
        this.IDCLASSIFICACAO = IDCLASSIFICACAO;
    }

    public String getCLASSIFICACAO() {
        return CLASSIFICACAO;
    }

    public void setCLASSIFICACAO(String CLASSIFICACAO) {
        this.CLASSIFICACAO = CLASSIFICACAO;
    }

    public String getIDCODIGOPACOTE() {
        return IDCODIGOPACOTE;
    }

    public void setIDCODIGOPACOTE(String IDCODIGOPACOTE) {
        this.IDCODIGOPACOTE = IDCODIGOPACOTE;
    }

    public String getPACOTE() {
        return PACOTE;
    }

    public void setPACOTE(String PACOTE) {
        this.PACOTE = PACOTE;
    }

    public String getIDARRANJO() {
        return IDARRANJO;
    }

    public void setIDARRANJO(String IDARRANJO) {
        this.IDARRANJO = IDARRANJO;
    }

    public String getARRANJO() {
        return ARRANJO;
    }

    public void setARRANJO(String ARRANJO) {
        this.ARRANJO = ARRANJO;
    }

    public String getDESCCOMPLARRANJO() {
        return DESCCOMPLARRANJO;
    }

    public void setDESCCOMPLARRANJO(String DESCCOMPLARRANJO) {
        this.DESCCOMPLARRANJO = DESCCOMPLARRANJO;
    }

    public String getDTGRAVAORI() {
        return DTGRAVAORI;
    }

    public void setDTGRAVAORI(String DTGRAVAORI) {
        this.DTGRAVAORI = DTGRAVAORI;
    }

    public String getDTEMISSAO() {
        return DTEMISSAO;
    }

    public void setDTEMISSAO(String DTEMISSAO) {
        this.DTEMISSAO = DTEMISSAO;
    }

    public String getDTLANCAMENTO() {
        return DTLANCAMENTO;
    }

    public void setDTLANCAMENTO(String DTLANCAMENTO) {
        this.DTLANCAMENTO = DTLANCAMENTO;
    }

    public String getSTATUS() {
        return STATUS;
    }

    public void setSTATUS(String STATUS) {
        this.STATUS = STATUS;
    }

    public String getCODIGOECAD() {
        return CODIGOECAD;
    }

    public void setCODIGOECAD(String CODIGOECAD) {
        this.CODIGOECAD = CODIGOECAD;
    }

    public String getIDARQUIVO() {
        return IDARQUIVO;
    }

    public void setIDARQUIVO(String IDARQUIVO) {
        this.IDARQUIVO = IDARQUIVO;
    }

    public String getIDPASTA() {
        return IDPASTA;
    }

    public void setIDPASTA(String IDPASTA) {
        this.IDPASTA = IDPASTA;
    }

    public String getOPER() {
        return OPER;
    }

    public void setOPER(String OPER) {
        this.OPER = OPER;
    }

    public String getIDCOLETIVO() {
        return IDCOLETIVO;
    }

    public void setIDCOLETIVO(String IDCOLETIVO) {
        this.IDCOLETIVO = IDCOLETIVO;
    }

    public String getNOMECOLETIVO() {
        return NOMECOLETIVO;
    }

    public void setNOMECOLETIVO(String NOMECOLETIVO) {
        this.NOMECOLETIVO = NOMECOLETIVO;
    }

    public String getCDTIPOCOLETIVO() {
        return CDTIPOCOLETIVO;
    }

    public void setCDTIPOCOLETIVO(String CDTIPOCOLETIVO) {
        this.CDTIPOCOLETIVO = CDTIPOCOLETIVO;
    }

    public String getTIPOCOLETIVO() {
        return TIPOCOLETIVO;
    }

    public void setTIPOCOLETIVO(String TIPOCOLETIVO) {
        this.TIPOCOLETIVO = TIPOCOLETIVO;
    }

    public String getCOLETIVONACIONAL() {
        return COLETIVONACIONAL;
    }

    public void setCOLETIVONACIONAL(String COLETIVONACIONAL) {
        this.COLETIVONACIONAL = COLETIVONACIONAL;
    }

    public List<Participante> getPARTICIPANTES() {
        return PARTICIPANTES;
    }

    public void setPARTICIPANTES(List<Participante> PARTICIPANTES) {
        this.PARTICIPANTES = PARTICIPANTES;
    }

    public List<Participante> getPARTICIPANTESCOLETIVO() {
        return PARTICIPANTESCOLETIVO;
    }

    public void setPARTICIPANTESCOLETIVO(List<Participante> PARTICIPANTESCOLETIVO) {
        this.PARTICIPANTESCOLETIVO = PARTICIPANTESCOLETIVO;
    }

    public Obra getOBRA() {
        return OBRA;
    }

    public void setOBRA(Obra OBRA) {
        this.OBRA = OBRA;
    }

    public List<Referencias> getREFERENCIAS() {
        return REFERENCIAS;
    }

    public void setREFERENCIAS(List<Referencias> REFERENCIAS) {
        this.REFERENCIAS = REFERENCIAS;
    }
}
