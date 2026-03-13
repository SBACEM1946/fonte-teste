<#macro header>
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <meta content="width=device-width, initial-scale=1.0" name="viewport">
        <#if springMacroRequestContext.requestUri == "/associado/portal">
            <title>Portal SBACEM - Área do associado</title>
        <#elseif springMacroRequestContext.requestUri == "/associado/meusdados">
            <title>Portal SBACEM - Meus dados</title>
        <#elseif springMacroRequestContext.requestUri == "/associado/pagamentos">
            <title>Portal SBACEM - Pagamentos</title>
        <#elseif springMacroRequestContext.requestUri == "/associado/demonstrativo">
            <title>Portal SBACEM - Demonstrativo</title>
        <#elseif springMacroRequestContext.requestUri == "/associado/rendimentos">
            <title>Portal SBACEM - Rendimentos</title>
        <#elseif springMacroRequestContext.requestUri == "/associado/repertorios">
            <title>Portal SBACEM - Repertórios</title>
        <#else>
            <title>Portal SBACEM</title>
        </#if>
        <link href="/associado/img/favicon.ico" rel="icon">
        <link href="https://fonts.gstatic.com" rel="preconnect">
        <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Nunito:300,300i,400,400i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i" rel="stylesheet">

        <link href="/associado/css/bootstrap/css/bootstrap.min.css" rel="stylesheet">
        <link href="/associado/css/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">
        <link href="/associado/css/boxicons/css/boxicons.min.css" rel="stylesheet">
        <link href="/associado/css/bootstrap-toaster.min.css" rel="stylesheet">
        <link href="/associado/css/style.css" rel="stylesheet">

    </head>
    <body>
    <!-- ======= Header ======= -->
    <header id="header" class="header fixed-top d-flex align-items-center">

        <div class="d-flex align-items-center justify-content-between">
            <a href="/associado/portal" class="logo d-flex align-items-center">
                <img src="/associado/img/logo_nova.png" alt="">
            </a>
            <#if springMacroRequestContext.requestUri == "/primeiroacesso">
                <i class="bi bi-list toggle-sidebar-btn d-none"></i>
            <#else>
                <i class="bi bi-list toggle-sidebar-btn"></i>
            </#if>
        </div><!-- End Logo -->

        <nav class="header-nav ms-auto">
            <ul class="d-flex align-items-center">

                <li class="nav-item dropdown pe-3">

                    <a class="nav-link nav-profile d-flex align-items-center pe-0" href="#" data-bs-toggle="dropdown">
                        <i class="bi bi-person-circle user-icon-menu"></i>
                        <span class="d-none d-md-block dropdown-toggle ps-2">${username!}</span>
                    </a>

                    <ul class="dropdown-menu dropdown-menu-end dropdown-menu-arrow profile">
                        <li class="dropdown-header">
                            <h6>${username!}</h6>
                        </li>
                        <li>
                            <hr class="dropdown-divider">
                        </li>
                        <#if springMacroRequestContext.requestUri != "/associado/primeiroacesso">
                            <li>
                                <a class="dropdown-item d-flex align-items-center" href="/associado/meusdados?password=true">
                                    <i class="bi bi-key-fill"></i>
                                    <span>Alterar senha</span>
                                </a>
                            </li>
                            <li>
                                <hr class="dropdown-divider">
                            </li>
                        </#if>
                        <li>
                            <a class="dropdown-item d-flex align-items-center" href="/associado/clogout">
                                <i class="bi bi-box-arrow-right"></i>
                                <span>Sair</span>
                            </a>
                        </li>
                    </ul><!-- End Profile Dropdown Items -->
                </li><!-- End Profile Nav -->
            </ul>
        </nav><!-- End Icons Navigation -->
    </header><!-- End Header -->
</#macro>

<#macro menu>
    <aside id="sidebar" class="sidebar">
        <ul class="sidebar-nav" id="sidebar-nav">
            <li class="nav-item">

                <#if springMacroRequestContext.requestUri == "/associado/portal">
                    <a class="nav-link" href="/associado/portal">
                <#else>
                    <a class="nav-link collapsed" href="/associado/portal">
                </#if>
                    <i class="bi bi-grid"></i>
                    <span>Área do associado</span>
                </a>
            </li>

            <li class="nav-item">
                <#if springMacroRequestContext.requestUri == "/associado/meusdados">
                    <a class="nav-link" href="/associado/meusdados">
                <#else>
                    <a class="nav-link collapsed" href="/associado/meusdados">
                </#if>
                    <i class="bi bi-person-lines-fill"></i>
                    <span>Meus dados</span>
                </a>
            </li>
            <li class="nav-item">
                <#if springMacroRequestContext.requestUri == "/associado/pagamentos">
                    <a class="nav-link" href="/associado/pagamentos">
                <#else>
                    <a class="nav-link collapsed" href="/associado/pagamentos">
                </#if>
                    <i class="bi bi-coin"></i>
                    <span>Pagamentos</span>
                </a>
            </li>
            <li class="nav-item">
                <#if springMacroRequestContext.requestUri == "/associado/demonstrativo">
                    <a class="nav-link" href="/associado/demonstrativo">
                <#else>
                    <a class="nav-link collapsed" href="/associado/demonstrativo">
                </#if>
                    <i class="bi bi-file-ruled"></i>
                    <span>Demonstrativo</span>
                </a>
            </li>
            <li class="nav-item">
                <#if springMacroRequestContext.requestUri == "/associado/rendimentos">
                    <a class="nav-link" href="/associado/rendimentos">
                <#else>
                    <a class="nav-link collapsed" href="/associado/rendimentos">
                </#if>
                    <i class="bi bi-file-earmark-bar-graph"></i>
                    <span>Informe de rendimentos</span>
                </a>
            </li>
            <li class="nav-item">
                <#if springMacroRequestContext.requestUri == "/associado/repertorios/titular" || springMacroRequestContext.requestUri == "/associado/repertorios/obra" || springMacroRequestContext.requestUri == "/associado/repertorios/fonograma">
                    <a class="nav-link" data-bs-target="#repertorios-nav" data-bs-toggle="collapse" href="#">
                        <i class="bi bi-file-earmark-music"></i><span>Repertórios</span><i class="bi bi-chevron-down ms-auto"></i>
                    </a>
                    <ul id="repertorios-nav" class="nav-content collapse show" data-bs-parent="#sidebar-nav">
                <#else>
                    <a class="nav-link collapsed" data-bs-target="#repertorios-nav" data-bs-toggle="collapse" href="#">
                        <i class="bi bi-file-earmark-music"></i><span>Repertórios</span><i class="bi bi-chevron-down ms-auto"></i>
                    </a>
                    <ul id="repertorios-nav" class="nav-content collapse " data-bs-parent="#sidebar-nav">
                </#if>
                    <li>
                        <#if springMacroRequestContext.requestUri == "/associado/repertorios/titular">
                            <a class="active" href="/associado/repertorios/titular">
                        <#else>
                            <a href="/associado/repertorios/titular">
                        </#if>
                            <i class="bi bi-circle"></i><span>Titular</span>
                        </a>
                    </li>
                    <li>
                        <#if springMacroRequestContext.requestUri == "/associado/repertorios/obra">
                            <a class="active" href="https://www.ecadnet.org.br/client/app/#/Usuario/Autenticacao?p=&u=%252FConsulta" target="_blank">
                        <#else>
                            <a href="https://www.ecadnet.org.br/client/app/#/Usuario/Autenticacao?p=&u=%252FConsulta" target="_blank">
                        </#if>
                            <i class="bi bi-circle"></i><span>Obra</span>
                        </a>
                    </li>
                    <li>
                        <#if springMacroRequestContext.requestUri == "/associado/repertorios/fonograma">
                            <a class="active" href="https://www.ecadnet.org.br/client/app/#/Usuario/Autenticacao?p=&u=%252FConsulta" target="_blank">
                        <#else>
                            <a href="https://www.ecadnet.org.br/client/app/#/Usuario/Autenticacao?p=&u=%252FConsulta" target="_blank">
                        </#if>
                            <i class="bi bi-circle"></i><span>Fonograma</span>
                        </a>
                    </li>
                </ul>
            </li>

            <#if hasPermission==true>
                <li class="nav-item">
                    <#if springMacroRequestContext.requestUri == "/associado/fonogramaExterno">
                    <a class="nav-link" href="/associado/fonogramaExterno">
                        <#else>
                        <a class="nav-link collapsed" href="/associado/fonogramaExterno">
                            </#if>
                            <i class="bi bi-music-note-beamed"></i>
                            <span>Obras e Fonogramas</span>
                        </a>
                </li>
            </#if>

            <#if hasPermissionMaster==true>
                <li class="nav-item">
                    <#if springMacroRequestContext.requestUri == "/associado/administrador">
                    <a class="nav-link" href="/associado/administrador">
                        <#else>
                        <a class="nav-link collapsed" href="/associado/administrador">
                            </#if>
                            <i class="bi bi-motherboard"></i>
                            <span>Administrador</span>
                        </a>
                </li>
            </#if>

        </ul>
    </aside><!-- End Sidebar-->
</#macro>

<#macro footer>
    <script type="text/javascript" src="/associado/js/bootstrap/js/bootstrap.bundle.min.js"></script>
    <script type="text/javascript" src="/associado/js/bootstrap-toaster.min.js"></script>
    <script type="text/javascript" src="/associado/js/main.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/html2pdf.js/dist/html2pdf.bundle.min.js"></script>
    </body>
    </html>
</#macro>