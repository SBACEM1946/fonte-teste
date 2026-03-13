package com.fluig.sbacem.controllers;

import com.fluig.sbacem.config.PropertiesConfig;
import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.model.RequestTitular;
import com.fluig.sbacem.model.ResponseMessage;
import com.fluig.sbacem.model.UserPrincipal;
import com.fluig.sbacem.services.FluigService;
import com.fluig.sbacem.services.ProtheusService;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;

import org.springframework.util.StringUtils;

import com.itextpdf.text.Document;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.pdf.PdfWriter;
import org.jsoup.Jsoup;
import java.io.ByteArrayOutputStream;
import java.io.StringReader;

@RestController
@RequestMapping(value = "/obras")
public class ObraController {

    private final Logger logger = LoggerFactory.getLogger(ObraController.class);
    private final FluigService fluigService = new FluigService();
    private final ProtheusService protheusService = new ProtheusService();

    @RequestMapping("/listaObrasPorTitular/{idTitular}")
    String listaObrasPorTitular(@PathVariable String idTitular) {
        try {
            logger.info("[PORTAL ASSOCIADO] listaObrasPorTitular...");
            UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
            // Alterar para id do usuário
            //return fluigService.listaObrasPorTitular(userDetails.getName());
            return protheusService.getWorkUser(idTitular);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao recuperar a lista de obra por titular..."+e.getMessage());
            return "NOK";
        }
    }

    @PostMapping("/listaObras")
    String listaObras(@RequestBody RequestTitular texto) {
        try {
            logger.info("[PORTAL ASSOCIADOS] listaObras..."+texto);
            //return fluigService.listaObras();
            String retornoObras = protheusService.getWork(texto);
            logger.info("[PORTAL ASSOCIADOS] retornoObras..."+retornoObras);
            return retornoObras;
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao recuperar a lista de obras..."+e.getMessage());
            return "NOK";
        }
    }

    @PostMapping("/addObra")
    ResponseEntity<Object> criaObra(@RequestBody Obra obra) throws IOException {
        logger.info("[PORTAL ASSOCIADO] criando a obra..."+ obra.getOPER());

        try {
            String retorno = fluigService.criaObra(obra);

            if(retorno=="OK"){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao salvar a obra.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao salvar a obra..."+e.getMessage());
           return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao salvar a obra.\"}");
        }

    }

    @PostMapping("/editObra")
    ResponseEntity<Object> editaObra(@RequestBody Obra obra) throws IOException {
        logger.info("[PORTAL ASSOCIADO] editando a obra...");

        try {
            String retorno = fluigService.editaObra(obra);

            if(retorno=="OK"){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar a obra.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao salvar a obra..."+e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar a obra.\"}");
        }

    }

    @PostMapping("/excluiObra")
    ResponseEntity<Object> excluiObra(@RequestBody Obra obra) {
        logger.info("### excluiObra...");
        try {
            logger.info("### json Obra..."+new Gson().toJson(obra));
            String retornoCrudWork = new ProtheusService().crudWork(new Gson().toJson(obra));
            JsonObject retorno = new Gson().fromJson(retornoCrudWork, JsonObject.class);

            if(retorno.has("STATUS") && retorno.get("STATUS").getAsString().equals("OK")){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                logger.error("[PORTAL ASSOCIADO] Erro ao excluir Obra..."+retorno.get("MSG").getAsString());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar a obra.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao excluir Obra..."+e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar a obra.\"}");
        }

    }

    @RequestMapping("/recuperaDadosObra/{idObra}")
    String recuperaDadosObra(@PathVariable String idObra) {
        try {
            //return fluigService.recuperaDadosObra(idObra);
            return protheusService.getWorkUserFilter(idObra);
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    @PostMapping("/listaTitulares")
    String listaTitulares(@RequestBody RequestTitular filtro) {
        try {
            return protheusService.getFilterHolder(filtro.getFiltro());

        } catch (Exception e) {
            return e.getMessage();
        }
    }

    @PostMapping("/recuperaDadosTitular")
    String recuperaDadosTitular(@RequestBody Titular titular) {
        try {

            if(titular.getCodigo().equals("")){
                logger.info("Sem código");
                UserData user = protheusService.getUserData();
                return new Gson().toJson(user);
            }else{
                logger.info("Com código");
                return protheusService.getHolderData(titular.getCodigo());
            }

        } catch (Exception e) {
            return e.getMessage();
        }
    }

/*    @PostMapping("/recuperaDadosTitular")
    String recuperaDadosTitular(@RequestBody Titular titular) {

        try {
            String retorno = "";
            if (titular.getCodigo().isEmpty()) {
                logger.info("estou no if");
                //UserData user = protheusService.getUserData();
                //retorno = new Gson().toJson(user);
                String json = "{\"CODIGO\":\"0607320000\",\"NOME\":\"Marcelo\",\"CPFCNPJ\":\"119.015.067-03\",\"PSEUDONIMO\":\"Furi\",\"CODCATEGORIA\":\"A\",\"CATEGORIA\":\"AUTOR\",\"CODSUBCATEGORIA\":\"AD\",\"SUBCATEGORIA\":\"AUTOR ADAPTADOR\",\"CODECAD\":\"01\"}";
                retorno = json;
            } else {
                retorno =  protheusService.getHolderData(titular.getCodigo());
            }

            if(retorno.isEmpty()){
                ResponseMessage errorInfo = new ResponseMessage(true, "Ocorreu um erro ao tentar recuperar os dados do titular: ", 400);
                return new Gson().toJson(errorInfo);
            }else{
                return  retorno;
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu ao tentar recuperar os dados do titular..."+e.getMessage());
            ResponseMessage errorInfo = new ResponseMessage(true, "Ocorreu um erro tentar recuperar os dados do titular: "+e.getMessage(), 400);
            return new Gson().toJson(errorInfo);
        }
    }*/

  /*  @PostMapping(value = "/salvaArquivo", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    String salvaArquivoGED(@ModelAttribute ArquivoObraFonograma arquivoObraFonograma, @RequestParam("nomeObraFonograma") String nomeObraFonograma, @RequestParam("idPastaGED") String idPastaGED) throws IOException {
        logger.info("[PORTAL ASSOCIADO] salvando arquivo no GED...");
        try {
            logger.info("[PORTAL ASSOCIADO] idPastaGED..."+ idPastaGED);
            String idPasta = "";
            if(idPastaGED.equals("0")){
                logger.info("vou criar a pasta");
                idPasta = fluigService.criaPastaGED(nomeObraFonograma, PropertiesConfig.getInstance().getProperty("FOLDER_WORK_ID"));
            }else{
                idPasta = idPastaGED;
            }

            return fluigService.salvaArquivoGED(arquivoObraFonograma.getUploadArquivo(), idPasta);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao salvar arquivo no GED..."+e.getMessage());

            ResponseMessage errorInfo = new ResponseMessage(true, "erro ao salvar arquivo no GEDr: "+e.getMessage(), 400);
            return new Gson().toJson(errorInfo);
        }

    }*/

    @PostMapping(value = "/salvaArquivo", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    String salvaArquivoGED(@ModelAttribute ArquivoObraFonograma arquivoObraFonograma, @RequestParam("nomeObraFonograma") String nomeObraFonograma, @RequestParam("idPastaGED") String idPastaGED) {
        logger.info("[PORTAL ASSOCIADO] salvando arquivo no GED...");

        try {
            logger.info("[PORTAL ASSOCIADO] idPastaGED..." + idPastaGED);
            String idPasta = idPastaGED.equals("0") ? fluigService.criaPastaGED(nomeObraFonograma, PropertiesConfig.getInstance().getProperty("FOLDER_WORK_ID")) : idPastaGED;
            return fluigService.salvaArquivoGED(arquivoObraFonograma.getUploadArquivo(), idPasta);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao salvar arquivo no GED..." + e.getMessage());
            ResponseMessage errorInfo = new ResponseMessage(true, "Ocorreu um erro ao salvar arquivo no GED: " + e.getMessage(), 400);
            return new Gson().toJson(errorInfo);
        }
    }


    @PostMapping(value = "/uploadTermosUso", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    String uploadTermosUso(@ModelAttribute TermoUsoObra termoUsoObra, @RequestParam("idFolder") String idFolder) throws IOException {
        logger.info("[PORTAL ASSOCIADO] salvando arquivo no GED...");
        try {
            logger.info("[PORTAL ASSOCIADO] uploadTermosUso..."+ termoUsoObra.getUploadTermo());
            return fluigService.salvaArquivoGED(termoUsoObra.getUploadTermo(), idFolder);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao salvar termo de uso no GED..."+e.getMessage());
            return e.getMessage();
        }

    }

    @PostMapping("/generate-pdf")
    public ResponseEntity<byte[]> generatePDF(@RequestBody String htmlContent) {
        if (StringUtils.isEmpty(htmlContent)) {
            return ResponseEntity.badRequest().body(null);
        }

        try {
            Document document = new Document(PageSize.A4);
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter.getInstance(document, baos);
            document.open();

            org.jsoup.nodes.Document doc = Jsoup.parse(htmlContent);
            String parsedHtml = doc.html();

            com.itextpdf.text.html.simpleparser.HTMLWorker htmlWorker = new com.itextpdf.text.html.simpleparser.HTMLWorker(document);
            htmlWorker.parse(new StringReader(parsedHtml));

            document.close();

            byte[] pdfBytes = baos.toByteArray();

            // Define o cabeçalho da resposta
            return ResponseEntity.ok()
                    .header("Content-Disposition", "attachment; filename=generated-pdf.pdf")
                    .body(pdfBytes);
        } catch (Exception e) {
            e.printStackTrace(); // Isso imprime o rastreamento da exceção atual para o console
            System.out.println("Error Message: " + e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }

}
