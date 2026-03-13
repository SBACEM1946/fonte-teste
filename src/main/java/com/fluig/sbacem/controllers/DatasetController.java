package com.fluig.sbacem.controllers;

import com.fluig.sbacem.model.ResponseMessage;
import com.fluig.sbacem.services.*;
import com.google.gson.Gson;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(value = "/datasets")
public class DatasetController {

    private final FluigService fluigService = new FluigService();

    String listarDataset( String datasetName) {
        try {
            return fluigService.getDatasetCollectionRegistry(datasetName);
        } catch (Exception e) {
            ResponseMessage errorInfo = new ResponseMessage(true, "Ocorreu um erro ao tentar recuperar os dados do seguinte dataset: "+datasetName, 400);
            return new Gson().toJson(errorInfo);
        }
    }

    @RequestMapping("/listarAgregadora")
    String listarAgregadora() {
        return listarDataset("ds_agregadora");
    }

    @RequestMapping("/listarArranjo")
    String listarArranjo() {
        return listarDataset("ds_arranjo");

    }

    @RequestMapping("/listarClassificacaoFonograma")
    String listarClassificacaoFonograma() {
        return listarDataset("ds_classificacaoFonograma");
    }

    @RequestMapping("/listarGeneroMusical")
    String listarGeneroMusical() {
        return listarDataset("ds_generoMusical");
    }

    @RequestMapping("/listarIdioma")
    String listarIdioma() {
        return listarDataset("ds_idioma");
    }

    @RequestMapping("/listarInstrumentos")
    String listarInstrumentos() {
        return listarDataset("ds_instrumentos");
    }

    @RequestMapping("/listarMotivoBloqueio")
    String listarMotivoBloqueio() {
        return listarDataset("ds_motivoBloqueio");
    }

    @RequestMapping("/listarPacote")
    String listarPacote() {
        return listarDataset("ds_pacote");
    }

    @RequestMapping("/listarPais")
    String listarPais() {
        return listarDataset("ds_pais");
    }

    @RequestMapping("/listarSelo")
    String listarSelo() {
        return listarDataset("ds_selo");
    }

    @RequestMapping("/listarSituacaoCadastral")
    String listarSituacaoCadastral() {
        return listarDataset("ds_situacaoCadastral");
    }

    @RequestMapping("/listarTipoCategoria")
    String listarTipoCategoria() {
        return listarDataset("ds_tipoCategoria");
    }

    @RequestMapping("/listarTipoMidia")
    String listarTipoMidia() {
        return listarDataset("ds_TipoMidia");
    }

    @RequestMapping("/listarTipoObraComposta")
    String listarTipoObraComposta() {
        return listarDataset("ds_tipoObraComposta");
    }

    @RequestMapping("/listarTipoSubCategoria")
    String listarTipoSubCategoria() {
        return listarDataset("ds_tipoSubCategoria");
    }

    @RequestMapping("/listarTipoTitulo")
    String listarTipoTitulo() {
        return listarDataset("ds_tipoTitulo");
    }

    @RequestMapping("/listarTipoColetivo")
    String listarTipoColetivo() {
        return listarDataset("ds_tipoColetivo");
    }

    @RequestMapping("/listarCategoriaAutoral")
    String listarCategoriaAutoral() {
        return listarDataset("ds_categoriaAutoral");
    }

    @RequestMapping("/listarCategoriaConexo")
    String listarCategoriaConexo() {
        return listarDataset("ds_categoriaConexo");
    }

}