package com.fluig.sbacem.dto;

import java.util.ArrayList;
import java.util.List;

public class ObrasDTO {
    private List<Obra> obra = new ArrayList<Obra>();
    public List<Obra> getObra() {
        return obra;
    }
    public void setObra(List<Obra> obra) {
        this.obra = obra;
    }
}
