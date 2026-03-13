package com.fluig.sbacem.dto;

public class Titular {

    private String codigo, nome, cpfCnpj, pseudonimo, codCategoria, categoria, codSubCategoria, subcategoria, codEcad;

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getCpfCnpj() {
        return cpfCnpj;
    }

    public void setCpfCnpj(String cpfCnpj) {
        this.cpfCnpj = cpfCnpj;
    }

    public String getPseudonimo() {
        return pseudonimo;
    }

    public void setPseudonimo(String pseudonimo) {
        this.pseudonimo = pseudonimo;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getCodCategoria() {
        return codCategoria;
    }

    public void setCodCategoria(String codCategoria) {
        this.codCategoria = codCategoria;
    }

    public String getCodSubCategoria() {
        return codSubCategoria;
    }

    public void setCodSubCategoria(String codSubCategoria) {
        this.codSubCategoria = codSubCategoria;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getSubcategoria() {
        return subcategoria;
    }

    public void setSubcategoria(String subcategoria) {
        this.subcategoria = subcategoria;
    }

    public String getCodEcad() {
        return codEcad;
    }

    public void setCodEcad(String codEcad) {
        this.codEcad = codEcad;
    }
}