package com.fluig.sbacem.services;

import com.fluig.sbacem.config.*;
import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.exception.*;
import com.fluig.sbacem.model.*;
import com.fluig.sbacem.oauth1.*;
import com.google.gson.*;
import org.slf4j.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.util.*;

public class FluigService {
    private final Logger logger = LoggerFactory.getLogger(FluigService.class);

    public String createRecoveryRegistry(String cpfcnpj) {
        String email = new ProtheusService().getEmailFromCPFCNPJ(cpfcnpj);
        //Retorna como "ok" mesmo sem encontrar o e-mail válido para não dar uma resposta de que o CPF/CNPJ não existe
        if(email == null)
            return "ok";
        String uuid = UUID.randomUUID().toString();
        String cardId = PropertiesConfig.getInstance().getProperty("RECOVERY_CARD_ID");
        CardFieldList cardFieldList = new CardFieldList();
        cardFieldList.getValues().add(new CardField("email", email));
        cardFieldList.getValues().add(new CardField("cpfcnpj", cpfcnpj));
        cardFieldList.getValues().add(new CardField("uuid", uuid));
        Date date = new Date();
        date.setHours(date.getHours() + Integer.parseInt(PropertiesConfig.getInstance().getProperty("RECOVERY_EXPIRE")));
        cardFieldList.getValues().add(new CardField("criacao", String.valueOf(date.getTime())));
        String request = new Gson().toJson(cardFieldList);
        ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/ecm-forms/api/v2/cardindex/" +
                cardId + "/cards", request);
        if(responseMessage.getError() || responseMessage.getResult().contains("ECMCardIndexCreationException"))
            return "Erro ao requisitar redefinição de senha";
        if(!sendRecoveryPasswordEmail(uuid, email))
            return "Ocorreu um erro ao enviar o e-mail de recuperação de senha. Por favor, tente novamente mais tarde.";
        return "ok";
    }
    private boolean sendRecoveryPasswordEmail(String uuid, String email) {
        Map<String, String > params = new HashMap<String, String>();
        params.put("LINK", PropertiesConfig.getInstance().getProperty("DOMAIN") + "/associado/redefinir/" + uuid);
        return sendFluigMail(email, PropertiesConfig.getInstance().getProperty("DEFAULT_SENDER"), "Recuperação de senha", "recuperacao_senha", params);
    }

    public boolean isUUIDValid(String uuid) {
        boolean response = false;
        PasswordRecoveryList passwordRecoveryList;
        RequestMessage requestMessage = new RequestMessage("get", "?datasetId=fluig_recuperacao_senha&orderBy=id&searchField=uuid&searchValue=" + uuid, 1);
        try {
            ResponseMessage responseMessage = new OAuthClient().executeService(requestMessage);
            if(!responseMessage.getError()) {
                passwordRecoveryList = new Gson().fromJson(responseMessage.getResult(), PasswordRecoveryList.class);

                if(passwordRecoveryList.getContent().size() > 0) {
                    long datetime = Long.parseLong(passwordRecoveryList.getContent().get(passwordRecoveryList.getContent().size() - 1).getCriacao());
                    Date date = new Date();
                    response = date.getTime() <= datetime;
                }
            }
        } catch(NoEndpointFound e) {
            e.printStackTrace();
        }
        return response;
    }

    public String redefineForgottenPassword(String uuid, String password) {
        String result = "ok";
        PasswordRecovery passwordRecovery = getPasswordRecoveryData(uuid);
        if(passwordRecovery == null) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao redefinir a senha. Erro ao recuperar dados do uuid no fluig.");
            return "Erro ao redefinir senha. Tente novamente mais tarde.";
        }

        ProtheusService protheusService = new ProtheusService();
        if(!protheusService.changeForgottenPassword(password, passwordRecovery.getCpfcnpj())) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao redefinir a senha. Erro ao alterar a senha no Protheus.");
            return "Erro ao redefinir senha. Tente novamente mais tarde.";
        }
        deleteRecoveryCard(passwordRecovery.getDocumentid());
        return result;
    }

    private PasswordRecovery getPasswordRecoveryData(String uuid) {
        PasswordRecovery response = null;
        PasswordRecoveryList passwordRecoveryList;
        RequestMessage requestMessage = new RequestMessage("get", "?datasetId=fluig_recuperacao_senha&orderBy=id&searchField=uuid&searchValue=" + uuid, 1);
        try {
            ResponseMessage responseMessage = new OAuthClient().executeService(requestMessage);
            if(!responseMessage.getError()) {
                passwordRecoveryList = new Gson().fromJson(responseMessage.getResult(), PasswordRecoveryList.class);

                if(passwordRecoveryList.getContent().size() > 0) {
                    response = passwordRecoveryList.getContent().get(0);
                }
            }
        } catch(NoEndpointFound e) {
            e.printStackTrace();
        }
        return response;
    }

    private void deleteRecoveryCard(int documentid) {
        String cardId = PropertiesConfig.getInstance().getProperty("RECOVERY_CARD_ID");
        new OAuthClient().executeSimpleService("delete", "/ecm-forms/api/v2/cardindex/" +
                cardId + "/cards/" + documentid, null);
    }

    public boolean sendFluigMail(String to, String from, String subject, String template, Map<String, String> params) {
        Map<String, String > paramMap = new HashMap<>();
        paramMap.put("to", to);
        paramMap.put("from", from);
        paramMap.put("subject", subject);
        paramMap.put("templateId", template);
        paramMap.put("dialectId", "pt_BR");
        String json = new Gson().toJson(paramMap);
        json = json.substring(0, json.length() -1);
        json += ",\"param\":" + (new Gson().toJson(params) + "}");
        ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/api/public/alert/customEmailSender", json);
        return responseMessage != null && !responseMessage.getError() && responseMessage.getCode() == 200;
    }

    public String getDatasetCollectionRegistry(String datasetId) {
        Dataset dataset = new Dataset();
        dataset.setName(datasetId);
        dataset.setOrder(null);
        dataset.setConstraints(null);
        dataset.setFields(null);
        logger.info(dataset.toString());
        String request = new Gson().toJson(dataset);
        logger.info(request);
        ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/api/public/ecm/dataset/datasets"
                , request);

        if(responseMessage.getError() || responseMessage.getResult().contains("error"))
            return "Erro ao requisitar redefinição de senha";

        JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
        JsonElement content = convertedObject.get("content");
        logger.info("content: "+content);
        JsonObject convertedObject2 = new Gson().fromJson(content, JsonObject.class);
        JsonElement content2 = convertedObject2.get("values");
        logger.info("content2: "+content2);
        return new Gson().toJson(content2);
    }

    public String getDatasetCollectionRegistry(String datasetId, String[] fields, List<Constraints> constraints, String[] order) {
        Dataset dataset = new Dataset();
        dataset.setName(datasetId);
        dataset.setOrder(order);
        dataset.setConstraints(constraints);
        dataset.setFields(fields);
        String request = new Gson().toJson(dataset);
        logger.info(request);
        ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/api/public/ecm/dataset/datasets", request);

        if(responseMessage.getError() || responseMessage.getResult().contains("error"))
            return "Ao consultar dataset.";

        JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
        JsonElement content = convertedObject.get("content");
        JsonObject convertedContent = new Gson().fromJson(content, JsonObject.class);
        JsonElement values = convertedContent.get("values");
        return new Gson().toJson(values);
    }

    public String listaFonogramas () {
        Fonograma fonograma = new Fonograma();
        fonograma.setGENERO("Rock");
        fonograma.setSTATUS("Pendente");
        fonograma.setTITULO("Meu Amor");
        fonograma.setIDFONO("1");
        fonograma.setCODIGOECAD("123");
        FonogramasDTO fonogramas = new FonogramasDTO();
        List<Fonograma> listaFonogramas = new ArrayList<>();
        listaFonogramas.add(fonograma);
        fonogramas.setFonogramas(listaFonogramas);

        return new Gson().toJson(fonogramas);
    }

    public String listaObras () {
/*        Obra obra = new Obra();
        obra.setGenero("Rock");
        obra.setStatus("Pendente");
        obra.setTitulo("Meu Amor");
        //obra.setIDOBRA("1");
        obra.setCodigoECAD("123");
        obra.setIdPasta("15961");

        Participante participante = new Participante();
        participante.setCodigo("2");
        participante.setNome("Marcelo");

        List<Participante> listaParticipantes = new ArrayList<>();
        listaParticipantes.add(participante);

        obra.setParticipantes(listaParticipantes);

        ObrasDTO obras = new ObrasDTO();
        List<Obra> listaObras = new ArrayList<>();
        listaObras.add(obra);
        obras.setObra(listaObras);
        return new Gson().toJson(obras);*/
        return "";
    }

    public String recuperaDadosObra(String idObra){

/*        Obra obra = new Obra();
        obra.setGenero("Rock");
        obra.setStatus("Pendente");
        obra.setTitulo("Meu Amor");
        //obra.setIDOBRA("1");
        obra.setCodigoECAD("123");
        obra.setNacional("false");
        obra.setInstrumental("true");
        obra.setObservacao("teste obs");
        obra.setLetra("teste letra");

        obra.setIdioma("PORTUGUÊS");
        obra.setIdIdioma("PT");
        obra.setTerritorio("BRASIL");
        obra.setIdTerritorio("BR");
        obra.setGenero("ROCK");
        obra.setIdGenero("2");
        obra.setDuracaoArquivo("00:05:00");

        obra.setIdPasta("107883");

        Participante participante = new Participante();
        participante.setCodigo("2");
        participante.setNome("Marcelo");
        participante.setCpfCnpj("119.015.067-03");
        participante.setPercentual(100.00F);
        participante.setTipoSbacem("T");
        participante.setTipoPessoa("F");
        participante.setPseudonimo("TESTE");
        participante.setCodigoECAD("1234");
        participante.setCategAut("Autor");
        participante.setCdCateg("A");
        participante.setCdCategAut("A");
        participante.setLink("001");

        List<Participante> listaParticipantes = new ArrayList<>();
        listaParticipantes.add(participante);
        obra.setParticipantes(listaParticipantes);

        //ProtheusService protheusService = new ProtheusService();
        //protheusService.getWorkUserFilter(idObra);

        return new Gson().toJson(obra);*/
        return "";
    }
//continuar
    public String recuperaDadosFonograma(String idFonograma){

/*        Fonograma fonograma = new Fonograma();

        fonograma.setIdFono("1");
        fonograma.setCodigoECAD("00001");
        fonograma.setIsrc("BR");
        fonograma.setProxSequencial("001");
        fonograma.setAgregador("001");
        fonograma.setObservacao("teste obs");
        fonograma.setIdObra("1");
        fonograma.setDescricaoObra("Meu Amor");
        fonograma.setNacional("true");
        fonograma.setPubliSimultanea("true");
        fonograma.setInstrumental("true");
        fonograma.setIdTerritorio("BR");
        fonograma.setTerritorio("BRASIL");
        fonograma.setPublicacao("teste");
        fonograma.setIdGenero("2");
        fonograma.setGenero("ROCK");
        fonograma.setDuracao("00:05:00");
        fonograma.setIdTipoMidia("2");
        fonograma.setTipoMidia("DVD");
        fonograma.setIdClassificacao("544");
        fonograma.setClassificacao("TRILHA");
        fonograma.setPacote("KILLER ANIMATION");
        fonograma.setIdCodigoPacote("110");
        fonograma.setArranjo("VINHETA");
        fonograma.setIdArranjo("2");
        fonograma.setDescComplArranjo("teste");
        fonograma.setDtGravacaoOriginal("09/05/2023");
        fonograma.setDtEmissao("09/05/2023");
        fonograma.setDtLancamento("09/05/2023");
        fonograma.setIdPasta("107915");

        Participante participante = new Participante();
        participante.setCodigo("2");
        participante.setCodigoECAD("12345");
        participante.setNome("Marcelo");
        participante.setPseudonimo("Marcelo 2");
        participante.setCpfCnpj("119.015.067-03");
        participante.setPercentual(25.00F);
        participante.setTipoSbacem("T");
        participante.setTipoPessoa("F");
        participante.setCategAut("MÚSICO EXECUTANTE");
        participante.setCdCategAut("MA");
        participante.setCdCateg("MA");
        participante.setInstrumento("GUITARRA SOLO");
        participante.setCodInstrumento("46");

        Participante participante2 = new Participante();
        participante2.setCodigo("2");
        participante2.setCodigoECAD("12345");
        participante2.setNome("Marcelo 3");
        participante2.setPseudonimo("Marcelo 3");
        participante2.setCpfCnpj("119.015.067-03");
        participante2.setPercentual(25.00F);
        participante2.setTipoSbacem("T");
        participante2.setTipoPessoa("F");
        participante2.setCategAut("MÚSICO EXECUTANTE");
        participante2.setCdCategAut("MA");
        participante2.setCdCateg("MA");
        participante2.setInstrumento("GUITARRA SOLO");
        participante2.setCodInstrumento("46");

        List<Participante> listaParticipantes = new ArrayList<>();
        listaParticipantes.add(participante);
        listaParticipantes.add(participante2);

        fonograma.setParticipantes(listaParticipantes);

        fonograma.setNomeColetivo("Grupinho");
        fonograma.setCdTipoColetivo("1");
        fonograma.setTipoColetivo("GRUPO");
        fonograma.setColetivoNacional("true");

        Participante participanteColetivo = new Participante();
        participanteColetivo.setCodigo("2");
        participanteColetivo.setCodigoECAD("12345");
        participanteColetivo.setNome("Marcelo");
        participanteColetivo.setPseudonimo("Marcelo 2");
        participanteColetivo.setCpfCnpj("119.015.067-03");
        participanteColetivo.setPercentual(25.00F);
        participanteColetivo.setTipoSbacem("T");
        participanteColetivo.setTipoPessoa("F");

        List<Participante> listaParticipantesColetivo = new ArrayList<>();
        listaParticipantesColetivo.add(participanteColetivo);

        fonograma.setParticipantesColetivo(listaParticipantesColetivo);

        return new Gson().toJson(fonograma);*/
        return "";
    }

    public String salvaArquivoGED(MultipartFile[] arquivosObraFonograma, String pastaRaiz) throws IOException {

        DocumentFolderGED documentFolderGED = new DocumentFolderGED();

                Arrays.asList(arquivosObraFonograma).stream().forEach(arquivo -> {

                    try {
                        ResponseMessage responseMessage = new OAuthClient().doStream(arquivo.getBytes(), arquivo.getOriginalFilename());
                        String idArquivo = criaDocumentoGED(pastaRaiz, arquivo.getOriginalFilename());

                        documentFolderGED.setIdDocument(idArquivo);
                        documentFolderGED.setIdFolder(pastaRaiz);
                    } catch (IOException e) {
                        logger.error("[PORTAL ASSOCIADO] Erro ao salvar documento no GED..."+e.getMessage());
                    }

                });

        return new Gson().toJson(documentFolderGED);
    }

    public String criaObra(Obra obra) throws IOException {

        try {

            logger.info("[PORTAL ASSOCIADO] json de obra: "+new Gson().toJson(obra));

            String retornoCrudWork = new ProtheusService().crudWork(new Gson().toJson(obra));
            JsonObject retorno = new Gson().fromJson(retornoCrudWork, JsonObject.class);

            if(retorno.has("STATUS") && retorno.get("STATUS").getAsString().equals("OK")){

                String retornoGeraTermo = geraTermoUso(obra.getPASTA(), obra.getNOMETITULAR(), obra.getCPFCNPJTITULAR(),
                        obra.getCODIGOECADTITULAR(), obra.getTITULO(), obra.getGENERO(), obra.getPARTICIPANTES(),
                        PropertiesConfig.getInstance().getProperty("COD_TEMPLATE_EMAIL_WORK"),
                        PropertiesConfig.getInstance().getProperty("TEMPLATE_FILE_WORK"),
                        PropertiesConfig.getInstance().getProperty("NAME_ARQUIVO_GED_WORK"));

                if(!retornoGeraTermo.equals("NOK")){
                    logger.info("[PORTAL ASSOCIADO] retorno termo..."+retornoGeraTermo);
                    String retornoEnvioTermo = envioTermoEmail(obra.getNOMETITULAR(), obra.getEMAILTITULAR(),
                            PropertiesConfig.getInstance().getProperty("SUBJECT_WORK"), retornoGeraTermo);

                    if(!retornoEnvioTermo.equals("NOK") ){
                        return "OK";
                    }else{
                        logger.error("[PORTAL ASSOCIADO] Erro ao enviar termo..."+retornoEnvioTermo);
                        return "NOK";
                    }
                }else{
                    logger.error("[PORTAL ASSOCIADO] Erro ao gerar termo..."+retornoGeraTermo);
                    return "NOK";
                }

            }else{
                logger.error("[PORTAL ASSOCIADO] Erro ao criar Obra..."+retornoCrudWork);
                return "NOK";
            }

        }catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao criar obra..."+e.getMessage());
            return "NOK";
        }
    }

    public String editaObra(Obra obra) throws IOException {

        try {

            String retornoCrudWork = new ProtheusService().crudWork(new Gson().toJson(obra));
            JsonObject retorno = new Gson().fromJson(retornoCrudWork, JsonObject.class);

            if(retorno.has("STATUS") && retorno.get("STATUS").getAsString().equals("OK")){
                return "OK";
            }else{
                return "NOK";
            }

        }catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao editar obra..."+e.getMessage());
            return "NOK";
        }

    }

    public String editaFonograma(Fonograma fonograma) throws IOException {

        return "OK";
    }

    public String criaFonograma(Fonograma fonogramas) throws IOException {

        try {

            logger.info("[PORTAL ASSOCIADO] json de fonogramas: "+new Gson().toJson(fonogramas));

            String retornoCrudFonograma = new ProtheusService().crudPHONOGRAM(new Gson().toJson(fonogramas));
            JsonObject retorno = new Gson().fromJson(retornoCrudFonograma, JsonObject.class);

            if(retorno.get("STATUS").getAsString().equals("OK")){

                String retornoGeraTermo = geraTermoUso(fonogramas.getIDPASTA(), fonogramas.getNOMETITULAR(),
                        fonogramas.getCPFCNPJTITULAR(), fonogramas.getCODIGOECADTITULAR(), fonogramas.getTITULO(), fonogramas.getGENERO(),
                        fonogramas.getPARTICIPANTES(),
                        PropertiesConfig.getInstance().getProperty("COD_TEMPLATE_EMAIL_PHONOGRAM"),
                        PropertiesConfig.getInstance().getProperty("TEMPLATE_FILE_PHONOGRAM"),
                        PropertiesConfig.getInstance().getProperty("NAME_ARQUIVO_GED_PHONOGRAM"));

                if (!retornoGeraTermo.equals("NOK")) {
                    logger.info("[PORTAL ASSOCIADO] retorno termo..."+retornoGeraTermo);
                    String retornoEnvioTermo = envioTermoEmail(fonogramas.getNOMETITULAR(), fonogramas.getEMAILTITULAR(),
                            PropertiesConfig.getInstance().getProperty("SUBJECT_PHONOGRAM"), retornoGeraTermo);

                    return retornoEnvioTermo.equals("NOK") ? "NOK" : "OK";
                } else {
                    return "NOK";
                }
            } else {
                logger.error("[PORTAL ASSOCIADO] Erro ao criar Fonograma..." + retornoCrudFonograma);
                return "NOK";
            }
        } catch (Exception e) {
            logger.info("[PORTAL ASSOCIADO] erro ao criar Fonograma..." + e.getMessage());
            return "NOK";
        }
    }


    public String envioTermoEmail(String nomeTitular, String emailTitular, String assunto, String idArquivoTermo){
        logger.info("[PORTAL ASSOCIADO] envioTermoEmail");
        logger.info("[PORTAL ASSOCIADO] idArquivoTermo..."+idArquivoTermo);

        String datasetId = "ds_envioTermoPorEmail";
        List<Constraints> constraints = new ArrayList<>();

        Constraints constraint1 = new Constraints("NOME_TITULAR", nomeTitular, null, 0, false);
        Constraints constraint2 = new Constraints("EMAIL_TITULAR", emailTitular, null, 0, false);
        Constraints constraint3 = new Constraints("ASSUNTO", assunto, null, 0, false);
        Constraints constraint4 = new Constraints("ID_DOCUMENTO", idArquivoTermo, null, 0, false);

        constraints.add(constraint1);
        constraints.add(constraint2);
        constraints.add(constraint3);
        constraints.add(constraint4);

        try {
            Dataset dataset = new Dataset();
            dataset.setName(datasetId);
            dataset.setOrder(null);
            dataset.setConstraints(constraints);
            dataset.setFields(null);
            String request = new Gson().toJson(dataset);
            logger.info(request);
            ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/api/public/ecm/dataset/datasets", request);

            if(responseMessage.getError() || responseMessage.getResult().contains("error"))
                return "Ao consultar dataset.";

            JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
            JsonElement content = convertedObject.get("content");
            JsonObject convertedContent = new Gson().fromJson(content, JsonObject.class);
            JsonElement values = convertedContent.get("values");
            EnvioTermo[] convertedValue = new Gson().fromJson(values, EnvioTermo[].class);
            logger.info("[PORTAL ASSOCIADO] retorno envio por e-mail do termo..."+convertedValue[0].getSTATUS());
            return convertedValue[0].getSTATUS();
        }catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao enviar termo por e-mail..."+e.getMessage());
            return "NOK";
        }

    }

    public String geraTermoUso(String urlPasta, String nomeTitular, String cpfCNPJTitular, String codigoECADTitular, String titulo, String genero,
                               List<Participante> participantes, String templateCodigo, String templateArquivo, String nomeArquivoGED) throws IOException {
        logger.info("[PORTAL ASSOCIADO] gerando termo...");
        String datasetId;
        List<Constraints> constraints = new ArrayList<>();


        Constraints constraint1 = new Constraints("TEMPLATE_CODIGO", templateCodigo, null, 0, false);
        Constraints constraint2 = new Constraints("TEMPLATE_ARQUIVO", templateArquivo, null, 0, false);
        Constraints constraint3 = new Constraints("PASTA_GED", urlPasta, null, 0, false);
        Constraints constraint4 = new Constraints("NOME_ARQUIVO_GED", nomeArquivoGED, null, 0, false);

        Constraints constraint5 = new Constraints("NOME_TITULAR", nomeTitular, null, 0, false);
        Constraints constraint6 = new Constraints("CPF_TITULAR", cpfCNPJTitular, null, 0, false);
        Constraints constraint7 = new Constraints("CODIGO_ECAD", codigoECADTitular, null, 0, false);
        Constraints constraint8 = new Constraints("TITULO_OBRA", titulo, null, 0, false);
        Constraints constraint9 = new Constraints("GENERO_OBRA", genero, null, 0, false);

        Constraints constraint10 = new Constraints("PARTICIPANTES", new Gson().toJson(participantes), null, 0, false);

        constraints.add(constraint1);
        constraints.add(constraint2);
        constraints.add(constraint3);
        constraints.add(constraint4);
        constraints.add(constraint5);
        constraints.add(constraint6);
        constraints.add(constraint7);
        constraints.add(constraint8);
        constraints.add(constraint9);
        constraints.add(constraint10);

        datasetId = "gerarPDFTermo";

        try {
            Dataset dataset = new Dataset();
            dataset.setName(datasetId);
            dataset.setOrder(null);
            dataset.setConstraints(constraints);
            dataset.setFields(null);
            String request = new Gson().toJson(dataset);
            logger.info(request);
            ResponseMessage responseMessage = new OAuthClient().executeSimpleService("post", "/api/public/ecm/dataset/datasets", request);

            if(responseMessage.getError() || responseMessage.getResult().contains("error"))
                return "Ao consultar dataset.";

            JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
            JsonElement content = convertedObject.get("content");
            JsonObject convertedContent = new Gson().fromJson(content, JsonObject.class);
            JsonElement values = convertedContent.get("values");
            TermoDocumentGED[] convertedValue = new Gson().fromJson(values, TermoDocumentGED[].class);
            logger.info("[PORTAL ASSOCIADO] retorno geração do termo..."+convertedValue[0].getDocumentId());
            return convertedValue[0].getDocumentId();
        }catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao gerar termo..."+e.getMessage());
            return "NOK";
        }

    }

    public String criaDocumentoGED(String idPasta, String nomeArquivo){
        try {
            CreateDocument createDocument = new CreateDocument();
            createDocument.setDescription(nomeArquivo);
            createDocument.setParentId(idPasta);

            Attachments anexos = new Attachments();
            anexos.setFileName(nomeArquivo);
            List<Attachments> listaAnexos = new ArrayList<>();
            listaAnexos.add(anexos);
            createDocument.setAttachments(listaAnexos);

            String request = new Gson().toJson(createDocument);

            ResponseMessage responseMessage = new OAuthClient().
                    executeSimpleService("post", "/api/public/ecm/document/createDocument"
                            , request);

            JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
            JsonElement content = convertedObject.get("content");
            String retorno = new Gson().toJson(content);

            JsonObject convertedObject2 = new Gson().fromJson(retorno, JsonObject.class);
            String idDocumento = String.valueOf(convertedObject2.get("id"));

            if(responseMessage.getError())
                return "NOK";

            return idDocumento;

        } catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao salvar documento no GED..."+e.getMessage());
            return "NOK";
        }

    }

    public String criaPastaGED(String titulo, String pastaRaiz){
        try {
            CreateFolder createFolder = new CreateFolder();
            createFolder.setDescription(titulo);
            createFolder.setParentId(pastaRaiz);

            String request = new Gson().toJson(createFolder);

            ResponseMessage responseMessage = new OAuthClient().
                    executeSimpleService("post", "/api/public/ecm/document/createFolder"
                            , request);

            JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
            JsonElement content = convertedObject.get("content");
            String retorno = new Gson().toJson(content);

            JsonObject convertedObject2 = new Gson().fromJson(retorno, JsonObject.class);
            String idPasta = String.valueOf(convertedObject2.get("id"));

            if (responseMessage.getError())
                return "NOK";

            return idPasta;

        }catch(Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao criar pasta no GED..."+e.getMessage());
            return "NOK";
        }
    }

    public String getFileDownloadURL(int documentId) {
        String url = null;
        ResponseMessage responseMessage = new OAuthClient().executeSimpleService("get", "/api/public/2.0/documents/getDownloadURL/" + documentId
                , null);
        if(responseMessage != null && !responseMessage.getError()){
            JsonObject convertedObject = new Gson().fromJson(responseMessage.getResult(), JsonObject.class);
            JsonElement content = convertedObject.get("content");
            url = new Gson().toJson(content);
        }
        return url;
    }

    public String listaObrasPorTitular (String idTitular) {
/*        Obra obra = new Obra();
        obra.setGenero("Rock");
        obra.setStatus("Aprovado");
        obra.setTitulo("Meu Amor");
        //obra.setIDOBRA("1");
        obra.setCodigoECAD("123");
        obra.setIdPasta("107883");
        ObrasDTO obras = new ObrasDTO();
        List<Obra> listaObras = new ArrayList<>();
        listaObras.add(obra);
        obras.setObra(listaObras);

        //ProtheusService protheusService = new ProtheusService();
        //return protheusService.getWorkUser(idTitular);

        return new Gson().toJson(obras);*/
        return "";
    }

    public String listaTitulares(){

        Titular titular = new Titular();

        titular.setNome("Marcelo");
        titular.setCpfCnpj("119.015.067-03");
        titular.setPseudonimo("Furi");
        titular.setCodigo("0607320000");
        titular.setCodCategoria("A");
        titular.setCategoria("AUTOR");
        titular.setCodSubCategoria("AD");
        titular.setSubcategoria("AUTOR ADAPTADOR");
        titular.setCodEcad("01");

        TitularDTO titulares = new TitularDTO();
        List<Titular> listaTitulares = new ArrayList<Titular>();

        listaTitulares.add(titular);

        titulares.setTitulares(listaTitulares);

        return new Gson().toJson(titulares);
    }

}