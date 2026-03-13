let REFERENCE = null;
let doc = null;

(function () {
    "use strict";

    let getPayments = async (competenceInicioAdmin, competenceFimAdmin, cpfCnpj, name, origem) => {
        renderPaymentsSkeleton();
        toggleDownloadButton(false);

        try {
            let response = await fetch(
                "/associado/api/payments?" +
                    new URLSearchParams({
                        competenceInicioAdmin,
                        competenceFimAdmin,
                        cpfCnpj,
                        name,
                        ORG: origem,
                    }),
                {
                    method: "GET",
                    headers: {
                        "Content-type": "application/json; charset=UTF-8",
                    },
                }
            );

            if (response.status === 500) {
                showToast("ATENÇÃO", "Associado não cadastrado", TOAST_STATUS.DANGER);
            }

            if (response.status !== 200 && response.status !== 404) {
                throw "Ocorreu um erro ao consultar os pagamentos nesta competência. Por favor, tente novamente em breve.";
            }

            let data = await response.json();
            if (!data) {
                throw "Ocorreu um erro ao consultar os pagamentos nesta competência. Por favor, tente novamente em breve.";
            }

            let parsedPayments = JSON.parse(data.payments);
            if (parsedPayments && parsedPayments.STATUS === "BL") {
                showToast("ATENÇÃO", parsedPayments.MSG, TOAST_STATUS.DANGER);
            }
            renderPaymentsData(parsedPayments);
            if (document.getElementById("usernamepesquisado")) {
                document.getElementById("usernamepesquisado").innerHTML = data.nome;
                document.getElementById("ecaadm").innerHTML = data.ecad;
                document.getElementById("cpfcnpjuser").innerHTML = data.cpf;
                document.getElementById("usernamepesquisadopdf").innerHTML = data.nome;
                document.getElementById("ecaadmpdf").innerHTML = data.ecad;
                document.getElementById("cpfcnpjuserpdf").innerHTML = data.cpf;
            }
        } catch (error) {
            document.getElementById("paymentsTbody").innerHTML = "";
        }

        toggleDownloadButton(true);
    };

    document.addEventListener("DOMContentLoaded", function () {
        document.getElementById("cpfCnpj").addEventListener("input", function () {
            var value = this.value;
            value = value.replace(/\D/g, "");

            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
            } else {
                value = value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
            }

            this.value = value;
        });
        let cpfCnpjDiv = document.querySelector(".cpfCnpjDiv");
        let nomeDiv = document.querySelector(".nomeDiv");
        let ecadDiv = document.querySelector(".ecadDiv");

        if (document.getElementById("cpfCnpjOption").checked) {
            cpfCnpjDiv.style.display = "block";
            nomeDiv.style.display = "none";
            ecadDiv.style.display = "none";
        } else if (document.getElementById("nomeOption").checked) {
            cpfCnpjDiv.style.display = "none";
            nomeDiv.style.display = "block";
            ecadDiv.style.display = "none";
        } else if (document.getElementById("ECADOption").checked) {
            cpfCnpjDiv.style.display = "none";
            nomeDiv.style.display = "none";
            ecadDiv.style.display = "block";
        }

        document.getElementById("cpfCnpjOption").addEventListener("change", function () {
            if (this.checked) {
                cpfCnpjDiv.style.display = "block";
                nomeDiv.style.display = "none";
                ecadDiv.style.display = "none";
                document.getElementById("nome").value = "";
                document.getElementById("ecad").value = "";
            }
        });

        document.getElementById("nomeOption").addEventListener("change", function () {
            if (this.checked) {
                cpfCnpjDiv.style.display = "none";
                nomeDiv.style.display = "block";
                ecadDiv.style.display = "none";
                document.getElementById("cpfCnpj").value = "";
                document.getElementById("ecad").value = "";
            }
        });

        document.getElementById("ECADOption").addEventListener("change", function () {
            if (this.checked) {
                cpfCnpjDiv.style.display = "none";
                nomeDiv.style.display = "none";
                ecadDiv.style.display = "block";
                document.getElementById("cpfCnpj").value = "";
                document.getElementById("nome").value = "";
            }
        });
    });

    function toggleDownloadButton(visible) {
        if (visible) document.getElementById("downloadDiv").classList.remove("d-none");
        else document.getElementById("downloadDiv").classList.add("d-none");
    }

    async function downloadReportAdmin() {
        const element = document.getElementById("divparadownloadAdmin");
        const newHTML = `
        <div style="position: relative; width: 100%; height: 60px; background-color: #25204a;">
            <img src="/associado/img/logo_nova.png" style="position: absolute; top: 0; left: 10px; width: 150px; height: 60px;" alt="Logo">
        </div>
        `;

        const combinedHTML = newHTML + element.innerHTML;
        const options = {
            margin: 0,
            filename: `extrato-${document.getElementById("competenceInicioAdmin").value}-${document.getElementById("competenceFimAdmin").value}.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        };

        html2pdf().set(options).from(combinedHTML).save();
    }

    async function downloadReport() {
        const element = document.getElementById("divparadownload");
        const newHTML = `
        <div style="position: relative; width: 100%; height: 60px; background-color: #25204a;">
            <img src="/associado/img/logo_nova.png" style="position: absolute; top: 0; left: 10px; width: 150px; height: 60px;" alt="Logo">
        </div>
        `;

        const combinedHTML = newHTML + element.innerHTML;
        const options = {
            margin: 0,
            filename: `extrato-${document.getElementById("competenceInicio").value}-${document.getElementById("competenceFim").value}.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        };

        html2pdf().set(options).from(combinedHTML).save();
    }

    let capitalizeText = (str) => {
        return str
            .toLowerCase()
            .split(" ")
            .map((word) => (word.length > 2 ? word.charAt(0).toUpperCase() + word.slice(1) : word.toLowerCase()))
            .join(" ");
    };

    let getMonthName = (dateString) => {
        let monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        let month = dateString.substring(4, 6);
        return monthNames[parseInt(month, 10) - 1];
    };

    let getFormattedValues = (data) => {
        if (
            data.REGISTROS.length === 1 &&
            data.REGISTROS[0].TIPO === "C" &&
            data.REGISTROS[0].DATA === "00000000" &&
            data.REGISTROS[0].HISTORICO === "SALDO ANTERIOR" &&
            data.REGISTROS[0].VALOR === "0"
        ) {
            showToast("ATENÇÃO", "Associado não cadastrado ou sem movimentação no período.", TOAST_STATUS.INFO);
            return [];
        }

        let formattedValues = [];
        let totalValue = 0.0;
        let previousMonth = "";
        let grandTotal = 0.0;

        for (let i = 0; i < data.REGISTROS.length; i++) {
            let currentMonth = getMonthName(data.REGISTROS[i].DATA);

            if (currentMonth !== previousMonth && data.REGISTROS[i].DATA !== "00000000") {
                if (formattedValues.length > 0 || data.REGISTROS[i].HISTORICO !== "SALDO ANTERIOR") {
                    formattedValues.push({
                        data: "--",
                        historico: currentMonth,
                        isBalance: " --",
                        isCredit: " --",
                        isDebit: " --",
                        isFirst: " --",
                        isFinal: " --",
                        valor: " --",
                        saldo: " --",
                        saldoIsNegative: false,
                    });
                }
                previousMonth = currentMonth;
            }

            let currentValue = parseFloat(data.REGISTROS[i].VALOR);
            if (isNaN(currentValue)) currentValue = 0;

            if (data.REGISTROS[i].TIPO == "C") {
                totalValue += currentValue;
            } else if (data.REGISTROS[i].TIPO == "D") {
                totalValue -= currentValue;
            }

            if (data.REGISTROS[i].HISTORICO !== "SALDO ANTERIOR" || data.REGISTROS[i].DATA !== "00000000") {
                if (data.REGISTROS[i].TIPO == "C") {
                    grandTotal += currentValue;
                } else if (data.REGISTROS[i].TIPO == "D") {
                    grandTotal -= currentValue;
                }
            }

            let valor = currentValue;
            if (data.REGISTROS[i].TIPO === "D") {
                valor = -valor;
            }

            let isSaldoAnterior = data.REGISTROS[i].HISTORICO === "SALDO ANTERIOR" && data.REGISTROS[i].DATA === "00000000";

            formattedValues.push({
                data: formatDate(data.REGISTROS[i].DATA),
                historico: isSaldoAnterior ? data.REGISTROS[i].HISTORICO : capitalizeText(data.REGISTROS[i].HISTORICO),
                isSaldoAnterior: isSaldoAnterior,
                isBalance: data.REGISTROS[i].TIPO === "S" || isSaldoAnterior,
                isCredit: data.REGISTROS[i].TIPO === "C" && !isSaldoAnterior,
                isDebit: data.REGISTROS[i].TIPO === "D" && !isSaldoAnterior,
                isFirst: i === 0,
                isFinal: false,
                valor: isSaldoAnterior
                    ? " --"
                    : valor < 0
                    ? "R$ -" + Math.abs(valor).toLocaleString("pt-br", { style: "currency", currency: "BRL" }).substring(3)
                    : valor.toLocaleString("pt-br", { style: "currency", currency: "BRL" }),
                saldo:
                    totalValue < 0
                        ? "R$ -" + Math.abs(totalValue).toLocaleString("pt-br", { style: "currency", currency: "BRL" }).substring(3)
                        : totalValue.toLocaleString("pt-br", { style: "currency", currency: "BRL" }),
                saldoIsNegative: totalValue < 0,
            });
        }

        if (formattedValues.some((v) => !v.isSaldoAnterior && v.data !== "--")) {
            formattedValues.push({
                data: "TOTAL:",
                historico: "",
                isBalance: true,
                isCredit: false,
                isDebit: false,
                isFirst: false,
                isFinal: true,
                valor:
                    grandTotal < 0
                        ? "R$ -" + Math.abs(grandTotal).toLocaleString("pt-br", { style: "currency", currency: "BRL" }).substring(3)
                        : grandTotal.toLocaleString("pt-br", { style: "currency", currency: "BRL" }),
                saldo:
                    totalValue < 0
                        ? "R$ -" + Math.abs(totalValue).toLocaleString("pt-br", { style: "currency", currency: "BRL" }).substring(3)
                        : totalValue.toLocaleString("pt-br", { style: "currency", currency: "BRL" }),
                saldoIsNegative: false,
                isTotalRow: true,
            });

            if (formattedValues.length > 1) {
                formattedValues[formattedValues.length - 2].isFinal = false;
            }
        } else if (formattedValues.length > 0) {
            formattedValues[formattedValues.length - 1].isFinal = true;
        }

        return formattedValues;
    };

    function formatDate(dateString) {
        let year = dateString.substring(0, 4);
        let month = dateString.substring(4, 6);
        let day = dateString.substring(6, 8);

        let formattedDate = `${day}/${month}/${year}`;

        if (formattedDate === "00/00/0000") {
            formattedDate = "";
        }

        return formattedDate;
    }

    let renderPaymentsData = (data) => {
        let template = document.getElementById("tplPaymentData").innerHTML;
        document.getElementById("paymentsTbody").innerHTML = Mustache.render(template, { values: getFormattedValues(data) });
    };

    let renderPaymentsSkeleton = () => {
        let template = document.getElementById("tplPaymentSkeleton").innerHTML;
        document.getElementById("paymentsTbody").innerHTML = Mustache.render(template, {});
    };

    let competenceInicioElement = document.getElementById("competenceInicio");
    let competenceFimElement = document.getElementById("competenceFim");
    let submitButtonNormal = document.getElementById("submitButtonNormal");

    if (competenceInicioElement && competenceFimElement) {
        submitButtonNormal.addEventListener("click", handleCompetenceChange);
    }

    let competenceInicioAdminElement = document.getElementById("competenceInicioAdmin");
    let competenceFimAdminElement = document.getElementById("competenceFimAdmin");
    let submitButton = document.getElementById("submitButton");

    if (competenceInicioAdminElement && competenceFimAdminElement) {
        submitButton.addEventListener("click", handleCompetenceChange);
    }

    async function handleCompetenceChange() {
        function getCompetenceValue(adminElement, defaultElement) {
            return (adminElement?.value?.trim() || defaultElement?.value?.trim() || "").replace("-", "");
        }

        let competenceInicio = getCompetenceValue(competenceInicioAdminElement, competenceInicioElement);
        let competenceFim = getCompetenceValue(competenceFimAdminElement, competenceFimElement);

        if (!competenceInicio || !competenceFim || competenceInicio > competenceFim) {
            showToast("Atenção", "Informe competências válidas", TOAST_STATUS.DANGER);
            return;
        }

        let competenceInicioDate = new Date(parseInt(competenceInicio.substring(0, 4)), parseInt(competenceInicio.substring(4)) - 1);
        let competenceFimDate = new Date(parseInt(competenceFim.substring(0, 4)), parseInt(competenceFim.substring(4)) - 1);

        let diffInMonths = Math.abs((competenceFimDate.getFullYear() - competenceInicioDate.getFullYear()) * 12 + (competenceFimDate.getMonth() - competenceInicioDate.getMonth()));

        if (diffInMonths > 12) {
            showToast("Atenção", "Período máximo de pesquisa limitado a 12 meses", TOAST_STATUS.DANGER);
            return;
        }

        let name = document.getElementById("nome")?.value?.trim() || "";
        let ecad = document.getElementById("ecad")?.value?.trim() || "";
        let cpfCnpj = document.getElementById("cpfCnpj")?.value?.replace(/[./-]/g, "") || null;

        let origem = document.getElementById("origemescondido")?.value?.trim() || "";

        if (!cpfCnpj && document.getElementById("submitButtonNormal")) {
            cpfCnpj = document.getElementById("cpfesconodido").innerText || null;
        }

        if (!name && ecad) {
            name = ecad;
            cpfCnpj = ecad;
        }

        if (!cpfCnpj && !name && !ecad) {
            showToast("Atenção", "Informe um filtro válido", TOAST_STATUS.DANGER);
            return;
        }

        name = encodeURIComponent(name);

        getPayments(competenceInicio, competenceFim, cpfCnpj, "", origem);
    }

    if (document.getElementById("downloadReportAdmin") != null) {
        document.getElementById("downloadReportAdmin").addEventListener("click", function (ev) {
            let months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
            let dateInicio = document.getElementById("competenceInicioAdmin").value;
            let dateFim = document.getElementById("competenceFimAdmin").value;
            doc = new jspdf.jsPDF();
            downloadReportAdmin();
        });
    }
    if (document.getElementById("downloadReport") != null) {
        document.getElementById("downloadReport").addEventListener("click", function (ev) {
            let months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
            let dateInicio = document.getElementById("competenceInicio").value;
            let dateFim = document.getElementById("competenceFim").value;
            document.getElementById("reportTitle").innerHTML =
                months[parseInt(dateInicio.slice(-2)) - 1] + " de " + dateInicio.slice(0, 4) + " até " + months[parseInt(dateFim.slice(-2)) - 1] + " de " + dateFim.slice(0, 4);
            doc = new jspdf.jsPDF();
            downloadReport();
        });
    }

    let activeField = "nome";

    $("#nome").on("focus", function () {
        activeField = "nome";
    });

    $("#ecad").on("focus", function () {
        activeField = "ecad";
    });

    $("#nome, #ecad")
        .autoComplete({
            resolver: "custom",
            minLength: 3,
            formatResult: function (item) {
                return {
                    value: item.CODIGO,
                    text: activeField === "ecad" ? item.CODECAD : item.NOME,
                };
            },
            events: {
                search: function (qry, callback) {
                    var pages = [];
                    var registros = null;
                    var q = qry.toUpperCase();
                    var objetoFiltro = new Object();
                    objetoFiltro.filtro = q;
                    $.ajax({
                        url: "/associado/obras/listaTitulares",
                        async: true,
                        type: "POST",
                        data: JSON.stringify(objetoFiltro),
                        contentType: "application/json",
                        success: function (response) {
                            var pages = [];
                            if (response === null || response == "") {
                                exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER);
                            } else {
                                var retorno = jQuery.parseJSON(response);

                                $.each(retorno.REGISTROS, function (k, o) {
                                    if (o.NOME.toUpperCase().indexOf(q) != -1 || o.CODECAD.toUpperCase().indexOf(q) != -1) {
                                        pages.push(o);
                                    }
                                });
                            }

                            if (pages.length === 0) {
                                callback([{ CODIGO: "", NOME: "Nenhum resultado encontrado", CODECAD: "Nenhum resultado encontrado" }]);
                            } else {
                                callback(pages);
                            }
                        },
                        error: function (xhr, status, error) {
                            exibeMensagem("Atenção", "Não foi possível consultar as informações dos titulares", TOAST_STATUS.DANGER);
                        },
                    });
                },
            },
        })
        .on("autocomplete.select", function (evt, item) {
            $("#cpfesconodido").val(item.CPFCNPJ);
        });
})();
