package com.fluig.sbacem.model;

public class Constraints {

    public Constraints(String field, String initialValue, String finalValue, int type, boolean likeSearch) {
        this._field = field;
        this._initialValue = initialValue;
        this._finalValue = finalValue;
        this._type = type;
        this._likeSearch = likeSearch;
    }

    public Constraints(){}
    private String _field, _initialValue, _finalValue;
    private int _type;
    private boolean _likeSearch;
    public String get_field() {
        return _field;
    }
    public void set_field(String _field) {
        this._field = _field;
    }
    public String get_initialValue() {
        return _initialValue;
    }
    public void set_initialValue(String _initialValue) {
        this._initialValue = _initialValue;
    }
    public String get_finalValue() {
        return _finalValue;
    }
    public void set_finalValue(String _finalValue) {
        this._finalValue = _finalValue;
    }
    public int get_type() {
        return _type;
    }
    public void set_type(int _type) {
        this._type = _type;
    }
    public boolean is_likeSearch() {
        return _likeSearch;
    }
    public void set_likeSearch(boolean _likeSearch) {
        this._likeSearch = _likeSearch;
    }
}
