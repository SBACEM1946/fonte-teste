tablePartObras = null;
tablePartObrasVisu = null;
tableObras = null;
tableSubTitObras = null;
tableSubTitObrasVisu = null;
tableRefObras = null;
tableRefObrasVisu = null;
divAnexosOriginal = null;
titular = null;
obrasSelecionadas = null;
(function() {
    "use strict";

   // loadObras("010101");//excluir e descomentar a 1480
    consultaDadosTitularLogado()
    loadParticipantes();
    loadSubTitulos();
    loadReferencias();
    divAnexosOriginal = document.getElementById("divAnexos")
    camposDefault()

    $('.tempo').mask('#00:00:00',{reverse: true});
    $('.percentual').mask('#00,00',{reverse: true});
    $('.link').mask('000');


// Função para gerar um PDF a partir do conteúdo do modal
    const gerarPDFModal = () => {
        const modalBodyElement = document.querySelector('#modalVisualizacao .modal-body');

        const pdf = new jspdf.jsPDF();
        const fontSize = 14;
        const pageWidth = pdf.internal.pageSize.width;

        pdf.setFont('Open Sans');
        pdf.setFontSize(fontSize);

// Definir o título do PDF
        pdf.setFontSize(18);
        pdf.text('Dados da Obra', 105, 15, null, null, 'center');
        pdf.setFontSize(fontSize);
// Definir a posição inicial para os campos
        let y = 30;

// Adicionar campos de input ao PDF
        var fields = document.querySelectorAll('#dadosObra input, #dadosObra select, #dadosObra textarea');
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
        let textWidth = pdf.getTextDimensions("Participante").w;

// Calcular a posição X para centralizar o texto
        let xPosition = (pageWidth - textWidth) / 2;

        pdf.text("Participantes", xPosition, y+10);
        pdf.setFontSize(fontSize);
// Salvar a posição Y atual antes de adicionar as tabelas
        const initialY = y+10;

// Adicionar tabelas ao PDF usando o plugin AutoTable
        pdf.autoTable({
            html: '#tablePartObrasVisu',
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
        textWidth = pdf.getTextDimensions("SubTítulos").w;

// Calcular a posição X para centralizar o texto
        xPosition = (pageWidth - textWidth) / 2;

        pdf.text("SubTítulos", xPosition, titulosY);
        pdf.setFontSize(fontSize);

        pdf.autoTable({
            html: '#tableSubTitObrasVisu',
            useCss: true,
            theme: 'grid',
            didParseCell: function (data) {
                data.cell.styles.font = 'Open Sans'; // Aplicar a fonte Open Sans para as células
            },
            startY: titulosY+10, // Definir a posição inicial da tabela abaixo dos campos
        });

        pdf.setFontSize(18);
        var titulosY = pdf.lastAutoTable.finalY + 20

// Calcular a largura do texto
        textWidth = pdf.getTextDimensions("Referências").w;

// Calcular a posição X para centralizar o texto
        xPosition = (pageWidth - textWidth) / 2;

        pdf.text("Referências", xPosition, titulosY);
        pdf.setFontSize(fontSize);

        pdf.autoTable({
            html: '#tableRefObrasVisu',
            useCss: true,
            theme: 'grid',
            didParseCell: function (data) {
                data.cell.styles.font = 'Open Sans'; // Aplicar a fonte Open Sans para as células
            },
            startY: titulosY+10, // Definir a posição inicial da tabela abaixo dos campos
        });

// Salvar o PDF
        pdf.save('Dados da Obra.pdf');
    };

// Evento de clique no botão para gerar o PDF
    document.getElementById('btnImprimir').addEventListener('click', gerarPDFModal);

    $('.btn-close-visualizacao').on('click', function() {
        $('#modalVisualizacao').modal('hide');
    });

    $(document).on('keyup','.caixa_alta',function(e){
        $(this).val($(this).val().toUpperCase());
    });

    $(document).on('change','#tipoPessoaPartNCadObras',function(event){
        $("#cpfCnpjPartNCadObras").val("")
    });

    $(document).on('change','#cpfCnpjPartNCadObras',function(event){

        if($("#tipoPessoaPartNCadObras").val() == "F"){

            this.value = mascaracpf(this.value)

            if(!validaCPF(this.value)){
                this.value = "";
                exibeMensagem("Atenção", "CPF inválido.", TOAST_STATUS.DANGER)
            }

        }else if($("#tipoPessoaPartNCadObras").val() == "J"){
            this.value = mascaracnpj(this.value)

            if(!validaCNPJ(this.value)){
                this.value = "";
                exibeMensagem("Atenção", "CNPJ inválido.", TOAST_STATUS.DANGER)
            }
        }

    })

    $(document).on('click','#btnCancelarObra',function(event){

        limparCampos();

    })

    $(document).on('click','#addPartExistObras',function(event){

        adicionarParticipCad();
    });

    $(document).on('click','#btnExcluirPartObra',function(event){

        excluiParticipante();
    });

    $(document).on('click','#btnEditarPartObra',function(event){

        editaParticipante();
    });

    $(document).on('click','#addSubTitObras',function(event){

        adicionarSubTitulo();
    })

    $(document).on('click','#editaSubTitObras',function(event){

        editarSubTitulo();
    });

    $(document).on('click','#excluiSubTitObras',function(event){

        excluirSubTitulo();
    })

    $(document).on('click','#addRefObras',function(event){

        adicionarReferencia();
    });

    $(document).on('click','#btnEditarReferencia',function(event){

        editarReferencia();
    });

    $(document).on('click','#btnExcluirReferencia',function(event){

        excluiReferencia();
    });

    $(document).on('click','#btnSalvarObra',function(event){

        if(validaCamposObra()) {

            if($("#idObra").val() == "" || $("#idObra").val() == null){

                if($("#uploadArquivo").val() != '' && $("#uploadArquivo").val() != null){
                    var dados = new FormData($("form[name='formArquivos']")[0]);
                    criaArquivoGED(true, dados)
                }else {
                    criaObra(null)
                }

            }else{

                if($("#uploadArquivo").val() != '' && $("#uploadArquivo").val() != null){
                    var dados = new FormData($("form[name='formArquivos']")[0]);
                    criaArquivoGED(false, dados)
                }else {
                    editaObra(null)
                }

            }

        }

    });

    $(document).on('click','#addArquivo',function(event){

        adicionarAnexo();

    });


    $(document).on('click','#btnModalTermo',function(event){
        $("#modalTermoObra").modal('show');
    })

    $(document).on('click','.fecharModalUpTermo',function(event){
        $("#modalTermoObra").modal('hide');
    })

    $(document).on('click','#btnUploadTermo',function(event){

        if($("#uploadTermo").val() == ""){
            exibeMensagem("Atenção", "Nenhum arquivo foi selecionado para upload", TOAST_STATUS.DANGER)
            return false;
        }else if(tableObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a obra para qual deseja realizar o upload do termo", TOAST_STATUS.DANGER)
            return false;
        }else if(tableObras.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 obra", TOAST_STATUS.DANGER)
            return false;
        }else{
            var dados = new FormData($("form[name='formTermo']")[0]);
            uploadTermos(dados, tableObras.rows( { selected: true } ).data());

        }
    })

    $(document).on('click','#btnExcluirObra',function(event){

        if(tableObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a obra que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            excluiObra(tableObras.rows( { selected: true } ).data());
        }
    })

    $(document).on('click','#btnEditarObra',function(event){

        if(tableObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a obra que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else if(tableObras.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 obra", TOAST_STATUS.DANGER)
            return false;
        }else{
            recuperaObra(tableObras.rows( { selected: true } ).data(), "E");
        }
    })

    $(document).on('click','#btnVisualizarObra',function(event){

        if(tableObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a obra que deseja visualizar", TOAST_STATUS.DANGER)
            return false;
        }else if(tableObras.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 obra", TOAST_STATUS.DANGER)
            return false;
        }else{
            recuperaObra(tableObras.rows( { selected: true } ).data(), "V");
        }
    })

    $(document).on('click','#addPartNCadObras',function(event){

        addPartNCadObras()
    });

    function criaArquivoGED(obraNova, dados){

        var idPasta = 0;

        if(!obraNova){
            idPasta  = $("#idPasta").val();
        }

        var titulo = $("#tituloArquivo").val()
        $("body").addClass("loading");
        $.ajax({
            url: '/associado/obras/salvaArquivo?nomeObraFonograma='+titulo+'&idPastaGED='+idPasta,
            async: true,
            type: "POST",
            cache : false,
            processData : false,
            contentType: false,
            data: dados,
            success : function(data) {
                console.log(data)
                $("body").removeClass("loading");

                if(obraNova){
                    criaObra(data)
                }else{
                    editaObra(data)
                }

            },error: function(data) {
                console.log(data);
                $("body").removeClass("loading");
                exibeMensagem("Atenção", "Problemas ao criar Obra", TOAST_STATUS.DANGER)
            },
        })
    }

    function criaObra(documentFolderGED){
        $("body").addClass("loading");

        if(documentFolderGED != null){
            var objetoObra = criaObjetoObra (JSON.parse(documentFolderGED))
        }else{
            var objetoObra = criaObjetoObra (null)
        }

        $.ajax({
            url: '/associado/obras/addObra',
            async: true,
            type: "POST",
            data: JSON.stringify(objetoObra),
            contentType: "application/json; charset=UTF-8",
            success : function(data) {
                console.log(data)
                //limparCampos();
                tableObras.ajax.reload();
                exibeMensagem("Sucesso", "Obra cadastrada com sucesso", TOAST_STATUS.SUCCESS)
                $("body").removeClass("loading");
            },error: function(data) {
                console.log(data);
                exibeMensagem("Atenção", "Problemas ao criar Obra", TOAST_STATUS.DANGER)
                $("body").removeClass("loading");
            },
        })
    }

    function editaObra(documentFolderGED){
        $("body").addClass("loading");

        if(documentFolderGED != null){
            var objetoObra = criaObjetoObra (JSON.parse(documentFolderGED))
        }else{
            var objetoObra = criaObjetoObra (null)
        }

        $.ajax({
            url: '/associado/obras/editObra',
            async: true,
            type: "POST",
            data: JSON.stringify(objetoObra),
            contentType: "application/json",
            success : function(data) {
                console.log(data)
                //limparCampos();
                tableObras.ajax.reload();
                exibeMensagem("Sucesso", "Obra editada com sucesso", TOAST_STATUS.SUCCESS)
                $("body").removeClass("loading");
            },error: function(data) {
                console.log(data);
                exibeMensagem("Atenção", "Problemas ao editar Obra", TOAST_STATUS.DANGER)
                $("body").removeClass("loading");
            },
        })
    }

    async function recuperaObra(obrasSelecionadas, modo){

        var idObra = obrasSelecionadas[0].IDOBRA;
        $("body").addClass("loading");
        $.ajax({
            url: '/associado/obras/recuperaDadosObra/'+idObra,
            async: true,
            type: "GET",
            data: "",
            contentType: "application/json",
            success : function(data) {
                console.log(data)
                limparCampos()

                if(modo == "E"){
                    preencheCampos(JSON.parse(data));
                }else if(modo == "V"){
                    abreModalVisualizacao(JSON.parse(data));
                }

                tableObras.rows().deselect();
                $("body").removeClass("loading");
            },
            error: function (jqXHR, textStatus, errorThrown) {
                $("body").removeClass("loading");
            }
        })

    }

    function abreModalVisualizacao(obra){

        $('#modalVisualizacao').modal({
            backdrop: 'true', // Ou 'static' para permitir apenas o fechamento por botões
            keyboard: true
        });

        $("#modalVisualizacao").modal('show');

        loadParticipantesVisu()
        loadReferenciasVisu()
        loadSubTitulosVisu()
        preencheCamposVisualizacao(obra);

    }

    function preencheCamposVisualizacao(obra){

        try {

            if(obra.OBRAS){

                if(tablePartObrasVisu.data().length > 0)
                    tablePartObrasVisu.clear().draw()

                if(tableSubTitObrasVisu.data().length > 0)
                    tableSubTitObrasVisu.clear().draw()

                if(tableRefObrasVisu.data().length > 0)
                    tableRefObrasVisu.clear().draw()

                obra = obra.OBRAS;

                $("#idObraVisu").val(obra.IDOBRA)
                $("#idPastaVisu").val(obra.IDPASTA)

                if(obra.CDECAD != undefined && obra.CDECAD != null)
                    $("#codECADObraVisu").val(obra.CDECAD)

                $("#obraNacionalVisu").prop('checked', obra.NACIONAL === "S");
                $("#obraNacionalVisu").prop( "disabled", true );

                $("#obraInstrumentalVisu").prop('checked', obra.INSTRUM === "S");
                $("#obraInstrumentalVisu").prop( "disabled", true );

                $("#letraVisu").val(obra.letra)
                $("#observacaoVisu").val(obra.observacao)
                $("#tituloArquivoVisu").val(obra.TITULO)
                $("#generoArquivoVisu").val(obra.DSGENERO)
                $("#cdGeneroArquivoVisu").val(obra.GENERO)
                $("#statusVisu").val(obra.SITCADOBRA)
                $("#cdIdiomaArquivoVisu").val(obra.SIGLAIDIOMA)
                $("#idiomaArquivoVisu").val(obra.DSSIGLAIDI)
                $("#cdTerritorioArquivoVisu").val(obra.SIGLAP)
                $("#territorioArquivoVisu").val(obra.TERRIT)
                $("#duracaoArquivoVisu").val(obra.DURACAO)

                if (obra.PARTICIPANTES)
                    for(var i=0; i<obra.PARTICIPANTES.length; i++) {

                        var participante = obra.PARTICIPANTES[i];

                        var oParticipante = new Object();
                        oParticipante.codigo = participante.CODPART
                        oParticipante.tipoSbacem = "T"
                        oParticipante.cpfCnpj = participante.CPFCNPJ
                        oParticipante.nome = participante.NOMPART
                        oParticipante.percentual = parseFloat(participante.PERCEN).toFixed(2).replace(".",",")
                        oParticipante.pseudonimo = participante.PSEUDO
                        oParticipante.codECAD = participante.CDECADPART
                        oParticipante.categAut = participante.DSCATEG
                        oParticipante.cdCateg = participante.IDCATEG
                        oParticipante.cdCategAut = participante.IDCATEGAUT
                        oParticipante.link = participante.LINK

                        tablePartObrasVisu.row.add(oParticipante).draw();

                    }

                if(obra.SUBTITULOS)
                    for(var i=0; i<obra.SUBTITULOS.length; i++) {

                        var subtitulo = obra.SUBTITULOS[i];

                        var oSubTitulo = new Object();
                        oSubTitulo.nome = subtitulo.NOMEOUTRO;
                        oSubTitulo.tipoTitulo = subtitulo.DSTPTITULO;
                        oSubTitulo.cdTipoTitulo = subtitulo.IDTPTITULO;
                        oSubTitulo.ativo = subtitulo.SITSUB;

                        tableSubTitObrasVisu.row.add(oSubTitulo).draw();

                    }

                if(obra.REFERENCIAS)
                    for(var i=0; i<obra.REFERENCIAS.length; i++) {

                        var referencia = obra.REFERENCIAS[i];

                        var oReferencia = new Object();
                        oReferencia.nome = referencia.DESCRICAO;
                        oReferencia.cdTipoCategoria = referencia.IDTIPOCATEG;
                        oReferencia.tipoCategoria = referencia.DSTIPOCATEG;

                        tableRefObrasVisu.row.add(oReferencia).draw();

                    }

            }else{
                exibeMensagem("Atenção", "Erro ao recuperar dados da obra", TOAST_STATUS.DANGER)
            }
        }catch (e) {
            console.log(e)
            exibeMensagem("Atenção", "Erro ao recuperar dados da obra", TOAST_STATUS.DANGER)
        }

    }

    function preencheCampos(obra){

        try {

            if(obra.OBRAS){

                obra = obra.OBRAS;

                $("#idObra").val(obra.IDOBRA)
                $("#idPasta").val(obra.IDPASTA)

                if(obra.CDECAD != undefined && obra.CDECAD != null)
                    $("#codECADObra").val(obra.CDECAD)

                $("#obraNacional").prop('checked', obra.NACIONAL === "S");
                $("#obraInstrumental").prop('checked', obra.INSTRUM === "S");

                $("#letra").val(obra.LETRA)
                $("#observacao").val(obra.OBSERVACAO)
                $("#tituloArquivo").val(obra.TITULO)
                $("#generoArquivo").val(obra.GENERO)
                $("#cdGeneroArquivo").val(obra.IDGENERO)
                $("#status").val(obra.SITCADOBRA)
                $("#cdIdiomaArquivo").val(obra.SIGLAIDIOMA)
                $("#idiomaArquivo").val(obra.DSSIGLAIDI)
                $("#cdTerritorioArquivo").val(obra.SIGLAP)
                $("#territorioArquivo").val(obra.TERRIT)
                $("#duracaoArquivo").val(obra.DURACAO)

                if (obra.PARTICIPANTES)
                    for(var i=0; i<obra.PARTICIPANTES.length; i++) {

                        var participante = obra.PARTICIPANTES[i];

                        var oParticipante = new Object();
                        oParticipante.codigo = participante.CODPART
                        oParticipante.tipoSbacem = "T"
                        oParticipante.cpfCnpj = participante.CPFCNPJ
                        oParticipante.nome = participante.NOMPART
                        oParticipante.percentual = parseFloat(participante.PERCEN).toFixed(2).replace(".",",")
                        oParticipante.pseudonimo = participante.PSEUDO
                        oParticipante.codECAD = participante.CDECADPART
                        oParticipante.categAut = participante.DSCATEG
                        oParticipante.cdCateg = participante.IDCATEG
                        oParticipante.cdCategAut = participante.IDCATEGAUT
                        oParticipante.link = participante.LINK

                        tablePartObras.row.add(oParticipante).draw();

                    }

                if(obra.SUBTITULOS)
                    for(var i=0; i<obra.SUBTITULOS.length; i++) {

                        var subtitulo = obra.SUBTITULOS[i];

                        var oSubTitulo = new Object();
                        oSubTitulo.nome = subtitulo.NOMEOUTRO;
                        oSubTitulo.tipoTitulo = subtitulo.DSTPTITULO;
                        oSubTitulo.cdTipoTitulo = subtitulo.IDTPTITULO;
                        oSubTitulo.ativo = subtitulo.SITSUB;

                        tableSubTitObras.row.add(oSubTitulo).draw();

                    }

                if(obra.REFERENCIAS)
                    for(var i=0; i<obra.REFERENCIAS.length; i++) {

                        var referencia = obra.REFERENCIAS[i];

                        var oReferencia = new Object();
                        oReferencia.nome = referencia.DESCRICAO;
                        oReferencia.cdTipoCategoria = referencia.IDTIPOCATEG;
                        oReferencia.tipoCategoria = referencia.DSTIPOCATEG;

                        tableRefObras.row.add(oReferencia).draw();

                    }

            }else{
                exibeMensagem("Atenção", "Erro ao recuperar dados da obra", TOAST_STATUS.DANGER)
            }
        }catch (e) {
            console.log(e)
            exibeMensagem("Atenção", "Erro ao recuperar dados da obra", TOAST_STATUS.DANGER)
        }

    }

    function uploadTermos(dados, obrasSelecionadas){

        if(obrasSelecionadas[0].idPasta == null || obrasSelecionadas[0].idPasta == undefined ||
            obrasSelecionadas[0].idPasta == ""){
            exibeMensagem("Atenção", "Não será possível enviar o termo para a obra selecionado. Entre em contato com o suporte!", TOAST_STATUS.DANGER);
            return false;
        }

        var idFolder = obrasSelecionadas[0].idPasta;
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

    function excluiObra(obrasSelecionadas){

        $("body").addClass("loading");

        var obra = new Object();
        obra.IDOBRA = obrasSelecionadas[0].IDOBRA;
        obra.OPER = "D";

/*        var obras = [];
        for(var i=0; i<obrasSelecionadas.length; i++){
            var obra = new Object()
            obra.idObra = obrasSelecionadas[i].IDOBRA
            obra.oper = "D"

            obras.push(obra)
        }

        oObras.obra = obras;*/

        $.ajax({
            url: '/associado/obras/excluiObra',
            async: true,
            type: "POST",
            data: JSON.stringify(obra),
            contentType: "application/json",
            success : function(data) {
                $("body").removeClass("loading");
                exibeMensagem("Sucesso", "Obra excluída com sucesso", TOAST_STATUS.SUCCESS)
                tableObras.rows().deselect();
                loadObras(titular.CODIGO);
            },
            error: function (jqXHR, textStatus, errorThrown) {
                $("body").removeClass("loading");
                console.log(errorThrown)
                exibeMensagem("Atenção", "Erro ao excluir as obra(s) selecionada(s)", TOAST_STATUS.DANGER)
            }
        })

    }

    function validaCamposObra(){

        // if($("#letra").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar a letra da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#tituloArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar o título da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#cdGeneroArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar o gênero da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#cdIdiomaArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar o idioma da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#cdTerritorioArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar o território da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#duracaoArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar a duração da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
         //if($("#uploadArquivo").val() == "" && ($("idObra").val() == "" || $("idObra").val() == null) ){
        //     exibeMensagem("Atenção", "É obrigatório informar o arquivo da obra", TOAST_STATUS.DANGER)
        //     return false;
        // }
        //
        // if($("#tipoArquivo").val() == ""){
        //     exibeMensagem("Atenção", "É obrigatório informar o tipo de arquivo", TOAST_STATUS.DANGER)
        //     return false;
        // }

        if(tablePartObras.data().length == 0){
            exibeMensagem("Atenção", "É obrigatório informar ao menos 1 participante", TOAST_STATUS.DANGER)
            return false;
        }else{
            var percentual = 0;
            for(var i=0; i<tablePartObras.data().length; i++){
                percentual += parseFloat(tablePartObras.data()[i].percentual.replace(",","."))
            }
            if(percentual != 100){
                exibeMensagem("Atenção", "A soma do percentual de participantes deve ser de 100%", TOAST_STATUS.DANGER)
                return false;
            }
            //titular.CPFCNPJ
            //var titularExistente = $.grep(tablePartObras.data(), function(e){ return e.cpfCnpj == "10897030745"; });
            var titularExistente = $.grep(tablePartObras.data(), function(e){ return e.cpfCnpj == titular.CPFCNPJ });
            if (titularExistente.length === 0) {
                exibeMensagem("Atenção", "O usuário logado no portal precisa ser um dos participantes da Obra", TOAST_STATUS.DANGER)
                return false;
            }
            if(!verificaPercentualEditores()){
                exibeMensagem("Atenção", "O percentual de todos os Editores não pode ultrapassar 50%", TOAST_STATUS.DANGER)
                return false;
            }
        }

        if(!$("#termosUsoAceito").is(":checked")){
            exibeMensagem("Atenção", "É obrigatório o aceite no termo de uso.", TOAST_STATUS.DANGER)
            return false;
        }
        return true;
    }

    function adicionarReferencia(){

        if($("#nomeRefObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome", TOAST_STATUS.DANGER)

            return;
        }

        if($("#tipoCategoriaObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Tipo de Categoria", TOAST_STATUS.DANGER)

            return;
        }

        var referencia = new Object();
        referencia.nome = $("#nomeRefObras").val()
        referencia.tipoCategoria = $("#tipoCategoriaObras").val()
        referencia.cdTipoCategoria = $("#cdTipoCategoriaObras").val()

        tableRefObras.row.add(referencia).draw();

        $("#nomeRefObras").val("")
        $("#tipoCategoriaObras").val("")
        $("#cdTipoCategoriaObras").val("")

    }

    function excluiReferencia(){

        if(tableRefObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a referência que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            tableRefObras.row('.selected').remove().draw(false);
        }

    }

    function editarReferencia(){

        if(tableRefObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione a referência que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else{

            let dadosReferencia = tableRefObras.rows( { selected: true } ).data()[0];
            $("#nomeRefObras").val(dadosReferencia.nome)
            $("#cdTipoCategoriaObras").val(dadosReferencia.cdTipoCategoria)
            $("#tipoCategoriaObras").val(dadosReferencia.tipoCategoria)

            tableRefObras.row('.selected').remove().draw(false);
        }

    }

    function adicionarSubTitulo(){

        if($("#nomeSubstituloObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome", TOAST_STATUS.DANGER)

            return;
        }

        if($("#tipoTituloObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Tipo do Título", TOAST_STATUS.DANGER)

            return;
        }

        var subTitulo = new Object();
        subTitulo.nome = $("#nomeSubstituloObras").val()
        subTitulo.tipoTitulo = $("#tipoTituloObras").val()
        subTitulo.cdTipoTitulo = $("#cdTipoTituloObras").val()
        subTitulo.ativo = $("#subTituloAtivo").is(":checked") == true ? "S" : "N"

        tableSubTitObras.row.add(subTitulo).draw();

        $("#nomeSubstituloObras").val("")
        $("#tipoTituloObras").val("")
        $("#cdTipoTituloObras").val("")
        $("#subTituloAtivo").prop('checked', false);

    }

    function excluirSubTitulo(){

        if(tableSubTitObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o SubTítulo que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            tableSubTitObras.row('.selected').remove().draw(false);
        }

    }

    function editarSubTitulo(){

        if(tableSubTitObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o SubTítulo que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else{

            let dadosSubtitulo = tableSubTitObras.rows( { selected: true } ).data()[0];
            $("#nomeSubstituloObras").val(dadosSubtitulo.nome)
            $("#cdTipoTituloObras").val(dadosSubtitulo.cdTipoTitulo)
            $("#tipoTituloObras").val(dadosSubtitulo.tipoTitulo)

            if(dadosSubtitulo.ativo == "N"){
                $("#subTituloAtivo").prop("checked", false);
            }else{
                $("#subTituloAtivo").prop("checked", true);
            }

            tableSubTitObras.row('.selected').remove().draw(false);
        }

    }

    function adicionarParticipCad(){

        if($("#partCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#cdPartCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar um dos participantes apresentados na lista de consulta", TOAST_STATUS.DANGER)

            //return;
        }

        if($("#categAutPartCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Categoria Autoral do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#percPartCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Percentual de Participação", TOAST_STATUS.DANGER)

            return;
        }

        if($("#cdCategPartCadObras").val() == "E"){
            if($("#linkPartCadObras").val() == "") {

                exibeMensagem("Atenção", "É obrigatório informar o Link para o Editor", TOAST_STATUS.DANGER)

                return;
            }else {

                var linkExistente = $.grep(tablePartObras.data(), function(e){ return e.link == $("#linkPartCadObras").val() ; });

                if(linkExistente.length == 0) {

                    exibeMensagem("Atenção", "O link informado não existe", TOAST_STATUS.DANGER)

                    return;
                }

            }
        }

        if(tablePartObras.data().length == 0 && $("#cdCategPartCadObras").val() == "E"){
            exibeMensagem("Atenção", "Não é possível incluir Editor sem Autor(es) cadastrado(s)", TOAST_STATUS.DANGER)

            return;
        }

        var participante = new Object();
        participante.codigo = $("#cdPartCadObras").val()
        participante.codECAD = $("#cdEcadPartCadObras").val()
        participante.tipoSbacem = "T";
//retornar

        var maiorLink = "1";

        if(tablePartObras.data().length > 0){
            var dadosPart = tablePartObras.data();
            var maiorLink = _.max(dadosPart , function(dadosPart ){ return dadosPart.link; });
            maiorLink = String(parseInt(maiorLink.link) + 1);
        }

        if($("#cdCategPartCadObras").val() != "E"){
            participante.link   = maiorLink.padStart(3,"0");
        }else{
            participante.link   = $("#linkPartCadObras").val()
        }

        participante.cpfCnpj = $("#cpfPartCadObras").val()
        participante.nome = $("#partCadObras").val()
        participante.percentual = $("#percPartCadObras").val()
        participante.pseudonimo = $("#pseudoPartCadObras").val()
        participante.cdCategAut = $("#cdCategAutPartCadObras").val()
        participante.categAut = $("#categAutPartCadObras").val()
        participante.cdCateg    = $("#cdCategPartCadObras").val()

        tablePartObras.row.add(participante).draw();

        limparCamposPartCad()

        exibeEscondeLinkPart("", "linkPartCadObras")
    }

    function excluiParticipante(){

        if(tablePartObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o participante que deseja excluir", TOAST_STATUS.DANGER)
            return false;
        }else{
            tablePartObras.row('.selected').remove().draw(false);
        }
    }

    function editaParticipante(){

        if(tablePartObras.rows( { selected: true } ).data()[0] == undefined){
            exibeMensagem("Atenção", "Selecione o participante que deseja editar", TOAST_STATUS.DANGER)
            return false;
        }else if(tablePartObras.rows( { selected: true } ).data().length >1){
            exibeMensagem("Atenção", "Selecione somente 1 participante", TOAST_STATUS.DANGER)
            return false;
        }else if(tablePartObras.rows( { selected: true } ).data()[0].codigo == "" || tablePartObras.rows( { selected: true } ).data()[0].codigo == null){
            exibeMensagem("Atenção", "Somente titulares cadastrados podem ser editados", TOAST_STATUS.DANGER)
            return false;
        }else{
            preencheParticipanteObra(tablePartObras.row('.selected').data());
            let item = tablePartObras.row('.selected').data()
            tablePartObras.row('.selected').remove().draw(false);

            exibeEscondeLinkPart(item.cdCateg, "linkPartCadObras")
        }
    }

    function preencheParticipanteObra(registro){

        $("#idPartCadObras").val(registro.id)
        $("#cdPartCadObras").val(registro.codigo)
        $("#cdEcadPartCadObras").val(registro.codECAD)
        $("#cpfPartCadObras").val(registro.cpfCnpj)
        $("#pseudoPartCadObras").val(registro.pseudonimo)
        $("#partCadObras").val(registro.nome)
        $("#cdCategAutPartCadObras").val(registro.cdCategAut)
        $("#cdCategPartCadObras").val(registro.cdCategAut)
        $("#categAutPartCadObras").val(registro.categAut)
        $("#percPartCadObras").val(registro.percentual)

    }

    function addPartNCadObras(){

        if($("#tipoPessoaPartNCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Tipo de Pessoa do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#nomePartNCadObras").val() == "" && $("#pseudPartNCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Nome ou Pseudônimo do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#categAutPartNCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar a Categoria Autoral do participante", TOAST_STATUS.DANGER)

            return;
        }

        if($("#percPartNCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Percentual de participação", TOAST_STATUS.DANGER)

            return;
        }

        if($("#cdCategPartNCadObras").val() == "E" && $("#linkPartNCadObras").val() == ""){

            exibeMensagem("Atenção", "É obrigatório informar o Link para o Editor", TOAST_STATUS.DANGER)

            return;
        }

        var participante = new Object();
        participante.codigo = ""
        participante.codECAD = ""

        if($("#cdCategPartNCadObras").val() != "E"){
            var link = ""+(tablePartObras.data().length + 1)
            participante.link   = link.padStart(3,"0");
        }else{
            participante.link   = $("#linkPartNCadObras").val()
        }

        participante.tipoSbacem = $("#tipoPessoaPartNCadObras").val()
        participante.nome = $("#nomePartNCadObras").val()
        participante.cpfCnpj = ""
        participante.percentual = $("#percPartNCadObras").val()
        participante.pseudonimo = $("#pseudPartNCadObras").val()
        participante.cdCateg = $("#cdCategPartNCadObras").val()
        participante.cdCategAut = $("#cdCategAutPartNCadObras").val()
        participante.categAut = $("#categAutPartNCadObras").val()

        tablePartObras.row.add(participante).draw();

        limparCamposPartNCad()

        exibeEscondeLinkPart("", "linkPartNCadObras")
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

    $('#idiomaArquivo').autoComplete({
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
                registros = retornaDatasets("listarIdioma");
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
        $("#cdIdiomaArquivo").val(item.CODIGO)

    });

    $('#territorioArquivo').autoComplete({
        resolver: 'custom',
        minLength: 2,
        formatResult: function (item) {
            return {
                value: item.CODIGO,
                text:  item.DESCRICAO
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

    $('#categAutPartCadObras').autoComplete({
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
                registros = retornaDatasets("listarCategoriaAutoral");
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
        $("#cdCategAutPartCadObras").val(item.CODIGO)
        $("#cdCategPartCadObras").val(item.COD_CATEGORIA)
        exibeEscondeLinkPart(item.COD_CATEGORIA, "linkPartCadObras")
    });

    $('#categAutPartNCadObras').autoComplete({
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
                registros = retornaDatasets("listarCategoriaAutoral");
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
        $("#cdCategAutPartNCadObras").val(item.CODIGO)
        $("#cdCategPartNCadObras").val(item.COD_CATEGORIA)
        exibeEscondeLinkPart(item.COD_CATEGORIA, "linkPartNCadObras")
    });

    function exibeEscondeLinkPart(codCategoria, campo){

        if(codCategoria == "E"){
            $("#"+campo).parent().removeClass("d-none")
        }else{
            $("#"+campo).parent().addClass("d-none")
            $("#"+campo).val("")
        }

    }

    $('#tipoCategoriaObras').autoComplete({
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
                registros = retornaDatasets("listarTipoCategoria");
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
        $("#cdTipoCategoriaObras").val(item.CODIGO)

    });

    $('#partCadObras').autoComplete({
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
/*               registros = listaTitulares(q)
                $.each(registros, function(k, o) {
                    if (o.NOME.toUpperCase().indexOf(q) != -1) {
                        pages.push(o);
                    }
                });
                loadingImg.remove();
                callback(pages)*/
                var objetoFiltro = new Object();
                objetoFiltro.filtro = q;
                $.ajax({
                    url: '/associado/obras/listaTitulares',
                    async: true,
                    type: "POST",
                    data: JSON.stringify(objetoFiltro),
                    contentType: "application/json",
                    success: function(response) {
                        var pages = [];
                        if (response === null || response == "") {
                            exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER)
                        }else{
                            var retorno = jQuery.parseJSON(response);

                            $.each(retorno, function(k, o) {
                                if (o.NOME.toUpperCase().indexOf(q) != -1) {
                                    pages.push(o);
                                }
                            });
                        }

                        callback(pages);
                    },
                    error: function(xhr, status, error) {
                        exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER)
                    }
                });
            }
        }
    }).on('autocomplete.select', function (evt, item) {
        $("#cdPartCadObras").val(item.CODIGO)
        $("#cdEcadPartCadObras").val(item.CODECAD)
        $("#cpfPartCadObras").val(item.CPFCNPJ)
        $("#partCadObras").val(item.NOME)
        $("#pseudoPartCadObras").val(item.pseudonimo)
    });

    $('#tipoTituloObras').autoComplete({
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
                registros = retornaDatasets("listarTipoTitulo");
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
        $("#cdTipoTituloObras").val(item.CODIGO)

    });

    function criaObjetoObra(documentFolderGED){

        var obra = new Object()

        var id = "0";
        if($("#idObra").val() != ""){
            id = $("#idObra").val();
            obra.OPER = "A"
        }else{
            obra.OPER = "I"
        }

        obra.IDOBRA = id;
        obra.CODECAD = $("#codECADObra").val()
        obra.NACIONAL = $("#obraNacional").is(":checked") == true ? "S" : "N"
        obra.INSTRUMENTAL = $("#obraInstrumental").is(":checked") == true ? "S" : "N"
        obra.LETRA = $("#letra").val()
        obra.OBSERVACAO = $("#observacao").val()
        obra.TITULO = $("#tituloArquivo").val()
        obra.IDGENERO = $("#cdGeneroArquivo").val()
        obra.GENERO = $("#generoArquivo").val()
        obra.STATUS = "pendente"
        obra.IDIDIOMA = $("#cdIdiomaArquivo").val()
        obra.IDIOMA = $("#idiomaArquivo").val()
        obra.IDSIGLAPAIS = $("#cdTerritorioArquivo").val()
        obra.TERRITORIO = $("#territorioArquivo").val()
        obra.DURACAO = $("#duracaoArquivo").val()

        if(documentFolderGED != null){
            obra.ARQUIVO = documentFolderGED.idDocument;
            obra.PASTA = documentFolderGED.idFolder;
        }else{
            obra.ARQUIVO = "";
            obra.PASTA = $("#idPasta").val();
        }

        obra.NOMETITULAR = titular.NOME;
        obra.CPFCNPJTITULAR = titular.CPFCNPJ;
        obra.CODIGOECADTITULAR = titular.CODECAD;
        obra.CODIGOTITULAR = titular.CODIGO;

        obra.PARTICIPANTES = percorreParticipantes();
        obra.SUBTITULOS    = percorreSubTitulos();
        obra.REFERENCIAS   = percorreReferencias();

        return obra;
    }

    function percorreReferencias(){

        var referencias = [];

        for(var i=0; i<tableRefObras.data().length; i++){
            var referencia = new Object()
            referencia.DESCRICAO = tableRefObras.data()[i].nome
            referencia.TIPOCATEGORIA = tableRefObras.data()[i].tipoCategoria
            referencia.IDTIPOCATEG = tableRefObras.data()[i].cdTipoCategoria

            referencias.push(referencia)

        }
        return referencias;
    }

    function percorreSubTitulos(){

        var subTitulos = [];

        for(var i=0; i<tableSubTitObras.data().length; i++){
            var subTitulo = new Object()
            subTitulo.NOMEOUTRO = tableSubTitObras.data()[i].nome
            subTitulo.TIPOTITULO = tableSubTitObras.data()[i].tipoTitulo
            subTitulo.IDTPTITULO = tableSubTitObras.data()[i].cdTipoTitulo
            subTitulo.SITSUB = tableSubTitObras.data()[i].ativo

            subTitulos.push(subTitulo)

        }
        return subTitulos;
    }

    function percorreParticipantes(){

        var participantes = [];

        for(var i=0; i<tablePartObras.data().length; i++){
            var participante = new Object()
            participante.IDPARTICIPANTE = tablePartObras.data()[i].id
            participante.CODIGO = tablePartObras.data()[i].codigo
            participante.NOMPART = tablePartObras.data()[i].nome
            participante.CDECADPART = tablePartObras.data()[i].codECAD
            participante.CPFCNPJ = tablePartObras.data()[i].cpfCnpj
            participante.PSEUDO = tablePartObras.data()[i].pseudonimo
            participante.tipoSbacem = tablePartObras.data()[i].tipoSbacem
            participante.PERCEN = parseFloat(tablePartObras.data()[i].percentual.replace(",","."))
            participante.IDCATEGAUT = tablePartObras.data()[i].cdCategAut
            participante.DSCATEG = tablePartObras.data()[i].categAut
            participante.IDCATEG = tablePartObras.data()[i].cdCateg
            participante.LINK = tablePartObras.data()[i].link

            participantes.push(participante)

        }
        return participantes;
    }

    function listaTitulares(filtro){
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
                if (data === null || data == "") {
                    // Tratamento de erro quando o retorno é vazio ou nulo
                    exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER)
                } else {
                    retorno = jQuery.parseJSON(data);
                }
            },
            error: function(xhr, status, error) {
                exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER)
            }
        })
        return retorno;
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

    function loadReferenciasVisu() {

        tableRefObrasVisu = $('#tableRefObrasVisu').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: false,
            paging: false,
            searching: false,
            columnDefs: [
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {data: 'nome'},
                {data: 'tipoCategoria'},
                {data: 'cdTipoCategoria'}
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

    async function loadReferencias() {

        tableRefObras = await $('#tableRefObras').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: true,
            columnDefs: [
                {
                    target: 2,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {data: 'nome'},
                {data: 'tipoCategoria'},
                {data: 'cdTipoCategoria'}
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

    function loadSubTitulosVisu() {

        tableSubTitObrasVisu = $('#tableSubTitObrasVisu').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: false,
            paging: false,
            searching: false,
            columnDefs: [
                {
                    target: 3,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {data: 'nome'},
                {data: 'tipoTitulo'},
                {data: 'ativo'},
                {data: 'cdTipoTitulo'}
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

    async function loadSubTitulos() {

        tableSubTitObras = await $('#tableSubTitObras').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            "bDestroy": true,
            select: true,
            columnDefs: [
                {
                    target: 4,
                    visible: false,
                    searchable: false,
                }
            ],
            columns: [
                {
                    class: 'details-control',
                    orderable: false,
                    data: null,
                    defaultContent: '',
                },
                {data: 'nome'},
                {data: 'tipoTitulo'},
                {data: 'ativo'},
                {data: 'cdTipoTitulo'}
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

        tablePartObrasVisu = $('#tablePartObrasVisu').DataTable({
            dom: '<"table-title"> frtip',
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
            ],
            columns: [
                {data: 'codigo'},
                {data: 'codECAD'},
                {data: 'link'},
                {data: 'tipoSbacem'},
                {data: 'cpfCnpj'},
                {data: 'nome'},
                {data: "pseudonimo"},
                {data: "percentual"},
                {data: "cdCategAut"},
                {data: "categAut"},
                {data: "cdCateg"}
            ],
            order: [[1, 'desc']],

            language: {
                "sProcessing": "Processando...",
                "sLengthMenu": "Mostrar _MENU_ registros",
                "sZeroRecords": "Nenhum registro encontrado",
                "sEmptyTable": "Nenhum dado disponível para visualização",
                "sInfo": "Exibindo de _START_ a _END_ de um total de _TOTAL_ registros",
                "sInfoEmpty": "",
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

    async function loadParticipantes() {

        tablePartObras = await $('#tablePartObras').DataTable({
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
            ],
            columns: [
                {data: 'codigo'},
                {data: 'codECAD'},
                {data: 'link'},
                {data: 'tipoSbacem'},
                {data: 'cpfCnpj'},
                {data: 'nome'},
                {data: "pseudonimo"},
                {data: "percentual"},
                {data: "cdCategAut"},
                {data: "categAut"},
                {data: "cdCateg"}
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

    async function loadObras(codigoTitular) {
        //$('.modalLoading').modal('show');
        tableObras =  $('#tableObras').DataTable({
            dom: 'Bfrtlip',
            responsive: true,
            select: {
                style: 'single' // Configuração para permitir apenas uma seleção
            },
            ajax: {
                url: '/associado/obras/listaObrasPorTitular/'+codigoTitular,
                dataSrc: ''
            },
            "bDestroy": true,
            columnDefs: [],
            columns: [
                {
                    class: 'details-control',
                    orderable: false,
                    data: null,
                    defaultContent: '',
                },
                {data: 'IDOBRA'}, // Adjust the data fields to match the JSON structure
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
        //$('.modalLoading').modal('hide');
    }

    function limparCampos(){

        $("#idObra").val("")
        $("#idPasta").val("")
        $("#codECADObra").val("")
        $("#observacao").val("")
        $("#letra").val("")
        $("#tituloArquivo").val("")
        $("#cdGeneroArquivo").val("")
        $("#generoArquivo").val("")
        $("#cdIdiomaArquivo").val("")
        $("#idiomaArquivo").val("")
        $("#cdTerritorioArquivo").val("")
        $("#territorioArquivo").val("")
        $("#duracaoArquivo").val("")
        $("#uploadArquivo").val("")
        $("#b64UploadArquivo").val("")

        limparCamposPartCad()
        limparCamposPartNCad()
        tablePartObras.clear().draw()
        tableSubTitObras.clear().draw()
        tableRefObras.clear().draw()

        $("#uploadArquivo").val("")

        $("#obraNacional").prop('checked', true);
        $("#obraInstrumental").prop('checked', false);
        $("#termosUsoAceito").prop('checked', false);

    }
    function limparCamposPartNCad(){

        $("#tipoPessoaPartNCadObras").val("")
        $("#nomePartNCadObras").val("")
        $("#percPartNCadObras").val("")
        $("#pseudPartNCadObras").val("")
        $("#categAutPartNCadObras").val("")
        $("#cdCategAutPartNCadObras").val("")
        $("#cdCategPartNCadObras").val("")

    }

    function limparCamposPartCad(){

        $("#cpfPartCadObras").val("")
        $("#pseudoPartCadObras").val("")
        $("#cdPartCadObras").val("")
        $("#cdEcadPartCadObras").val("")
        $("#partCadObras").val("")
        $("#percPartCadObras").val("")
        $("#cdCategAutPartCadObras").val("")
        $("#categAutPartCadObras").val("")
        $("#cdCategpartCadObras").val("")

    }

    function consultaDadosTitularLogado(){

        try{
            var dadosTitular = recuperaDadosTitular("")
            dadosTitular.then(function(usuarioLogado) {

                titular = usuarioLogado;

                var participante = new Object();
                participante.codigo = usuarioLogado.CODIGO
                //participante.codigo  = "00000001"
                participante.codECAD = usuarioLogado.CODECAD
                participante.tipoSbacem = "T";
                participante.link   = "001"
                participante.cpfCnpj = usuarioLogado.CPFCNPJ
                participante.nome = usuarioLogado.NOME
                participante.percentual = "100,00"
                participante.pseudonimo = usuarioLogado.PSEUDO
                //participante.pseudonimo = "TESTE"

                if(usuarioLogado.CPFCNPJ.length == 11){
                    participante.cdCategAut = "CA"
                    participante.categAut = "COMPOSITOR AUTOR"
                    participante.cdCateg    = "A"
                }else{
                    participante.cdCategAut = "E"
                    participante.categAut = "EDITOR"
                    participante.cdCateg    = "E"
                }

                tablePartObras.row.add(participante).draw();
                loadObras(participante.codigo);
            }).catch(function(error) {
                console.log(error);
            });

        }catch (e) {
            console.log(e)
        }

    }

    function verificaPercentualEditores(){

        var editores = _.where(tablePartObras.data(), {cdCateg: "E"});
        var percentualTotal = 0;
        var retorno = true;

        for(var i=0; i<editores.length; i++){
            var percentualEditor = parseFloat(editores[i].percentual.replace(",", "."))
            percentualTotal += percentualEditor
        }
        if(percentualTotal > 50)
            retorno = false;

        return retorno;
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

    function adicionarAnexo() {
        var divAnexos = $('#divAnexos');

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

    function camposDefault(){

        $("#cdTerritorioArquivo").val("BR")
        $("#territorioArquivo").val("BRASIL")

    }

    // Função para validar CPF
    function validaCPF(cpf) {
        cpf = cpf.replace(/[^\d]+/g, '');
        if (cpf.length !== 11) return false;
        if (
            cpf === '00000000000' ||
            cpf === '11111111111' ||
            cpf === '22222222222' ||
            cpf === '33333333333' ||
            cpf === '44444444444' ||
            cpf === '55555555555' ||
            cpf === '66666666666' ||
            cpf === '77777777777' ||
            cpf === '88888888888' ||
            cpf === '99999999999'
        ) {
            return false;
        }
        let add = 0;
        for (let i = 0; i < 9; i++) {
            add += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let rev = 11 - (add % 11);
        if (rev === 10 || rev === 11) {
            rev = 0;
        }
        if (rev !== parseInt(cpf.charAt(9))) {
            return false;
        }
        add = 0;
        for (let i = 0; i < 10; i++) {
            add += parseInt(cpf.charAt(i)) * (11 - i);
        }
        rev = 11 - (add % 11);
        if (rev === 10 || rev === 11) {
            rev = 0;
        }
        if (rev !== parseInt(cpf.charAt(10))) {
            return false;
        }
        return true;
    }

// Função para validar CNPJ
    function validaCNPJ(cnpj) {
        cnpj = cnpj.replace(/[^\d]+/g, '');
        if (cnpj.length !== 14) return false;
        if (
            cnpj === '00000000000000' ||
            cnpj === '11111111111111' ||
            cnpj === '22222222222222' ||
            cnpj === '33333333333333' ||
            cnpj === '44444444444444' ||
            cnpj === '55555555555555' ||
            cnpj === '66666666666666' ||
            cnpj === '77777777777777' ||
            cnpj === '88888888888888' ||
            cnpj === '99999999999999'
        ) {
            return false;
        }
        let a = new Array();
        let b = 0;
        const c = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
        for (let i = 0; i < 12; i++) {
            a[i] = cnpj.charAt(i);
            b += a[i] * c[i + 1];
        }
        let x;
        if ((x = b % 11) < 2) {
            a[12] = 0;
        } else {
            a[12] = 11 - x;
        }
        b = 0;
        for (let y = 0; y < 13; y++) {
            b += a[y] * c[y];
        }
        if ((x = b % 11) < 2) {
            a[13] = 0;
        } else {
            a[13] = 11 - x;
        }
        if (cnpj.charAt(12) != a[12] || cnpj.charAt(13) != a[13]) {
            return false;
        }
        return true;
    }


})();