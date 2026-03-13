package com.fluig.sbacem.dto;

public class ProtheusLogin {
    private String NOME, STATUS, EMAIL, PW, PRIMEIROACESSO, MSG, MASTER, TOKEN;

    public String getNOME() {
        return NOME;
    }

    public void setNOME(String NOME) {
        this.NOME = NOME;
    }

    public String getSTATUS() {
        return STATUS;
    }

    public void setSTATUS(String STATUS) {
        this.STATUS = STATUS;
    }

    public String getPRIMEIROACESSO() {
        return PRIMEIROACESSO;
    }

    public void setPRIMEIROACESSO(String PRIMEIROACESSO) {
        this.PRIMEIROACESSO = PRIMEIROACESSO;
    }

    public String getMSG() {
        return MSG;
    }

    public void setMSG(String MSG) {
        this.MSG = MSG;
    }

    public String getEMAIL() {
        return EMAIL;
    }

    public void setEMAIL(String EMAIL) {
        this.EMAIL = EMAIL;
    }

    public String getPW() {
        return PW;
    }

    public void setPW(String PW) {
        this.PW = PW;
    }

    public String getMASTER() {
        return MASTER;
    }

    public String getTOKEN() {
        return TOKEN;
    }

    public void setTOKEN(String tOKEN) {
        TOKEN = tOKEN;
    }
    
}
