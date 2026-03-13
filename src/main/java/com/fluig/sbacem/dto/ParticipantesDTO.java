package com.fluig.sbacem.dto;

import java.util.ArrayList;
import java.util.List;

public class ParticipantesDTO {
    private List<Participante> participantes = new ArrayList<Participante>();
    public List<Participante> getParticipantes() {
        return participantes;
    }
    public void setParticipantes(List<Participante> participantes) {
        this.participantes = participantes;
    }
}
