package com.fluig.sbacem.dto;

import java.util.ArrayList;
import java.util.List;

public class FonogramasDTO {
    private List<Fonograma> fonogramas = new ArrayList<Fonograma>();
    public List<Fonograma> getFonogramas() {
        return fonogramas;
    }
    public void setFonogramas(List<Fonograma> fonogramas) {
        this.fonogramas = fonogramas;
    }
}
