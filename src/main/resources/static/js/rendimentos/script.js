(function() {
    "use strict";

    const FILE_INFO_TEMPLATE = `
        <div class="mt-3 ps-3">
            <p>Arquivo de rendimentos encontrado:</p>
            <strong>{{fileName}}</strong>
        </div>
    `;
    const NO_FILE_MESSAGE = '<p class="mt-3 ps-3 text-muted">Nenhum informe de rendimentos encontrado para o ano selecionado.</p>';
    const LOADING_MESSAGE = '<p class="mt-3 ps-3">Buscando informações...</p>';
    const ERROR_MESSAGE_TEMPLATE = '<p class="mt-3 ps-3 text-danger">Erro: {{message}}</p>';

    let documentIdToDownload = null;
    let fileNameToDownload = null;

    let yearInput = null;
    let downloadButton = null;
    let fileInfoContainer = null;

    function initialize() {
        yearInput = document.getElementById("statementYearRendimentos");
        downloadButton = document.getElementById("downloadRendimentos");
        const yearInputGroup = document.querySelector("#statementYearRendimentos")?.closest('.input-group');

        if (!yearInput || !downloadButton || !yearInputGroup) {
            console.error("Initialization failed: Essential DOM elements not found (#statementYearRendimentos, #downloadRendimentos, or parent .input-group).");
            return false;
        }

        fileInfoContainer = document.createElement('div');
        fileInfoContainer.id = 'file-info-container';
        yearInputGroup.parentNode.insertBefore(fileInfoContainer, yearInputGroup.nextSibling);

        disableDownloadButton();
        return true;
    }

    function displayLoading() {
        if (!fileInfoContainer) return;
        fileInfoContainer.innerHTML = LOADING_MESSAGE;
        disableDownloadButton();
        documentIdToDownload = null;
        fileNameToDownload = null;
    }

    function displayFileInfo(fileData) {
        if (!fileInfoContainer || !fileData || !fileData.arquivo || !fileData.documentId) {
             console.error("Invalid file data received for display:", fileData);
             displayError("Recebidos dados de arquivo inválidos do servidor.");
             return;
        }

        documentIdToDownload = fileData.documentId;
        fileNameToDownload = fileData.arquivo;

        try {
            const viewData = { fileName: fileData.arquivo };
            const html = Mustache.render(FILE_INFO_TEMPLATE, viewData);
            fileInfoContainer.innerHTML = html;
            enableDownloadButton();
        } catch (e) {
            console.error("Error rendering Mustache template:", e);
            displayError("Erro ao exibir detalhes do arquivo.");
        }
    }

    function displayNoFileFound() {
        if (!fileInfoContainer) return;
        fileInfoContainer.innerHTML = NO_FILE_MESSAGE;
        disableDownloadButton();
        documentIdToDownload = null;
        fileNameToDownload = null;
    }

    function displayError(errorMessage) {
        const message = errorMessage || "Ocorreu um erro desconhecido.";

        showToast("Erro", message, TOAST_STATUS.INFO);

        if (fileInfoContainer) {
            fileInfoContainer.innerHTML = '';
        } else {
             console.warn("fileInfoContainer not found when trying to clear on error.");
        }

        disableDownloadButton();

        documentIdToDownload = null;
        fileNameToDownload = null;
    }

    function disableDownloadButton() {
        if (downloadButton) {
            downloadButton.disabled = true;
            downloadButton.classList.add('disabled');
        }
    }

    function enableDownloadButton() {
        if (downloadButton) {
            downloadButton.disabled = false;
            downloadButton.classList.remove('disabled');
        }
    }

        async function getGedFileInfoForYear(year) {
            if (!year) {
                displayError("Ano inválido selecionado.");
                return;
            }
            displayLoading();
    
            try {
                const response = await fetch(`/associado/api/ged/${year}`);
    
                if (!response.ok) {
                    let errorMsg = `Erro (${response.status})`;
                    try {
                        const errorData = await response.json();
                        if (errorData && errorData.message) errorMsg = errorData.message;
                    } catch (e) { }
    
                    if (response.status === 404) {
                        displayNoFileFound();
                        showToast("ATENÇÃO", "Associado não cadastrado ou sem movimentação no período.", TOAST_STATUS.INFO);
    
                    } else {
                        throw new Error(errorMsg);
                    }
                    return;
                }
    
                const data = await response.json();
    
                if (!data || !data.arquivos_ged || !Array.isArray(data.arquivos_ged)) {
                    console.error("Unexpected response format from /api/ged:", data);
                    throw new Error("Resposta inesperada do servidor ao buscar informações do arquivo.");
                }
    
                const filesArray = data.arquivos_ged;
    
                if (filesArray.length === 0) {
                    displayNoFileFound();
                     showToast("ATENÇÃO", "Associado não cadastrado ou sem movimentação no período.", TOAST_STATUS.INFO);
                } else if (filesArray.length === 1) {
                    displayFileInfo(filesArray[0]);
                } else {
                    console.warn("Multiple files found for year", year, filesArray);
                    displayError("Múltiplos arquivos encontrados. A página atual suporta apenas um arquivo por ano.");
                    showToast("Atenção", "Múltiplos arquivos encontrados.", TOAST_STATUS.WARNING);
                }
    
            } catch (error) {
                console.error("Failed to fetch GED file info:", error);
                displayError(error.message || "Não foi possível buscar informações do arquivo.");
            }
        }

    function downloadStatementFile() {
        if (!documentIdToDownload || !fileNameToDownload) {
            showToast("Atenção", "Nenhuma informação de arquivo disponível para download.", TOAST_STATUS.WARNING);
            return;
        }

        const downloadUrl = `/associado/api/statement/file/${documentIdToDownload}`;

        showToast("Info", `Iniciando download: ${fileNameToDownload}`, TOAST_STATUS.INFO);

        fetch(downloadUrl)
            .then(response => {
                if (!response.ok) {
                    if (response.status === 401 || response.status === 403) {
                         throw new Error(`Erro de permissão (${response.status}) ao baixar o arquivo.`);
                    }
                    return response.text().then(text => {
                         let errorMsg = `Falha ao baixar o arquivo (Status: ${response.status})`;
                         try {
                             const errorData = JSON.parse(text);
                             if(errorData && errorData.message) errorMsg = errorData.message;
                         } catch(e) {
                            if(text && text.length < 200) errorMsg = text;
                         }
                         throw new Error(errorMsg);
                    });
                }
                 const contentType = response.headers.get("content-type");
                 if (!contentType || !contentType.includes("application/pdf")) {
                    console.warn(`Expected PDF but received Content-Type: ${contentType}`);
                 }
                return response.blob();
            })
            .then(blob => {
                if (window.saveAs) {
                    window.saveAs(blob, fileNameToDownload);
                } else {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.style.display = "none";
                    a.href = url;
                    a.download = fileNameToDownload;
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                }
            })
            .catch(error => {
                console.error("Download failed:", error);
                showToast("Erro", error.message || "Não foi possível baixar o arquivo.", TOAST_STATUS.DANGER);
            });
    }

    function addEventListeners() {
        if (yearInput) {
            yearInput.addEventListener("change", function() {
                getGedFileInfoForYear(this.value);
            });
        }
        if (downloadButton) {
            downloadButton.addEventListener("click", downloadStatementFile);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        if (!initialize()) {
            showToast("Erro Crítico", "Não foi possível inicializar a página corretamente.", TOAST_STATUS.DANGER);
            return;
        }

        const currentYear = new Date().getFullYear();
        yearInput.setAttribute("max", currentYear.toString());
        yearInput.value = currentYear;

        addEventListeners();

        getGedFileInfoForYear(currentYear);
    });

})();