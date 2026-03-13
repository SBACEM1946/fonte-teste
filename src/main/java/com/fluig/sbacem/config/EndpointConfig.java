package com.fluig.sbacem.config;

import com.fluig.sbacem.exception.*;

import java.util.HashMap;
import java.util.Map;



public class EndpointConfig {
	private final Map<Integer, String> endpoint;
	
	/*
	 * Adicionar os endpoints que serao utilizados
	 */
	{
		endpoint = new HashMap<>();
		endpoint.put(1, "/api/public/ecm/dataset/search");
		endpoint.put(2, "/api/public/ecm/dataset/datasets");
		endpoint.put(3, "/api/public/2.0/cards/create");
		endpoint.put(4, "/api/public/ecm/document/listDocument");
		endpoint.put(5, "/api/public/ecm/document/createFolder");
		endpoint.put(6, "/api/public/ecm/document/createDocument");
		endpoint.put(7, "/api/public/2.0/documents/deleteDocument");
		endpoint.put(8, "/ecm/api/rest/ecm/cardPublisher/editCard");
		endpoint.put(9, "/api/public/ecm/document/activedocument");
	}
	
	public String getEndpoint(int index) throws NoEndpointFound {
		String selectedEndpoint = endpoint.get(index);
		if(selectedEndpoint == null){
			throw new NoEndpointFound("Não foi possível encontrar o endpoint.");
		}
		return selectedEndpoint;
	}
	
	public String getStreamEndpoint() {
		return "/api/public/2.0/contentfiles/upload";
	}
}