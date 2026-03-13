package com.fluig.sbacem.model;

import java.util.*;

public class Dataset {
    private String name;
    private List<Constraints> constraints;
    private String[] fields, order;
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public String[] getFields() {
        return fields;
    }
    public void setFields(String[] fields) {
        this.fields = fields;
    }
    public String[] getOrder() {
        return order;
    }
    public void setOrder(String[] order) {
        this.order = order;
    }
    public List<Constraints> getConstraints() {
        return constraints;
    }
    public void setConstraints(List<Constraints> constraints) {
        this.constraints = constraints;
    }
}
