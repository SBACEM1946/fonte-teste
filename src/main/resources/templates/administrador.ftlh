<#import "./main.ftlh" as main> <@main.header/> <@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Pagamentos</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item">
                    <a href="/associado/portal">Portal</a>
                </li>
                <li class="breadcrumb-item active">Pagamentos</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <input type="hidden" id="origemescondido" class="form-control form-control-lg" value="ADM" />
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <div class="ps-3">
                            <div class="row mb-5">
                                <div class="col-xs-9 col-md-4">
                                    <h5 class="pb-0 card-title">
                                        <span>Data de início</span>
                                    </h5>
                                    <input type="month" id="competenceInicioAdmin" class="form-control form-control-lg" value="ADM" />
                                </div>
                                <div class="col-xs-9 col-md-4">
                                    <h5 class="pb-0 card-title">
                                        <span>Data de fim</span>
                                    </h5>
                                    <input type="month" id="competenceFimAdmin" class="form-control form-control-lg" />
                                </div>
                                <div id="submitDiv" class="col-sm-3 col-md-2">
                                    <button id="submitButton" type="button" class="btn btn-primary sbacem-primary btn-lg mt-5">Pesquisar</button>
                                </div>
                                <div id="downloadDiv" class="col-sm-3 col-md-2">
                                    <button type="button" class="btn btn-primary sbacem-primary btn-lg mt-5" id="downloadReportAdmin">
                                        <i class="bi bi-download"></i>
                                        Baixar
                                    </button>
                                </div>
                                <div class="mt-5">
                                    <input type="radio" id="cpfCnpjOption" name="selection" value="cpfCnpj" checked />
                                    <label style="margin-right: 20px" for="cpfCnpjOption">CPF/CNPJ</label>
                                    <input type="radio" id="nomeOption" name="selection" value="nome" />

                                    <label style="margin-right: 20px" for="nomeOption">Nome</label>

                                    <input type="radio" id="ECADOption" name="selection" value="nome" />

                                    <label style="margin-right: 20px" for="ECADOption">ECAD</label>
                                </div>

                                <div class="col-xs-9 col-md-4 cpfCnpjDiv">
                                    <h5 class="pb-0 card-title">
                                        <span>CPF/CNPJ</span>
                                    </h5>
                                    <input type="text" id="cpfCnpj" class="form-control form-control-lg" />
                                    <input type="hidden" id="cpfesconodido" class="form-control form-control-lg" />
                                </div>
                                <div class="col-xs-9 col-md-4 nomeDiv">
                                    <h5 class="pb-0 card-title">
                                        <span>Nome</span>
                                    </h5>
                                    <input type="text" id="nome" class="form-control form-control-lg" />
                                </div>
                                <div class="col-xs-9 col-md-4 ecadDiv">
                                    <h5 class="pb-0 card-title">
                                        <span>ECAD</span>
                                    </h5>
                                    <input type="text" id="ecad" class="form-control form-control-lg" />
                                </div>
                            </div>

                            <div class="row d-none">
                                <div class="col-md-12">
                                    <table class="table" id="headerTableadm">
                                        <thead>
                                            <tr>
                                                <td class="col-2"></td>
                                                <td class="col-4"></td>
                                                <td class="col-2"></td>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr class="tabela_degrade">
                                                <td colspan="4" class="pt-1 pb-1">
                                                    <h3 class="mb-0">
                                                        Extrato de pagamentos :
                                                        <span id="reportTitle"></span>
                                                    </h3>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">Associado:</b>
                                                </td>
                                                <td>
                                                    <span id="usernamepesquisadopdf">${usernamepesquisado!}</span>
                                                </td>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">ECAD:</b>
                                                </td>
                                                <td>
                                                    <span id="ecaadmpdf">${ecad!}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">CPF/CNPJ:</b>
                                                </td>
                                                <td>
                                                    <span id="cpfcnpjuserpdf">${userlogin!}</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12" id="divparadownloadAdmin">
                                    <div class="card shadow-none border border-light">
                                        <div class="card-header">
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">Associado:</b>
                                                </div>

                                                <div class="col-sm-6 col-md-4">
                                                    <span id="usernamepesquisado">${usernamepesquisado!}</span>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">ECAD:</b>
                                                </div>
                                                <div class="col-sm-6 col-md-4">
                                                    <span id="ecaadm">${ecadadm!}</span>
                                                </div>
                                                <div class="col-sm-6">
                                                    <span>${branch!}</span>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">CPF/CNPJ:</b>
                                                </div>
                                                <div class="col-sm-6 col-md-4">
                                                    <span id="cpfcnpjuser">${userlogin!}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-12" id="divReport">
                                                    <table id="paymentTableadm" class="table">
                                                        <thead>
                                                            <tr>
                                                                <th class="card-title col-1">Data</th>
                                                                <th class="card-title col-7">Histórico</th>
                                                                <th class="card-title col-2 text-end">Lançamento</th>
                                                                <th class="card-title col-2 text-end">Saldo</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody id="paymentsTbody"></tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<script type="text/javascript" src="/associado/js/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery.mask/1.14.15/jquery.mask.min.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/bootstrap.bundle.min.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/autocomplete.js"></script>
<script type="text/javascript" src="js/bootstrap-autocomplete/bootstrap-autocomplete.min.js"></script>
<script type="text/javascript" src="/associado/js/jspdf.plugin.autotable.js"></script>
<script type="text/javascript" src="/associado/js/mustache.js"></script>
<script type="text/javascript" src="/associado/js/pagamentos/script.js"></script>
<script type="x-tmpl-mustache" id="tplPaymentSkeleton">
    <tr>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
    </tr>
</script>

<script type="text/template" id="tplPaymentData">
    {{#values}}
    <tr class="
        {{#isTotalRow}}
            tabela_degrade text-light
        {{/isTotalRow}}
        {{^isTotalRow}}
            {{#isBalance}}
                {{^isSaldoAnterior}} {{! Apply only if it's a balance row BUT NOT the initial saldo anterior }}
                    tabela_degrade text-light
                {{/isSaldoAnterior}}
            {{/isBalance}}
        {{/isTotalRow}}
        text-extrato">
        <td>
            {{#data}}
                <b>{{{data}}}</b>
            {{/data}}
        </td>
        <td> {{! Removed colspan }}
            {{#historico}}
                <b>{{{historico}}}</b>
            {{/historico}}
        </td>
        <td class="{{#isDebit}}text-danger{{/isDebit}} text-end">
            {{#valor}}
                <b>{{{valor}}}</b>
            {{/valor}}
        </td>
        <td class="{{#saldoIsNegative}}text-danger{{/saldoIsNegative}} text-end">
            {{#saldo}}
                <b>{{{saldo}}}</b>
            {{/saldo}}
        </td>
    </tr>
    {{/values}}
</script>
<style>
    .blank-line {
        background-color: white; /* or whatever color you want */
    }
    .cpfCnpjDiv,
    .nomeDiv {
        display: none;
    }
</style>
<@main.footer/>
