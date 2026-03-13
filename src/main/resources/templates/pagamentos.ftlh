<#import "./main.ftlh" as main> <@main.header/> <@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Pagamentos</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Pagamentos</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <span id="cpfesconodido">${userlogin!}</span>
            <input type="hidden" id="origemescondido" class="form-control form-control-lg" value="NOR" />
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <div class="ps-3">
                            <div class="row mb-5">
                                <div class="col-xs-9 col-md-4">
                                    <h5 class="pb-0 card-title">
                                        <span>Data de início</span>
                                    </h5>
                                    <input type="month" id="competenceInicio" class="form-control form-control-lg" />
                                </div>
                                <div class="col-xs-9 col-md-4">
                                    <h5 class="pb-0 card-title">
                                        <span>Data de fim</span>
                                    </h5>
                                    <input type="month" id="competenceFim" class="form-control form-control-lg" />
                                </div>
                                <div id="downloadDiv" class="col-sm-3 col-md-2">
                                    <button type="button" class="btn btn-primary sbacem-primary btn-lg mt-5" id="downloadReport">
                                        <i class="bi bi-download"></i>
                                        Baixar
                                    </button>
                                </div>
                                <div id="submitDiv" class="col-sm-3 col-md-2">
                                    <button id="submitButtonNormal" type="button" class="btn btn-primary sbacem-primary btn-lg mt-5">Pesquisar</button>
                                </div>
                            </div>

                            <div class="row d-none">
                                <div class="col-md-12">
                                    <table class="table" id="headerTable">
                                        <thead>
                                            <tr>
                                                <td class="col-2"></td>
                                                <td class="col-4"></td>
                                                <td class="col-2"></td>
                                                <td class="col-4"></td>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr class="tabela_degrade">
                                                <img src="/associado/img/logo.png" alt="" srcset="" />

                                                <td colspan="4" class="pt-1 pb-1">
                                                    <h3 class="mb-0">
                                                        Extrato de pagamentos /
                                                        <span id="reportTitle"></span>
                                                    </h3>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">Associado:</b>
                                                </td>
                                                <td><span>${username!}</span></td>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">ECAD:</b>
                                                </td>
                                                <td><span>${ecad!}</span></td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b class="force-float-right-text card-title pt-0 pb-0">CPF/CNPJ:</b>
                                                </td>
                                                <td><span>${userlogin!}</span></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12" id="divparadownload">
                                    <div class="card shadow-none border border-light">
                                        <div class="card-header">
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">Associado:</b>
                                                </div>
                                                <div class="col-sm-6 col-md-4">
                                                    <span>${username!}</span>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">CPF/CNPJ:</b>
                                                </div>
                                                <div class="col-sm-6 col-md-4">
                                                    <span>${userlogin!}</span>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-sm-6 col-md-2">
                                                    <b class="force-float-right-text card-title pt-0 pb-0">ECAD:</b>
                                                </div>
                                                <div class="col-sm-6 col-md-4">
                                                    <span>${ecad!}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-12" id="divReport">
                                                    <table id="paymentTable" class="table">
                                                        <thead>
                                                            <tr>
                                                                <th class="card-title col-1">Data</th>
                                                                <th class="card-title col-7">Histórico</th>
                                                                <th class="card-title col-2">Lançamento</th>
                                                                <th class="card-title col-2">Saldo</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody id="paymentsTbody"></tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card-body" style="display: none">
                                            <div class="row">
                                                <div class="col-12" id="divReportDownloadPagamento">
                                                    <table id="paymentTableDownloadPagamentos" class="table">
                                                        <thead>
                                                            <tr>
                                                                <th class="card-title col-3">Data</th>
                                                                <th class="card-title col-3">Histórico</th>
                                                                <th class="card-title col-3">Lançamento</th>
                                                                <th class="card-title col-3">Saldo</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody id="paymentsTbodyDownloadPagamentos"></tbody>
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
                {{^isSaldoAnterior}}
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
        <td>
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
<script type="x-tmpl-mustache" id="tplPaymentSkeletonDownloadPagamentos">
    <tr>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
        <td><span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span></td>
    </tr>
</script>
<script type="text/template" id="tplPaymentDataDownloadPagamentos">
    {{#values}}
    <tr class="{{#isFinal}}tabela_azul_download{{/isFinal}} {{#isBalance}}text-light{{/isBalance}} {{#isCredit}}text-extrato{{/isCredit}} ">
        <td>
            {{#data}}
            {{^data.="//"}}
            <b>{{data}}</b>
            {{/data.="//"}}
            {{/data}}
        </td>
        <td {{#isFinal}}colspan="1"{{/isFinal}}>
            {{#historico}}
            <b>{{historico}}</b>
            {{/historico}}
        </td>
        <td class="{{#isDebit}}text-danger{{/isDebit}}">
            {{^isFinal}}
            {{#valor}}
            {{^valor.="0"}}
            <b>{{valor}}</b>
            {{/valor.="0"}}
            {{/valor}}
            {{/isFinal}}
        </td>
        <td class="{{#saldoIsNegative}}text-danger{{/saldoIsNegative}}">
            {{^isFirst}}
            {{#saldo}}
            {{^saldo.="0"}}
            <b>{{saldo}}</b>
            {{/saldo.="0"}}
            {{/saldo}}
            {{/isFirst}}
        </td>
    </tr>
    {{/values}}
</script>
<@main.footer/>
