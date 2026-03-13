<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<link type="text/css" rel="stylesheet" href="css/datatable/jquery.dataTables.min.css" />
<link type="text/css" rel="stylesheet" href="css/obraseFonogramas.css"/>

<main id="main" class="main">
    <div class="pagetitle">
        <h1>Cadastro de Obras Online</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Obras</li>
            </ol>
        </nav>
    </div>

    <section class="section">
        <form name="formObra" >
            <div class="row">
                <div class="col-md-12">
                    <div class="card info-card">
                        <div class="card-body">
                            <div class="form-data">
                                <div class="row g-3">
                                    <div class="col-md-2">
                                        <label for="idObra" class="form-label">Id</label>
                                        <input type="text" class="form-control form-control-sm campo-desativado" id="idObra" readonly/>
                                        <input type="hidden" class="form-control form-control-sm" id="status" readonly/>
                                        <input type="hidden" class="form-control form-control-sm" id="idPasta" readonly/>
                                    </div>
                                    <div class="col-md-2">
                                        <label for="codECADObra" class="form-label">Cód. ECAD</label>
                                        <input type="text" class="form-control form-control-sm" id="codECADObra" />
                                    </div>

                                    <div class="col-md-3 pt-md-4">
                                        <div class="form-check form-check-inline">
                                            <input class="form-check-input" type="checkbox" id="obraNacional" value="nacional" checked />
                                            <label class="form-check-label" for="obraNacional">Nacional</label>
                                        </div>
                                        <div class="form-check form-check-inline">
                                            <input class="form-check-input" type="checkbox" id="obraInstrumental" value="instrumental" />
                                            <label class="form-check-label" for="obraInstrumental">Instrumental</label>
                                        </div>
                                    </div>

                                    <div class="col-md-3 pt-md-4">
                                        <button type="button" class="btn btn-primary sbacem-primary" data-toggle="modal" data-target="#modalLetra">Letra</button>
                                        <button type="button" class="btn btn-primary sbacem-primary" data-toggle="modal" data-target="#modalObs">Observação</button>
                                    </div>
                                </div>
                            </div>
                            <h5 class="card-title">Arquivos</h5>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label for="tituloArquivo" class="form-label">Título</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" id="tituloArquivo" />
                                </div>
                                <div class="col-md-3">
                                    <div class="form-group">
                                        <label for="generoArquivo" class="form-label">Gênero</label>
                                        <input type="hidden" class="form-control form-control-sm" id="cdGeneroArquivo" />
                                        <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="generoArquivo" />
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <label for="idiomaArquivo" class="form-label">Idioma</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdIdiomaArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="idiomaArquivo" />
                                </div>
                                <div class="col-md-4">
                                    <label for="territorioArquivo" class="form-label">Território</label>
                                    <input type="hidden" class="form-control form-control-sm" id="cdTerritorioArquivo" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="territorioArquivo" />
                                </div>
                                <div class="col-md-3">
                                    <label for="duracaoArquivo" class="form-label">Duração</label>
                                    <input type="text" class="form-control form-control-sm tempo" id="duracaoArquivo" />
                                </div>
                                <div class="col-md-3 pt-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="arquivosObras" data-toggle="modal" data-target="#modalArquivosObras">Arquivos</button>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="col-md-6 pt-md-3">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoParticipante" data-toggle="modal" data-target="#modalPartObras">Participantes</button>
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoSubTitulo" data-toggle="modal" data-target="#modalSubTituloObras">SubTítulos</button>
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novasReferencias" data-toggle="modal" data-target="#modalRefbras">Referências</button>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="col-md-4 pt-md-3">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnAceiteTermo" data-toggle="modal" data-target="#modalAceiteTermoObra">Termos de Uso</button>
                                </div>
                            </div>

                            <h5 class="card-title">Ações</h5>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnSalvarObra">Salvar</button>
                                    <button type="button" class="btn btn-danger" id="btnCancelarObra">Cancelar</button>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="table">
                                    <table id="tableObras" class="display" style="width: 100%;">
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
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnEditarObra">Editar</button>
                                    <button type="button" class="btn btn-primary sbacem-primary" id="btnVisualizarObra">Visualizar</button>
                                    <button type="button" class="btn btn-danger" id="btnExcluirObra">Excluir</button>
                                    <!--<button type="button" class="btn btn-primary" id="btnModalTermo" data-toggle="modal" >Upload do Termo</button>-->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    </section>

    <!-- Modal de Letra -->
    <div class="modal fade" id="modalLetra" tabindex="-1" aria-labelledby="modalLetraLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalLetraLabel">Letra</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="mb-3">
                            <textarea rows="10" cols="100" class="form-control" id="letra"></textarea>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de Observações -->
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
                            <textarea rows="10" cols="100" class="form-control" id="observacao"></textarea>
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
    <div class="modal fade" id="modalPartObras" tabindex="-1" aria-labelledby="modalPartLabel" aria-hidden="true">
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
                                <label for="partCadObras" class="form-label">Nome</label>
                                <input type="hidden" id="idPartCadObras" />
                                <input type="hidden" id="cdPartCadObras" />
                                <input type="hidden" id="cdEcadPartCadObras" />
                                <input type="hidden" id="cpfPartCadObras" />
                                <input type="hidden" id="pseudoPartCadObras" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="partCadObras" />
                            </div>
                            <div class="col-md-3">
                                <label for="categAutPartCadObras" class="form-label">Categoria Autoral</label>
                                <input type="hidden" id="cdCategPartCadObras" />
                                <input type="hidden" id="cdCategAutPartCadObras" />
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="categAutPartCadObras" />
                            </div>
                            <div class="col-md-2">
                                <label for="percPartCadObras" class="form-label">Percentual</label>
                                <div class="input-group">
                                    <input type="text" class="form-control form-control-sm percentual" id="percPartCadObras" />
                                    <span class="input-group-text">%</span>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-2 d-none">
                                <label for="linkPartCadObras" class="form-label">Link</label>
                                <input type="input" class="form-control form-control-sm link" autocomplete="off" id="linkPartCadObras" mask="000" />
                            </div>
                        </div>

                        <div class="row">
                            <div class="row g-3">
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-secondary" id="addPartExistObras">Adicionar</button>
                                </div>
                                <div class="col-md-4">
                                    <button type="button" class="btn btn-primary sbacem-primary" id="novoPartNCadObras" data-toggle="modal" data-target="#modalPartNCadObras">Participante Não Cadastrado</button>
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
                                    <table id="tablePartObras" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Cód. ECAD</th>
                                            <th>Link</th>
                                            <th>Tipo Pessoa</th>
                                            <th>CPF</th>
                                            <th>Nome</th>
                                            <th>Pseudônimo</th>
                                            <th>Percentual</th>
                                            <th>Cód. Categ. Autoral</th>
                                            <th>Categoria Autoral</th>
                                            <th>Cód. Categoria</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-4">
                                <button type="button" class="btn btn-primary sbacem-primary" id="btnEditarPartObra">Editar</button>
                                <button type="button" class="btn btn-danger" id="btnExcluirPartObra">Excluir</button>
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
    <div class="modal fade" id="modalPartNCadObras" tabindex="-1" aria-labelledby="modalPartNCad" aria-hidden="true">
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
                                    <label for="tipoPessoaPartNCadObras" class="form-label">Tipo de Pessoa</label>
                                    <select class="form-control form-control-sm" id="tipoPessoaPartNCadObras">
                                        <option value="F">Física</option>
                                        <option value="J">Jurídica</option>
                                    </select>
                                </div>
                                <div class="col-md-8">
                                    <label for="nomePartNCadObras" class="form-label">Nome</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" autocomplete="off" id="nomePartNCadObras" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-3">
                                    <label for="cpfCnpjPartNCadObras" class="form-label">CPF/CNPJ</label>
                                    <input type="text" class="form-control form-control-sm" autocomplete="off" id="cpfCnpjPartNCadObras" />
                                </div>
                                <div class="col-md-6">
                                    <label for="pseudPartNCadObras" class="form-label">Pseudônimo</label>
                                    <input type="text" class="form-control form-control-sm caixa_alta" autocomplete="off" id="pseudPartNCadObras" />
                                </div>
                            </div>
                            <div class="row g-2">
                                <div class="col-md-3">
                                    <label for="categAutPartNCadObras" class="form-label">Categoria Autoral</label>
                                    <input type="hidden" id="cdCategPartNCadObras" />
                                    <input type="hidden" id="cdCategAutPartNCadObras" />
                                    <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="categAutPartNCadObras" />
                                </div>
                                <div class="col-md-2">
                                    <label for="percPartNCadObras" class="form-label">Percentual</label>
                                    <div class="input-group">
                                        <input type="text" class="form-control form-control-sm percentual" id="percPartNCadObras" />
                                        <span class="input-group-text">%</span>
                                    </div>
                                </div>
                            </div>
                            <div class="row g-2">
                                <div class="col-md-2 d-none">
                                    <label for="linkPartNCadObras" class="form-label">Link</label>
                                    <input type="input" class="form-control form-control-sm link" autocomplete="off" id="linkPartNCadObras" mask="000" />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-3">
                                    <button type="button" class="btn btn-secondary" id="addPartNCadObras">Adicionar</button>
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

    <!-- Modal de SubTitulo -->
    <div class="modal fade" id="modalSubTituloObras" tabindex="-1" aria-labelledby="modalSubTituloLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalSubTituloLabel">Cadastro de SubTítulos</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="nomeSubstituloObras" class="form-label">Nome</label>
                                <input type="text" class="form-control form-control-sm caixa_alta" id="nomeSubstituloObras">
                            </div>
                            <div class="col-md-3">
                                <label for="tipoTituloObras" class="form-label">Tipo do Título</label>
                                <input type="hidden" class="form-control form-control-sm" id="cdTipoTituloObras">
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="tipoTituloObras">
                            </div>
                            <div class="col-md-3">
                                <div class="form-check form-check-inline pt-md-4">
                                    <input class="form-check-input" type="checkbox" id="subTituloAtivo" value="ativo" checked/>
                                    <label class="form-check-label" for="subTituloAtivo">Ativo</label>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-secondary" id="addSubTitObras">Adicionar</button>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-12">
                                <div class="table">
                                    <table id="tableSubTitObras" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th></th>
                                            <th>Nome</th>
                                            <th>Tipo do Título</th>
                                            <th>Status</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-md-4">
                                <button type="button" class="btn btn-primary sbacem-primary" id="editaSubTitObras">Editar</button>
                                <button type="button" class="btn btn-danger" id="excluiSubTitObras">Excluir</button>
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

    <!-- Modal de SubTitulo -->
    <div class="modal fade" id="modalRefbras" tabindex="-1" aria-labelledby="modalRefLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalRefLabel">Cadastro de Referência</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="nomeRefObras" class="form-label">Nome</label>
                                <input type="text" class="form-control form-control-sm caixa_alta" id="nomeRefObras">
                            </div>
                            <div class="col-md-3">
                                <label for="tipoTituloObras" class="form-label">Tipo de Categoria</label>
                                <input type="hidden" class="form-control form-control-sm" id="cdTipoCategoriaObras">
                                <input type="search" class="form-control form-control-sm label-info" autocomplete="off" id="tipoCategoriaObras">
                            </div>
                        </div>
                        <div class="row">
                            <div class="row g-2">
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-secondary" id="addRefObras">Adicionar</button>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-12">
                                <div class="table">
                                    <table id="tableRefObras" class="display" style="width: 100%;">
                                        <thead>
                                        <tr>
                                            <th>Nome</th>
                                            <th>Tipo de Categoria</th>
                                        </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-4">
                                <button type="button" class="btn btn-primary sbacem-primary" id="btnEditarReferencia">Editar</button>
                                <button type="button" class="btn btn-danger" id="btnExcluirReferencia">Excluir</button>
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

    <!-- Modal de Arquivos -->
    <div class="modal fade" id="modalArquivosObras" tabindex="-1" aria-labelledby="modalArqLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalArqLabel">Cadastro de Arquivos</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="formArquivos" name="formArquivos" enctype="multipart/form-data">
                        <div class="row g-3" id="divAnexos">
                            <div class="col-md-7">
                                <label for="uploadArquivo" class="form-label">Upload de Arquivo</label>
                                <input type="file" class="btn btn-primary sbacem-primary" id="uploadArquivo" name="uploadArquivo" accept="*" />
                            </div>
                            <div class="col-md-3">
                                <label for="tipoArquivo" class="form-label">Tipo de Arquivo</label>
                                <select id="tipoArquivo" class="form-select">
                                    <option value=""></option>
                                    <option value="documento">Documento</option>
                                    <option value="audio">Áudio</option>
                                </select>
                            </div>
                            <div class="col-md-2  pt-md-3">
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
    <div class="modal fade" id="modalTermoObra" tabindex="-1" aria-labelledby="modalTermoLabel" aria-hidden="true">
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
    <div class="modal fade" id="modalAceiteTermoObra" tabindex="-1" aria-labelledby="modalAceiteTermoLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalAceiteTermoLabel">CADASTRO ON LINE DE OBRAS – TERMO DE USO</h5>
                    <button type="button" class="btn-close" data-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row g-3" id="divTermo">
                            <div class="col-md-12">

                                <pre>
SBACEM - Associação Brasileira de Música e Artes, pessoa jurídica de direito privado regularmente inscrita no CNPJ/MF sob o nº 33.780.222/0001-23,
com sede na Avenida Paisagista Jose Silva de Azevedo Neto, 200, bloco 2, sala 401, pelo presente instrumento,
estabelece os TERMO DE USO do CADASTRO ON LINE DE OBRAS:
Ao acessar o CADASTRO ON LINE DE OBRAS e quaisquer de suas funcionalidades, o TITULAR de direito autoral estará automaticamente aceitando
estes TERMOS DE USO, que poderão ser modificados a qualquer momento, a critério da SBACEM.
TERMO DE USO
1. O CADASTRO ON LINE DE OBRAS é uma ferramenta desenvolvida para dar agilidade ao cadastramento de obra pelos titulares da SBACEM
para recebimento dos direitos de execução pública musical.
2. O CADASTRO ON LINE DE OBRAS é gratuito, está disponível no portal do associado da SBACEM e se dará mediante preenchimento integral
de seus campos.
3. Após a inclusão dos (a) obra no CADASTRO ON LINE, e conferência pela SBACEM, serão enviadas para os cadastros do ECAD e passarão a
integrar o sistema de gestão coletiva.
4. O titular declara, desde já, que as informações prestadas no CADASTRO ON LINE DE OBRAS são verdadeiras e que podem ser comprovadas
4. O titular declara, desde já, que as informações prestadas no CADASTRO ON LINE DE OBRAS são verdadeiras e que podem ser comprovadas
documentalmente;
5. O titular responsabiliza-se integralmente, perante a SBACEM e também perante terceiros, por todas as informações inseridas no
CADASTRO ON LINE DE OBRAS, incluindo, mas não se limitando, à responsabilidade pelos dados relativos à co-autoria e/ou editora e respectivos
percentuais, bem como pela originalidade da obra.
6. Caso a SBACEM venha a ser responsabilizada de qualquer forma por informações inexatas, inverídicas ou equivocadas, inseridas no
CADASTRO ON LINE DE OBRAS, o titular responsável concorda em ressarcir todas as despesas que a SBACEM tiver, incluindo,
mas não se limitando a indenizações, ajustes e despesas judiciais e honorários advocatícios.
7. O titular que preencher o CADASTRO ON LINE DE OBRAS, assim como qualquer titular da SBACEM está submetido ao estatuto da SBACEM,
e a sua inobservância implicará na aplicação das penalidades previstas no Estatuto e Regimento Interno da SBACEM.
8. O CADASTRO ON LINE DE OBRAS segue rigorosamente as normas e regulamentos do ECAD e legislação relacionada à gestão coletiva
e aos direitos autorais no Brasil.
9. A qualquer tempo, a SBACEM poderá pedir informações e ou documentos complementares sobre a obra.
10. A SBACEM se reserva o direito de suspender o CADASTRO ON LINE DE OBRAS sem prévio aviso.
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
                            <form name="formObraVisu" >
                                <div class="row">
                                    <div class="col-md-12">
                                        <div class="card info-card">
                                            <div class="card-body">
                                                <div class="form-data" id="dadosObra">
                                                    <div class="row g-3">
                                                        <div class="col-md-2">
                                                            <label for="idObraVisu" class="form-label">Id</label>
                                                            <input type="text" class="form-control form-control-sm campo-desativado" id="idObraVisu" readonly/>
                                                        </div>
                                                        <div class="col-md-2">
                                                            <label for="codECADObraVisu" class="form-label">Cód. ECAD</label>
                                                            <input type="text" class="form-control form-control-sm campo-desativado" id="codECADObraVisu" />
                                                        </div>

                                                        <div class="col-md-3 pt-md-4">
                                                            <div class="form-check form-check-inline">
                                                                <input class="form-check-input" type="checkbox" id="obraNacionalVisu" value="nacional" checked />
                                                                <label class="form-check-label" for="obraNacionalVisu">Nacional</label>
                                                            </div>
                                                            <div class="form-check form-check-inline">
                                                                <input class="form-check-input" type="checkbox" id="obraInstrumentalVisu" value="instrumental" />
                                                                <label class="form-check-label" for="obraInstrumentalVisu">Instrumental</label>
                                                            </div>
                                                        </div>

                                                    </div>

                                                <h5 class="card-title">Arquivos</h5>
                                                <div class="row g-3">
                                                    <div class="col-md-3">
                                                        <div class="form-group">
                                                            <label for="generoArquivoVisu" class="form-label">Gênero</label>
                                                            <input type="search" class="form-control form-control-sm  campo-desativado" autocomplete="off" id="generoArquivoVisu" />
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="idiomaArquivoVisu" class="form-label">Idioma</label>
                                                        <input type="search" class="form-control form-control-sm  campo-desativado" autocomplete="off" id="idiomaArquivoVisu" />
                                                    </div>
                                                    <div class="col-md-4">
                                                        <label for="territorioArquivoVisu" class="form-label">Território</label>
                                                        <input type="search" class="form-control form-control-sm  campo-desativado" autocomplete="off" id="territorioArquivoVisu" />
                                                    </div>
                                                    <div class="col-md-3">
                                                        <label for="duracaoArquivoVisu" class="form-label">Duração</label>
                                                        <input type="text" class="form-control form-control-sm  campo-desativado" id="duracaoArquivoVisu" />
                                                    </div>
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
                                                            <table id="tablePartObrasVisu" class="display" style="width: 100%;">
                                                                <thead>
                                                                <tr>
                                                                    <th>Código</th>
                                                                    <th>Cód. ECAD</th>
                                                                    <th>Link</th>
                                                                    <th>Tipo Pessoa</th>
                                                                    <th>CPF</th>
                                                                    <th>Nome</th>
                                                                    <th>Pseudônimo</th>
                                                                    <th>Percentual</th>
                                                                    <th>Cód. Categ. Autoral</th>
                                                                    <th>Categoria Autoral</th>
                                                                    <th>Cód. Categoria</th>
                                                                </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <h5 class="card-title">SubTítulos</h5>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <div class="table">
                                                            <table id="tableSubTitObrasVisu" class="display" style="width: 100%;">
                                                                <thead>
                                                                <tr>
                                                                    <th>Nome</th>
                                                                    <th>Tipo do Título</th>
                                                                    <th>Status</th>
                                                                    <th>Cód. Tipo do Título</th>
                                                                </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <h5 class="card-title">Referências</h5>
                                                    </div>
                                                </div>

                                                <div class="row g-3">
                                                    <div class="col-md-12">
                                                        <div class="table">
                                                            <table id="tableRefObrasVisu" class="display" style="width: 100%;">
                                                                <thead>
                                                                <tr>
                                                                    <th>Nome</th>
                                                                    <th>Tipo de Categoria</th>
                                                                    <th>Código Tipo de Categoria</th>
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
                            </form>
                    </section>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-primary" id="btnImprimir">Imprimir</button>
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
<script type="text/javascript" src="js/underscore.js/underscore-min.js  "></script>
<script type="text/javascript" src="js/obras/obras.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/printThis/1.15.0/printThis.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js" integrity="sha512-BNaRQnYJYiPSqHHDb58B0yaPfCu+Wgds8Gp/gU33kqBtgNS4tSPHuGibyoeqMV/TJlSKda6FXzoEyYGjTe+vXA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script type="text/javascript" src="/associado/js/jspdf.umd.min.js"></script>
<script type="text/javascript" src="/associado/js/jspdf.plugin.autotable.js"></script>