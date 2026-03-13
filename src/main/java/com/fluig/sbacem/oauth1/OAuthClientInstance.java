package com.fluig.sbacem.oauth1;

import com.fluig.sbacem.config.*;
import oauth.signpost.OAuthConsumer;
import oauth.signpost.commonshttp.CommonsHttpOAuthConsumer;


public class OAuthClientInstance {
	private final OAuthConsumer consumer;
	
	public OAuthClientInstance() {
		consumer = new CommonsHttpOAuthConsumer(PropertiesConfig.getInstance().getProperty("CONSUMER_KEY"), PropertiesConfig.getInstance().getProperty("CONSUMER_SECRET"));
		consumer.setTokenWithSecret(PropertiesConfig.getInstance().getProperty("ACCESS_TOKEN"), PropertiesConfig.getInstance().getProperty("TOKEN_SECRET"));
	}

	public static OAuthClientInstance getInstance() {
		return OAuthClientLazyHolder.INSTANCE;
	}
	
	public OAuthConsumer getConsumer() {
		return consumer;
	}
	
	private static class OAuthClientLazyHolder {
		private static final OAuthClientInstance INSTANCE = new OAuthClientInstance();
	}
}