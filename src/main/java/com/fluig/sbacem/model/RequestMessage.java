package com.fluig.sbacem.model;


public class RequestMessage {
	private String method, params;
	private int endpoint;

	public RequestMessage() {
	}

	public RequestMessage(String method, String params, int endpoint) {
		super();
		this.method = method;
		this.params = params;
		this.endpoint = endpoint;
	}

	public int getEndpoint() {
		return endpoint;
	}

	public void setEndpoint(int endpoint) {
		this.endpoint = endpoint;
	}

	public String getMethod() {
		return method;
	}

	public void setMethod(String method) {
		this.method = method;
	}

	public String getParams() {
		return params;
	}

	public void setParams(String params) {
		this.params = params;
	}

	@Override
	public String toString() {
		return "RequestMessage [method=" + method + ", params=" + params + ", endpoint=" + endpoint + "]";
	}
}