package com.fluig.sbacem.services;

import java.util.UUID;

import org.apache.commons.codec.binary.Base64;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriUtils;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fluig.sbacem.config.*;
import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.model.*;
import com.google.gson.*;
import org.slf4j.*;
import org.springframework.http.*;

import java.net.URI;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;

public class ProtheusService {
    private final Logger logger = LoggerFactory.getLogger(ProtheusService.class);
    /*private final RestTemplate template;*/
    private final RestTemplate template = new RestTemplate();

    private final HttpHeaders httpHeaders = new HttpHeaders();

    // private final HttpHeaders httpHeaders;

    private final JsonObject jsonObject;
    private String uri;

    // public ProtheusService() {
    //     template = new RestTemplate();
    //     httpHeaders = new HttpHeaders();
    //     httpHeaders.setContentType(MediaType.APPLICATION_JSON);
    //     httpHeaders.add("tenantid", "01,0101");
    //     httpHeaders.add("x-erp-module", "fin");
    //     MediaType mediaType = new MediaType("application", "json", Charset.forName("UTF-8"));
    //     httpHeaders.setContentType(mediaType);

    //     jsonObject = new JsonObject();
    // }

    public ProtheusService() {
        this.httpHeaders.setContentType(MediaType.APPLICATION_JSON);
        this.httpHeaders.add("tenantid", "01,0101");
        this.httpHeaders.add("x-erp-module", "fin");
        MediaType mediaType = new MediaType("application", "json", Charset.forName("UTF-8"));
        this.httpHeaders.setContentType(mediaType);

        // Autenticação básica
        String username = "api.bi";
        String password = "2025@sbacem";
        String auth = username + ":" + password;
        byte[] encodedAuth = Base64.encodeBase64(auth.getBytes(StandardCharsets.UTF_8));
        String authHeader = "Basic " + new String(encodedAuth);

        // Adicionando cabeçalho Authorization
        this.httpHeaders.add("Authorization", authHeader);

        this.jsonObject = new JsonObject();
}


public static String convertToUnicode(HttpEntity<String> httpEntity, ObjectMapper objectMapper)
        throws JsonProcessingException {
    String jsonString = httpEntity.getBody();
    Object jsonObject = objectMapper.readValue(jsonString, Object.class);
    return objectMapper.writeValueAsString(jsonObject);
}

    public ProtheusLogin getLogin(String username) {
        //logger.info("### Iniciando processo de login Protheus para usuário formatado: {}", username);

        ProtheusLogin login = null;
        ResponseEntity<String> result = null;

        try {
            String[] partes = username.split("ÞÞÞ");
            if (partes.length < 2) {
                logger.error("Formato inválido para username. Esperado: CPFÞÞÞSENHA");
                throw new IllegalArgumentException("Formato inválido para username");
            }

            String cpfCnpj = partes[0];
            String senha = partes[1];

            uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBLOGIN";
            logger.info("### URI montada para requisição: {}", uri);

            jsonObject.addProperty("CPFCNPJ", cpfCnpj);
            jsonObject.addProperty("SENHA", senha);

            HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);

            logger.info("### Enviando requisição POST para Protheus...");
            result = template.postForEntity(uri, request, String.class);

            HttpStatus status = result.getStatusCode();
            HttpHeaders headers = result.getHeaders();
            String responseBody = result.getBody();

            logger.info("### Status HTTP da resposta: {}", status);
            logger.info("### Headers de resposta: {}", headers);
            logger.info("### Corpo da resposta recebido: {}", responseBody);

            // Detecta redirecionamento (senha expirada ou login externo)
            if (status.is3xxRedirection()) {
                URI location = headers.getLocation();
                logger.warn(
                        "### A resposta foi um redirecionamento ({}). Possível senha expirada ou política de login do ambiente. Redirecionado para: {}",
                        status.value(), location);
            }

            // Verifica se a resposta parece ser HTML (possível página de login)
            if (responseBody != null && !responseBody.trim().startsWith("{")) {
                String lowerBody = responseBody.toLowerCase();

                if (lowerBody.contains("<html") || lowerBody.contains("<form") || lowerBody.contains("login")
                        || lowerBody.contains("senha")) {
                    logger.error("### A resposta recebida parece ser uma página HTML de login ou erro.");
                    logger.error(
                            "### Isso pode indicar que o usuário está com a senha expirada ou que há necessidade de login manual no ambiente Protheus.");
                    logger.info("### Trecho da resposta (até 300 caracteres): {}",
                            responseBody.substring(0, Math.min(300, responseBody.length())));
                } else {
                    logger.warn("### Resposta não está no formato JSON esperado: {}", responseBody);
                }

            } else if (responseBody != null) {
                // Resposta JSON esperada
                login = new Gson().fromJson(responseBody, ProtheusLogin.class);
                logger.info("### Objeto ProtheusLogin mapeado com sucesso: {}", login);

                if ("S".equalsIgnoreCase(login.getMASTER())) {
                    logger.info("### MASTER ###");
                } else {
                    logger.info("### NÃO MASTER ###");
                }

                boolean isToken = buscaTokenPorUsuario(cpfCnpj);
                //boolean isToken = false;
                logger.info("Usuário possui token criado? "+isToken);
                if (!isToken) {
                    salvaTokenProtheus(cpfCnpj);
                }

            }

        } catch (JsonSyntaxException jse) {
            logger.error("Erro ao converter JSON para ProtheusLogin: {}", jse.getMessage());
            logger.info("### Resposta crua recebida no erro: {}", (result != null ? result.getBody() : "nula"), jse);

        } catch (Exception e) {
            logger.error("Erro inesperado ao realizar login Protheus: {}", e.getMessage(), e);
        }

        return login;
    }

    public boolean salvaTokenProtheus(String username){

        boolean createdToken = false;
        ProtheusGeneric retorno = null;
        logger.info("Salvando token no protheus... ");
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/sbsalvatoken";
        jsonObject.addProperty("CPFCNPJ", username.split("ÞÞÞ")[0]);
        jsonObject.addProperty("TOKEN", generateToken());

        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;    
        
        try {
            
            result = template.postForEntity(uri, request, String.class);
            retorno = new Gson().fromJson(result.getBody(), ProtheusGeneric.class);

            if(retorno.getSTATUS().equals("OK")){
                createdToken = true;
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return createdToken;
    }

    public boolean buscaTokenPorUsuario(String username) {
        String cpfCnpj = username.split("ÞÞÞ")[0];
        String uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST")
                    + "/sbtokenfromuser/" + UriUtils.encodePathSegment(cpfCnpj, StandardCharsets.UTF_8);

        ResponseEntity<String> result;
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);

        try {
            result = template.exchange(uri, HttpMethod.GET, request, String.class);
            ProtheusGeneric login = new Gson().fromJson(result.getBody(), ProtheusGeneric.class);

            if (login == null || !"OK".equals(login.getSTATUS())) {
                return false;
            } else {
                if (login.getTOKEN() != null && !login.getTOKEN().isEmpty()) {
                    logger.info("### Possui Token ###");
                    return true;
                } else {
                    logger.info("### NÃO Possui Token ###");
                    return false;
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return false;
    }


    public ProtheusGeneric buscaToken(String username) {    
        // Código real para consumir a API
        String cpfCnpj = username.split("ÞÞÞ")[0];
        String uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST")
                    + "/sbtokenfromuser/" + UriUtils.encodePathSegment(username, StandardCharsets.UTF_8);

        ResponseEntity<String> result;
        ProtheusGeneric retornoToken = null;
    
        try {
            
            HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);            
            result = template.exchange(uri, HttpMethod.GET, request, String.class);
            retornoToken = new Gson().fromJson(result.getBody(), ProtheusGeneric.class);

            if (!retornoToken.getTOKEN().equals("")) {
                logger.info("### Possui Token ###");
            } else {
                logger.info("### Não possui Token ###");
            }
    
        } catch (Exception e) {
            e.printStackTrace();
        }
        return retornoToken;
    }    

    public ProtheusToken recuperaUsuarioPorToken(String token) {

        //logger.info("### Iniciando processo de login usando token: {}", token);

        ProtheusToken userData = null;
        ResponseEntity<String> result = null;

        try {

            String uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST")
            + "/sbuserfromtoken/" + UriUtils.encodePathSegment(token, StandardCharsets.UTF_8);

            //logger.info("### URI montada para requisição: {}", uri);

            logger.info("### Enviando requisição GET para Protheus...");
            HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
            result = template.exchange(uri, HttpMethod.GET, request, String.class);
            userData = new Gson().fromJson(result.getBody(), ProtheusToken.class);

        } catch (JsonSyntaxException jse) {
            logger.error("Erro ao converter JSON para UserData: {}", jse.getMessage());
            logger.info("### Resposta crua recebida no erro: {}", (result != null ? result.getBody() : "nula"), jse);

        } catch (Exception e) {
            logger.error("Erro inesperado ao realizar login Protheus: {}", e.getMessage(), e);
        }

        return userData;
    }

    public UserData getUserData() {
        logger.info("Recuperando dados do usuário logado com senha");
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBDADOS";
        logger.info("teste uri" + uri);
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        jsonObject.addProperty("COMSENHA", "S");

        jsonObject.addProperty("CPFCNPJ", userDetails.getUsername());
        jsonObject.addProperty("SENHA", userDetails.getPw());
        jsonObject.addProperty("COMPET_FIM", "0000000000");

        Gson gson = new Gson();
        String jsonString = gson.toJson(jsonObject);
         //logger.info("jsonString"+jsonString);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);

        ResponseEntity<String> result;
        UserData userData = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            logger.info("retorno..." + result);
            userData = new Gson().fromJson(result.getBody(), UserData.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
        logger.info("userdata:" + userData);
        return userData;
    }

    public boolean changePassword(String password) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBATUPW";
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        jsonObject.addProperty("CPFCNPJ", userDetails.getUsername());
        jsonObject.addProperty("ATUAL", userDetails.getPw());
        jsonObject.addProperty("NOVA", password);

        Gson gson = new Gson();
        String jsonString = gson.toJson(jsonObject);
        logger.info("### Json..." + jsonString);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        ProtheusGeneric protheusGeneric = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            protheusGeneric = new Gson().fromJson(result.getBody(), ProtheusGeneric.class);

            logger.info("### uri..." + uri);
            logger.info("### Retorno troca de senha..." + protheusGeneric.getSTATUS());

            if (protheusGeneric != null && protheusGeneric.getSTATUS().equalsIgnoreCase("OK")) {
                userDetails.setFirstAccess(false);
                userDetails.setPw(password);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return protheusGeneric != null && protheusGeneric.getSTATUS().equalsIgnoreCase("OK");
    }

    public boolean changeForgottenPassword(String password, String cpfcnpj) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBATUSS";
        jsonObject.addProperty("CPFCNPJ", cpfcnpj);
        jsonObject.addProperty("NOVA", password);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        ProtheusGeneric protheusGeneric = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            protheusGeneric = new Gson().fromJson(result.getBody(), ProtheusGeneric.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return protheusGeneric != null && protheusGeneric.getSTATUS().equalsIgnoreCase("OK");
    }

    public String getEmailFromCPFCNPJ(String cpfcnpj) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBEMAIL";
        jsonObject.addProperty("CPFCNPJ", cpfcnpj);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> response;
        String result = null;
        UserData userData = null;

        try {
            response = template.postForEntity(uri, request, String.class);
            userData = new Gson().fromJson(response.getBody(), UserData.class);
            if (userData != null && userData.getEMAIL() != null && !userData.getEMAIL().equalsIgnoreCase("NULL"))
                result = result = userData.getEMAIL();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    public String getECAD(String cpfcnpj) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBEMAIL";
        System.out.println(cpfcnpj);
        if (cpfcnpj == null || cpfcnpj.isEmpty()) {
            UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication()
                    .getDetails();
            cpfcnpj = userDetails.getUsername();
        }
        System.out.println(cpfcnpj);
        jsonObject.addProperty("CPFCNPJ", cpfcnpj);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> response;
        String result = null;
        UserData userData = null;

        try {
            response = template.postForEntity(uri, request, String.class);
            userData = new Gson().fromJson(response.getBody(), UserData.class);
            if (userData != null && userData.getCODECAD() != null && !userData.getCODECAD().equalsIgnoreCase("NULL"))
                result = userData.getCODECAD();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    // public String getPayments(String competence) {
    // uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") +
    // "/SBEXTRAT";
    // UserPrincipal userDetails = (UserPrincipal)
    // SecurityContextHolder.getContext().getAuthentication().getDetails();
    // jsonObject.addProperty("CPFCNPJ", userDetails.getUsername());
    // jsonObject.addProperty("COMPET", competence);
    // HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(),
    // httpHeaders);
    // ResponseEntity<String> response = null;

    // try {
    // response = template.postForEntity(uri, request, String.class);
    // if(response.getStatusCodeValue() < 200 || response.getStatusCodeValue() >=
    // 300)
    // return null;
    // } catch (Exception e) {
    // e.printStackTrace();
    // }
    // return response.getBody();
    // }

    public String getPayments(String cpfCnpj, String competenceInicioAdmin, String competenceFimAdmin, String origem) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (cpfCnpj == null || cpfCnpj.isEmpty()) {
            cpfCnpj = userDetails.getUsername();
        }

        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/sbnewextr";
        jsonObject.addProperty("CPFCNPJ", cpfCnpj);
        jsonObject.addProperty("COMPET_INI", competenceInicioAdmin);
        jsonObject.addProperty("COMPET_FIM", competenceFimAdmin);
        jsonObject.addProperty("ORIGEM", origem);

        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> response = null;

        try {
            response = template.postForEntity(uri, request, String.class);
            if (response.getStatusCodeValue() < 200 || response.getStatusCodeValue() >= 300)
                return null;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response.getBody();
    }

    public String getFilterHolder(String filtro) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/sbassfil";
        jsonObject.addProperty("FILTRO", filtro);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        String retorno = null;

        try {
            result = template.postForEntity(uri, request, String.class);

            if (result.getBody() != null) {
                JsonObject titularDTO = new Gson().fromJson(result.getBody(), JsonObject.class);

                // Verifica se titularDTO não é nulo antes de convertê-lo para JSON
                if (titularDTO != null) {
                    retorno = new Gson().toJson(titularDTO);
                } else {
                    retorno = "{\"STATUS\":\"ERRO\",\"MSG\":\"Resposta inválida do servidor.\"}";
                }
            } else {
                retorno = "{\"STATUS\":\"ERRO\",\"MSG\":\"Resposta vazia do servidor.\"}";
            }
        } catch (Exception e) {
            e.printStackTrace();
            retorno = "{\"STATUS\":\"ERRO\",\"MSG\":\"Erro ao processar requisição: " + e.getMessage() + "\"}";
        }

        return retorno;
    }

    public String getHolder(String filtro) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/sbassfil";
        jsonObject.addProperty("FILTRO", filtro);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject titularDTO = null;
        String retorno = null;

        try {

            result = template.postForEntity(uri, request, String.class);
            titularDTO = new Gson().fromJson(result.getBody(), JsonObject.class);
            JsonElement content = titularDTO.get("REGISTROS");
            retorno = new Gson().toJson(content);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return retorno;
    }

    public String getHolderData(String codigo) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBDADOS";
        jsonObject.addProperty("COMSENHA", "N");
        jsonObject.addProperty("CPFCNPJ", "000000000000");
        jsonObject.addProperty("SENHA", "0000");
        jsonObject.addProperty("CODIGO", codigo);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject titular = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            titular = new Gson().fromJson(result.getBody(), JsonObject.class);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao consultar dados do titular no Protheus..." + e.getMessage());
        }
        return new Gson().toJson(titular);
    }

    public String crudWork(String obra) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBCRUDOB";
        logger.info("[PORTAL ASSOCIADO] crudWork...");

        JsonElement element = new Gson().fromJson(obra, JsonElement.class);

        JsonObject jsonObject = element.getAsJsonObject();

        logger.info("[PORTAL ASSOCIADO] jsonObject..." + jsonObject);

        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        logger.info("[PORTAL ASSOCIADO] request..." + request);
        ResponseEntity<String> result;
        JsonObject retorno = null;

        try {

            ObjectMapper objectMapper = new ObjectMapper();
            String jsonUnicode = convertToUnicode(request, objectMapper);

            result = template.postForEntity(uri, jsonUnicode, String.class);
            logger.info("[PORTAL ASSOCIADO] retorno API Protheus..." + result);
            retorno = new Gson().fromJson(result.getBody(), JsonObject.class);

            logger.info("[PORTAL ASSOCIADO] retorno API Protheus tratada..." + retorno);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao criar a obra no Protheus..." + e.getMessage());
        }
        return new Gson().toJson(retorno);
        // return "{\"success\": true, \"idObra\": \"1234\"}";
    }

    public String crudPHONOGRAM(String fonograma) {
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBCRUDFO";
        logger.info("[PORTAL ASSOCIADO] crudPHONOGRAM...");

        JsonElement element = new Gson().fromJson(fonograma, JsonElement.class);

        JsonObject jsonObject = element.getAsJsonObject();

        logger.info("[PORTAL ASSOCIADO] jsonObject..." + jsonObject);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        logger.info("[PORTAL ASSOCIADO] request..." + request);
        ResponseEntity<String> result;
        JsonObject retorno = null;

        try {

            ObjectMapper objectMapper = new ObjectMapper();
            String jsonUnicode = convertToUnicode(request, objectMapper);

            result = template.postForEntity(uri, jsonUnicode, String.class);
            retorno = new Gson().fromJson(result.getBody(), JsonObject.class);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao criar a fonograma no Protheus..." + e.getMessage());
        }
        return new Gson().toJson(retorno);
    }

    public String getWorkUser(String codigoTitular) {

        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBLSOBRAU";
        logger.info("### getWorkUser ###");
        jsonObject.addProperty("CDTIT", codigoTitular);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject obras = null;
        JsonObject retorno = null;
        JsonArray obrasArray = null;
        try {
            logger.info("### request ###" + request);
            result = template.postForEntity(uri, request, String.class);
            retorno = new Gson().fromJson(result.getBody(), JsonObject.class);
            // Verifique o valor da chave "STATUS"
            logger.info("### retorno: " + retorno);
            String status = retorno.get("STATUS").getAsString();
            if ("NO".equals(status)) {
                // Se o status for "NO", retorne um JSON vazio
                return "{}";
            }
            JsonArray content = retorno.getAsJsonArray("OBRAS"); // Get the array directly
            logger.info("### content: " + content);
            obrasArray = content.getAsJsonArray();

        } catch (Exception e) {
            e.printStackTrace();
        }
        return new Gson().toJson(obrasArray);
    }

    public String getWorkUserFilter(String IdObra) {
        logger.info("[PORTAL ASSOCIADO] getWorkUserFilter");
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBGETOBRA";

        jsonObject.addProperty("IDOBRA", IdObra);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject obras = null;
        logger.info("[PORTAL ASSOCIADO] request..." + request);
        try {
            result = template.postForEntity(uri, request, String.class);
            obras = new Gson().fromJson(result.getBody(), JsonObject.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new Gson().toJson(obras);
    }

    public String getPhonogramUser(String codigoTitular) {

        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBLSFONOU";

        jsonObject.addProperty("CDTIT", codigoTitular);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject obras = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            obras = new Gson().fromJson(result.getBody(), JsonObject.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new Gson().toJson(obras);
    }

    public String getPhonogramUserFilter(String IdFonograma) {

        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBGETFONO";

        jsonObject.addProperty("IDFONO", IdFonograma);
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        ResponseEntity<String> result;
        JsonObject fonograma = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            fonograma = new Gson().fromJson(result.getBody(), JsonObject.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new Gson().toJson(fonograma);
    }

    public String getWork(RequestTitular texto) {
        logger.info("[PORTAL ASSOCIADOS] getWork..." + texto.getFiltro());
        uri = PropertiesConfig.getInstance().getProperty("PROTHEUS_URL_REST") + "/SBLSOBRAF";

        jsonObject.addProperty("FILTRO", texto.getFiltro());
        HttpEntity<String> request = new HttpEntity<>(jsonObject.toString(), httpHeaders);
        logger.info("[PORTAL ASSOCIADOS] request..." + request);
        ResponseEntity<String> result;
        JsonObject obras = null;

        try {
            result = template.postForEntity(uri, request, String.class);
            obras = new Gson().fromJson(result.getBody(), JsonObject.class);
            logger.info("[PORTAL ASSOCIADOS] request..." + new Gson().toJson(obras));
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new Gson().toJson(obras);
    }

    /**
     * Gera um novo token UUID aleatório.
     *
     * @return Um token UUID em formato de string.
     */
    public  String generateToken() {        

        String token = "fixed-token-prefix-"+UUID.randomUUID().toString();
        //logger.info("Token gerado..."+token);
        return token;
    }    
}