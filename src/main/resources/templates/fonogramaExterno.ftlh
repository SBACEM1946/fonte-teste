<#import "./main.ftlh" as main>
<@main.header/>
<@main.menu/>
<main id="main" class="main">
    <div class="pagetitle">
        <h1>Obras e Fonogramas</h1>
        <nav>
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/associado/portal">Portal</a></li>
                <li class="breadcrumb-item active">Obras e Fonogramas</li>
            </ol>
        </nav>
    </div>
    <section class="section">
        <div class="row">
            <div class="col-md-12">
                <div class="card info-card">
                    <div class="card-body">
                        <h5 class="card-title"><span>Obras e Fonogramas</span></h5>
                        <div class="ps-3">
                            <#if externalUrl??>
                                <!-- Exibe o conteúdo da URL externa dentro de um iframe -->
                                <iframe id="responsiveIframe" src="${externalUrl}" style="width: 100%; border: 0;"></iframe>
                            <#else>
                                <p>O conteúdo externo não pôde ser carregado no momento.</p>
                            </#if>
                        </div>
                    </div>
                </div>
            </div>
        </div>
 <!--       <div id="orientationWarning" class="orientation-warning">
            <p>Para melhor visualização, use o dispositivo na horizontal.</p>
        </div>-->
    </section>
</main>
<@main.footer/>

<style>
    #responsiveIframe {
        height: 300px; /* Default height */
    }

    @media (min-width: 768px) {
        #responsiveIframe {
            height: 500px;
        }
    }

    @media (min-width: 1024px) {
        #responsiveIframe {
            height: 700px;
        }
    }

    .orientation-warning {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        color: white;
        z-index: 1000;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 20px;
        font-size: 18px;
    }
</style>

<script>
    const iframe = document.getElementById('responsiveIframe');

    iframe.onload = () => {
        try {
            const iframeDoc = iframe.contentWindow.document;
            iframe.style.height = iframeDoc.body.scrollHeight + 'px';
        } catch (e) {
            console.error('Não é possível ajustar o iframe devido a políticas de mesma origem (CORS).');
        }
    };

    function checkOrientation() {
        const warningElement = document.getElementById('orientationWarning');
        let isAndroid = navigator.userAgent.toLowerCase().indexOf("android") > -1;
        let isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

        if (isAndroid && isIOS && window.matchMedia("(orientation: portrait)").matches) {
            // Se estiver em orientação vertical
            warningElement.style.display = "none";
        } else {
            // Se estiver em orientação horizontal
            warningElement.style.display = "flex";
        }
    }

    // Verifica a orientação ao carregar a página
    //window.addEventListener("load", checkOrientation);

    // Verifica a orientação quando o dispositivo é rotacionado
    //window.addEventListener("orientationchange", checkOrientation);
</script>