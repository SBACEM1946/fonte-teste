<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Rendimentos</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Rendimentos</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <h5 class="card-title"><span>Rendimentos</span></h5>
                        <div class="ps-3">
                            <div class="col-md-3">
                                    <h5 class="card-title pb-0"><span>Selecione a vigência</span></h5>
                                    <div class="input-group mb-3">
                                        <span class="input-group-text">
                                            <i class="bi bi-calendar-event"></i>
                                        </span>
                                        <input type="number" class="form-control form-control-lg text-center" id="statementYearRendimentos" min="1970" max="9999">
                                    </div>
                                </div>
                        </div>
                        <div id="downloadDivRendimentos" class="col-sm-3 col-md-2">
                            <button type="button" class="btn btn-primary sbacem-primary btn-lg mt-5" id="downloadRendimentos">
                                <i class="bi bi-download"></i>
                                Baixar
                            </button>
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
<script type="text/javascript" src="/associado/js/rendimentos/script.js"></script>
<@main.footer/>