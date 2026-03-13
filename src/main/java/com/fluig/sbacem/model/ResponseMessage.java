package com.fluig.sbacem.model;

public class ResponseMessage {
	private String result;
	private boolean error;
	private int code;

	public ResponseMessage() {
	}

	public ResponseMessage(boolean error, String result, int code) {
		super();
		this.error = error;
		this.result = result;
		this.code = code;
	}

	public boolean getError() {
		return error;
	}

	public void setError(boolean error) {
		this.error = error;
	}

	public String getResult() {
		return result;
	}

	public void setResult(String result) {
		this.result = result;
	}

	public int getCode() {
		return code;
	}

	public void setCode(int code) {
		this.code = code;
	}
}
