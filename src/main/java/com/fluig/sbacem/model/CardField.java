package com.fluig.sbacem.model;

public class CardField {
    private String fieldId, value;

    public CardField(String fieldId, String value) {
        this.fieldId = fieldId;
        this.value = value;
    }

    public String getFieldId() {
        return fieldId;
    }

    public void setFieldId(String fieldId) {
        this.fieldId = fieldId;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
