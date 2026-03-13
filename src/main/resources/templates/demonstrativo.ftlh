<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Demonstrativo</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Demonstrativo</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <div class="ps-3">
                            <div class="row mb-5">
                                <div class="col-md-3">
                                    <h5 class="card-title pb-0"><span>Selecione a vigência</span></h5>
                                    <div class="input-group mb-3">
                                        <span class="input-group-text">
                                            <i class="bi bi-calendar-event"></i>
                                        </span>
                                        <input type="number" class="form-control form-control-lg text-center" id="statementYearDt" min="1970" max="9999">
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-12">
                                    <span class="force-float-right-text"><small>Clique no ícone <i class="bi bi-file-earmark-pdf text-danger"></i> para baixar o demonstrativo do mês desejado</small></span>
                                </div>
                            </div>
                            <hr class="mt-0"/>
                            <div class="row">
                                <div class="col-md-12 overflow-auto">
                                    <table class="table table-sm">
                                        <thead>
                                            <tr>
                                                <th scope="col" class="card-title"></th>
                                                <th scope="col" class="card-title"><small>jan/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>fev/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>mar/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>abr/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>mai/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>jun/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>jul/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>ago/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>set/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>out/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>nov/</small><small class="statement-year"></small></th>
                                                <th scope="col" class="card-title"><small>dez/</small><small class="statement-year"></small></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativo Financeiro ECAD</small></td>
                                                <td class="statement text-center align-middle month-1-1"></td>
                                                <td class="statement text-center align-middle month-1-2"></td>
                                                <td class="statement text-center align-middle month-1-3"></td>
                                                <td class="statement text-center align-middle month-1-4"></td>
                                                <td class="statement text-center align-middle month-1-5"></td>
                                                <td class="statement text-center align-middle month-1-6"></td>
                                                <td class="statement text-center align-middle month-1-7"></td>
                                                <td class="statement text-center align-middle month-1-8"></td>
                                                <td class="statement text-center align-middle month-1-9"></td>
                                                <td class="statement text-center align-middle month-1-10"></td>
                                                <td class="statement text-center align-middle month-1-11"></td>
                                                <td class="statement text-center align-middle month-1-12"></td>
                                            </tr>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativo de Serviços Digitais ECAD</small></td>
                                                <td class="statement text-center align-middle month-2-1"></td>
                                                <td class="statement text-center align-middle month-2-2"></td>
                                                <td class="statement text-center align-middle month-2-3"></td>
                                                <td class="statement text-center align-middle month-2-4"></td>
                                                <td class="statement text-center align-middle month-2-5"></td>
                                                <td class="statement text-center align-middle month-2-6"></td>
                                                <td class="statement text-center align-middle month-2-7"></td>
                                                <td class="statement text-center align-middle month-2-8"></td>
                                                <td class="statement text-center align-middle month-2-9"></td>
                                                <td class="statement text-center align-middle month-2-10"></td>
                                                <td class="statement text-center align-middle month-2-11"></td>
                                                <td class="statement text-center align-middle month-2-12"></td>
                                            </tr>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativos de AP ECAD</small></td>
                                                <td class="statement text-center align-middle month-3-1"></td>
                                                <td class="statement text-center align-middle month-3-2"></td>
                                                <td class="statement text-center align-middle month-3-3"></td>
                                                <td class="statement text-center align-middle month-3-4"></td>
                                                <td class="statement text-center align-middle month-3-5"></td>
                                                <td class="statement text-center align-middle month-3-6"></td>
                                                <td class="statement text-center align-middle month-3-7"></td>
                                                <td class="statement text-center align-middle month-3-8"></td>
                                                <td class="statement text-center align-middle month-3-9"></td>
                                                <td class="statement text-center align-middle month-3-10"></td>
                                                <td class="statement text-center align-middle month-3-11"></td>
                                                <td class="statement text-center align-middle month-3-12"></td>
                                            </tr>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativo de Ajuste ECAD</small></td>
                                                <td class="statement text-center align-middle month-4-1"></td>
                                                <td class="statement text-center align-middle month-4-2"></td>
                                                <td class="statement text-center align-middle month-4-3"></td>
                                                <td class="statement text-center align-middle month-4-4"></td>
                                                <td class="statement text-center align-middle month-4-5"></td>
                                                <td class="statement text-center align-middle month-4-6"></td>
                                                <td class="statement text-center align-middle month-4-7"></td>
                                                <td class="statement text-center align-middle month-4-8"></td>
                                                <td class="statement text-center align-middle month-4-9"></td>
                                                <td class="statement text-center align-middle month-4-10"></td>
                                                <td class="statement text-center align-middle month-4-11"></td>
                                                <td class="statement text-center align-middle month-4-12"></td>
                                            </tr>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativo de Reprodução Digital (DSP´s)</small></td>
                                                <td class="statement text-center align-middle month-5-1"></td>
                                                <td class="statement text-center align-middle month-5-2"></td>
                                                <td class="statement text-center align-middle month-5-3"></td>
                                                <td class="statement text-center align-middle month-5-4"></td>
                                                <td class="statement text-center align-middle month-5-5"></td>
                                                <td class="statement text-center align-middle month-5-6"></td>
                                                <td class="statement text-center align-middle month-5-7"></td>
                                                <td class="statement text-center align-middle month-5-8"></td>
                                                <td class="statement text-center align-middle month-5-9"></td>
                                                <td class="statement text-center align-middle month-5-10"></td>
                                                <td class="statement text-center align-middle month-5-11"></td>
                                                <td class="statement text-center align-middle month-5-12"></td>
                                            </tr>
                                            <tr>
                                                <td role="row" class="align-middle"><small>Demonstrativo de Direitos de Execução Pública Internacional</small></td>
                                                <td class="statement text-center align-middle month-6-1"></td>
                                                <td class="statement text-center align-middle month-6-2"></td>
                                                <td class="statement text-center align-middle month-6-3"></td>
                                                <td class="statement text-center align-middle month-6-4"></td>
                                                <td class="statement text-center align-middle month-6-5"></td>
                                                <td class="statement text-center align-middle month-6-6"></td>
                                                <td class="statement text-center align-middle month-6-7"></td>
                                                <td class="statement text-center align-middle month-6-8"></td>
                                                <td class="statement text-center align-middle month-6-9"></td>
                                                <td class="statement text-center align-middle month-6-10"></td>
                                                <td class="statement text-center align-middle month-6-11"></td>
                                                <td class="statement text-center align-middle month-6-12"></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div class="modal fade" id="fileModal" tabindex="-1" role="dialog" aria-labelledby="fileModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="fileModalLabel">Visualizar Demonstrativo</h5>
                    <button type="button" class="close-modal btn" data-dismiss="modal" aria-label="Fechar">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <!-- Pré-visualização do PDF -->
                    <iframe id="pdfViewer" class="w-100" style="display: none;"></iframe>
    
                    <!-- Pré-visualização do Excel -->
                    <div id="excelPreview" style="max-height: 500px; overflow-y: auto; display: none; border: 1px solid #ddd; padding: 10px;"></div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary close-modal" data-dismiss="modal">Fechar</button>
                    <button type="button" class="btn btn-primary sbacem-primary" id="downloadStatement">
                        <i class="bi bi-download"></i> Download
                    </button>
                </div>
            </div>
        </div>
    </div>
    
</main>
<script type="x-tmpl-mustache" id="tplSkeleton">
    <span class="placeholder-wave mb-1"><span class="placeholder col-5 custom-skeleton bg-secondary"></span></span>
</script>
<script type="x-tmpl-mustache" id="tplStatementValues">
    {{#documentId}}
        <i role="button" class="bi bi-file-earmark-pdf text-danger open-modal" documentId="{{documentId}}" file="{{fileDate}}" data-link="{{link}}" data-toggle="tooltip" data-placement="left" title="Baixar demonstrativo"></i>
    {{/documentId}}
</script>

<script type="x-tmpl-mustache" id="tplStatementValuesExcel">
    {{#documentId}}
        <i role="button" class="bi bi-file-earmark-excel text-success open-modal" documentId="{{documentId}}" file="{{fileDate}}" data-link="{{link}}" data-toggle="tooltip" data-placement="left" title="Baixar demonstrativo em Excel"></i>
    {{/documentId}}
</script>

<script type="text/javascript" src="/associado/js/jquery.min.js"></script>
<script type="text/javascript" src="/associado/js/mustache.js"></script>
<script type="text/javascript" src="/associado/js/demonstrativo/script.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
<@main.footer/>