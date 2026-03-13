(function() {
    "use strict";
    let LINK = null;
    let FILE_NAME = null;

    // --- NEW Function to handle combined rendering ---
    let renderCombinedValue = (type, month, pdfDocId, excelDocId) => {
        let container = document.querySelector(".month-" + type + "-" + month);
        if (!container) {
             // console.warn(`Container not found for .month-${type}-${month}`); // Optional warning
             return; // Skip if cell doesn't exist in HTML (e.g., if HTML table changes)
        }

        let html = '';
        let pdfTemplate = document.getElementById("tplStatementValues").innerHTML;
        let excelTemplate = document.getElementById("tplStatementValuesExcel").innerHTML;
        let year = document.getElementById("statementYearDt").value;
        // Ensure month is padded for filename consistency
        let monthPadded = (parseInt(month, 10) < 10 ? "0" + month : String(month));

        // Render PDF icon if pdfDocId exists and is not false/0/empty string
        if (pdfDocId && pdfDocId !== "false") {
            let absoluteUrl = window.location.origin + "/associado/api/statement/file/" + pdfDocId;
            html += Mustache.render(pdfTemplate, {
                documentId : pdfDocId,
                // Consistent file naming based on type, padded month, and year
                fileDate : "demonstrativo_" + monthPadded + "_" + year,
                link: absoluteUrl
            });
        }

        // Render Excel icon if excelDocId exists and is not false/0/empty string
        if (excelDocId && excelDocId !== "false") {
            let absoluteUrl = window.location.origin + "/associado/api/statement/file/" + excelDocId;
             html += Mustache.render(excelTemplate, {
                documentId: excelDocId,
                // Consistent file naming based on type, padded month, and year
                fileDate: "demonstrativo_excel_" + monthPadded + "_" + year,
                link: absoluteUrl
            });
        }

        // Render a single dash ONLY if neither icon was rendered
        if (html === '') { // Check if html string is still empty
            html = '<i class="bi bi-dash"></i>';
        }

        container.innerHTML = html; // Replace cell content ONCE with the combined result
    };
    // --- END NEW Function ---

    let getStatement = async function(year) {
        setSkeletonLoader(); // Show placeholders while loading
        document.querySelectorAll(".statement-year").forEach(e => {e.innerHTML = year});

        try {
            const response = await fetch("/associado/api/statement/" + year);
            if (!response.ok) { // Check for non-2xx status codes
                 let errorMsg = `Ocorreu um erro (${response.status}) ao consultar os demonstrativos.`;
                 try {
                     // Try to get more specific error from backend response body
                     const errorData = await response.json();
                     if (errorData && errorData.message) {
                         errorMsg = errorData.message;
                     }
                 } catch (e) {
                     // Ignore if response body is not JSON or empty
                 }
                 throw errorMsg; // Throw the error message
            }

            const data = await response.json();

             // Check if *both* results are essentially empty or invalid
            const pdfDataValid = data.demonstrativos && data.demonstrativos.length > 0 && data.demonstrativos[0].result && data.demonstrativos[0].result !== 'false';
            const excelDataValid = data.demonstrativos_excel && data.demonstrativos_excel.length > 0 && data.demonstrativos_excel[0].result && data.demonstrativos_excel[0].result !== 'false';

            if (!pdfDataValid && !excelDataValid) {
                // Clear table cells and show dashes if NO data found for either type
                document.querySelectorAll(".statement").forEach(td => {
                     const row = td.closest('tr');
                     // Only put a dash if the row seems valid (has a description cell)
                     if (row && row.querySelector('td[role="row"]')) {
                         td.innerHTML = '<i class="bi bi-dash"></i>';
                     } else {
                         td.innerHTML = ''; // Otherwise clear it
                     }
                });
                // Optionally show a message:
                // showToast("Informação", "Nenhum demonstrativo encontrado para o ano selecionado.", TOAST_STATUS.INFO);
                console.warn("No valid demonstrativos or demonstrativos_excel data found.");
                return; // Stop processing
            }


            // Parse results safely
            let pdfResult = {};
            let excelResult = {};

            if (pdfDataValid) {
                try {
                    pdfResult = JSON.parse(data.demonstrativos[0].result);
                } catch (e) {
                    console.error("Error parsing PDF demonstrativos JSON:", data.demonstrativos[0].result, e);
                    showToast("Erro", "Falha ao processar dados de demonstrativos PDF.", TOAST_STATUS.DANGER);
                    // Decide if you want to continue with potentially partial data or stop
                }
            }
             if (excelDataValid) {
                try {
                     excelResult = JSON.parse(data.demonstrativos_excel[0].result);
                } catch (e) {
                    console.error("Error parsing Excel demonstrativos JSON:", data.demonstrativos_excel[0].result, e);
                    showToast("Erro", "Falha ao processar dados de demonstrativos Excel.", TOAST_STATUS.DANGER);
                     // Decide if you want to continue with potentially partial data or stop
                }
            }

            // Iterate through all expected cells (types 1-6, months 1-12 based on your HTML)
            // Adjust the type range (1 to 6) if your HTML structure changes
            const maxTypes = 6;
            const maxMonths = 12;

            for (let type = 1; type <= maxTypes; type++) {
                const typeStr = String(type); // JSON keys are strings
                for (let month = 1; month <= maxMonths; month++) {
                    const monthStr = String(month); // JSON keys are strings

                    // Get document IDs safely from parsed results, default to false if not found
                    const pdfDocId = pdfResult[typeStr]?.[monthStr] || false;
                    const excelDocId = excelResult[typeStr]?.[monthStr] || false;

                    // Call the combined render function for each cell
                    renderCombinedValue(typeStr, monthStr, pdfDocId, excelDocId);
                }
            }

            // Add event listeners AFTER rendering is complete
            window.isAppConverta = navigator.userAgent.toLowerCase().indexOf("converta") > -1;
            if (!isAppConverta) {
                document.querySelectorAll(".open-modal").forEach(e => {
                    // Remove potential old listeners first to prevent duplicates
                    e.removeEventListener("click", openModal);
                    e.addEventListener("click", openModal);
                });
            }

        } catch (error) {
             // General catch block for fetch errors or errors thrown explicitly
             console.error("Error fetching or processing statements:", error);
             // Clear table and show an error indicator in cells
             document.querySelectorAll(".statement").forEach(e => { e.innerHTML = '<i class="bi bi-x-octagon text-danger" title="Erro ao carregar"></i>'; });
             showToast("Erro", String(error), TOAST_STATUS.DANGER);
        }
    };


    let openModal = (e) => {
        // Get data from the clicked element's attributes
        LINK = e.currentTarget.getAttribute("data-link");
        FILE_NAME = e.currentTarget.getAttribute("file");

        if (!LINK || !FILE_NAME) {
            console.error("Missing data-link or file attribute on clicked element:", e.currentTarget);
            showToast("Erro", "Não foi possível identificar o arquivo a ser aberto.", TOAST_STATUS.DANGER);
            return;
        }

        // Determine if it's Excel based on the icon's class for display purposes
        let isExcel = e.currentTarget.classList.contains('bi-file-earmark-excel');
        document.getElementById('fileModalLabel').textContent = isExcel ? 'Visualizar Demonstrativo (XML)' : 'Visualizar Demonstrativo (PDF)';

        // Show the modal
        $('#fileModal').modal("show");
        // Note: The 'show.bs.modal' event handles the actual content loading/display logic
    };

    let showToast = (title, message, type) => {
        // Assume Toast object and constants (TOAST_STATUS, etc.) are globally available
        try {
            let toast = {
                title: title,
                message: message,
                status: type,
                timeout: 10000
            }
            Toast.setTheme(TOAST_THEME.DARK);
            Toast.setPlacement(TOAST_PLACEMENT.BOTTOM_RIGHT);
            Toast.enableTimers(TOAST_TIMERS.DISABLED);
            Toast.create(toast);
        } catch (e) {
            console.error("Fluig Toast library not available or failed:", e);
            // Fallback to browser alert
            alert(`${title}: ${message}`);
        }
    }

    let setSkeletonLoader = () => {
        try {
            let template = document.getElementById("tplSkeleton").innerHTML;
            let html = Mustache.render(template, {});
            document.querySelectorAll(".statement").forEach(e => {
                e.innerHTML = html; // Replace content with skeleton
            });
        } catch (e) {
            console.error("Error applying skeleton loader:", e);
            // Fallback: just clear the cells
            document.querySelectorAll(".statement").forEach(e => {
                e.innerHTML = '...';
            });
        }
    }

    // Event listener for download button inside modal
    let bindDownloadFile = () => {
        // Use the globally set LINK and FILE_NAME from when the modal was opened
        if (LINK && FILE_NAME) {
            showFileInModalOrDownload(null, true); // Pass null for element, true for isDownload
        } else {
            showToast("Erro", "Não foi possível iniciar o download. Informações do arquivo ausentes.", TOAST_STATUS.DANGER);
            $('#fileModal').modal("hide"); // Close modal if download can't start
        }
    }

    // Renders Excel/XML content using SheetJS library
    let renderExcelPreview = (data) => {
        let reader = new FileReader();
        reader.onload = function(event) {
            try {
                let arrayBuffer = event.target.result;
                // Ensure XLSX is loaded (check if needed, maybe add error handling)
                if (typeof XLSX === 'undefined') {
                     throw new Error("Biblioteca XLSX (SheetJS) não carregada.");
                }
                let workbook = XLSX.read(arrayBuffer, { type: "array" });
                if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
                    throw new Error("Arquivo XML/Excel inválido ou vazio.");
                }
                let sheetName = workbook.SheetNames[0]; // Get the first sheet
                let sheet = workbook.Sheets[sheetName];
                // Convert sheet to HTML table
                let htmlTable = XLSX.utils.sheet_to_html(sheet, { editable: false }); // Make table read-only

                let previewContainer = document.getElementById("excelPreview");
                previewContainer.innerHTML = htmlTable; // Display the table
                previewContainer.style.display = 'block'; // Ensure it's visible
                document.getElementById('pdfViewer').style.display = 'none'; // Hide PDF viewer

            } catch (error) {
                 console.error("Error rendering Excel/XML preview:", error);
                 showToast("Erro", `Falha ao gerar pré-visualização do arquivo: ${error.message}`, TOAST_STATUS.DANGER);
                 // Display error message in the preview area
                 let previewContainer = document.getElementById("excelPreview");
                 previewContainer.innerHTML = `<div class="alert alert-danger">Erro ao ler o arquivo. Ele pode estar corrompido ou em um formato não suportado para pré-visualização. Tente fazer o download.</div>`;
                 previewContainer.style.display = 'block';
                 document.getElementById('pdfViewer').style.display = 'none';
            }
        };
        reader.onerror = function(event) {
            console.error("File Reading Error:", event);
             showToast("Erro", "Não foi possível ler o arquivo para pré-visualização.", TOAST_STATUS.DANGER);
             let previewContainer = document.getElementById("excelPreview");
             previewContainer.innerHTML = `<div class="alert alert-danger">Erro ao ler o arquivo.</div>`;
             previewContainer.style.display = 'block';
             document.getElementById('pdfViewer').style.display = 'none';
        };
        reader.readAsArrayBuffer(data); // Read Blob data as ArrayBuffer
    };

    // Handles displaying file in modal (PDF or Excel/XML preview) or triggering download
    let showFileInModalOrDownload = async (element, isDownload = false) => {
        // Use the global LINK and FILE_NAME set by openModal
        if (!LINK || !FILE_NAME) {
            showToast("Erro", "Link ou nome do arquivo não definido.", TOAST_STATUS.DANGER);
            if (!isDownload) $('#fileModal').modal("hide"); // Close modal if preview can't load
            return;
        }

        // Display loading indicator in modal body? (Optional)
        // document.getElementById("pdfViewer").style.display = "none";
        // document.getElementById("excelPreview").style.display = "block";
        // document.getElementById("excelPreview").innerHTML = '<div class="text-center p-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div></div>';


        try {
            const response = await fetch(LINK);
            if (!response.ok) {
                throw `Erro (${response.status}) ao obter o arquivo.`;
            }
            const dataBlob = await response.blob(); // Get data as Blob

            if (!dataBlob || dataBlob.size === 0) {
                throw "Arquivo recebido está vazio ou inválido.";
            }

            // Determine if the file is Excel/XML based on the global FILE_NAME
            let isExcel = FILE_NAME.toLowerCase().includes("excel");

            if (isDownload) {
                saveFile(dataBlob); // Trigger download using the blob
            } else {
                // Display in modal
                let pdfViewer = document.getElementById("pdfViewer");
                let excelPreview = document.getElementById("excelPreview");

                // Reset display states
                pdfViewer.style.display = "none";
                excelPreview.style.display = "none";
                excelPreview.innerHTML = ""; // Clear previous preview
                pdfViewer.setAttribute("src", ""); // Clear previous PDF

                if (isExcel) {
                    // Call function to render Excel/XML preview from blob
                    renderExcelPreview(dataBlob);
                } else {
                    // Display PDF in iframe
                    pdfViewer.setAttribute("src", window.URL.createObjectURL(dataBlob));
                    pdfViewer.style.height = (window.innerHeight - 240) + "px"; // Adjust height
                    pdfViewer.style.display = "block"; // Show PDF viewer
                }
            }
        } catch (error) {
            console.error("Error in showFileInModalOrDownload:", error);
            showToast("Atenção", String(error), TOAST_STATUS.DANGER);
            // Hide modal or show error message inside modal body
             if (!isDownload) {
                 let excelPreview = document.getElementById("excelPreview");
                 excelPreview.innerHTML = `<div class="alert alert-danger">Não foi possível carregar o arquivo para visualização. Tente fazer o download.</div>`;
                 excelPreview.style.display = 'block';
                 document.getElementById('pdfViewer').style.display = 'none';
                 // Don't automatically hide modal, let user close it or try download
             }
        }
    };

    // Triggers the browser's download functionality
    let saveFile = (dataBlob) => {
        // Use the global FILE_NAME set when the icon was clicked
        if (!FILE_NAME) {
            showToast("Erro", "Nome do arquivo não definido para download.", TOAST_STATUS.DANGER);
            return;
        }
        // Determine extension based on the filename
        let extension = FILE_NAME.toLowerCase().includes("excel") ? ".xml" : ".pdf";
        let downloadFilename = FILE_NAME + extension;

        // Create a temporary link element
        let a = document.createElement("a");
        let url = window.URL.createObjectURL(dataBlob);

        a.style.display = "none";
        a.href = url;
        a.download = downloadFilename; // Set the desired filename

        // Append to body, click, and remove
        document.body.appendChild(a);
        a.click();

        // Clean up
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        // Optionally close the modal after download starts
        $('#fileModal').modal("hide");
    };


    // --- Initial Setup ---
    const currentYear = new Date().getFullYear();
    const yearInput = document.getElementById("statementYearDt");

    // Set default year and max year
    yearInput.setAttribute("max", String(currentYear));
    yearInput.value = String(currentYear);

    // Add event listener for year change
    yearInput.addEventListener("change", function() {
        getStatement(this.value);
    });

    // Initial data load for the current year
    getStatement(String(currentYear));


    // --- Modal Event Listeners (Setup Once) ---
    const fileModal = document.getElementById('fileModal');
    if (fileModal) { // Ensure modal exists before adding listeners

        // Use jQuery for Bootstrap modal events if Bootstrap's JS is loaded via jQuery
        $(fileModal).on('show.bs.modal', function (event) {
            // 'event.relatedTarget' is the element that triggered the modal (the icon)
            // but we already set LINK and FILE_NAME in the openModal click handler.

            // Clear previous previews when modal starts to show
            document.getElementById("pdfViewer").style.display = "none";
            document.getElementById("pdfViewer").setAttribute("src", "");
            document.getElementById("excelPreview").style.display = "none";
            document.getElementById("excelPreview").innerHTML = ""; // Clear content

             // Attach download listener - ensure it's fresh each time modal shows
             let downloadBtn = document.getElementById("downloadStatement");
             // Clone and replace to remove old listeners, then add the new one
             let newDownloadBtn = downloadBtn.cloneNode(true);
             downloadBtn.parentNode.replaceChild(newDownloadBtn, downloadBtn);
             newDownloadBtn.addEventListener("click", bindDownloadFile);

             // Attach close listeners - ensure they are fresh
             fileModal.querySelectorAll(".close-modal").forEach(btn => {
                let newBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(newBtn, btn);
                newBtn.addEventListener("click", function () {
                     $(fileModal).modal("hide"); // Use jQuery to hide
                });
             });


            // Trigger the display logic (will use global LINK and FILE_NAME)
            // Pass false for isDownload to trigger preview
            showFileInModalOrDownload(null, false);
        });

        $(fileModal).on('hidden.bs.modal', function (e) {
            // Clean up when modal is fully hidden
            document.getElementById("pdfViewer").setAttribute("src", ""); // Clear src to release memory
            document.getElementById("excelPreview").innerHTML = ""; // Clear preview content
            LINK = null; // Reset global state
            FILE_NAME = null; // Reset global state
        });

    } else {
        console.error("Modal element #fileModal not found.");
    }

})(); // End of IIFE