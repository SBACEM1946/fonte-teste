package com.fluig.sbacem.oauth1;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.*;

import com.fluig.sbacem.config.*;
import com.fluig.sbacem.exception.*;
import com.fluig.sbacem.model.*;
import oauth.signpost.exception.OAuthCommunicationException;
import oauth.signpost.exception.OAuthExpectationFailedException;
import oauth.signpost.exception.OAuthMessageSignerException;

import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.*;
import org.apache.http.entity.ByteArrayEntity;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.util.EntityUtils;
import org.slf4j.*;

public class OAuthClient {
	Logger logger = LoggerFactory.getLogger(OAuthClient.class);

	public ResponseMessage executeService(RequestMessage request) throws NoEndpointFound {
		switch (request.getMethod().toLowerCase()) {
			case "get":
				return doGet(request);
			case "post":
				return doPost(request);
			default:
				break;
		}
		return null;
	}

	public ResponseMessage executeSimpleService(String method, String endpoint, String param) {
		switch (method.toLowerCase()) {
			case "get":
				return doGet(endpoint, param);
			case "post":
				return doPost(endpoint, param);
			case "delete":
				return doDelete(endpoint, param);
			default:
				break;
		}
		return null;
	}

	private ResponseMessage doGet(String endpoint, String param) {
		ResponseMessage responseMessage = null;
		String result;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpGet httpget = new HttpGet(PropertiesConfig.getInstance().getProperty("DOMAIN") + endpoint + (param != null ? param : ""));
		httpget.setHeader("Content-Type", "application/json");
		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httpget);
			HttpResponse response = httpclient.execute(httpget);
			HttpEntity entity = response.getEntity();
			result = EntityUtils.toString(entity);
			responseMessage = new ResponseMessage(false, result, response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
		}
		return responseMessage;
	}

	private ResponseMessage doGet(RequestMessage request) throws
			NoEndpointFound {
		ResponseMessage responseMessage = null;
		String endpoint = new EndpointConfig().getEndpoint(request.getEndpoint());
		String result;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpGet httpget = new HttpGet(PropertiesConfig.getInstance().getProperty("DOMAIN") + endpoint + (request.getParams() != null ? request.getParams() : ""));
		httpget.setHeader("Content-Type", "application/json");
		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httpget);
			HttpResponse response = httpclient.execute(httpget);
			HttpEntity entity = response.getEntity();
			result = EntityUtils.toString(entity);
			responseMessage = new ResponseMessage(false, result, response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
		}
		return responseMessage;
	}

	private ResponseMessage doPost(String endpoint, String param) {
		ResponseMessage responseMessage = null;
		String result;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpPost httppost = new HttpPost(PropertiesConfig.getInstance().getProperty("DOMAIN") + endpoint + (!this.isJSON(param) ? param : ""));
		httppost.setHeader("Content-Type", "application/json");

		if (this.isJSON(param)) {
			logger.info("JSON > " + param);
			StringEntity stringEntity = new StringEntity(param, "UTF-8");
			httppost.setEntity(stringEntity);
		}

		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httppost);
			HttpResponse response = httpclient.execute(httppost);
			HttpEntity entity = response.getEntity();
			result = EntityUtils.toString(entity);
			responseMessage = new ResponseMessage(false, result, response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
		}
		return responseMessage;
	}

	private ResponseMessage doPost(RequestMessage request) throws
			NoEndpointFound {
		ResponseMessage responseMessage = null;
		String endpoint = new EndpointConfig().getEndpoint(request.getEndpoint());
		String result;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpPost httppost = new HttpPost(PropertiesConfig.getInstance().getProperty("DOMAIN") + endpoint + (!this.isJSON(request.getParams()) ? request.getParams() : ""));
		httppost.setHeader("Content-Type", "application/json");

		if (this.isJSON(request.getParams())) {
			StringEntity stringEntity = new StringEntity(request.getParams(), "UTF-8");
			httppost.setEntity(stringEntity);
		}

		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httppost);
			HttpResponse response = httpclient.execute(httppost);
			HttpEntity entity = response.getEntity();
			result = EntityUtils.toString(entity);
			responseMessage = new ResponseMessage(false, result, response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
		}

		return responseMessage;
	}

	private ResponseMessage doDelete(String endpoint, String param) {
		ResponseMessage responseMessage;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpDelete httpdelete = new HttpDelete(PropertiesConfig.getInstance().getProperty("DOMAIN") + endpoint + (param != null ? param : ""));
		HttpResponse response = null;
		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httpdelete);
			response = httpclient.execute(httpdelete);
			responseMessage = new ResponseMessage(false, "ok", response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
			responseMessage = new ResponseMessage(true, "ok", response.getStatusLine().getStatusCode());
		}
		logger.info("Response: " + responseMessage.getCode());
		return responseMessage;
	}

	public ResponseMessage doStream(byte[] byteArray, String fileName) {
		ResponseMessage responseMessage = null;
		String result;
		HttpClient httpclient = HttpClientBuilder.create().build();
		HttpPost httppost = new HttpPost(PropertiesConfig.getInstance().getProperty("DOMAIN") + new EndpointConfig().getStreamEndpoint() + "?fileName=" + URLEncoder.encode(fileName, StandardCharsets.UTF_8));
		httppost.setHeader("Accept", "application/json");
		httppost.setHeader("Content-type", "application/octet-stream");
		httppost.setHeader("Accept-Charset", "UTF-8");
		ByteArrayEntity bytArrayEntity = new ByteArrayEntity(byteArray);
		httppost.setEntity(bytArrayEntity);

		try {
			OAuthClientInstance.getInstance().getConsumer().sign(httppost);
			HttpResponse response = httpclient.execute(httppost);
			HttpEntity entity = response.getEntity();
			result = EntityUtils.toString(entity);
			responseMessage = new ResponseMessage(false, result, response.getStatusLine().getStatusCode());
		} catch (OAuthMessageSignerException | OAuthExpectationFailedException | OAuthCommunicationException
				 | IOException e) {
			e.printStackTrace();
		}
		return responseMessage;
	}

	private boolean isJSON(String request) {
		return request != null && request.contains("{") && request.contains("}");
	}
}