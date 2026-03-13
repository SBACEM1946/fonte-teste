package com.fluig.sbacem.dto;

import java.util.ArrayList;
import java.util.List;

public class TitularDTO {

    private List<Titular> titulares = new ArrayList<Titular>();

    public List<Titular> getTitulares() {
        return titulares;
    }

    public void setTitulares(List<Titular> titulares) {
        this.titulares = titulares;
    }
}