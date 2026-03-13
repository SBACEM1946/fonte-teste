package com.fluig.sbacem.model;

import java.util.*;


public class CardFieldList {
    private List<CardField> values;

    public CardFieldList() {
        this.values = new ArrayList<>();
    }
    public List<CardField> getValues() {
        return values;
    }

    public void setValues(List<CardField> values) {
        this.values = values;
    }
}
