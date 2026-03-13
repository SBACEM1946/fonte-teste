package com.fluig.sbacem.config;

import java.io.IOException;
import java.util.Properties;

import com.fluig.sbacem.services.ProtheusService;
import org.springframework.core.io.ClassPathResource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class PropertiesConfig {
	private final Properties configProp = new Properties();
	private final Logger logger = LoggerFactory.getLogger(ProtheusService.class);

	public PropertiesConfig() {
		this.logger.info("Configurando props...");
		try {
			this.configProp.load((new ClassPathResource("configuration.properties")).getInputStream());
		}catch (IOException e) {
			this.logger.error("Erro ao carregar o arquivo configuration.properties: " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Falha ao carregar properties", e);
		}

	}

	public static PropertiesConfig getInstance() {
		return com.fluig.sbacem.config.PropertiesConfig.PropertiesLazyHolder.INSTANCE;
	}

	public String getProperty(String key) {
		return this.configProp.getProperty(key);
	}

	private static class PropertiesLazyHolder {
		private static final PropertiesConfig INSTANCE = new PropertiesConfig();
	}

}
