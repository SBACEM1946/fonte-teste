<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta content="width=device-width, initial-scale=1.0" name="viewport">
    <title>Portal de associados SBACEM - Recuperar senha</title>
    <link href="/associado/img/favicon.ico" rel="icon">
    <link href="https://fonts.gstatic.com" rel="preconnect">
    <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Nunito:300,300i,400,400i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i" rel="stylesheet">
    <link href="/associado/css/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link href="/associado/css/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">
    <link href="/associado/css/style.css" rel="stylesheet">
    <link href="/associado/css/login.css" rel="stylesheet">
</head>

<body>

<main>
    <div class="container">
        <section class="section register min-vh-100 d-flex flex-column align-items-center justify-content-center py-4">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-4 col-md-6 d-flex flex-column align-items-center justify-content-center">

                        <div class="d-flex justify-content-center py-3">
                            <a href="/associado" class="logo d-flex align-items-center w-auto">
                                <img alt="SBACEM" src="img/logo_nova.png"/>
                            </a>
                        </div>
                        <div class="card mb-3">
                            <div class="card-body">
                                <#if sent??>
                                    <div class="pt-3 pb-2">
                                        <h5 class="card-title text-center pb-0 fs-5">Recuperação de senha enviada!</h5>
                                        <p class="text-center small">Caso seu CPF ou CNPJ seja válido, você receberá um link para a redefinição de senha no e-mail cadastrado.</p>
                                    </div>
                                <#else>
                                    <div class="pt-3 pb-2">
                                        <h5 class="card-title text-center pb-0 fs-5">Recuperar senha</h5>
                                        <p class="text-center small">Informe seu CPF ou CNPJ para redefinição de senha</p>
                                    </div>
                                    <#if emailError??>
                                         <div class="pt-3 pb-2">
                                            <div class="alert alert-danger bg-danger text-light border-0 alert-dismissible fade show" role="alert">
                                                ${emailError!}
                                                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Close"></button>
                                            </div>
                                        </div>
                                    </#if>
                                    <form method="POST" class="needs-validation" id="recoveryForm" action="/associado/recuperar">
                                        <div class="col-md-12">
                                            <div class="form-floating">
                                                <input type="text" class="form-control" id="cpfcnpj" name="cpfcnpj" placeholder="CPF ou CNPJ" required>
                                                <label for="cpfcnpj">CPF ou CNPJ</label>
                                                <div class="invalid-feedback">Informe o CPF ou CNPJ</div>
                                            </div>
                                        </div>
                                        <div class="col-12 pt-3">
                                            <button class="btn btn-primary w-100 sbacem-primary" id="btnRecovery" type="button">
                                                <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                                                Enviar
                                            </button>
                                        </div>
                                    </form>
                                </#if>
                                <div class="col-12 pt-2">
                                    <p class="small mb-0"><a href="/associado/login">Voltar para tela de login</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</main>
<script type="text/javascript" src="/associado/js/bootstrap/js/bootstrap.bundle.min.js"></script>
<script type="text/javascript" src="/associado/js/imask.js"></script>
<script type="text/javascript" src="/associado/js/recuperar/script.js"></script>
</body>
</html>