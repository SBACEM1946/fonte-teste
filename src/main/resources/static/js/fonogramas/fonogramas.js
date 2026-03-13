tablePartFono = null;
tablePartFonoVisu = null;
tableFonogramas = null;
tablePartColetivo = null;
tablePartColetivoVisu = null;
titular = null;
fonogramaSelecionados = null;
(function() {
    "use strict";
    $('.tempo').mask('#00:00:00',{reverse: true});
    $('.percentual').mask('#00,00',{reverse: true});
    $('.formatoData').mask('00/00/0000');

    camposDefault()

    $(document).on('keyup','.caixa_alta',function(e){
        $(this).val($(this).val().toUpperCase());
    });

    $('.date').datepicker({
        format: "dd/mm/yyyy",
        todayBtn: "linked",
        language: "pt-BR",
        orientation: "bottom auto",
        autoclose: true
    });
    $("#dtEmissaoArquivo").val(dataAtual())

    consultaDadosTitularLogado()

    loadParticipantes();
    loadParticipantesColetivo()

    const gerarPDFModalFono = () => {
        const modalBodyElement = document.querySelector('#modalVisualizacao .modal-body');

        const pdf = new jspdf.jsPDF();
        const fontSize = 14;
        const pageWidth = pdf.internal.pageSize.width;

        pdf.setFont('Open Sans');
        pdf.setFontSize(fontSize);

// Definir o título do PDF
        pdf.setFontSize(18);
        pdf.text('Dados do Fonograma', 105, 15, null, null, 'center');
        pdf.setFontSize(fontSize);
// Definir a posição inicial para os campos
        let y = 30;

// Adicionar campos de input ao PDF
        var fields = document.querySelectorAll('#dadosFonograma input, #dadosFonograma select, #dadosFonograma textarea');
        fields.forEach(function (field) {
            let label = '';
            let value = '';

            if (field.type === 'checkbox') {
                label = field.nextElementSibling.innerHTML;
                value = field.checked ? 'Sim' : 'Não';
            } else if (field.type !== 'checkbox') {
                label = field.previousElementSibling.innerText;
                value = field.value;
            }

            // Adicionar o rótulo e o valor ao PDF
            pdf.text(label + ': ' + value, 18, y);
            y += 10; // Incrementar a posição Y para o próximo campo
        });

        pdf.setFontSize(18);

// Calcular a largura do texto
        let textWidth = pdf.getTextDimensions("Participantes").w;

// Calcular a posição X para centralizar o texto
        let xPosition = (pageWidth - textWidth) / 2;

        pdf.text("Participantes", xPosition, y+5);
        pdf.setFontSize(fontSize);
// Salvar a posição Y atual antes de adicionar as tabelas
        const initialY = y+5;

// Adicionar tabelas ao PDF usando o plugin AutoTable
        pdf.autoTable({
            html: '#tablePartFonoVisu',
            useCss: true,
            theme: 'grid',
            didParseCell: function (data) {
                data.cell.styles.font = 'Open Sans'; // Aplicar a fonte Open Sans para as células
            },
            startY: initialY+10, // Definir a posição inicial da tabela abaixo dos campos
        });

        pdf.setFontSize(18);
        var titulosY = pdf.lastAutoTable.finalY + 20

// Calcular a largura do texto
        textWidth = pdf.getTextDimensions("Participantes do Coletivo").w;

// Calcular a posição X para centralizar o texto
        xPosition = (pageWidth - textWidth) / 2;

        pdf.text("Participantes do Coletivo", xPosition, titulosY);
        pdf.setFontSize(fontSize);

        pdf.autoTable({
            html: '#tablePartColetivoVisu',
            useCss: true,
            theme: 'grid',
            didParseCell: function (data) {
                data.cell.styles.font = 'Open Sans'; // Aplicar a fonte Open Sans para as células
            },
            startY: titulosY+10, // Definir a posição inicial da tabela abaixo dos campos
        });


// Salvar o PDF
        pdf.save('Dados do Fonograma.pdf');
    };

    document.getElementById('btnImprimirFono').addEventListener('click', gerarPDFModalFono);

    $('.btn-close-visualizacao').on('click', function() {
        $('#modalVisualizacao').modal('hide');
    });

    $(document).on('change','#codISRC',function(e){

        if(exibeAgregador(this.value)){
            $("#agregador").parent().removeClass("d-none")
        }else{
            $("#agregador").parent().addClass("d-none")
            $("#agregador").val("")
        }

    })

    $(document).on('input','#ISRCAutomatico',function(e){

        if($(this).is(":checked")){
            $("#dtEmissaoArquivo").val(dataAtual())
            $("#dtEmissaoArquivo").prop("readonly", "readOnly")
            $("#seqISRC").parent().removeClass("d-none")
        }else{
            $("#dtEmissaoArquivo").val("")
            $("#dtEmissaoArquivo").removeProp("readonly")
            $("#seqISRC").parent().addClass("d-none")
            $("#seqISRC").val("")
        }
    })

    $(document).on('click','#obraPendente',function(event){

        exibeEscondeTituloObraPendente(this.checked)
        $("#tituloObraNaoIdentificada").val("")
    });

    $(document).on('click','#btnExcluirReferencia',function(event){

        excluiReferencia();
    });

    $(document).on('input','#classificacaoArquivo',function(e){
        if('' == this.value) {
            $("#arranjoArquivo").prop("readonly", "readOnly")
            $("#arranjoArquivo").removeClass("label-info")

            $("#arranjoArquivo").val("")
            $("#codigoArranjo").val("")
        }
    });

    $(document).on('input','#categAutPartCadFono',function(e){
        if('' == this.value) {
            $("#instrumentosFono").parent().addClass("d-none")

            $("#cdCategAutPartCadFono").val("")
            $("#codInstrumentosFono").val("")
            $("#cdCategPartCadFono").val("")
            $("#instrumentosFono").val("")
        }
    });

    $(document).on('input','#categAutPartNCadFono',function(e){
        if('' == this.value) {
            $("#instrumentosFono").parent().addClass("d-none")

            $("#codCategAutPartNCadFono").val("")
            $("#codInstrumentosNCadFono").val("")
            $("#instrumentosNCadFono").val("")
        }
    });

    $(document).on('click','#btnCalcularPercParti',function(e){

        calculaPercentualPartFono()

    });

    $(document).on('change','.validaEmissaLancamento',function(event){

        if(!validaDataLancamento()){

            exibeMensagem("Atenção", "Data de Lançamento não pode ser menor que Data de Emissão", TOAST_STATUS.DANGER)
            $(this).val("")

        }

    });

    $("#tituloArquivo").on('input', function(e) {
        if('' == this.value) {
            $("#idArquivo").val("");
        }
    });

    $(document).on('change','.formatoData',function(event){
        var retorno = isDate(this.value)
        if(!retorno){
            this.value = ""
            exibeMensagem("Atenção", "Informe uma data válida", TOAST_STATUS.DANGER)
        }
    });

    $(document).on('change','#tipoPessoaPartNCadFono',function(event){
        $("#cpfCnpjPartNCadFono").val("")
    });

    $(document).on('change','#cpfCnpjPartNCadFono',function(event){

        if($("#tipoPessoaPartNCadFono").val() == "F"){

            this.value = mascaracpf(this.value)

        }else if($("#tipoPessoaPartNCadFono").val() == "J"){
            this.value = mascaracnpj(this.value)
        }

    })

    $(document).on('click','#btnSalvarFonograma',function(event){

        var uploadArquivo = $("#uploadArquivo").val();

        if(validaCamposFonograma()){

            var obraExistente = $.trim($("#idArquivo").val()) == "" ? false : true

            var dados = null;
            if (uploadArquivo) {
                dados = new FormData($("form[name='formArquivosFono']")[0]);
            }

            if (!$.trim($("#idFonograma").val())){

                if (uploadArquivo) {
                    var dadosPasta = criaArquivoGED(true, dados);
                    dadosPasta.then(function(data) {
                        criaFonograma(data, obraExistente);
                    }).catch(function(error) {
                        console.log(error);
                    });
                }else{
                    criaFonograma(dados, obraExistente)
                }

            }else{

                if (uploadArquivo) {
                    var dadosPasta = criaArquivoGED(false, dados);
                    dadosPasta.then(function(data) {
                        editaFonograma(data);
                    }).catch(function(error) {
                        console.log(error);
                    });

                }else{
                    editaFonograma(dados)
                }

            }

        }

    });

    $(document).on('click','#btnCancelarFonograma',function(event){

        limparCampos();

    })

    $(document).on('click','#addArquivo',function(event){

        adicionarAnexo();

    });

    $(document).on('click','#addPartExistFono',function(event){

        adicionarParticipCad();
        calculaPercentualPartFono();
    });

    $(document).on('click','#btnExcluirPartFono',function(event){

        excluiParticipante(tablePartFono);
        calculaPercentualPartFono()
    });

    $(document).on('click','#btnEditarPartFono',function(event){

        editaParticipante(tablePartFono);
    });

    $(document).on('click','#btnExcluirPartColetivo',function(event){

        excluiParticipante(tablePartColetivo);
    });

    $(document).on('click','#addPartExistColetivo',function(event){

        adicionarParticipColetivo();
    });

    $(document).on('click','#addPartNCadFono',function(event){

        addPartNCadFono()
    });

    $(document).on('click','#addPartNCadColetivo',function(event){

        addPartNCadColetivo()
    });

    $(document).on('click','#btnUploadTermo',function(event){

        if($("#uploadTermo").val() == ""){
            exibeMensagem("Atenção", "Nenhum arquivo foi selecionado para upload", TOAST_STATUS.DANGER)
            return false;
        }else if(tableFonogramas.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o fonograma para qual deseja realizar o upload do termo", TOAST_STATUS.DANGER)
            return false;
        }else if(tableFonogramas.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 fonograma", TOAST_STATUS.DANGER)
            return false;
        }else{
            var dados = new FormData($("form[name='formTermo']")[0]);
            uploadTermos(dados, tableFonogramas.rows( { selected: true } ).data());

        }
    })

    $(document).on('click','#btnExcluirFono',function(event){

        if(tableFonogramas.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o fonograma que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            excluiFonograma(tableFonogramas.rows( { selected: true } ).data());
        }
    })

    $(document).on('click','#btnEditarFono',function(event){

        if(tableFonogramas.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o fonograma que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else if(tableFonogramas.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 fonograma", TOAST_STATUS.DANGER)
            return false;
        }else{
            recuperaFonograma(tableFonogramas.rows( { selected: true } ).data(), "E");
        }
    })

    $(document).on('click','#btnVisualizarFono',function(event){

        if(tableFonogramas.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o fonograma que deseja visualizar", TOAST_STATUS.DANGER)
            return false;
        }else if(tableFonogramas.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 fonograma", TOAST_STATUS.DANGER)
            return false;
        }else{
            recuperaFonograma(tableFonogramas.rows( { selected: true } ).data(), "V");
        }
    })

    $(document).on('click','#btnModalTermo',function(event){
        $("#modalTermoFono").modal('show');
    })

    $(document).on('click','.fecharModalUpTermo',function(event){
        $("#modalTermoFono").modal('hide');
    })

    async function consultaDadosTitularLogado() {

        try{
            var dadosTitular = recuperaDadosTitular("")
            dadosTitular.then(function(usuarioLogado) {

                titular = usuarioLogado;

                loadFonogramas()
            }).catch(function(error) {
                console.log(error);
            });

        }catch (e) {
            console.log(e)
        }

    }

    function recuperaDadosTitular(codigo){
        return new Promise(resolve => {

            var objetoFiltro = new Object();
            objetoFiltro.codigo = codigo;
            $("body").addClass("loading");
            $.ajax({
                url: '/associado/obras/recuperaDadosTitular',
                type: "POST",
                data: JSON.stringify(objetoFiltro),
                contentType: "application/json",
                success : function(data) {
                    resolve(jQuery.parseJSON(data))
                    $("body").removeClass("loading");
                },error: function(data) {
                    console.log(data);
                    $("body").removeClass("loading");
                },
            })

        })
    }

    function exibeAgregador(valor){

        if(valor.indexOf("BR") == 0 || valor.indexOf("BX") == 0 || valor.indexOf("BC") == 0){
            return true;
        }else{
            return false;
        }

    }

    function exibeEscondeTituloObraPendente(valor){

        if(valor){
            $("#tituloObraNaoIdentificada").parent().removeClass("d-none")
            $("#tituloObraNaoIdentificada").attr("readonly", false);
        }else{
            $("#tituloObraNaoIdentificada").parent().addClass("d-none")
            $("#tituloObraNaoIdentificada").attr("readonly", true);
        }

    }

    function calculaPercentualPartFono(){

        var participantes = percorreParticipantes();

        var produtoresFonograficos = rateiaPercPart(separaTiposParticipante(participantes, "PF"), 41.70)
        var interpretes = rateiaPercPart(separaTiposParticipante(participantes, "I"), 41.70)
        var musicos = rateiaPercPart(separaTiposParticipante(participantes, "MA"), 16.60)

        var participantesComPercentual = [];

        Array.prototype.push.apply(participantesComPercentual,produtoresFonograficos);
        Array.prototype.push.apply(participantesComPercentual,interpretes);
        Array.prototype.push.apply(participantesComPercentual,musicos);

        tablePartFono.clear().draw()

        for(var i=0; i<participantesComPercentual.length; i++){
            tablePartFono.row.add(participantesComPercentual[i]).draw();
        }

        var totalProdutor = 0
        for (var i=0; i<produtoresFonograficos.length; i++){
            totalProdutor += parseFloat(produtoresFonograficos[i].PERCEN.replace(",", "."))
        }
        $("#percProdutor").text(totalProdutor.toFixed(2).replace(".", ","))

        var totalInterprete = 0
        for (var i=0; i<interpretes.length; i++){
            totalInterprete += parseFloat(interpretes[i].PERCEN.replace(",", "."))
        }
        $("#percInterprete").text(totalInterprete.toFixed(2).replace(".", ","))

        var totalMusicos = 0
        for (var i=0; i<musicos.length; i++){
            totalMusicos += parseFloat(musicos[i].PERCEN.replace(",", "."))
        }
        $("#percMúsico").text(totalMusicos.toFixed(2).replace(".", ","))

        var totalGeral = 0;
        totalGeral = totalProdutor + totalInterprete + totalMusicos;
        $("#percTotal").text(totalGeral.toFixed(2).replace(".", ","))

    }

    function separaTiposParticipante(participantes, tipoCategoria){

        var participanteCategoria = [];

        for(var i=0; i<participantes.length; i++){

            var participante = participantes[i]

            if(tipoCategoria.indexOf(participante.IDCATEG) != -1)
                participanteCategoria.push(participante)

        }
    return participanteCategoria;
    }

    function rateiaPercPart(participantes, percentual){

        var percentualPorPart = (percentual / participantes.length)

        for(var i=0; i<participantes.length; i++){

            var participante = participantes[i]

            participante.PERCEN = percentualPorPart.toFixed(2).replace(".", ",");
            participantes[i] = participante;

        }
    return participantes;
    }

    function validaCamposFonograma(){

        if($.trim($("#idArquivo").val()) == "" && $.trim($("#tituloObraNaoIdentificada").val()) == ''){
            exibeMensagem("Atenção", "É obrigatório informar a obra ou o título da obra pendente de identificação", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#obraPendente").is(":checked") && $.trim($("#tituloObraNaoIdentificada").val()) == ''){
            exibeMensagem("Atenção", "É obrigatório informar o título da obra pendente de identificação", TOAST_STATUS.DANGER)
            return false;
        }

        if($.trim($("#idArquivo").val()) != "" && $.trim($("#tituloObraNaoIdentificada").val()) != ''){
            exibeMensagem("Atenção", "Favor escolher entre enviar a obra selecionada ou informar o nome da obra pendente de identificação.", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#cdTerritorioArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Território do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#publicacaoArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar a Publicação do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#cdGeneroArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Gênero do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#duracaoArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar a Duração do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#cdTipoMidiaArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Tipo de Mídia do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#cdClassificacaoArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar a Classificação do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#codigoPacoteArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Código do Pacote do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#codigoArranjo").val() == "" && $("#cdClassificacaoArquivo").val() == "544"){
            exibeMensagem("Atenção", "É obrigatório informar o Tipo do Arranjo do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#complementoArranjo").val() == "S" && $("#descComplArranArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar a Descrição Complementar do Arranjo", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#dtGravacaoOriArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Data da Gravação Original do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#dtEmissaoArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Data de Emissão do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if($("#dtLancamentoArquivo").val() == ""){
            exibeMensagem("Atenção", "É obrigatório informar o Data de Lançamento do fonograma", TOAST_STATUS.DANGER)
            return false;
        }

        if(tablePartFono.data().length == 0){
            exibeMensagem("Atenção", "É obrigatório informar ao menos 1 participante", TOAST_STATUS.DANGER)
            return false;
        }else{
            var percentual = 0;
            for(var i=0; i<tablePartFono.data().length; i++){
                percentual += parseFloat(tablePartFono.data()[i].PERCEN.replace(",","."))
            }
            if(percentual != 100){
                exibeMensagem("Atenção", "A soma do percentual de participantes deve ser de 100", TOAST_STATUS.DANGER)
                return false;
            }
        }
        if(!$("#termosUsoAceito").is(":checked")){
            exibeMensagem("Atenção", "É obrigatório o aceite no termo de uso.", TOAST_STATUS.DANGER)
            return false;
        }
        return true;
    }

    function criaArquivoGED(fonogramaNovo, dados){
        return new Promise(resolve => {

            var idPasta = 0;

            if(!fonogramaNovo){
                idPasta  = $("#idPasta").val();
            }

            var titulo = $("#tituloArquivo").val() !== "" ? $("#tituloArquivo").val() : $("#tituloObraNaoIdentificada").val()
            $("body").addClass("loading");
            $.ajax({
                url: "/associado/fonogramas/salvaArquivo?nomeObraFonograma="+titulo,
                type: "POST",
                cache : false,
                processData : false,
                contentType: false,
                data: dados,
                success : function(data) {
                    console.log(data)
                    resolve(data)
                    $("body").removeClass("loading");
                },
                error: function(data) {
                    console.log(data);
                    $("body").removeClass("loading");
                    exibeMensagem("Atenção", "Problemas ao criar Fonograma", TOAST_STATUS.DANGER)
                },
            })

        })

    }

    function criaFonograma(documentFolderGED, obraExistente){
        $("body").addClass("loading");

        var objetoObra = null;
        if(!obraExistente)
            objetoObra = criaObjetoObra()

        if(documentFolderGED != null){
            var objetoFonograma = criaObjetoFonograma (JSON.parse(documentFolderGED), objetoObra)
        }else{
            var objetoFonograma = criaObjetoFonograma (null, objetoObra)
        }

        $.ajax({
            url: '/associado/fonogramas/addFonograma',
            async: true,
            type: "POST",
            data: JSON.stringify(objetoFonograma),
            contentType: "application/json",
            success : function(data) {
                console.log(data)
                //limparCampos();
                tableFonogramas.ajax.reload();
                exibeMensagem("Sucesso", "Fonograma cadastrado com sucesso", TOAST_STATUS.SUCCESS)
                $("body").removeClass("loading");
            },error: function(data) {
                console.log(data);
                exibeMensagem("Atenção", "Problemas ao criar Fonograma", TOAST_STATUS.DANGER)
                $("body").removeClass("loading");
            },
        })
    }

    function editaFonograma(documentFolderGED){
        $("body").addClass("loading");
        if(documentFolderGED != null){
            var objetoFonograma = criaObjetoFonograma (JSON.parse(documentFolderGED), null)
        }else{
            var objetoFonograma = criaObjetoFonograma (null, null)
        }

        $.ajax({
            url: '/associado/fonogramas/editFonograma',
            async: true,
            type: "POST",
            data: JSON.stringify(objetoFonograma),
            contentType: "application/json",
            success : function(data) {
                console.log(data)
                //limparCampos();
                tableFonogramas.ajax.reload();
                exibeMensagem("Sucesso", "Fonograma editado com sucesso", TOAST_STATUS.SUCCESS)
                $("body").removeClass("loading");
            },error: function(data) {
                console.log(data);
                exibeMensagem("Atenção", "Problemas ao editar Fonograma", TOAST_STATUS.DANGER)
                $("body").removeClass("loading");
            },
        })
    }

    function limparCampos() {
        $("#idFonograma, #codEcadFono, #codISRC, #seqISRC, #agregador, #obsFonograma, #idArquivo, #tituloArquivo, #cdTerritorioArquivo, #territorioArquivo, #publicacaoArquivo, #cdGeneroArquivo, #generoArquivo, #duracaoArquivo, #cdTipoMidiaArquivo, #tipoMidiaArquivo, #cdClassificacaoArquivo, #classificacaoArquivo, #codigoPacoteArquivo, #pacoteArquivo, #codigoArranjo, #arranjoArquivo, #tipoArquivoFono, #descComplArranArquivo, #dtGravacaoOriArquivo, #dtEmissaoArquivo, #dtLancamentoArquivo, #cdCategPartCadFono, #cdCategAutPartCadFono, #categAutPartCadFono, #nomeColetivo, #tipoColetivo").val("");

        tablePartFono.clear().draw();
        tablePartColetivo.clear().draw();

        $("#uploadArquivo").val("");

        $("#arquivoNacional").prop('checked', true);
        $("#arquivoPubliSimult, #arquivoInstr, #termosUsoAceito").prop('checked', false);
    }


    function criaObjetoFonograma(documentFolderGED, objetoObra) {

        var fonograma = new Object()

        var id = "0";
        if ($("#idFonograma").val() != "") {
            id = $("#idFonograma").val();
            fonograma.OPER = "A";
        } else {
            fonograma.OPER = "I";
        }

        fonograma.IDFONO = id;
        fonograma.CODIGOECAD = $("#codEcadFono").val();
        fonograma.CODIGOISRC = $("#codISRC").val();
        fonograma.OBSFONOGRAMA = $("#obsFonograma").val();
        fonograma.IDOBRA = $("#idArquivo").val();
        fonograma.TITULO = $("#tituloArquivo").val(); //continuar
        fonograma.NACIONAL = $("#arquivoNacional").is(":checked") == true ? "S" : "N";
        fonograma.PUBLISIMULTANEA = $("#arquivoPubliSimult").is(":checked") == true ? "S" : "N";
        fonograma.INSTRUMENTAL = $("#arquivoInstr").is(":checked") == true ? "S" : "N";
        fonograma.IDTERRITORIO = $("#cdTerritorioArquivo").val();
        fonograma.TERRITORIO = $("#territorioArquivo").val();
        fonograma.PUBLICACAO = $("#publicacaoArquivo").val();
        fonograma.IDGENERO = $("#cdGeneroArquivo").val();
        fonograma.GENERO = $("#generoArquivo").val();
        fonograma.DURACAOARQUIVO = $("#duracaoArquivo").val();
        fonograma.IDTIPOMIDIA = $("#cdTipoMidiaArquivo").val();
        fonograma.TIPOMIDIA = $("#tipoMidiaArquivo").val();
        fonograma.IDCLASSIFICACAO = $("#cdClassificacaoArquivo").val();
        fonograma.CLASSIFICACAO = $("#classificacaoArquivo").val();
        fonograma.IDCODIGOPACOTE = $("#codigoPacoteArquivo").val();
        fonograma.PACOTE = $("#pacoteArquivo").val();
        fonograma.IDARRANJO = $("#codigoArranjo").val();
        fonograma.ARRANJO = $("#arranjoArquivo").val();
        fonograma.DESCCOMPLARRANARQUIVO = $("#descComplArranArquivo").val();
        fonograma.DTGRAVACAOORIGINAL = formatarData($("#dtGravacaoOriArquivo").val());
        fonograma.DTEMISSAO = formatarData($("#dtEmissaoArquivo").val());
        fonograma.DTLANCAMENTO = formatarData($("#dtLancamentoArquivo").val());

        if (documentFolderGED != null) {
            fonograma.IDARQUIVO = documentFolderGED.IDDOCUMENT;
            fonograma.IDPASTA = documentFolderGED.IDFOLDER;
        } else {
            fonograma.IDARQUIVO = "";
            fonograma.IDPASTA = $("#idPasta").val();
        }

        fonograma.NOMETITULAR = titular.NOME;
        fonograma.CPFCNPJTITULAR = titular.CPFCNPJ;
        fonograma.CODIGOECADTITULAR = titular.CODECAD;
        fonograma.CODIGOTITULAR = titular.CODIGO;

        fonograma.PARTICIPANTES = percorreParticipantes();

        if($("#cdColetivo").val() != null && $("#cdColetivo").val() != "")
        fonograma.IDCOLETIVO = $("#cdColetivo").val();

        fonograma.NOMECOLETIVO = $("#nomeColetivo").val();
        fonograma.CDTIPOCOLETIVO = $("#cdTipoColetivo").val();
        fonograma.TIPOCOLETIVO = $("#tipoColetivo").val();
        fonograma.COLETIVONACIONAL = $("#coletivoNacional").is(":checked") == true ? "S" : "N";

        fonograma.PARTICIPANTESCOLETIVO = percorreParticipantesColetivo();

        fonograma.REFERENCIAS = [];

        if (objetoObra != null)
            fonograma.OBRA = objetoObra;


        return fonograma;
    }

    function criaObjetoObra(){

        return {
            oper: "I",
            id: "",
            codigoECAD: "",
            nacional: "S",
            instrumental: "N",
            letra: "",
            observacao: "",
            titulo: $("#tituloObraNaoIdentificada").val(),
            idGenero: "",
            genero: "",
            status: "pendente",
            idIdioma: "",
            idioma: "",
            idTerritorio: "BR",
            territorio: "BRASIL",
            duracaoArquivo: "",
            idArquivo: "",
            idPasta: ""
        };
    }

    function percorreParticipantes(){

        var participantes = [];

        for(var i=0; i<tablePartFono.data().length; i++){
            var participante = new Object()

            var id = 0;

            if(tablePartFono.data()[i].id != null && tablePartFono.data()[i].id != "")
                id = parseInt(tablePartFono.data()[i].id);

            participante.IDPARTICIPANTE = id
            participante.CODIGO = tablePartFono.data()[i].CODIGO
            participante.NOMPART = tablePartFono.data()[i].NOMPART
            participante.CPFCNPJ = tablePartFono.data()[i].CPFCNPJ
            participante.PSEUDO = tablePartFono.data()[i].PSEUDO
            participante.tipoSbacem = tablePartFono.data()[i].tipoSbacem
            participante.tipoPessoa = tablePartFono.data()[i].tipoPessoa
            participante.PERCEN = parseFloat(tablePartFono.data()[i].PERCEN.replace(",",".")).toFixed(2)
            participante.IDCATEG = tablePartFono.data()[i].IDCATEG
            participante.IDCATEGAUT = tablePartFono.data()[i].IDCATEGAUT
            participante.DSCATEG    = tablePartFono.data()[i].DSCATEG
            participante.CDECADPART = tablePartFono.data()[i].CDECADPART

            participante.CODINSTRUMENTO  = tablePartFono.data()[i].CODINSTRUMENTO
            participante.INSTRUMENTO     = tablePartFono.data()[i].INSTRUMENTO

            participantes.push(participante)

        }
        return participantes;
    }

    function percorreParticipantesColetivo(){

        var participantesColetivos = [];

        for(var i=0; i<tablePartColetivo.data().length; i++){
            var participantes = new Object()

            participantes.NOMPART       = tablePartColetivo.data()[i].nome
            participantes.CPFCNPJ    = tablePartColetivo.data()[i].cpfCnpj
            participantes.PSEUDO = tablePartColetivo.data()[i].pseudonimo
            participantes.tipoSbacem = tablePartColetivo.data()[i].tipoSbacem
            participantes.tipoPessoa = tablePartColetivo.data()[i].tipoPessoa
            participantes.DSCATEG   = tablePartColetivo.data()[i].codCategoria

            participantesColetivos.push(participantes )

        }
        return participantesColetivos;
    }

    $('#tituloArquivo').autoComplete({
        resolver: 'custom',
        minLength: 3,
        formatResult: formataResultadoObra,
        events: {
            search: function (qry, callback) {

                qry = qry.toUpperCase();

                var registros = retornaObras(qry);
                var q = qry.toLowerCase();

                var pages = registros.filter(function (o) {
                    return o.TITULO.toLowerCase().indexOf(q) !== -1 || o.IDOBRA.indexOf(q) !== -1;
                });

                callback(pages);
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#idArquivo").val(item.IDOBRA);
        $("#tituloArquivo").val(item.TITULO);
    });

    function formataResultadoObra(item) {
        const { IDOBRA, TITULO, participantes } = item;
        //const participantesText = participantes.map(p => `<br>${p.nome} ${p.id}`).join('');

        return {
            value: IDOBRA,
            text: `${IDOBRA} - ${TITULO}`
        };
    }


    $('#generoArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarGeneroMusical");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdGeneroArquivo").val(item.CODIGO)
    });

    $('#tipoMidiaArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarTipoMidia");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdTipoMidiaArquivo").val(item.CODIGO)
    });

    $('#territorioArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarPais");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdTerritorioArquivo").val(item.CODIGO)

    });

    $('#classificacaoArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarClassificacaoFonograma");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdClassificacaoArquivo").val(item.CODIGO)
        if($("#cdClassificacaoArquivo").val() == "544"){
            $("#arranjoArquivo").removeAttr("readonly")
            $("#arranjoArquivo").addClass("label-info")
        }else{
            $("#arranjoArquivo").prop("readonly", "readOnly")
            $("#arranjoArquivo").removeClass("label-info")

            $("#arranjoArquivo").val("")
            $("#codigoArranjo").val("")
        }
    });

    $('#pacoteArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarPacote");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.CODIGO.toLowerCase().indexOf(q) != -1 || o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#codigoPacoteArquivo").val(item.CODIGO)

    });

    $('#arranjoArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarArranjo");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#codigoArranjo").val(item.CODIGO)
        $("#complementoArranjo").val(item.COMPLEMENTO)
    });

    $('#categAutPartCadFono').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarCategoriaConexo");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdCategAutPartCadFono").val(item.CODIGO)
        $("#cdCategPartCadFono").val(item.COD_CATEGORIA)
        exibeEscondeInstrumento();
    });

    $('#instrumentosFono').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarInstrumentos");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#codInstrumentosFono").val(item.CODIGO)
    });

    $('#categAutPartNCadFono').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarCategoriaConexo");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdCategAutPartNCadFono").val(item.CODIGO)
        $("#cdCategPartNCadFono").val(item.COD_CATEGORIA)
        exibeEscondeInstrumentoNCad();
    });

    $('#instrumentosNCadFono').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarInstrumentos");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#codInstrumentosNCadFono").val(item.CODIGO)
    });

    $('#tipoColetivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.DESCRICAO
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                registros = retornaDatasets("listarTipoColetivo");
                var q = qry.toLowerCase();

                $.each(registros, function(k, o) {
                    if (o.CODIGO.toLowerCase().indexOf(q) != -1 || o.DESCRICAO.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdTipoColetivo").val(item.CODIGO)

    });

    function retornaDatasets(datasetId){
        var retorno = "";
        $.ajax({
            url: '/associado/datasets/'+datasetId,
            async: false,
            type: "GET",
            data: {},
            contentType: "application/json",
            success : function(data) {
                retorno = jQuery.parseJSON(data)
            }
        })
        return retorno;
    }

    function loadParticipantesColetivoVisu() {

        tablePartColetivoVisu = $('#tablePartColetivoVisu').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: false,
            paging: false,
            searching: false,
            columnDefs: [
                {
                    target: 0,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 3,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 4,
                    visible: false,
                    searchable: false,
                },
            ],
            columns: [
                {data: 'codigo'},
                {data: 'codECAD'},
                {data: 'tipoSbacem'},
                {data: 'tipoPessoa'},
                {data: 'cpfCnpj'},
                {data: 'nome'},
                {data: "pseudonimo"},
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "Exibindo de 0 a 0 de um total de 0 registros",
                "sInfoFiltered": "(filtrado de um total de _MAX_ registros)",
                "sInfoPostFix": "",
                "sSearch": "Buscar:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Carregando...",
                "oPaginate": {
                    "sFirst": "Primero",
                    "sLast": "Último",
                    "sNext": "Próximo",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending": ": Clicar para ordenar a coluna de maneira crescente",
                    "sSortDescending": ": Clicar para ordenar a coluna de maneira decrescente"
                },
            },
        });
    }

    function loadParticipantesColetivo() {

        tablePartColetivo = $('#tablePartColetivo').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: true,
            columnDefs: [
                {
                    target: 0,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 3,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 4,
                    visible: false,
                    searchable: false,
                },
            ],
            columns: [
                {data: 'codigo'},
                {data: 'codECAD'},
                {data: 'tipoSbacem'},
                {data: 'tipoPessoa'},
                {data: 'cpfCnpj'},
                {data: 'nome'},
                {data: "pseudonimo"},
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "Exibindo de 0 a 0 de um total de 0 registros",
                "sInfoFiltered": "(filtrado de um total de _MAX_ registros)",
                "sInfoPostFix": "",
                "sSearch": "Buscar:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Carregando...",
                "oPaginate": {
                    "sFirst": "Primero",
                    "sLast": "Último",
                    "sNext": "Próximo",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending": ": Clicar para ordenar a coluna de maneira crescente",
                    "sSortDescending": ": Clicar para ordenar a coluna de maneira decrescente"
                },
            },
        });
    }

    function loadParticipantesVisu() {

        tablePartFonoVisu = $('#tablePartFonoVisu').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: false,
            paging: false,
            searching: false,
            columnDefs: [
                {
                    target: 0,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 3,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 4,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 8,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 9,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 11,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 12,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {data: 'CODIGO'},
                {data: 'CDECADPART'},
                {data: 'tipoSbacem'},
                {data: 'tipoPessoa'},
                {data: 'CPFCNPJ'},
                {data: 'NOMPART'},
                {data: "PSEUDO"},
                {data: "PERCEN"},
                {data: "IDCATEGAUT"},
                {data: "DSCATEG"},
                {data: "IDCATEG"},
                {data: "CODINSTRUMENTO"},
                {data: "INSTRUMENTO"}
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "Exibindo de 0 a 0 de um total de 0 registros",
                "sInfoFiltered": "(filtrado de um total de _MAX_ registros)",
                "sInfoPostFix": "",
                "sSearch": "Buscar:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Carregando...",
                "oPaginate": {
                    "sFirst": "Primero",
                    "sLast": "Último",
                    "sNext": "Próximo",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending": ": Clicar para ordenar a coluna de maneira crescente",
                    "sSortDescending": ": Clicar para ordenar a coluna de maneira decrescente"
                },
            },
        });
    }

    function loadParticipantes() {

        tablePartFono = $('#tablePartFono').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: true,
            columnDefs: [
                {
                    target: 0,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 3,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 4,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 8,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 9,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 11,
                    visible: false,
                    searchable: false,
                },
                {
                    target: 12,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {data: 'CODIGO'},
                {data: 'CDECADPART'},
                {data: 'tipoSbacem'},
                {data: 'tipoPessoa'},
                {data: 'CPFCNPJ'},
                {data: 'NOMPART'},
                {data: "PSEUDO"},
                {data: "PERCEN"},
                {data: "IDCATEGAUT"},
                {data: "DSCATEG"},
                {data: "IDCATEG"},
                {data: "CODINSTRUMENTO"},
                {data: "INSTRUMENTO"}
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "Exibindo de 0 a 0 de um total de 0 registros",
                "sInfoFiltered": "(filtrado de um total de _MAX_ registros)",
                "sInfoPostFix": "",
                "sSearch": "Buscar:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Carregando...",
                "oPaginate": {
                    "sFirst": "Primero",
                    "sLast": "Último",
                    "sNext": "Próximo",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending": ": Clicar para ordenar a coluna de maneira crescente",
                    "sSortDescending": ": Clicar para ordenar a coluna de maneira decrescente"
                },
            },
        });
    }

    function loadFonogramas() {

        tableFonogramas = $('#tableFonogramas').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            select: {
                style: 'single' // Configuração para permitir apenas uma seleção
            },
            ajax: {
                url: '/associado/fonogramas/recuperaFonogramaTitular/'+titular.CODIGO,
                dataSrc: 'FONOGRAMA',
            },
            "bDestroy": true,
            columns: [
                {
                    class: 'details-control',
                    orderable: false,
                    data: null,
                    defaultContent: '',
                },
                {data: 'IDFONO'},
                {data: 'CDECAD'},
                {data: 'TITULO'},
                {data: 'DSGEN'},
                {data: 'SITUA'},
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "Exibindo de 0 a 0 de um total de 0 registros",
                "sInfoFiltered": "(filtrado de um total de _MAX_ registros)",
                "sInfoPostFix": "",
                "sSearch": "Buscar:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Carregando...",
                "oPaginate": {
                    "sFirst": "Primero",
                    "sLast": "Último",
                    "sNext": "Próximo",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending": ": Clicar para ordenar a coluna de maneira crescente",
                    "sSortDescending": ": Clicar para ordenar a coluna de maneira decrescente"
                },
            },
        });
    }

    function retornaTitulares(filtro){
        var retorno = "";
        var objetoFiltro = new Object();
        objetoFiltro.filtro = filtro;
        $.ajax({
            url: '/associado/obras/listaTitulares',
            async: false,
            type: "POST",
            data: JSON.stringify(objetoFiltro),
            contentType: "application/json",
            success : function(data) {
                retorno = jQuery.parseJSON(data)
            }
        })
        return retorno;
    }

    function retornaObras(texto){
        var retorno = "";

        var filtro = {
            "filtro": texto
        }

        $.ajax({
            url: '/associado/obras/listaObras',
            async: false,
            type: "POST",
            data: JSON.stringify(filtro),
            contentType: "application/json",
            success : function(data) {
                retorno = jQuery.parseJSON(data)
                retorno = retorno.OBRAS
            }
        })
        return retorno;
    }

    $('#partCadFono').autoComplete({
        resolver: 'custom',
        minLength: 3,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.CODIGO+" - "+item.NOME+"</br>ECAD: "+item.CODECAD
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                var q = qry.toUpperCase();
                registros = retornaTitulares(q)

                $.each(registros, function(k, o) {
                    if (o.id == q || o.NOME.toUpperCase().indexOf(q) != -1
                        || o.CODECAD.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdPartCadFono").val(item.CODIGO)
        $("#cpfPartCadFono").val(item.CPFCNPJ)
        $("#pseudoPartCadFono").val(item.pseudonimo)
        $("#cdEcadPartCadFono").val(item.CODECAD)
        $("#partCadFono").val(item.NOME)
    });

    $('#partCadColetivo').autoComplete({
        resolver: 'custom',
        minLength: 3,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text: item.CODIGO+" - "+item.NOME+"</br>ECAD: "+item.CODECAD
            };
        },
        events: {
            search: function (qry, callback) {
                var pages = [];
                var registros = null;
                var q = qry.toUpperCase();
                registros = retornaTitulares(q)

                $.each(registros, function(k, o) {
                    if (o.id == q || o.NOME.toUpperCase().indexOf(q) != -1
                        || o.CODECAD.toLowerCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                callback(pages)
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdPartCadColetivo").val(item.CODIGO)
        $("#cdEcadPartCadColetivo").val(item.CODECAD)
        $("#cpfPartCadColetivo").val(item.CPFCNPJ)
        $("#pseudoPartCadColetivo").val(item.pseudonimo)
        $("#categAutPartCadColetivo").val(item.codCategoria)
        $("#partCadColetivo").val(item.NOME)
    });

    function adicionarParticipColetivo(){

        if($("#partCadColetivo").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o nome do participante", TOAST_STATUS.DANGER)

            return;
        }

        var participante = new Object();
        participante.codigo = $("#cdPartCadColetivo").val()
        participante.codECAD = $("#cdEcadPartCadColetivo").val()
        participante.tipoSbacem = "T";
        participante.tipoPessoa = $("#cpfPartCadColetivo").val().length == 11 ? "F" : "J"
        participante.cpfCnpj = $("#cpfPartCadColetivo").val()
        participante.nome = $("#partCadColetivo").val()
        participante.pseudonimo = $("#pseudoPartCadColetivo").val()

        tablePartColetivo.row.add(participante).draw();

        $("#cpfPartCadColetivo").val("")
        $("#pseudoPartCadColetivo").val("")
        $("#categAutPartCadColetivo").val("")
        $("#cdPartCadColetivo").val("")
        $("#partCadColetivo").val("")

    }

    function adicionarParticipCad(){

        if($("#partCadFono").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o nome do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#categAutPartCadFono").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Categoria do Conexo de participação", TOAST_STATUS.DANGER)

            return;
        }

        var participante = new Object();
        participante.CODIGO = $("#cdPartCadFono").val()
        participante.tipoSbacem = "T";
        participante.CDECADPART = $("#cdEcadPartCadFono").val()
        participante.tipoPessoa = $("#cpfPartCadFono").val().length == 11 ? "F" : "J"
        participante.CPFCNPJ = $("#cpfPartCadFono").val()
        participante.NOMPART = $("#partCadFono").val()
        participante.PERCEN = $("#percPartCadFono").val()
        participante.PSEUDO = $("#pseudoPartCadFono").val()
        participante.IDCATEG = $("#cdCategPartCadFono").val()
        participante.IDCATEGAUT = $("#cdCategAutPartCadFono").val()
        participante.DSCATEG = $("#categAutPartCadFono").val()
        participante.CODINSTRUMENTO = $("#codInstrumentosFono").val()
        participante.INSTRUMENTO = $("#instrumentosFono").val()

        tablePartFono.row.add(participante).draw();

        $("#cpfPartCadFono").val("")
        $("#pseudoPartCadFono").val("")
        $("#cdCategPartCadFono").val("")
        $("#cdCategAutPartCadFono").val("")
        $("#categAutPartCadFono").val("")
        $("#cdPartCadFono").val("")
        $("#partCadFono").val("")
        $("#percPartCadFono").val("")
        $("#instrumentosFono").val("")
        $("#codInstrumentosFono").val("")

    }

    function excluiParticipante(table){

        if(table.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o participante que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            table.row('.selected').remove().draw(false);
        }
    }

    function editaParticipante(table){

        if(tablePartFono.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o participante que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else if(tablePartFono.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 participante", TOAST_STATUS.DANGER)
            return false;
        }else if(tablePartFono.rows( { selected: true } ).data()[0].CODIGO == "" || tablePartFono.rows( { selected: true } ).data()[0].CODIGO == null){
            exibeMensagem("Atenção", "Somente titulares cadastrados podem ser editados", TOAST_STATUS.DANGER)
            return false;
        }else{
            preencheParticipanteFono(tablePartFono.row('.selected').data());
            tablePartFono.row('.selected').remove().draw(false);
        }
    }

    function preencheParticipanteFono(registro){

        $("#cdPartCadFono").val(registro.CODIGO)
        $("#cdEcadPartCadFono").val(registro.CDECADPART)
        $("#cpfPartCadFono").val(registro.CPFCNPJ)
        $("#pseudoPartCadFono").val(registro.PSEUDO)
        $("#partCadFono").val(registro.NOMPART)
        $("#cdCategAutPartCadFono").val(registro.IDCATEGAUT)
        $("#cdCategPartCadFono").val(registro.IDCATEG)
        $("#categAutPartCadFono").val(registro.DSCATEG)
        $("#percPartCadFono").val(registro.PERCEN)

        if(registro.CODINSTRUMENTO != ""){
            $("#codInstrumentosFono").val(registro.CODINSTRUMENTO)
            $("#instrumentosFono").val(registro.INSTRUMENTO)
        }
        exibeEscondeInstrumento()
    }

    function recuperaFonograma(fonogramaSelecionado, modo){

        var idFonograma = fonogramaSelecionado[0].IDFONO;
        $("body").addClass("loading");

        $.getJSON('/associado/fonogramas/recuperaDadosFonograma/' + idFonograma)
            .done(function(data) {
                console.log(data);

                tablePartFono.clear().draw()
                tablePartColetivo.clear().draw()

                if(modo == "E"){
                    preencheCampos(data);
                }else if(modo == "V"){
                    abreModalVisualizacao(data);
                }

                tableFonogramas.rows().deselect();
            })
            .fail(function(jqXHR, textStatus, errorThrown) {
                exibeMensagem("Atenção", "Problemas ao recuperar dados do Fonograma", TOAST_STATUS.DANGER);
            })
            .always(function() {
                $("body").removeClass("loading");
            });

    }

    function uploadTermos(dados, fonogramaSelecionado){

        if(fonogramaSelecionado[0].idPasta == null || fonogramaSelecionado[0].idPasta == undefined ||
            fonogramaSelecionado[0].idPasta == ""){
            exibeMensagem("Atenção", "Não será possível enviar o termo para o fonograma selecionado. Entre em contato com o suporte!", TOAST_STATUS.DANGER);
        return false;
        }

        var idFolder = fonogramaSelecionado[0].idPasta;
        $("#uploadTermo").prop( "disabled", true );
        $("#btnUploadTermo").prop( "disabled", true );
        $("body").addClass("loading");
        $.ajax({
            url: '/associado/obras/uploadTermosUso?idFolder='+idFolder,
            async: true,
            type: "POST",
            cache : false,
            processData : false,
            contentType: false,
            data: dados,
            success : function(data) {
                console.log(data)
                $("body").removeClass("loading");
                $("#uploadTermo").val("")
                $("#modalTermoObra").modal('hide');
                tableObras.row('.selected').deselect();
                exibeMensagem("Sucesso", "Termo enviado com sucesso", TOAST_STATUS.SUCCESS)
                $("#uploadTermo").prop( "disabled", false );
                $("#btnUploadTermo").prop( "disabled", false );
            },error: function(data) {
                console.log(data);
                $("body").removeClass("loading");
                exibeMensagem("Atenção", "Problemas ao enviar o termo de uso", TOAST_STATUS.DANGER)
                $("#uploadTermo").prop( "disabled", false );
                $("#btnUploadTermo").prop( "disabled", false );
            },
        })

    }

    function excluiFonograma(fonogramaSelecionado){

        try {
            var oFonograma = new Object();

            oFonograma.IDFONO = fonogramaSelecionado[0].IDFONO
            oFonograma.OPER = "D";

            $.ajax({
                url: '/associado/fonogramas/excluiFonograma',
                async: false,
                type: "POST",
                data: JSON.stringify(oFonograma),
                contentType: "application/json",
                success : function(data) {
                    exibeMensagem("Sucesso", "Fonograma(s) excluída(s) com sucesso", TOAST_STATUS.SUCCESS)
                    tableFonogramas.rows().deselect();
                    loadFonogramas()
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    exibeMensagem("Atenção", "Erro ao excluir o(s) fonograma(s) selecionada(s)", TOAST_STATUS.DANGER)
                }
            })

        }catch (e) {
            exibeMensagem("Atenção", "Erro ao excluir o(s) fonograma(s) selecionada(s)", TOAST_STATUS.DANGER)
        }

    }

    function abreModalVisualizacao(fonograma){

        loadParticipantesVisu()
        loadParticipantesColetivoVisu()
        preencheCamposVisualizacao(fonograma);

        $('#modalVisualizacao').modal({
            backdrop: 'true', // Ou 'static' para permitir apenas o fechamento por botões
            keyboard: true
        });

        $("#modalVisualizacao").modal('show');

    }

    function preencheCamposVisualizacao(fonograma){

        try {

            if(fonograma.FONOGRAMA != undefined){

                let cabecalho = fonograma.FONOGRAMA;

                $("#idPastaVisu").val(cabecalho.idPasta)
                $("#idFonogramaVisu").val(cabecalho.IDFONO)
                $("#codEcadFonoVisu").val(cabecalho.CODECADOBRA)
                $("#codISRCVisu").val(cabecalho.CDISRC)
                $("#seqISRCVisu").val(cabecalho.proxSequencial)
                $("#agregadorVisu").val(cabecalho.CDAGREGA)
                $("#obsFonogramaVisu").val(cabecalho.observacao)
                $("#idArquivoVisu").val(cabecalho.idObra)
                $("#tituloArquivoVisu").val(cabecalho.TITULO)

                if(cabecalho.NACIONAL == "S"){
                    $("#arquivoNacionalVisu").prop('checked', true);
                }else{
                    $("#arquivoNacionalVisu").prop('checked', false);
                }

                $("#arquivoNacionalVisu").prop("disabled", true);

                if(cabecalho.INSTRUMENTAL == "S"){
                    $("#arquivoInstrVisu").prop('checked', true);
                }else{
                    $("#arquivoInstrVisu").prop('checked', false);
                }

                $("#arquivoInstrVisu").prop("disabled", true);

                if(cabecalho.CPUBLSIM == "S"){
                    $("#arquivoPubliSimultVisu").prop('checked', true);
                }else{
                    $("#arquivoPubliSimultVisu").prop('checked', false);
                }
                $("#arquivoPubliSimultVisu").prop("disabled", true);

                $("#territorioArquivoVisu").val(cabecalho.TERRITORIO)
                $("#publicacaoArquivoVisu").val(cabecalho.PUBLICACAO)
                $("#generoArquivoVisu").val(cabecalho.GENERO)
                $("#duracaoArquivoVisu").val(cabecalho.duracao)
                $("#tipoMidiaArquivoVisu").val(cabecalho.DESCTIPOMIDIA)
                $("#classificacaoArquivoVisu").val(cabecalho.CLASSIFICACAO)

                $("#pacoteArquivoVisu").val(cabecalho.PACOTE)
                $("#arranjoArquivoVisu").val(cabecalho.DESCRARRAN)
                $("#descComplArranArquivoVisu").val(cabecalho.DESCRARRAN)

                const regexData = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{2}$/;

                if (regexData.test(cabecalho.DTGRAVAORI)) {

                    $("#dtGravacaoOriArquivoVisu").val(moment(cabecalho.DTGRAVAORI, "DD/MM/YY").format("DD/MM/YYYY"));

                }else{
                    $("#dtGravacaoOriArquivoVisu").val(cabecalho.DTGRAVAORI)
                }

                if (regexData.test(cabecalho.DTEMISSAO)) {
                    $("#dtEmissaoArquivoVisu").val(moment(cabecalho.DTEMISSAO, "DD/MM/YY").format("DD/MM/YYYY"));
                }else{
                    $("#dtEmissaoArquivoVisu").val(cabecalho.DTEMISSAO)
                }

                if (regexData.test(cabecalho.DTLANCAMENTO)) {
                    $("#dtLancamentoArquivoVisu").val(moment(cabecalho.DTLANCAMENTO, "DD/MM/YY").format("DD/MM/YYYY"));
                }else{
                    $("#dtLancamentoArquivoVisu").val(cabecalho.DTLANCAMENTO)
                }

                if(fonograma.FONOGRAMA.PARTICIPANTES != undefined && fonograma.FONOGRAMA.PARTICIPANTES.length > 0)
                    for(var i=0; i<fonograma.FONOGRAMA.PARTICIPANTES.length; i++){

                        var participante = fonograma.FONOGRAMA.PARTICIPANTES[i];

                        var oParticipante = new Object();
                        oParticipante.CODIGO = participante.CODPART
                        oParticipante.CDECADPART = participante.CDECADPART
                        oParticipante.tipoSbacem = "F"
                        oParticipante.tipoPessoa = "PF"
                        oParticipante.CPFCNPJ = participante.CPFCNPJ
                        oParticipante.NOMPART = participante.NOMPART
                        oParticipante.PERCEN = parseFloat(participante.PERCEN).toFixed(2).replace(".",",")
                        oParticipante.PSEUDO = participante.PSEUDO

                        oParticipante.IDCATEG = participante.IDCATEG
                        oParticipante.IDCATEGAUT = participante.IDCATEGAUT
                        oParticipante.DSCATEG = participante.DSCATEG

                        if(participante.CDINSTRUMENTO != "") {
                            oParticipante.CODINSTRUMENTO = participante.CDINSTRUMENTO
                            oParticipante.INSTRUMENTO = "BATERIA" //participante.instrumento
                        }else{
                            oParticipante.CODINSTRUMENTO = ""
                            oParticipante.INSTRUMENTO = ""
                        }

                        tablePartFonoVisu.row.add(oParticipante);

                    }

                $( "#codISRCVisu" ).trigger( "change" );
                tablePartFonoVisu.draw();

                if(fonograma.FONOGRAMA.COLETIVO != undefined && fonograma.FONOGRAMA.COLETIVO.length > 0)
                    for(var i=0; i<fonograma.FONOGRAMA.COLETIVO.length; i++) {

                        $("#nomeColetivoVisu").val(fonograma.FONOGRAMA.COLETIVO[i].NOMECOLE)
                        $("#tipoColetivoVisu").val(fonograma.FONOGRAMA.COLETIVO[i].DESCTIPOCOLE)

                        if (fonograma.FONOGRAMA.COLETIVO[i].NACIONAL == "S") {
                            $("#coletivoNacionalVisu").prop('checked', true);
                        } else {
                            $("#coletivoNacionalVisu").prop('checked', false);
                        }
                        $("#coletivoNacionalVisu").prop("disabled", true);
                    }

                if(fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO != undefined && fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO.length > 0)
                    for(var i=0; i<fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO.length; i++){

                        var participante = fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO[i];

                        var oParticipante = new Object();
                        oParticipante.codigo = participante.CODPART
                        oParticipante.codECAD = participante.CDECADPART
                        oParticipante.tipoSbacem = "PF"
                        oParticipante.tipoPessoa = "PF"
                        oParticipante.cpfCnpj = participante.CPFCNPJ
                        oParticipante.nome = participante.NOMPART
                        oParticipante.pseudonimo = participante.PSEUDO

                        tablePartColetivoVisu.row.add(oParticipante);

                    }
                tablePartColetivoVisu.draw();

            }else{
                exibeMensagem("Atenção", "Erro ao recuperar dados do fonograma", TOAST_STATUS.DANGER)
            }

        }catch (e) {
            console.log(e)
            exibeMensagem("Atenção", "Erro ao recuperar dados do fonograma", TOAST_STATUS.DANGER)
        }

    }

    function preencheCampos(fonograma){

        try {

            if(fonograma.FONOGRAMA != undefined){

                let cabecalho = fonograma.FONOGRAMA;

                $("#idPasta").val(cabecalho.idPasta)
                $("#idFonograma").val(cabecalho.IDFONO)
                $("#codEcadFono").val(cabecalho.CODECADOBRA)
                $("#codISRC").val(cabecalho.CDISRC)
                $("#seqISRC").val(cabecalho.proxSequencial)
                $("#agregador").val(cabecalho.CDAGREGA)
                $("#obsFonograma").val(cabecalho.observacao)
                $("#idArquivo").val(cabecalho.idObra)
                $("#tituloArquivo").val(cabecalho.TITULO)

                if(cabecalho.NACIONAL == "S"){
                    $("#arquivoNacional").prop('checked', true);
                }else{
                    $("#arquivoNacional").prop('checked', false);
                }

                if(cabecalho.INSTRUMENTAL == "S"){
                    $("#arquivoInstr").prop('checked', true);
                }else{
                    $("#arquivoInstr").prop('checked', false);
                }

                if(cabecalho.CPUBLSIM == "S"){
                    $("#arquivoPubliSimult").prop('checked', true);
                }else{
                    $("#arquivoPubliSimult").prop('checked', false);
                }

                $("#cdTerritorioArquivo").val(cabecalho.SIGLAPAIS)
                $("#territorioArquivo").val(cabecalho.TERRITORIO)
                $("#publicacaoArquivo").val(cabecalho.PUBLICACAO)
                $("#cdGeneroArquivo").val(cabecalho.IDGENERO)
                $("#generoArquivo").val(cabecalho.GENERO)
                $("#duracaoArquivo").val(cabecalho.duracao)
                $("#cdTipoMidiaArquivo").val(cabecalho.TIPOMIDIA)
                $("#tipoMidiaArquivo").val(cabecalho.DESCTIPOMIDIA)
                $("#cdClassificacaoArquivo").val(cabecalho.CLASSICFONO)
                $("#classificacaoArquivo").val(cabecalho.CLASSIFICACAO)

                $("#codigoPacoteArquivo").val(cabecalho.CDPACOTE)
                $("#pacoteArquivo").val(cabecalho.PACOTE)
                $("#codigoArranjo").val(cabecalho.CDARRANJO)
                $("#arranjoArquivo").val(cabecalho.DESCRARRAN)
                $("#descComplArranArquivo").val(cabecalho.DESCRARRAN)

                const regexData = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{2}$/;

                if (regexData.test(cabecalho.DTGRAVAORI)) {

                    $("#dtGravacaoOriArquivo").val(moment(cabecalho.DTGRAVAORI, "DD/MM/YY").format("DD/MM/YYYY"));

                }else{
                    $("#dtGravacaoOriArquivo").val(cabecalho.DTGRAVAORI)
                }

                if (regexData.test(cabecalho.DTEMISSAO)) {
                    $("#dtEmissaoArquivo").val(moment(cabecalho.DTEMISSAO, "DD/MM/YY").format("DD/MM/YYYY"));
                }else{
                    $("#dtEmissaoArquivo").val(cabecalho.DTEMISSAO)
                }

                if (regexData.test(cabecalho.DTLANCAMENTO)) {
                    $("#dtLancamentoArquivo").val(moment(cabecalho.DTLANCAMENTO, "DD/MM/YY").format("DD/MM/YYYY"));
                }else{
                    $("#dtLancamentoArquivo").val(cabecalho.DTLANCAMENTO)
                }

                if($("#cdClassificacaoArquivo").val() == "544"){
                    $("#arranjoArquivo").removeAttr("readonly")
                    $("#arranjoArquivo").addClass("label-info")
                }else{
                    $("#arranjoArquivo").prop("readonly", "readOnly")
                    $("#arranjoArquivo").removeClass("label-info")
                }

                if(fonograma.FONOGRAMA.PARTICIPANTES != undefined && fonograma.FONOGRAMA.PARTICIPANTES.length > 0)
                for(var i=0; i<fonograma.FONOGRAMA.PARTICIPANTES.length; i++){

                    var participante = fonograma.FONOGRAMA.PARTICIPANTES[i];

                    var oParticipante = new Object();
                    oParticipante.CODIGO = participante.CODPART
                    oParticipante.CDECADPART = participante.CDECADPART
                    oParticipante.tipoSbacem = "F"
                    oParticipante.tipoPessoa = "PF"
                    oParticipante.CPFCNPJ = participante.CPFCNPJ
                    oParticipante.NOMPART = participante.NOMPART
                    oParticipante.PERCEN = parseFloat(participante.PERCEN).toFixed(2).replace(".",",")
                    oParticipante.PSEUDO = participante.PSEUDO

                    oParticipante.IDCATEG = participante.IDCATEG
                    oParticipante.IDCATEGAUT = participante.IDCATEGAUT
                    oParticipante.DSCATEG = participante.DSCATEG

                    if(participante.CDINSTRUMENTO != "") {
                        oParticipante.CODINSTRUMENTO = participante.CDINSTRUMENTO
                        oParticipante.INSTRUMENTO = "BATERIA" //participante.instrumento
                    }else{
                        oParticipante.CODINSTRUMENTO = ""
                        oParticipante.INSTRUMENTO = ""
                    }

                    tablePartFono.row.add(oParticipante);

                }

                $( "#codISRC" ).trigger( "change" );
                tablePartFono.draw();

                if(fonograma.FONOGRAMA.COLETIVO != undefined && fonograma.FONOGRAMA.COLETIVO.length > 0)
                    for(var i=0; i<fonograma.FONOGRAMA.COLETIVO.length; i++) {

                        $("#cdColetivo").val(fonograma.FONOGRAMA.COLETIVO[i].IDCOLETIVO)
                        $("#nomeColetivo").val(fonograma.FONOGRAMA.COLETIVO[i].NOMECOLE)
                        $("#cdTipoColetivo").val(fonograma.FONOGRAMA.COLETIVO[i].TIPOCOLE)
                        $("#tipoColetivo").val(fonograma.FONOGRAMA.COLETIVO[i].DESCTIPOCOLE)

                        if (fonograma.FONOGRAMA.COLETIVO[i].NACIONAL == "S") {
                            $("#coletivoNacional").prop('checked', true);
                        } else {
                            $("#coletivoNacional").prop('checked', false);
                        }

                    }

                if(fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO != undefined && fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO.length > 0)
                    for(var i=0; i<fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO.length; i++){

                        var participante = fonograma.FONOGRAMA.PARTICIPANTESCOLETIVO[i];

                        var oParticipante = new Object();
                        oParticipante.codigo = participante.CODPART
                        oParticipante.codECAD = participante.CDECADPART
                        oParticipante.tipoSbacem = "PF"
                        oParticipante.tipoPessoa = "PF"
                        oParticipante.cpfCnpj = participante.CPFCNPJ
                        oParticipante.nome = participante.NOMPART
                        oParticipante.pseudonimo = participante.PSEUDO

                        tablePartColetivo.row.add(oParticipante);

                    }
                tablePartColetivo.draw();

            }else{
                exibeMensagem("Atenção", "Erro ao recuperar dados do fonograma", TOAST_STATUS.DANGER)
            }

        }catch (e) {
            console.log(e)
            exibeMensagem("Atenção", "Erro ao recuperar dados do fonograma", TOAST_STATUS.DANGER)
        }

    }

    function addPartNCadColetivo(){

        if($("#tipoPessoaPartNCadColetivo").val() == "" || $("#tipoPessoaPartNCadColetivo").val() == null){

            exibeMensagem("Atenção", "É obrigatório informar o Tipo de Pessoa do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#nomePartNCadColetivo").val() == ""  && $("#pseudPartNCadColetivo").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome ou Pseudônimo do participante", TOAST_STATUS.DANGER)

            return;
        }

        var participante = new Object();
        participante.codigo = ""
        participante.tipoSbacem = "P"
        participante.tipoPessoa = $("#tipoPessoaPartNCadFono").val()
        participante.nome = $("#nomePartNCadColetivo").val()
        participante.pseudonimo = $("#pseudPartNCadColetivo").val()
        participante.cpfCnpj = "00000000000"
        participante.codECAD = "0"

        tablePartColetivo.row.add(participante).draw();

        $("#tipoPessoaPartNCadColetivo").val("F")
        $("#nomePartNCadColetivo").val("")
        $("#pseudPartNCadColetivo").val("")
    }

    function addPartNCadFono(){

        if($("#tipoPessoaPartNCadFono").val() == "" || $("#tipoPessoaPartNCadFono").val() == null){

            exibeMensagem("Atenção", "É obrigatório informar o Tipo de Pessoa do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#nomePartNCadFono").val() == "" &&  $("#pseudPartNCadFono").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome ou Pseudônimo do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#categAutPartNCadFono").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Categoria do Conexo do participante", TOAST_STATUS.DANGER)

            return;
        }else{

            if($("#cdCategPartNCadFono").val() == "MA" && $("#codInstrumentosNCadFono").val() == ""){
                exibeMensagem("Atenção", "É obrigatório informar o Instrumento do participante", TOAST_STATUS.DANGER)

                return;
            }

        }

        var participante = new Object();
        participante.codigo = ""
        participante.tipoSbacem = "P"
        participante.tipoPessoa = $("#tipoPessoaPartNCadFono").val()
        participante.nome = $("#nomePartNCadFono").val()

        participante.cpfCnpj = "00000000000"

        participante.percentual = $("#percPartNCadFono").val()
        participante.pseudonimo = $("#pseudPartNCadFono").val()
        participante.cdCateg = $("#cdCategPartNCadFono").val()
        participante.cdCategAut = $("#cdCategAutPartNCadFono").val()
        participante.categAut = $("#categAutPartNCadFono").val()

        participante.codECAD = ""

        if($("#codInstrumentosNCadFono").val() != ""){
            participante.codInstrumento = $("#codInstrumentosNCadFono").val()
            participante.instrumento = $("#instrumentosNCadFono").val()
        }else{
            participante.codInstrumento = ""
            participante.instrumento = ""
        }

        tablePartFono.row.add(participante).draw();

        $("#tipoPessoaPartNCadFono").val("F")
        $("#nomePartNCadFono").val("")
        $("#cpfCnpjPartNCadFono").val("")
        $("#percPartNCadFono").val("")
        $("#pseudPartNCadFono").val("")
        $("#codCategAutPartNCadFono").val("")
        $("#categAutPartNCadFono").val("")
        $("#codInstrumentosNCadFono").val("")
        $("#instrumentosNCadFono").val("")
    }

    function exibeMensagem(titulo, mensagem, status){

        let configs = {
            title: titulo,
            message: mensagem,
            status: status,
            timeout: 10000
        }
        Toast.setTheme(TOAST_THEME.DARK);
        Toast.setPlacement(TOAST_PLACEMENT.TOP_RIGHT);
        Toast.enableTimers(TOAST_TIMERS.DISABLED);
        Toast.enableQueue(false);
        Toast.create(configs);

    }
    function mascaracnpj(v){
        v=v.replace(/\D/g,"")                           //Remove tudo o que não é dígito
        v=v.replace(/^(\d{2})(\d)/,"$1.$2")             //Coloca ponto entre o segundo e o terceiro dígitos
        v=v.replace(/^(\d{2})\.(\d{3})(\d)/,"$1.$2.$3") //Coloca ponto entre o quinto e o sexto dígitos
        v=v.replace(/\.(\d{3})(\d)/,".$1/$2")           //Coloca uma barra entre o oitavo e o nono dígitos
        v=v.replace(/(\d{4})(\d)/,"$1-$2")              //Coloca um hífen depois do bloco de quatro dígitos
        return v
    }

    function mascaracpf(v){
        v=v.replace(/\D/g,"")                    //Remove tudo o que não é dígito
        v=v.replace(/(\d{3})(\d)/,"$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
        v=v.replace(/(\d{3})(\d)/,"$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
                                                 //de novo (para o segundo bloco de números)
        v=v.replace(/(\d{3})(\d{1,2})$/,"$1-$2") //Coloca um hífen entre o terceiro e o quarto dígitos
        return v
    }

    function isDate(txtDate)
    {
        var currVal = txtDate;
        if(currVal == '')
            return false;

        //Declare Regex
        var rxDatePattern = /^([0-2][0-9]|(3)[0-1])(\/)(((0)[0-9])|((1)[0-2]))(\/)\d{4}$/;
        var dtArray = currVal.match(rxDatePattern); // is format OK?

        if (dtArray == null)
            return false;

        var dateSplit = txtDate.split("/")
        var dtMonth = dateSplit[1];
        var dtDay= dateSplit[0];
        var dtYear = dateSplit[2];

        if (dtMonth < 1 || dtMonth > 12)
            return false;
        else if (dtDay < 1 || dtDay> 31)
            return false;
        else if ((dtMonth==4 || dtMonth==6 || dtMonth==9 || dtMonth==11) && dtDay ==31)
            return false;
        else if (dtMonth == 2)
        {
            var isleap = (dtYear % 4 == 0 && (dtYear % 100 != 0 || dtYear % 400 == 0));
            if (dtDay> 29 || (dtDay ==29 && !isleap))
                return false;
        }
        return true;
    }

    function validaDataLancamento(){

        var dataLancamento = $("#dtLancamentoArquivo").val().split("/")
            dataLancamento = dataLancamento[2]+dataLancamento[1]+dataLancamento[0]
        var dtEmissaoArquivo = $("#dtEmissaoArquivo").val().split("/")
            dtEmissaoArquivo = dtEmissaoArquivo[2]+dtEmissaoArquivo[1]+dtEmissaoArquivo[0]

        if(dataLancamento < dtEmissaoArquivo)
            return false;

        return true;
    }

    function adicionarAnexo() {
        var divAnexos = $('#divAnexosFono');

        var divAnexo =
            ' <div class="row g-3"> ' +
            '    <div class="col-md-7"> ' +
            '          <label for="uploadArquivo" class="form-label">Upload de Arquivo</label> ' +
            '          <input type="file" class="btn btn-primary sbacem-primary" id="uploadArquivo" name="uploadArquivo" accept="*" />'+
        '    </div> ' +
            ' <div class="col-md-3"> '+
            '     <label for="tipoArquivoFono" class="form-label">Tipo de Arquivo</label> '+
            '     <select id="tipoArquivoFono" class="form-select"> '+
            '         <option value=""></option> '+
            '         <option value="documento">Documento</option> '+
            '         <option value="audio">Áudio</option> '+
            '     </select> '+
            ' </div> '+
        ' </div> ';

        divAnexos.append(divAnexo);
    }

    function dataAtual(){

        var today = new Date().toLocaleDateString('pt-BR');
        return today;

    }

    function exibeEscondeInstrumento(){
        if($("#cdCategAutPartCadFono").val() == "MA"){
            $("#instrumentosFono").parent().removeClass("d-none")
        }else{
            $("#instrumentosFono").parent().addClass("d-none")
            $("#instrumentosFono").val("")
            $("#codInstrumentosFono").val("")
        }
    }

    function exibeEscondeInstrumentoNCad(){
        if($("#cdCategAutPartNCadFono").val() == "MA"){
            $("#instrumentosNCadFono").parent().removeClass("d-none")
        }else{
            $("#instrumentosNCadFono").parent().addClass("d-none")
            $("#instrumentosNCadFono").val("")
            $("#codInstrumentosNCadFono").val("")
        }
    }

    function camposDefault(){

        $("#cdTerritorioArquivo").val("BR")
        $("#territorioArquivo").val("BRASIL")

    }

    function formatarData(data) {
        // Expressão regular para verificar se a data está no formato dd/mm/aaaa
        var regexBrasileiro = /^(\d{2})\/(\d{2})\/(\d{4})$/;

        // Expressão regular para verificar se a data está no formato aaaa-mm-dd
        var regexPadraoISO = /^(\d{4})-(\d{2})-(\d{2})$/;

        var dataFormatada = '';

        // Verifica se a data está no formato dd/mm/aaaa
        if (regexBrasileiro.test(data)) {
            var partes = data.match(regexBrasileiro);
            dataFormatada = partes[3] +"-"+ partes[2] +"-"+ partes[1];
        }
        // Verifica se a data está no formato aaaa-mm-dd
        else if (regexPadraoISO.test(data)) {
            var partes = data.match(regexPadraoISO);
            dataFormatada = partes[1] +"-"+ partes[2] +"-"+ partes[3];
        }
        // Se o formato não for reconhecido, retorna vazio ou lança um erro
        else {
            // Poderia ser inserido algum tratamento caso o formato não seja reconhecido
            // Por exemplo: throw new Error('Formato de data inválido');
            dataFormatada = '';
        }

        return dataFormatada;
    }


})();