package com.fluig.sbacem.controllers;

import com.fluig.sbacem.config.PropertiesConfig;
import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.model.RequestTitular;
import com.fluig.sbacem.services.FluigService;
import com.fluig.sbacem.services.ProtheusService;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;

@RestController
@RequestMapping(value = "/fonogramas")
public class FonogramaController {

    private final Logger logger = LoggerFactory.getLogger(FonogramaController.class);
    private final FluigService fluigService = new FluigService();
    private final ProtheusService protheusService = new ProtheusService();
    @PostMapping("/listaFonogramas")
    String listaFonogramas(@RequestBody RequestTitular texto) {
        try {
            return fluigService.listaFonogramas();
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    @PostMapping(value = "/salvaArquivo", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    String salvaArquivoGED(@ModelAttribute ArquivoObraFonograma arquivoObraFonograma, @RequestParam("nomeObraFonograma") String nomeObraFonograma) throws IOException {
        logger.info("[PORTAL ASSOCIADO] salvando arquivo no GED...");
        try {
            logger.info("[PORTAL ASSOCIADO] uploadArquivo..."+ arquivoObraFonograma.getUploadArquivo());
            String idPasta = fluigService.criaPastaGED(nomeObraFonograma, PropertiesConfig.getInstance().getProperty("FOLDER_PHONOGRAM_ID"));
            return fluigService.salvaArquivoGED(arquivoObraFonograma.getUploadArquivo(), idPasta);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao salvar arquivo on GED..."+e.getMessage());
            return e.getMessage();
        }

    }

    @PostMapping("/addFonograma")
    ResponseEntity<String> criaFonograma(@RequestBody Fonograma fonogramas) {
        logger.info("[PORTAL ASSOCIADO] criando o fonograma...");
        logger.info(fonogramas.getPARTICIPANTES().get(0).getNOMPART());
        try {

            if(fonogramas.getIDOBRA() == null ||
                    fonogramas.getIDOBRA().isEmpty()){
                logger.info("[PORTAL ASSOCIADO] obra não informada");
                String idPasta = fluigService.criaPastaGED(fonogramas.getOBRA().getTITULO(), PropertiesConfig.getInstance().getProperty("FOLDER_WORK_ID"));
                fonogramas.getOBRA().setPASTA(idPasta);
                String retornoCrudWork = new ProtheusService().crudWork(new Gson().toJson(fonogramas.getOBRA()));
                JsonObject retorno = new Gson().fromJson(retornoCrudWork, JsonObject.class);

                if(retorno.get("success").getAsBoolean() == true){
                    logger.info("[PORTAL ASSOCIADO] obra não informada, com id gerado");
                    fonogramas.setIDOBRA(retorno.get("idObra").getAsString());
                }
            }

            if(fonogramas.getIDPASTA().equals("")){
                logger.info("[PORTAL ASSOCIADO] criando pasta para fonograma novo");
                String idPasta = fluigService.criaPastaGED(fonogramas.getTITULO(), PropertiesConfig.getInstance().getProperty("FOLDER_PHONOGRAM_ID"));
                fonogramas.setIDPASTA(idPasta);
                logger.info("[PORTAL ASSOCIADO] pasta criada para obra não informada");
            }

            String retornoCrudPHONOGRAM = protheusService.crudPHONOGRAM(new Gson().toJson(fonogramas));
            JsonObject retorno = new Gson().fromJson(retornoCrudPHONOGRAM, JsonObject.class);

            if(retorno.has("STATUS") && retorno.get("STATUS").getAsString().equals("OK")){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao salvar o fonograma.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao salvar o fonograma..."+e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao salvar o fonograma.\"}");
        }

    }

    @PostMapping("/editFonograma")
    ResponseEntity<Object> editFonograma(@RequestBody Fonograma fonograma) throws IOException {
        logger.info("[PORTAL ASSOCIADO] editando o fonograma...");

        try {
            String retorno = fluigService.editaFonograma(fonograma);

            if(retorno=="OK"){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar o fonograma.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Ocorreu um erro ao salvar o fonograma..."+e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao editar o fonograma.\"}");
        }

    }

    @PostMapping("/excluiFonograma")
    ResponseEntity<Object> excluiFonograma(@RequestBody Fonograma fonograma) {
        try {
            logger.info("### excluindo Fonograma..."+new Gson().toJson(fonograma));
            String retornoCrudPhono = new ProtheusService().crudPHONOGRAM(new Gson().toJson(fonograma));
            JsonObject retorno = new Gson().fromJson(retornoCrudPhono, JsonObject.class);

            if(retorno.has("STATUS") && retorno.get("STATUS").getAsString().equals("OK")){
                return ResponseEntity.status(HttpStatus.OK).body("OK");
            }else{
                logger.error("[PORTAL ASSOCIADO] Erro ao excluir Fonograma..."+retorno.get("MSG").getAsString());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao excluir o Fonograma.\"}");
            }

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro ao excluir Fonograma..."+e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"message\":\"Ocorreu um erro ao excluir o Fonograma.\"}");
        }
    }

    @RequestMapping("/recuperaDadosFonograma/{idFonograma}")
    String recuperaDadosFonograma(@PathVariable String idFonograma) {
        try {
            //return fluigService.recuperaDadosFonograma(idFonograma);
            return protheusService.getPhonogramUserFilter(idFonograma);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao retornar dados do Fonograma..."+e.getMessage());
            return e.getMessage();
        }
    }
    @RequestMapping("/recuperaFonogramaTitular/{idTitular}")
    String recuperaFonogramaTitular(@PathVariable String idTitular) {
        try {
            return protheusService.getPhonogramUser(idTitular);
        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] erro ao retornar Fonogramas..."+e.getMessage());
            return e.getMessage();
        }
    }

}
