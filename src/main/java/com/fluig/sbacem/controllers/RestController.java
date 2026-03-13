package com.fluig.sbacem.controllers;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fluig.sbacem.config.*;
import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.model.*;
import com.fluig.sbacem.services.*;
import com.google.gson.*;
import org.apache.commons.io.*;
import org.slf4j.*;
import org.springframework.http.*;
import org.springframework.security.access.prepost.*;
import org.springframework.security.authentication.*;
import org.springframework.security.core.*;
import org.springframework.security.core.context.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.*;
import org.springframework.web.bind.annotation.*;

import javax.validation.*;
import java.io.*;
import java.net.*;
import java.nio.charset.*;
import java.util.*;

// Note: Removed redundant imports for clarity
// import com.fasterxml.jackson.core.type.TypeReference; // Keep if used elsewhere

@Controller
@CrossOrigin(origins = "*", maxAge = 3600)
@RequestMapping("/api")
public class RestController {
    private final Logger logger = LoggerFactory.getLogger(RestController.class);
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @GetMapping("/auth/token")
    public ResponseEntity<Object> getToken() {
        logger.info("[PORTAL ASSOCIADO] /auth/token...");
        
        if (isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");
            
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        logger.info("userDetails.getName(): "+userDetails.getUsername());
        ProtheusGeneric token = new ProtheusService().buscaToken(userDetails.getUsername());
        return ResponseEntity.status(HttpStatus.OK).body(token);
    }             

    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @GetMapping("/mydata")
    public ResponseEntity<Object> getUserDataFromProtheus() {
        if (isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");
        UserData data = new ProtheusService().getUserData();
        return ResponseEntity.status(HttpStatus.OK).body(data);
    }

    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @PostMapping("/changepw")
    public ResponseEntity<Object> changePassword(@RequestBody @Valid ProtheusPassword protheusPassword) {
        // This method remains unchanged
        if (isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        int passwordLength = Integer.parseInt(PropertiesConfig.getInstance().getProperty("MIN_PASSWORD_LENGTH"));
        JsonObject jsonObject = new JsonObject();

        if (protheusPassword == null) {
            jsonObject.addProperty("message",
                    "Ocorreu um erro ao alterar sua senha. Por favor, tente novamente em breve.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (protheusPassword.getOldPassword().equals("")) {
            jsonObject.addProperty("message", "Informe sua senha atual.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (!protheusPassword.getOldPassword().equals(userDetails.getPw())) {
            jsonObject.addProperty("message", "Sua senha atual não confere com a senha informada.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (protheusPassword.getNewPassword().equals("")) {
            jsonObject.addProperty("message", "Informe a nova senha.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (protheusPassword.getNewPasswordRepit().equals("")) {
            jsonObject.addProperty("message", "Repita a nova senha.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (!protheusPassword.getNewPassword().equals(protheusPassword.getNewPasswordRepit())) {
            jsonObject.addProperty("message", "As duas senhas digitadas não conferem.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (protheusPassword.getNewPassword().length() < passwordLength) {
            jsonObject.addProperty("message", "A nova senha precisa ter no mínimo " + passwordLength + " caracteres.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        } else if (protheusPassword.getNewPassword().equals(userDetails.getPw())) {
            jsonObject.addProperty("message", "A nova senha não pode ser igual à senha atual.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(jsonObject.toString());
        }

        boolean passwordChanged = new ProtheusService().changePassword(protheusPassword.getNewPassword());
        if (!passwordChanged) {
            jsonObject.addProperty("message",
                    "Ocorreu um erro ao alterar sua senha. Por favor, tente novamente em breve.");
            return ResponseEntity.status(HttpStatus.OK).body(jsonObject.toString());
        }

        jsonObject.addProperty("message", "OK");
        return ResponseEntity.status(HttpStatus.OK).body(jsonObject.toString());
    }

    // ================================================================
    // === MODIFIED METHOD: getGedFilesByYear (using CPF/CODIGO) ======
    // ================================================================
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @GetMapping(value = "/ged/{year}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> getGedFilesByYear(@PathVariable(value = "year") String year) {
        logger.info("Received request for /ged/ with year: {}", year);
        if (isAuthenticated()) {
            logger.warn("Unauthorized attempt to access /ged/{}", year);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(createJsonError("Usuário não autenticado"));
        }

        // --- Get CPF/Identifier from UserData ---
        String cpf; // Variable to hold the identifier (CPF/CNPJ)
        try {
            UserData userData = new ProtheusService().getUserData();
            UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
            if (userData == null) {
                 logger.error("Não foi possível obter dados do usuário logado.");
                 return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                         .body(createJsonError("Não foi possível obter dados do usuário logado."));
            }
            // *** Using getCODIGO() as assumed source of CPF/CNPJ ***
            // Verify if UserData has a more specific getCPF() method and use that if available.
            cpf = userDetails.getUsername();

            if (cpf == null || cpf.trim().isEmpty()) {
                // Updated error message for CPF/CNPJ
                logger.error("CPF/CNPJ (código) não encontrado para o usuário logado (Username: {}).", SecurityContextHolder.getContext().getAuthentication().getName());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createJsonError("CPF/CNPJ não encontrado para o usuário"));
            }
            cpf = cpf.trim();
            // Updated log message
            logger.info("CPF/CNPJ (código) obtido para busca: {}", cpf);

        } catch (Exception e) {
            logger.error("Erro ao obter dados do usuário ou CPF/CNPJ.", e); // Updated log message
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createJsonError("Erro ao obter dados do usuário"));
        }

        // --- Prepare Constraints for Dataset ---
        List<Constraints> constraints = new ArrayList<>();
        constraints.add(new Constraints("ano", year, null, 0, false));
        // *** Changed constraint name to "cpf" and pass the retrieved cpf variable ***
        constraints.add(new Constraints("cpf", cpf, null, 0, false));

        // --- Call Fluig Dataset ---
        String resultGED = null;
        try {
            // Ensure FluigService and Constraints class are correctly defined/imported
            resultGED = new FluigService().getDatasetCollectionRegistry("ds_informe_rendimentos", null, constraints, null);
            // Log the raw result for debugging purposes
            logger.error("RAW resultGED received from Fluig: >>>{}<<<", resultGED);

            if (resultGED == null) {
                 logger.error("Dataset ds_informe_rendimentos retornou null para o ano {}", year);
                 return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                         .body(createJsonError("Erro ao buscar arquivos no GED: Resposta nula do dataset Fluig"));
            }
        } catch (Exception e) {
             logger.error("Erro ao chamar o dataset ds_informe_rendimentos para o ano {}", year, e);
             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                     .body(createJsonError("Erro de comunicação com o Fluig ao buscar arquivos"));
        }

        // --- Process Dataset Result ---
        try {
            JsonNode rootNode = objectMapper.readTree(resultGED);

            // Use size() for better compatibility with older Jackson versions
            if (rootNode.isArray() && rootNode.size() > 0) {
                JsonNode firstRow = rootNode.get(0);

                if (firstRow.hasNonNull("result") && firstRow.get("result").isTextual()) {
                    String resultJsonString = firstRow.get("result").asText();
                    logger.debug("Dataset inner JSON string: {}", resultJsonString);

                    JsonNode payloadNode = objectMapper.readTree(resultJsonString);

                    // Check for error reported by the dataset
                    if (payloadNode.isObject() && payloadNode.hasNonNull("error")) {
                        String errorMessage = payloadNode.get("error").asText("Erro desconhecido retornado pelo dataset");
                        logger.warn("Dataset ds_informe_rendimentos retornou erro: {}", errorMessage);

                        // Check for specific error messages related to CPF now
                        if (errorMessage.contains("não encontrada") || errorMessage.contains("Nenhum informe") || errorMessage.contains("CPF inválido")) {
                            // Return 404 or 400 based on error type
                            return ResponseEntity.status(errorMessage.contains("inválido") ? HttpStatus.BAD_REQUEST : HttpStatus.NOT_FOUND)
                                    .body(createJsonError(errorMessage));
                        } else {
                             // Other dataset errors
                             return ResponseEntity.status(HttpStatus.BAD_REQUEST) // Or INTERNAL_SERVER_ERROR
                                    .body(createJsonError(errorMessage));
                        }
                    }
                    // Check for successful result (array of files)
                    else if (payloadNode.isArray()) {
                        logger.info("Informações do arquivo GED encontradas para o ano {}: {}", year, payloadNode.size());
                        Map<String, Object> responseMap = new HashMap<>();
                        responseMap.put("arquivos_ged", payloadNode);
                        return ResponseEntity.ok(objectMapper.writeValueAsString(responseMap));
                    }
                    // Handle unexpected payload format
                    else {
                        logger.error("Payload JSON interno do dataset ('result' field) tem formato inesperado: {}", resultJsonString);
                        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                .body(createJsonError("Formato inválido do conteúdo retornado pelo Fluig"));
                    }
                } else {
                    logger.error("Dataset retornou linha sem campo 'result' válido ou textual: {}", firstRow.toString());
                    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                            .body(createJsonError("Formato inválido da estrutura retornada pelo Fluig (campo 'result')"));
                }
            } else {
                // Handle empty root array or invalid root structure
                logger.error("Dataset retornou estrutura raiz vazia ou inválida: {}", resultGED);
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createJsonError("Nenhum dado retornado pelo Fluig para os parâmetros informados"));
            }
        } catch (JsonProcessingException e) {
             // Specific catch for JSON parsing errors
             logger.error("!!! JSON Processing Exception occurred. String was: [{}], Error: {}", resultGED, e.getMessage(), e);
             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                     .body(createJsonError("Erro interno ao processar resposta do Fluig"));
        } catch (Exception e) {
            // Catch-all for other unexpected errors during processing
            logger.error("Erro inesperado ao processar resultado do dataset: " + resultGED, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createJsonError("Erro interno inesperado no servidor"));
        }
    }
     // ================================================================
    // === END OF MODIFIED METHOD =====================================
    // ================================================================


    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @GetMapping(value = "/statement/{year}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Object> getStatementByYear(@PathVariable(value = "year") String year) {
        // This method remains unchanged (still uses ECAD, update if needed)
        if (isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");

        String ecad = new ProtheusService().getECAD(""); // Still uses ECAD
        List<Constraints> constraints = new ArrayList<>();

        Constraints constraint = new Constraints("ano", year, null, 0, false);
        constraints.add(constraint);

        constraint = new Constraints("ecad", ecad, null, 0, false); // Still uses ECAD
        constraints.add(constraint);

        constraint = new Constraints("empresa", PropertiesConfig.getInstance().getProperty("ECAD_COMPANY"), null, 0, false);
        constraints.add(constraint);

        String resultDemonstrativos = new FluigService().getDatasetCollectionRegistry("ds_demonstrativos", null, constraints, null);
        String resultExcel = new FluigService().getDatasetCollectionRegistry("ds_demonstrativo_excel", null, constraints, null);

        if (resultDemonstrativos == null || resultExcel == null)
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();

        try {
            Map<String, Object> responseJson = new HashMap<>();
            // Re-instantiating ObjectMapper here is okay, but class-level one could also be used
            ObjectMapper localObjectMapper = new ObjectMapper();
            responseJson.put("demonstrativos", localObjectMapper.readTree(resultDemonstrativos));
            responseJson.put("demonstrativos_excel", localObjectMapper.readTree(resultExcel));
            return ResponseEntity.status(HttpStatus.OK).body(localObjectMapper.writeValueAsString(responseJson));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("{\"message\":\"Erro ao processar JSON\"}");
        }
    }

    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    @GetMapping(value = "/statement/file/{id}", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<Object> getStatementFile(@PathVariable(value = "id") int id) {
        // This method remains unchanged
        if (isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");

        String link = new FluigService().getFileDownloadURL(id);

        if (link == null)
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("{\"message\":\"Ocorreu um erro ao buscar arquivo.\"}");

        InputStream is = null;
        byte[] bytes = null;
        try {
            // Assuming PropertiesConfig and encoding logic are correct for your environment
            link = PropertiesConfig.getInstance().getProperty("DOMAIN") + "/volume/stream/"
                    + URLEncoder.encode(
                    link.split(PropertiesConfig.getInstance().getProperty("DOMAIN") + "/volume/stream/")[1],
                    StandardCharsets.UTF_8.name()); // Use .name() for older Java versions if needed
            URL url = new URL(link);
            is = url.openStream();
            bytes = IOUtils.toByteArray(is); // Requires Apache Commons IO
        } catch (IOException e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao ler bytes do arquivo. Erro ao ler stream.", e); // Log exception
            // Avoid printStackTrace() in production code
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("{\"message\":\"Ocorreu um erro ao buscar arquivo.\"}");
        } finally {
            // Use try-with-resources or ensure close in finally block
            if (is != null) {
                try {
                    is.close();
                } catch (IOException e) {
                    logger.error("[PORTAL ASSOCIADO] Erro ao fechar InputStream.", e);
                }
            }
        }
        return ResponseEntity.status(HttpStatus.OK).body(bytes);
    }

    @GetMapping(value = "/payments", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Object> getPayments(
            @RequestParam(value = "competenceInicioAdmin") String competenceInicioAdmin,
            @RequestParam(value = "competenceFimAdmin") String competenceFimAdmin,
            @RequestParam(value = "cpfCnpj", required = false) String cpfCnpjParam,
            @RequestParam(value = "ORG", required = false) String origem,
            @RequestParam(value = "name", required = false) String name) {
        // This method remains unchanged
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String nome = "";

        if (authentication == null || !authentication.isAuthenticated())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário não logado\"}");

        // Logic to determine cpfCnpj to use
        String actualCpfCnpj; // Variable to hold the final CPF/CNPJ
        if (name != null && !name.isEmpty()) {
             JsonObject holder = getHolder(name);
             actualCpfCnpj = holder.get("CPFCNPJ").getAsString();
             nome = holder.get("NOME").getAsString();
        } else if (cpfCnpjParam != null && !cpfCnpjParam.isEmpty()) {
             JsonObject holder = getHolder(cpfCnpjParam);
             actualCpfCnpj = holder.get("CPFCNPJ").getAsString();
             nome = holder.get("NOME").getAsString();
        } else {
            // Fallback to logged-in user's principal if no param provided
            Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            if (principal instanceof UserPrincipal) {
                 actualCpfCnpj = ((UserPrincipal) principal).getUsername(); // Assuming username is CPF/CNPJ
                 // Optionally fetch name if needed via UserData for logged-in user
                 UserData data = new ProtheusService().getUserData();
                 if(data != null) nome = data.getNOME();
            } else if (principal instanceof UserDetails) {
                 actualCpfCnpj = ((UserDetails) principal).getUsername();
                 UserData data = new ProtheusService().getUserData(); // May need adjustment based on UserDetails impl
                 if(data != null) nome = data.getNOME();
            } else {
                 actualCpfCnpj = principal.toString(); // Last resort
            }
             if (actualCpfCnpj == null || actualCpfCnpj.isEmpty() || actualCpfCnpj.equals("null")) {
                  logger.error("Não foi possível determinar o CPF/CNPJ para a consulta de pagamentos.");
                  return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"CPF/CNPJ do titular não encontrado.\"}");
            }
        }


        String paymentsResult = new ProtheusService().getPayments(actualCpfCnpj, competenceInicioAdmin, competenceFimAdmin, origem);
        String ecadResult = new ProtheusService().getECAD(actualCpfCnpj); // Still fetches ECAD here

        if (paymentsResult == null || ecadResult == null)
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();

        JsonObject combinedResult = new JsonObject();
        combinedResult.addProperty("payments", paymentsResult);
        combinedResult.addProperty("ecad", ecadResult);
        combinedResult.addProperty("nome", nome);
        combinedResult.addProperty("cpf", actualCpfCnpj); // Use the determined CPF/CNPJ

        logger.info("Resposta JSON do /payments: {}", combinedResult);

        return ResponseEntity.status(HttpStatus.OK).body(combinedResult.toString());
    }

    // --- Helper and Other Methods ---

    private JsonObject getHolder(String filter) {
        // This method remains unchanged
        String holders = new ProtheusService().getHolder(filter);
        // Consider adding null/error handling for ProtheusService call
        JsonArray jsonHolders = new Gson().fromJson(holders, JsonArray.class);
        // Add checks for empty array or invalid structure
        if (jsonHolders == null || jsonHolders.size() == 0) {
            // Handle case where holder is not found
            logger.warn("Nenhum titular encontrado para o filtro: {}", filter);
            // Returning an empty object might cause NullPointerException later, consider throwing exception or returning null carefully
            return new JsonObject(); // Or throw an exception
        }
        JsonObject holder = jsonHolders.get(0).getAsJsonObject();
        return holder;
    }

    private String createJsonError(String message) {
        // This method remains unchanged
        try {
            Map<String, String> errorMap = new HashMap<>();
            errorMap.put("message", message);
            return objectMapper.writeValueAsString(errorMap);
        } catch (JsonProcessingException e) {
            logger.error("Failed to create JSON error string", e);
            return "{\"message\":\"" + message.replace("\"", "\\\"") + "\"}";
        }
    }

    private boolean isAuthenticated() {
        // This method remains unchanged
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        // Corrected logic: return true if user is NOT authenticated (is anonymous or null)
        return authentication == null || authentication instanceof AnonymousAuthenticationToken || !authentication.isAuthenticated();
    }

    @GetMapping("/session-status")
    public ResponseEntity<?> checkAuthentication() {
        // This method remains unchanged
        Logger logger = LoggerFactory.getLogger(getClass());
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

            if (authentication != null && authentication.isAuthenticated() && !"anonymousUser".equals(authentication.getPrincipal())) {
                UserData data = new ProtheusService().getUserData();
                 if (data == null) { // Handle case where UserData might be null
                     logger.warn("UserData not found for authenticated user: {}", authentication.getName());
                     // Decide how to handle this - maybe return limited info or an error?
                      Map<String, Object> response = new HashMap<>();
                      response.put("authenticated", true);
                      response.put("username", authentication.getName());
                      return ResponseEntity.ok().body(response); // Example: return basic info
                 }

                Map<String, Object> response = new HashMap<>();
                response.put("authenticated", true);
                response.put("username", authentication.getName());
                response.put("nome", data.getNOME());
                response.put("email", data.getEMAIL());
                response.put("tipo", data.getTIPO());
                response.put("codigo", data.getCODIGO()); // This is assumed to be CPF/CNPJ now
                response.put("codigoEcad", data.getCODECAD()); // Still includes ECAD code

                return ResponseEntity.ok().body(response);
            }

            return ResponseEntity.status(401).body(Map.of("authenticated", false));
        } catch (Exception e) {
            StackTraceElement element = e.getStackTrace()[0];
            logger.error("Erro ao verificar autenticação na linha {}: {}", element.getLineNumber(), e.getMessage(), e);
            return ResponseEntity.status(500).body(Map.of(
                    "error", "Erro interno no servidor",
                    "message", e.getMessage(),
                    "line", element.getLineNumber()
            ));
        }
    }

    // Commented out methods remain unchanged...



    // @PostMapping(value = "/holder", produces = MediaType.APPLICATION_JSON_VALUE)
    // public ResponseEntity<Object> getHolder(@PathVariable(value = "name") String
    // name) {
    // Authentication authentication =
    // SecurityContextHolder.getContext().getAuthentication();

    // if (authentication == null || !authentication.isAuthenticated())
    // return
    // ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário
    // não logado\"}");
    // System.out.println("name: " + name);
    // String result = new ProtheusService().getHolder(name);
    // System.out.println("result: " + result);

    // if (result == null)
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();

    // return ResponseEntity.status(HttpStatus.OK).body(result);
    // }

    // @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    // @GetMapping(value = "/payments/{competence}", produces =
    // MediaType.APPLICATION_JSON_VALUE)
    // public ResponseEntity<Object> getPaymentsAdmin(@PathVariable(value =
    // "competence") String competence){
    // if(isAuthenticated())
    // return
    // ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("{\"message\":\"Usuário
    // não logado\"}");

    // String result = new ProtheusService().getPayments(competence);

    // if(result == null)
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();

    // return ResponseEntity.status(HttpStatus.OK).body(result);
    // }

}
