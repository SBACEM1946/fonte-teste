<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>

<link type="text/css" rel="stylesheet" href="css/datatable/jquery.dataTables.min.css" />
<link type="text/css" rel="stylesheet" href="css/obraseFonogramas.css"/>
<link type="text/css" rel="stylesheet" href="css/bootstrap-datepicker/bootstrap-datepicker.css"/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Cadastro de Fonograma Online</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Fonogramas</li>
            </ol>
        </nav>
    </div>

    <section class="section">
        <form name="formFonograma" >
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <div class="form-data">
                            <div class="row g-3">
                                <div class="col-md-2">
                                    <input type="hidden" class="form-control form-control-sm" id="idPasta" readonly/>
                                    <label for="idFonograma" class="form-label">Id</label>
                                    <input type="text" class="form-control form-control-sm campo-desativado" id="idFonograma" readonly/>
                                </div>
                                <div class="col-md-2">
                                    <label for="codEcadFono" class="form-label">Cód. ECAD</label>
                                    <input type="text" class="form-control form-control-sm" id="codEcadFono" readonly/>
                                </div>
                                <div class="col-md-2">
                                    <label for="codISRC" class="form-label">ISRC</label>
                                    <input type="text" class="form-control form-control-sm" id="codISRC" />
                                </div>

                                <div class="col-md-2">
                                    <label for="seqISRC" class="form-label">Próximo Sequencial</label>
                                    <input type="text" class="form-control form-control-sm" id="seqISRC" />
                                </div>

                                <div class="col-md-2 d-none">
                                    <label for="agregador" class="form-label">Agregador</label>
                                    <input type="text" class="form-control form-control-sm" id="agregador" />
                                </div>

                                <div class="col-md-3 pt-md-4">
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="checkbox" id="ISRCAutomatico" value="ISRC" checked/>
                                        <label class="form-check-label" for="ISRCAutomatico">ISRC. Automático</label>
                                    </div>
                                </div>

                                <div class="col-md-3 pt-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" data-toggle="modal" data-target="#modalObs">Observação</button>
                                </div>
                            </div>
                            <h5 class="card-title">Arquivos</h5>
                            <div class="row g-3">
                                <div class="col-md-2">
                                    <label for="idArquivo" class="form-label">ID</label>
                                    <input type="text" class="form-control form-control-sm" id="idArquivo" readonly/>
                                </div>
                                <div class="col-md-4">
                                    <label for="tituloArquivo" class="form-label">Título (Obra)</label>
                                    <input type="search" class="form-control form-control-sm label-info" placeholder="Comece a digitar para iniciar a pesquisa" data-filterMinChars="1" autocomplete="off" id="tituloArquivo"/>
                                </div>

                                <div class="col-md-2">
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="checkbox" id="obraPendente" value="obraPendente"  />
                                        <label class="form-check-label" for="obraPendente">Obra pendente de identificação</label>
                                    </div>
                                </div>
                                <div class="col-md-4 d-none">
                                    <label for="tituloObraNaoIdentificada" class="form-label">Título</label>
                                    <input type="input" class="form-control form-control-sm caixa_alta" autocomplete="off"  id="tituloObraNaoIdentificada" readonly/>
                                </div>


                            </div>
                            <div class="row g-3 ">

                                <div class="col-md-12 pt-md-12">
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="checkbox" id="arquivoNacional" value="nacional" checked />
                                        <label class="form-check-label" for="arquivoNacional">Nacional</label>
                                    </div>
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="checkbox" id="arquivoPubliSimult" value="publiSimult" />
                                        <label class="form-check-label" for="arquivoPubliSimult">Publicação Simultânea</label>
                                    </div>
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="checkbox" id="arquivoInstr" value="instrumental" />
                                        <label class="form-check-label" for="arquivoInstr">Instrumental</label>
                                    </div>
                                </div>

                            </div>
                            <div class="row g-3 pt-md-3">
                                <div class="col-md-4">
                                    <label for="territorioArquivo" class="form-label">Território</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdTerritorioArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off"  id="territorioArquivo" />
                                </div>
                                <div class="col-md-4">
                                    <label for="publicacaoArquivo" class="form-label">Publicação</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdPublicacaoArquivo" />
                                    <input type="text" class="form-control form-control-sm caixa_alta" id="publicacaoArquivo" />
                                </div>
                                <div class="col-md-4">
                                    <label for="generoArquivo" class="form-label">Gênero</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdGeneroArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="generoArquivo" />
                                </div>

                                <div class="col-md-3">
                                    <label for="duracaoArquivo" class="form-label">Duração</label>
                                    <input type="text" class="form-control form-control-sm tempo" id="duracaoArquivo" />
                                </div>
                                <div class="col-md-3">
                                    <label for="tipoMidiaArquivo" class="form-label">Tipo de Mídia</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdTipoMidiaArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="tipoMidiaArquivo" />
                                </div>
                                <div class="col-md-3">
                                    <label for="classificacaoArquivo" class="form-label">Classificação</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdClassificacaoArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="classificacaoArquivo" />
                                </div>
                                <div class="col-md-3">
                                    <label for="pacoteArquivo" class="form-label">Código do Pacote</label>
                                    <input type="hidden" class="form-control form-control-sm" id="codigoPacoteArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" id="pacoteArquivo" />
                                </div>


                                <div class="col-md-3">
                                    <label for="arranjoArquivo" class="form-label">Tipo do Arranjo</label>
                                    <input type="hidden" class="form-control form-control-sm" id="codigoArranjo" />
                                    <input type="hidden" class="form-control form-control-sm" id="complementoArranjo" />
                                    <input type="search" class="form-control form-control-sm" autocomplete="off" id="arranjoArquivo" readonly/>
                                </div>
                                <div class="col-md-6">
                                    <label for="descComplArranArquivo" class="form-label">Descrição Complementar do Arranjo</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" id="descComplArranArquivo" />
                                </div>

                                <div class="col-md-3">
                                    <label for="dtGravacaoOriArquivo" class="form-label">Data da Gravação Original</label>
                                    <div class="input-group date">
                                        <input type="text" class="form-control form-control-sm formatoData" id="dtGravacaoOriArquivo" placeholder="dd/mm/aaaa"/>
                                            <span class="input-group-append">
                                                <span class="input-group-text bg-white d-block">
                                                    <i class="bi bi-calendar"></i>
                                                </span>
                                            </span>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <label for="dtEmissaoArquivo" class="form-label">Data de Emissão</label>
                                    <div class="input-group date">
                                        <input type="text" class="form-control form-control-sm formatoData validaEmissaLancamento" id="dtEmissaoArquivo" placeholder="dd/mm/aaaa" />
                                        <span class="input-group-append ">
                                                <span class="input-group-text bg-white d-block">
                                                    <i class="bi bi-calendar"></i>
                                                </span>
                                            </span>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <label for="dtLancamentoArquivo" class="form-label">Data de Lançamento</label>
                                    <div class="input-group date">
                                        <input type="text" class="form-control form-control-sm formatoData validaEmissaLancamento" id="dtLancamentoArquivo" placeholder="dd/mm/aaaa" />
                                            <span class="input-group-append ">
                                                <span class="input-group-text bg-white d-block">
                                                    <i class="bi bi-calendar"></i>
                                                </span>
                                            </span>
                                    </div>
                                </div>
                                <div class="col-md-3 pt-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="arquivosFono" data-toggle="modal" data-target="#modalArquivosFono">Arquivos</button>
                                </div>
                            </div>

                            <h5 class="card-title">Participantes</h5>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoParticipante" data-toggle="modal" data-target="#modalPartFono">Participante</button>
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoColetivo" data-toggle="modal" data-target="#modalColetivo">Coletivo</button>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="col-md-4 pt-md-3">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnAceiteTermo" data-toggle="modal" data-target="#modalAceiteTermoFono">Termos de Uso</button>
                                </div>
                            </div>

                            <h5 class="card-title">Ações</h5>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnSalvarFonograma">Salvar</button>
                                    <button type="button" class="btn btn-danger" id="btnCancelarFonograma">Cancelar</button>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="table">
                                    <table id="tableFonogramas" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th></th>
                                            <th>ID</th>
                                            <th>Código ECAD</th>
                                            <th>Título</th>
                                            <th>Gênero</th>
                                            <th>Situação</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnEditarFono">Editar</button>
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnVisualizarFono">Visualizar</button>
                                    <button type="button" class="btn btn-danger" id="btnExcluirFono">Excluir</button>
                                    <!-- <button type="button" class="btn btn-primary" id="btnModalTermo" data-toggle="modal">Upload do Termo</button>-->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </form>
    </section>

    <div class="modal fade" id="modalObs" tabindex="-1" aria-labelledby="modalObsLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalObsLabel">Observação</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="mb-3">
                            <textarea rows="10" cols="100" class="form-control" id="obsFonograma"></textarea>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de Participantes -->
    <div class="modal fade" id="modalPartFono" tabindex="-1" aria-labelledby="modalPartLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalObsLabel">Participantes</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <h5 class="card-title">Participante Cadastrado</h5>

                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="partCadFono" class="form-label">Nome</label>
                                <input type="hidden" id="cdPartCadFono" />
                                <input type="hidden" id="cpfPartCadFono" />
                                <input type="hidden" id="pseudoPartCadFono" />
                                <input type="hidden" id="cdEcadPartCadFono" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="partCadFono" />
                            </div>
                            <div class="col-md-3">
                                <label for="categAutPartCadFono" class="form-label">Categoria do Conexo</label>
                                <input type="hidden" id="cdCategPartCadFono" />
                                <input type="hidden" id="cdCategAutPartCadFono" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="categAutPartCadFono" />
                            </div>
                            <div class="col-md-2">
                                <label for="percPartCadFono" class="form-label">Percentual</label>
                                <div class="input-group">
                                    <input type="text" class="form-control form-control-sm percentual" id="percPartCadFono" />
                                    <span class="input-group-text">%</span>
                                </div>
                            </div>
                            <div class="col-md-3 d-none">
                                <label for="instrumentosFono" class="form-label">Instrumentos</label>
                                <input type="hidden" id="codInstrumentosFono" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="instrumentosFono" />
                            </div>
                        </div>

                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-secondary" id="addPartExistFono">Adicionar</button>
                                </div>
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoPartNCadFono" data-toggle="modal" data-target="#modalPartNCadFono">Participante Não Cadastrado</button>
                                </div>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-md-12">
                                <h5 class="card-title">Lista de Participantes</h5>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-12">
                                <div class="table">
                                    <table id="tablePartFono" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th>Id.</th>
                                            <th>Cód. ECAD</th>
                                            <th>Tipo SBACEM</th>
                                            <th>Tipo Pessoa</th>
                                            <th>CPF</th>
                                            <th>Nome</th>
                                            <th>Pseudônimo</th>
                                            <th>Percentual</th>
                                            <th>Cód. Categ. Autoral</th>
                                            <th>Categoria Autoral</th>
                                            <th>Cód. Categoria</th>
                                            <th>Cód. Instrumento</th>
                                            <th>Instrumento</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-4">
                                <button type="button" class="btn btn-primary sbacem-primary" id="btnEditarPartFono">Editar</button>
                                <button type="button" class="btn btn-danger" id="btnExcluirPartFono">Excluir</button>
                            </div>
                            <div class="col-md-3">
                                <button type="button" class="btn btn-primary sbacem-primary float-end" id="btnCalcularPercParti">Calcular</button>
                            </div>
                            <div class="col-md-1">
                                <span>
                                    Totais
                                </span>
                            </div>
                            <div class="col-md-1">
                                <span>
                                    Produtor</br>
                                    <span id="percProdutor">0,00</span>
                                </span>
                            </div>
                            <div class="col-md-1">
                                <span>
                                    Intérprete</br>
                                    <span id="percInterprete">0,00</span>
                                </span>
                            </div>
                            <div class="col-md-1">
                                <span>
                                    Músico</br>
                                    <span id="percMúsico">0,00</span>
                                </span>
                            </div>
                            <div class="col-md-1">
                                <span>
                                    Total</br>
                                    <span id="percTotal">0,00</span>
                                </span>
                            </div>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Fim modal participantes -->

    <!-- Modal de Participantes não cadastrados -->
    <div class="modal fade" id="modalPartNCadFono" tabindex="-1" aria-labelledby="modalPartNCad" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalPartNCadLabel">Titular Pendente</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row">
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <label for="tipoPessoaPartNCadFono" class="form-label">Tipo de Pessoa</label>
                                    <select class="form-control form-control-sm" id="tipoPessoaPartNCadFono">
                                        <option value="F">Física</option>
                                        <option value="J">Jurídica</option>
                                    </select>
                                </div>
                                <div class="col-md-8">
                                    <label for="nomePartNCadFono" class="form-label">Nome</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" autocomplete="off" id="nomePartNCadFono" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-6">
                                    <label for="pseudPartNCadFono" class="form-label">Pseudônimo</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" autocomplete="off" id="pseudPartNCadFono" />
                                </div>
                                <div class="col-md-2">
                                    <label for="percPartNCadFono" class="form-label">Percentual</label>
                                    <div class="input-group">
                                        <input type="text" class="form-control form-control-sm percentual" id="percPartNCadFono" />
                                        <span class="input-group-text">%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-4">
                                    <label for="categAutPartNCadFono" class="form-label">Categoria do Conexo</label>
                                    <input type="hidden" id="cdCategPartNCadFono" />
                                    <input type="hidden" id="cdCategAutPartNCadFono" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="categAutPartNCadFono" />
                                </div>
                                <div class="col-md-4 d-none">
                                    <label for="instrumentosNCadFono" class="form-label">Instrumento</label>
                                    <input type="hidden" id="codInstrumentosNCadFono" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="instrumentosNCadFono" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-3">
                                    <button type="button" class="btn btn-secondary" id="addPartNCadFono">Adicionar</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Fim do modalde participantes não cadastrados-->

    <!-- Modal de Coletivo -->
    <div class="modal fade" id="modalColetivo" tabindex="-1" aria-labelledby="Inserir dados do coletivo" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalColetivoLabel">Cadastro de Coletivo</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>

                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="nomeColetivo" class="form-label">Nome do Coletivo</label>
                                <input type="hidden" class="form-control form-control-sm" id="cdColetivo" />
                                <input type="text" class="form-control form-control-sm caixa_alta" id="nomeColetivo" />
                            </div>
                            <div class="col-md-4">
                                <label for="tipoColetivo" class="form-label">Tipo de Coletivo</label>
                                <input type="hidden" class="form-control form-control-sm" id="cdTipoColetivo" />
                                <input type="search" class="form-control form-control-sm label-info" id="tipoColetivo" autocomplete="off"/>
                            </div>
                            <div class="col-md-2 pt-md-4">
                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="checkbox" id="coletivoNacional" value="nacional" checked />
                                    <label class="form-check-label" for="coletivoNacional">Coletivo Nacional</label>
                                </div>
                            </div>

                        </div>

                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="partCadColetivo" class="form-label">Participante</label>
                                <input type="hidden" id="cdPartCadColetivo" />
                                <input type="hidden" id="cpfPartCadColetivo" />
                                <input type="hidden" id="pseudoPartCadColetivo" />
                                <input type="hidden" id="categAutPartCadColetivo" />
                                <input type="hidden" id="cdEcadPartCadColetivo" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="partCadColetivo" />
                            </div>
                        </div>

                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-secondary" id="addPartExistColetivo">Adicionar</button>
                                </div>
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoPartNCadColetivo" data-toggle="modal" data-target="#modalPartNCadColetivo">Participante Não Cadastrado</button>
                                </div>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-md-12">
                                <h5 class="card-title">Lista de Participantes</h5>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-12">
                                <div class="table">
                                    <table id="tablePartColetivo" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th>Id.</th>
                                            <th>Cód. ECAD</th>
                                            <th>Tipo SBACEM</th>
                                            <th>Tipo Pessoa</th>
                                            <th>CPF</th>
                                            <th>Nome</th>
                                            <th>Pseudônimo</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-4">
                                <button type="button" class="btn btn-danger" id="btnExcluirPartColetivo">Excluir</button>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Fim modal de Coletivo -->

    <!-- Modal de Participantes não cadastrados coletivo-->
    <div class="modal fade" id="modalPartNCadColetivo" tabindex="-1" aria-labelledby="Cadastro de Participantes não cadastrados para um coletivo" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalPartNCadColetivoLabel">Titular Pendente</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row">
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <label for="tipoPessoaPartNCadColetivo" class="form-label">Tipo de Pessoa</label>
                                    <select class="form-control form-control-sm" id="tipoPessoaPartNCadColetivo">
                                        <option value="F">Física</option>
                                        <option value="J">Jurídica</option>
                                    </select>
                                </div>
                                <div class="col-md-8">
                                    <label for="nomePartNCadColetivo" class="form-label">Nome</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" id="nomePartNCadColetivo" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-6">
                                    <label for="pseudPartNCadColetivo" class="form-label">Pseudônimo</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" id="pseudPartNCadColetivo" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-3">
                                    <button type="button" class="btn btn-secondary" id="addPartNCadColetivo">Adicionar</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Fim do modalde participantes não cadastrados coletivo-->

    <!-- Modal de Arquivos -->
    <div class="modal fade" id="modalArquivosFono" tabindex="-1" aria-labelledby="modalArqLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalArqLabel">Cadastro de Arquivos</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="formArquivosFono" name="formArquivosFono" enctype="multipart/form-data">
                        <div class="row g-3" id="divAnexosFono">
                            <div class="col-md-7">
                                <label for="uploadArquivo" class="form-label">Upload de Arquivo</label>
                                <input type="file" class="btn btn-primary sbacem-primary" id="uploadArquivo" name="uploadArquivo" accept="*" />
                            </div>
                            <div class="col-md-3">
                                <label for="tipoArquivoFono" class="form-label">Tipo de Arquivo</label>
                                <select id="tipoArquivoFono" class="form-select">
                                    <option value=""></option>
                                    <option value="documento">Documento</option>
                                    <option value="audio">Áudio</option>
                                </select>
                            </div>
                            <div class="col-md-2 pt-md-3">
                                <button type="button" id="addArquivo" class="btn btn-primary sbacem-primary" style="margin-top: 15px" title="Clique aqui para adicionar mais arquivos">
                                    <span class="bi bi-plus"></span>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de upload do Termo -->
    <div class="modal fade" id="modalTermoFono" tabindex="-1" aria-labelledby="modalTermoLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTermoLabel">Upload do Termo</h5>
                    <button type="button" class="btn-close fecharModalUpTermo" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="formTermo" name="formTermo" enctype="multipart/form-data">
                        <div class="row g-3" id="divTermo">
                            <div class="col-md-7">
                                <label for="uploadTermo" class="form-label">Upload de Arquivo</label>
                                <input type="file" class="btn btn-primary sbacem-primary" id="uploadTermo" name="uploadTermo" accept="application/pdf" />
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-7 pt-md-3">
                                <button type="button" class="btn btn-primary sbacem-primary" id="btnUploadTermo">Enviar</button>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary fecharModalUpTermo" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de aceite do Termo -->
    <div class="modal fade" id="modalAceiteTermoFono" tabindex="-1" aria-labelledby="modalAceiteTermoLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalAceiteTermoLabel">CADASTRO ON LINE DE FONOGRAMA – TERMO DE USO</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row g-3" id="divTermo">
                            <div class="col-md-12">

                                <pre>
SBACEM - Associação Brasileira de Música e Artes, pessoa jurídica de direito privado regularmente inscrita no CNPJ/MF sob o nº 33.780.222/0001-23, com sede na Avenida Paisagista Jose Silva de Azevedo Neto, 200 bloco 2 sala 401, pelo presente instrumento, estabelece os TERMO DE USO do CADASTRO ON LINE DE FONOGRAMA:
Ao acessar o CADASTRO ON LINE DE FONOGRAMA e quaisquer de suas funcionalidades, o TITULAR de direito autoral estará automaticamente aceitando estes TERMOS DE USO, que poderão ser modificados a qualquer momento, a critério da SBACEM.
TERMO DE USO
1. O CADASTRO ON LINE DE FONOGRAMA é uma ferramenta desenvolvida para dar agilidade ao cadastramento de fonograma pelos titulares da SBACEM para recebimento dos direitos de execução pública musical.
2. O CADASTRO ON LINE DE FONOGRAMA é gratuito, está disponível no portal do associado da SBACEM e se dará mediante preenchimento integral de seus campos.
3. Após a inclusão dos(a) fonograma no CADASTRO ON LINE, e conferência pela SBACEM, serão enviadas para os cadastros do ECAD e passarão a integrar o sistema de gestão coletiva.
4. O titular declara, desde já, que as informações prestadas no CADASTRO ON LINE DE FONOGRAMA são verdadeiras e que podem ser comprovadas documentalmente;
5. O titular responsabiliza-se integralmente, perante a SBACEM e também perante terceiros, por todas as informações inseridas no CADASTRO ON LINE DE FONOGRAMA, incluindo, mas não se limitando, à responsabilidade pelos dados relativos à co-autoria e/ou editora e respectivos percentuais, bem como pela originalidade da obra.
6. Caso a SBACEM venha a ser responsabilizada de qualquer forma por informações inexatas, inverídicas ou equivocadas, inseridas no CADASTRO ON LINE DE FONOGRAMA, o titular responsável concorda em ressarcir todas as despesas que a SBACEM tiver, incluindo, mas não se limitando a indenizações, ajustes e despesas judiciais e honorários advocatícios.
7. O titular que preencher o CADASTRO ON LINE DE FONOGRAMA, assim como qualquer titular da SBACEM está submetido ao estatuto da SBACEM, e a sua inobservância implicará na aplicação das penalidades previstas no Estatuto e Regimento Interno da SBACEM.
8. O CADASTRO ON LINE DE FONOGRAMA segue rigorosamente as normas e regulamentos do ECAD e legislação relacionada à gestão coletiva e aos direitos autorais no Brasil.
9. A qualquer tempo, a SBACEM poderá pedir informações e ou documentos complementares sobre a fonograma.
10. A SBACEM se reserva o direito de suspender o CADASTRO ON LINE DE FONOGRAMA sem prévio aviso.
Declaro que li e concordo com os termos e condições descritos acima.</pre>

                            </div>
                        </div>

                    </form>
                </div>
                <div class="modal-footer">
                    <div class="col-md-7 pt-md-3">
                        <div class="form-check form-check-inline pt-md-4">
                            <input class="form-check-input" type="checkbox" id="termosUsoAceito" value="aceito" />
                            <label class="form-check-label" for="termosUsoAceito">Aceito</label>
                        </div>
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Visualização -->
    <div class="modal fade" id="modalVisualizacao" tabindex="-1" aria-labelledby="modalVisualizacaoLabel" aria-hidden="true">
        <div class="modal-dialog modal-fullscreen">
            <div class="modal-content">
                <div class="modal-header">
                    <button type="button" class="btn-close btn-close-visualizacao" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <section class="section">
                        <form name="formFonogramaVisu" >
                            <div class="row">
                                <div class="col-md-12">
                                    <div class="card info-card">
                                        <div class="card-body">
                                            <div class="form-data" id="dadosFonograma">
                                                <div class="row g-3">
                                                    <div class="col-md-2">
                                                        <label for="idFonogramaVisu" class="form-label">Id</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="idFonogramaVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-2">
                                                        <label for="codEcadFonoVisu" class="form-label">Cód. ECAD</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="codEcadFonoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-2">
                                                        <label for="codISRCVisu" class="form-label">ISRC</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="codISRCVisu" readonly/>
                                                    </div>

                                                    <div class="col-md-2">
                                                        <label for="seqISRCVisu" class="form-label">Próximo Sequencial</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="seqISRCVisu" readonly/>
                                                    </div>

                                                    <div class="col-md-2">
                                                        <label for="agregadorVisu" class="form-label">Agregador</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="agregadorVisu" readonly/>
                                                    </div>


                                                </div>
                                                <h5 class="card-title">Arquivos</h5>
                                                <div class="row g-3">
                                                    <div class="col-md-2">
                                                        <label for="idArquivoVisu" class="form-label">ID</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="idArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-4">
                                                        <label for="tituloArquivoVisu" class="form-label">Título (Obra)</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="tituloArquivoVisu" readonly/>
                                                    </div>

                                                    <div class="col-md-4">
                                                        <label for="tituloObraNaoIdentificadaVisu" class="form-label">Título</label>
                                                        <input type="input" class="form-control form-control-sm campo-desativado" id="tituloObraNaoIdentificadaVisu" readonly/>
                                                    </div>


                                                </div>
                                                <div class="row g-3 ">

                                                    <div class="col-md-12 pt-md-12">
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input" type="checkbox" id="arquivoNacionalVisu" value="nacional" checked />
                                                            <label class="form-check-label" for="arquivoNacionalVisu">Nacional</label>
                                                        </div>
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input" type="checkbox" id="arquivoPubliSimultVisu" value="publiSimult" />
                                                            <label class="form-check-label" for="arquivoPubliSimultVisu">Publicação Simultânea</label>
                                                        </div>
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input" type="checkbox" id="arquivoInstrVisu" value="instrumental" />
                                                            <label class="form-check-label" for="arquivoInstrVisu">Instrumental</label>
                                                        </div>
                                                    </div>

                                                </div>
                                                <div class="row g-3 pt-md-3">
                                                    <div class="col-md-4">
                                                        <label for="territorioArquivoVisu" class="form-label">Território</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="territorioArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-4">
                                                        <label for="publicacaoArquivoVisu" class="form-label">Publicação</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="publicacaoArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-4">
                                                        <label for="generoArquivoVisu" class="form-label">Gênero</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="generoArquivoVisu" readonly/>
                                                    </div>

                                                    <div class="col-md-3">
                                                        <label for="duracaoArquivoVisu" class="form-label">Duração</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="duracaoArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="tipoMidiaArquivoVisu" class="form-label">Tipo de Mídia</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" autocomplete="off" id="tipoMidiaArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="classificacaoArquivoVisu" class="form-label">Classificação</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" autocomplete="off" id="classificacaoArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="pacoteArquivoVisu" class="form-label">Código do Pacote</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="pacoteArquivoVisu" readonly/>
                                                    </div>


                                                    <div class="col-md-3">
                                                        <label for="arranjoArquivoVisu" class="form-label">Tipo do Arranjo</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="arranjoArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <label for="descComplArranArquivoVisu" class="form-label">Descrição Complementar do Arranjo</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="descComplArranArquivoVisu" readonly/>
                                                    </div>

                                                    <div class="col-md-3">
                                                        <label for="dtGravacaoOriArquivo" class="form-label">Data da Gravação Original</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="dtGravacaoOriArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="dtEmissaoArquivoVisu" class="form-label">Data de Emissão</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="dtEmissaoArquivoVisu" readonly/>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="dtLancamentoArquivoVisu" class="form-label">Data de Lançamento</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="dtLancamentoArquivoVisu" readonly/>
                                                    </div>
                                                </div>
                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <h5 class="card-title">Participantes</h5>
                                                    </div>
                                                </div>
                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <div class="table">
                                                            <table id="tablePartFonoVisu" class="display" style="width: 100%;">
                                                                <thead>
                                                                <tr>
                                                                    <th>Id.</th>
                                                                    <th>Cód. ECAD</th>
                                                                    <th>Tipo SBACEM</th>
                                                                    <th>Tipo Pessoa</th>
                                                                    <th>CPF</th>
                                                                    <th>Nome</th>
                                                                    <th>Pseudônimo</th>
                                                                    <th>Percentual</th>
                                                                    <th>Cód. Categ. Autoral</th>
                                                                    <th>Categoria Autoral</th>
                                                                    <th>Cód. Categoria</th>
                                                                    <th>Cód. Instrumento</th>
                                                                    <th>Instrumento</th>
                                                                </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <h5 class="card-title">Coletivo</h5>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-6">
                                                        <label for="nomeColetivoVisu" class="form-label">Nome do Coletivo</label>
                                                        <input type="text" class="form-control form-control-sm campo-desativado" id="nomeColetivoVisu" />
                                                    </div>
                                                    <div class="col-md-4">
                                                        <label for="tipoColetivoVisu" class="form-label">Tipo de Coletivo</label>
                                                        <input type="search" class="form-control form-control-sm campo-desativado" id="tipoColetivoVisu"/>
                                                    </div>
                                                    <div class="col-md-2 pt-md-4">
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input" type="checkbox" id="coletivoNacionalVisu" value="nacional" readonly />
                                                            <label class="form-check-label" for="coletivoNacionalVisu">Coletivo Nacional</label>
                                                        </div>
                                                    </div>

                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <h5 class="card-title">Participantes do Coletivo</h5>
                                                    </div>
                                                </div>
                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <div class="table">
                                                            <table id="tablePartColetivoVisu" class="display" style="width: 100%;">
                                                                <thead>
                                                                <tr>
                                                                    <th>Id.</th>
                                                                    <th>Cód. ECAD</th>
                                                                    <th>Tipo SBACEM</th>
                                                                    <th>Tipo Pessoa</th>
                                                                    <th>CPF</th>
                                                                    <th>Nome</th>
                                                                    <th>Pseudônimo</th>
                                                                </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </section>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-primary" id="btnImprimirFono">Imprimir</button>
                    <button type="button" class="btn btn-secondary btn-close-visualizacao" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <div class="overlay"></div>
</main>
<@main.footer/>
<script type="text/javascript" src="js/jquery.min.js"></script>
<script type="text/javascript" src="js/jquery.mask.min.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/bootstrap.bundle.min.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/autocomplete.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/bootstrap-autocomplete.min.js"></script>
<script type="text/javascript" src="js/datatable/jquery.dataTables.min.js"></script>
<script type="text/javascript" src="js/datatable/dataTables.select.min.js"></script>
<script type="text/javascript" src="js/bootstrap-datepicker/bootstrap-datepicker.js"></script>
<script type="text/javascript" src="js/bootstrap-datepicker/bootstrap-datepicker.pt-BR.min.js"></script>

<script type="text/javascript" src="js/moment.min.js"></script>
<script type="text/javascript" src="js/moment-duration-format.min.js"></script>
<script type="text/javascript" src="js/moment-with-locales.min.js"></script>

<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js" integrity="sha512-BNaRQnYJYiPSqHHDb58B0yaPfCu+Wgds8Gp/gU33kqBtgNS4tSPHuGibyoeqMV/TJlSKda6FXzoEyYGjTe+vXA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script type="text/javascript" src="/associado/js/jspdf.umd.min.js"></script>
<script type="text/javascript" src="/associado/js/jspdf.plugin.autotable.js"></script>

<script type="text/javascript" src="js/fonogramas/fonogramas.js"></script>