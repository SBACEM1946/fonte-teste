<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Repertórios - Obra</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item">Repertórios</li>
                <li class="breadcrumb-item active">Obra</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <div class="pt-4 row">
                            <div class="col-xs-12 col-md-6 offset-md-3">
                                <div class="input-group">
                                    <input type="text" class="form-control form-control-lg" placeholder="Pesquisar obra" aria-label="Pesquisar obra" aria-describedby="basic-addon2" id="workName">
                                    <button class="btn btn-primary btn-lg sbacem-primary" id="fetchWork" type="button" >
                                        <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                                        Pesquisar
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="pt-4 mt-5 row overflow-auto">
                            <div class="col-12 work-table-div">
                                <table class="table table-hover table-responsive col-12">
                                    <thead>
                                    <tr>
                                        <th class="col-2 card-title">Data criação</th>
                                        <th class="col-3 card-title">ECAD</th>
                                        <th class="col-2 card-title">ISWC</th>
                                        <th class="col-4 card-title">Título</th>
                                        <th class="col-1 text-center card-title">Participantes</th>
                                    </tr>
                                    </thead>
                                    <tbody id="workTbody">
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div class="modal fade" id="participantsModal" tabindex="-1" role="dialog" aria-labelledby="participantsModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="worksModalLabel">Participantes</h5>
                    <button type="button" class="close-modal btn" data-dismiss="modal" aria-label="Fechar">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body overflow-auto">

                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary close-modal" data-dismiss="modal">Fechar</button>
                </div>
            </div>
        </div>
    </div>
</main>
<script type="text/javascript" src="/associado/js/jquery.min.js"></script>
<script type="text/javascript" src="/associado/js/mustache.js"></script>
<script type="text/javascript" src="/associado/js/repertorio/obra/script.js"></script>
<script type="x-tmpl-mustache" id="tplWorkData">
    {{#works}}
    <tr>
        <td class="align-middle"><small>{{dtcriacao}}</small></td>
        <td class="align-middle"><small>{{codecad}}</small></td>
        <td class="align-middle"><small>{{iswc}}</small></td>
        <td class="align-middle"><small>{{titulo}}</small></td>
        <td class="align-middle text-center">
            {{#objref}}
                <i role="button" class="bi bi-search work-works" ref="{{objref}}"></i>
            {{/objref}}
        </td>
    </tr>
    {{/works}}
</script>
<script type="x-tmpl-mustache" id="tplParticipantsTable">
    <table class="table table-hover table-responsive col-12">
        <thead>
            <tr>
                <th class="col-2 card-title">ECAD</th>
                <th class="col-6 card-title">Nome</th>
                <th class="col-4 card-title">Categoria</th>
            </tr>
        </thead>
        <tbody id="participantsTbody">
            <tr>
                <td>
                    <span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span>
                </td>
                <td>
                    <span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span>
                </td>
                <td>
                    <span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span>
                </td>
            </tr>
        </tbody>
    </table>
</script>
<script type="x-tmpl-mustache" id="tplNoParticipantFound">
    <tr>
        <td class="text-center align-middle" colspan="4">
            <small>Nenhum participante encontrado para essa obra</small>
        </td>
    </tr>
</script>
<script type="x-tmpl-mustache" id="tplParticipantData">
    {{#works}}
    <tr>
        <td>
            <small>{{codecad}}</small>
        </td>
        <td>
            <small>{{nome}}</small>
        </td>
        <td>
            <small>{{categoria}}</small>
        </td>
    </tr>
    {{/works}}
</script>
<@main.footer/>