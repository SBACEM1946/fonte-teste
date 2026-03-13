<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Meus dados</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Meus dados</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <!-- INICIO -->
                        <ul class="nav nav-tabs nav-tabs-bordered d-flex" id="myDataTabs" role="tablist">
                            <li class="nav-item flex-fill" role="presentation">
                                <#if RequestParameters.password??>
                                    <button class="nav-link w-100" id="my-data-tab" data-bs-toggle="tab" data-bs-target="#bordered-justified-my-data" type="button" role="tab" aria-controls="my-data" aria-selected="true">Dados do associado</button>
                                <#else>
                                    <button class="nav-link w-100 active" id="my-data-tab" data-bs-toggle="tab" data-bs-target="#bordered-justified-my-data" type="button" role="tab" aria-controls="my-data" aria-selected="true">Dados do associado</button>
                                </#if>
                            </li>
                            <li class="nav-item flex-fill" role="presentation">
                                <#if RequestParameters.password??>
                                    <button class="nav-link w-100 active" id="change-password-tab" data-bs-toggle="tab" data-bs-target="#bordered-justified-change-password" type="button" role="tab" aria-controls="change-password" aria-selected="false" tabindex="-1">Alterar senha</button>
                                <#else>
                                    <button class="nav-link w-100" id="change-password-tab" data-bs-toggle="tab" data-bs-target="#bordered-justified-change-password" type="button" role="tab" aria-controls="change-password" aria-selected="false" tabindex="-1">Alterar senha</button>
                                </#if>
                            </li>
                        </ul>
                        <div class="tab-content pt-2">
                            <#if RequestParameters.password??>
                                <div class="tab-pane fade" id="bordered-justified-my-data" role="tabpanel" aria-labelledby="my-data-tab">
                            <#else>
                                    <div class="tab-pane fade active show" id="bordered-justified-my-data" role="tabpanel" aria-labelledby="my-data-tab">
                            </#if>
                                <h5 class="card-title"><span>Verifique seus dados e informe qualquer divergência para <a href="mailto:atendimento@sbacem.org.br">atendimento@sbacem.org.br</a></span></h5>
                                <div class="form-data">
                                    <h5 class="card-title">Dados pessoais</h5>
                                    <div class="row g-3">
                                        <div class="col-md-4">
                                            <label for="nome" class="form-label">Nome</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-2">
                                            <label for="ecad" class="form-label">Cód. ECAD</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="email" class="form-label">E-mail</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-2">
                                            <label for="cpfcnpj" class="form-label">CPF/CNPJ</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="nomeMae" class="form-label">Nome da mãe</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="nomePai" class="form-label">Nome do pai</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                    </div>
                                    <h5 class="card-title">Endereço</h5>
                                    <div class="row g-3">
                                        <div class="col-md-4">
                                            <label for="logradouro" class="form-label">Logradouro</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="municipio" class="form-label">Município</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="bairro" class="form-label">Bairro</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="pais" class="form-label">País</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="cep" class="form-label">CEP</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="numero" class="form-label">Número</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                    </div>
                                    <h5 class="card-title">Dados bancários</h5>
                                    <div class="row g-3">
                                        <div class="col-md-4">
                                            <label for="banco" class="form-label">Banco</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="agencia" class="form-label">Agência</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                        <div class="col-md-4">
                                            <label for="conta" class="form-label">Conta</label>
                                            <h3 class="placeholder-wave mb-1"><span class="placeholder col-12 custom-skeleton bg-secondary"></span></h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <#if RequestParameters.password??>
                                <div class="tab-pane fade active show" id="bordered-justified-change-password" role="tabpanel" aria-labelledby="change-password-tab">
                            <#else>
                                <div class="tab-pane fade" id="bordered-justified-change-password" role="tabpanel" aria-labelledby="change-password-tab">
                            </#if>
                                <form id="changePasswordForm" class="needs-validation">
                                    <div class="row mb-3 mt-3">
                                        <label for="currentPassword" class="col-sm-2 col-form-label">Senha atual</label>
                                        <div class="col-sm-10">
                                            <input type="password" class="form-control" id="currentPassword" required/>
                                            <div class="invalid-feedback">Informe sua senha atual</div>
                                        </div>
                                    </div>
                                    <div class="row mb-3">
                                        <label for="newPassword" class="col-sm-2 col-form-label">Nova senha</label>
                                        <div class="col-sm-10">
                                            <input type="password" class="form-control" id="newPassword" required/>
                                            <div class="invalid-feedback">Informe a nova senha desejada</div>
                                        </div>
                                    </div>
                                    <div class="row mb-3">
                                        <label for="newPassword2" class="col-sm-2 col-form-label">Repita a senha</label>
                                        <div class="col-sm-10">
                                           <input type="password" class="form-control" id="newPassword2" required/>
                                           <div class="invalid-feedback">Confirme a nova senha</div>
                                        </div>
                                    </div>

                                    <div class="col-md-2 offset-md-5">
                                        <button class="btn btn-primary w-100 sbacem-primary" id="btnChangePassword" type="button" >
                                            <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                                            Alterar senha
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <!-- FIM -->
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<script type="x-tmpl-mustache" id="tplData">
    <h5 class="card-title">Dados pessoais</h5>
    <div class="row g-3">
        <div class="col-md-4">
            <label for="nome" class="form-label">Nome</label>
            <input type="text" class="form-control form-control-sm" id="nome" value="{{nome}}" readonly>
        </div>
        <div class="col-md-2">
            <label for="ecad" class="form-label">Cód. ECAD</label>
            <input type="text" class="form-control form-control-sm" id="ecad" value="{{codecad}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="email" class="form-label">E-mail</label>
            <input type="text" class="form-control form-control-sm" id="email" value="{{email}}" readonly>
        </div>
        <div class="col-md-2">
            <label for="cpfcnpj" class="form-label">CPF/CNPJ</label>
            <input type="text" class="form-control form-control-sm" id="cpfcnpj" value="{{cpfcnpj}}" readonly>
        </div>
        <div class="col-md-6">
            <label for="nomeMae" class="form-label">Nome da mãe</label>
            <input type="text" class="form-control form-control-sm" id="nomeMae" value="{{mae}}" readonly>
        </div>
        <div class="col-md-6">
            <label for="nomePai" class="form-label">Nome do pai</label>
            <input type="text" class="form-control form-control-sm" id="nomePai" value="{{pai}}" readonly>
        </div>
    </div>
    <h5 class="card-title">Endereço</h5>
    <div class="row g-3">
        <div class="col-md-4">
            <label for="logradouro" class="form-label">Logradouro</label>
            <input type="text" class="form-control form-control-sm" id="logradouro" value="{{ender}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="municipio" class="form-label">Município</label>
            <input type="text" class="form-control form-control-sm" id="municipio" value="{{municipio}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="bairro" class="form-label">Bairro</label>
            <input type="text" class="form-control form-control-sm" id="bairro" value="{{bairro}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="pais" class="form-label">País</label>
            <input type="text" class="form-control form-control-sm" id="pais" value="{{pais}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="cep" class="form-label">CEP</label>
            <input type="text" class="form-control form-control-sm" id="cep" value="{{cep}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="numero" class="form-label">Número</label>
            <input type="text" class="form-control form-control-sm" id="numero" value="{{numero}}" readonly>
        </div>
    </div>
    <h5 class="card-title">Dados bancários</h5>
    <div class="row g-3">
        <div class="col-md-4">
            <label for="banco" class="form-label">Banco</label>
            <input type="text" class="form-control form-control-sm" id="banco" value="{{banco}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="agencia" class="form-label">Agência</label>
            <input type="text" class="form-control form-control-sm" id="agencia" value="{{agencia}}" readonly>
        </div>
        <div class="col-md-4">
            <label for="conta" class="form-label">Conta</label>
            <input type="text" class="form-control form-control-sm" id="conta" value="{{conta}}" readonly>
        </div>
    </div>
</script>
<script type="text/javascript" src="/associado/js/mustache.js"></script>
<script type="text/javascript" src="/associado/js/meusdados/script.js"></script>
<@main.footer/>