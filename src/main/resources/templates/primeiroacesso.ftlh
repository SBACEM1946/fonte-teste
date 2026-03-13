<#import "./main.ftlh" as main>
<@main.header/>
<main>
    <div class="container">

        <section class="section register min-vh-100 d-flex flex-column align-items-center justify-content-center py-4">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-4 col-md-6 d-flex flex-column align-items-center justify-content-center">

                        <div class="card mb-3">
                            <div class="card-body">
                                <div class="pt-3 pb-2">
                                    <h5 class="card-title text-center pb-0 fs-5">Informe sua nova senha</h5>
                                    <p class="text-center small">Altere sua senha de primeiro acesso</p>
                                </div>
                                <#if firstAccessError??>
                                    <div class="pt-3 pb-2">
                                        <div class="alert alert-danger bg-danger text-light border-0 alert-dismissible fade show" role="alert">
                                            ${firstAccessError!}
                                        </div>
                                    </div>
                                </#if>
                                <form class="row g-3 needs-validation" id="firstAccessForm" method="POST" action="/associado/primeiroacesso">
                                    <div class="col-12">
                                        <div class="form-floating">
                                            <input type="password" class="form-control" id="password" name="password" placeholder="Nova senha" required>
                                            <label for="password">Nova senha</label>
                                            <div class="invalid-feedback">Informe a nova senha</div>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="form-floating">
                                            <input type="password" class="form-control" id="password2" name="password2" placeholder="Repita a senha" required>
                                            <label for="password2">Repita a senha</label>
                                            <div class="invalid-feedback">Repita a nova senha</div>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <button class="btn btn-primary w-100 sbacem-primary" id="btnNovaSenha" type="submit" >
                                            <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                                            Acessar
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</main>
<script type="text/javascript" src="js/primeiroacesso/script.js"></script>
<@main.footer/>