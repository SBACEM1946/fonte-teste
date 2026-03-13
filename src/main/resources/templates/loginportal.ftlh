<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta content="width=device-width, initial-scale=1.0" name="viewport">
    <title>Acessar portal de associados SBACEM</title>
    <link href="img/favicon.ico" rel="icon">
    <link href="https://fonts.gstatic.com" rel="preconnect">
    <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Nunito:300,300i,400,400i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i" rel="stylesheet">
    <link href="css/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link href="css/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
    <link href="css/login.css" rel="stylesheet">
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
                                    <div class="pt-3 pb-2">
                                        <h5 class="card-title text-center pb-0 fs-5">Acessar o portal do associado</h5>
                                    </div>
                                    <#if RequestParameters.error??>
                                        <div class="pt-3 pb-2">
                                            <div class="alert alert-danger bg-danger text-light border-0 alert-dismissible fade show" role="alert">
                                                Usuário ou senha inválido.
                                                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Close"></button>
                                            </div>
                                        </div>
                                    </#if>
                                    <form class="row g-3 needs-validation" id="loginForm" method="post" action="/associado/login">
                                        <div class="col-12">
                                            <div class="form-floating">
                                                <input type="text" class="form-control" id="username" name="username" placeholder="CPF ou CNPJ" required>
                                                <label for="username">CPF ou CNPJ</label>
                                                <div class="invalid-feedback">Informe o CPF ou CNPJ</div>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating">
                                                <input type="password" class="form-control" id="password" name="password" placeholder="Senha" required>
                                                <label for="password">Senha</label>
                                                <div class="invalid-feedback">Informe a senha</div>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <button class="btn btn-primary w-100 sbacem-primary" id="btnLogin" type="submit" >
                                                <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                                                Acessar
                                            </button>
                                        </div>
                                        <div class="col-12">
                                            <p class="small mb-0"><a href="/associado/recuperar">Esqueci minha senha</a></p>
                                        </div>
<#--                                        <div class="col-12">
                                            <p class="small mb-0">Não tem acesso?<a href="/associado/acesso"> Requisitar acesso</a></p>
                                        </div>-->
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </main>
<script src="js/bootstrap/js/bootstrap.bundle.min.js"></script>
<script src="js/imask.js"></script>
<script src="js/login/main.js"></script>
</body>
</html>