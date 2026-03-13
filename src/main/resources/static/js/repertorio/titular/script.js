let REFERENCE = null;
(function() {
    "use strict";
    let getHolder = async (name) => {
        toggleSubmitLoading(true);
        await fetch("https://app.sbacem.org.br/consulta/titular/nome/" + name.normalize('NFD').replace(/[\u0300-\u036f]/g, ""), {
            method: "GET",
            headers: {"Content-type": "application/json; charset=UTF-8"}
        }).then(function(response) {
            if(response.status !== 200 && response.status !== 404)
                throw "Ocorreu um erro ao consultar repertórios do titular. Por favor, tente novamente em breve.";
            else if(response.status == 404)
                throw "Nenhum titular encontrado com o nome informado";
            else
                return response.json();
        }).then(function(data) {
            if(!data){
                throw "Ocorreu um erro ao consultar repertórios do titular. Por favor, tente novamente em breve.";
            }  else if(data.length == 0) {
                throw "Nenhum titular encontrado com o nome informado";
            }
            renderHolderData(data);
            toggleSubmitLoading(false);
        }).catch(error => {
            toggleSubmitLoading(false);
            document.getElementById("holderTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderHolderData = (data) => {
        let template = document.getElementById("tplHolderData").innerHTML;
        document.getElementById("holderTbody").innerHTML = Mustache.render(template, {holders : formatHolderData(data)});
        bindWorks();
    }

    let bindWorks = () => {
        document.querySelectorAll(".holder-works").forEach(e => e.removeEventListener("click", openWorksModal));
        document.querySelectorAll(".holder-works").forEach(e => e.addEventListener("click", openWorksModal));
    }

    let openWorksModal = (element) => {
        REFERENCE = element.currentTarget.getAttribute("ref");
        $('#worksModal').modal("show");
    }

    $('#worksModal').on('show.bs.modal', function (e) {
        document.querySelectorAll(".close-modal").forEach(e => {
            e.addEventListener("click", function (e) {
                $('#worksModal').modal("hide");
                document.querySelector("#worksModal .modal-body").innerHTML = "";
                REFERENCE = null;
            });
        });
        renderWorksTable();
    });

    let renderWorksTable = () => {
        let template = document.getElementById("tplWorksTable").innerHTML;
        let html = Mustache.render(template, {});
        document.querySelector("#worksModal .modal-body").innerHTML = html;

        if(REFERENCE)
            getWorks();
    }

    let getWorks = async () => {
        await fetch("https://app.sbacem.org.br/consulta/titular/obras/" + REFERENCE, {
            method: "GET",
            headers: {"Content-type": "application/json; charset=UTF-8"}
        }).then(function(response) {
            if(response.status !== 200 && response.status !== 404)
                throw "Ocorreu um erro ao consultar as obras. Por favor, tente novamente em breve.";
            else
                return response.json();
        }).then(function(data) {
            if(!data){
                throw "Ocorreu um erro ao consultar as obras. Por favor, tente novamente em breve.";
            }
            if(data.length == 0)
                renderNoWorkFound();
            else
                renderWorksData(data);
        }).catch(error => {
            document.getElementById("worksTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderNoWorkFound = () => {
        let template = document.getElementById("tplNoWorkFound").innerHTML;
        document.getElementById("worksTbody").innerHTML = Mustache.render(template, {});
    }

    let renderWorksData = (data) => {
        let template = document.getElementById("tplWorkData").innerHTML;
        document.getElementById("worksTbody").innerHTML = Mustache.render(template, {works : formatWorkData(data)});
    }

    let formatHolderData = (data) => {
        let newData = [];
        for(let d in data) {
            newData.push({
                codecad : !data[d].codecad ? data[d].codecad : data[d].codecad.trim(),
                nome : !data[d].nome ? data[d].nome : capitalizeText(data[d].nome.trim()),
                cae : !data[d].cae ? data[d].cae : data[d].cae.trim(),
                categorias : !data[d].categorias ? null : data[d].categorias.map(e => {return {categoria : e}}),
                obras : !data[d].objref ? null : data[d].objref
            })
        }
        return newData;
    }

    let formatWorkData = (data) => {
        for(let d in data) {
            data[d].titulo = capitalizeText(data[d].titulo);
        }
        return data;
    }

    document.getElementById("fetchHolder").addEventListener("click", function(ev) {
        let holder = document.getElementById("holderName").value;
        if(holder.trim().length == 0)
            showToast("Atenção", "Informe o nome do titular", TOAST_STATUS.WARNING);
        else
            getHolder(holder);
    });

    document.getElementById("holderName").addEventListener("keyup", function(ev) {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
            if(this.value.trim().length == 0)
                showToast("Atenção", "Informe o nome do titular", TOAST_STATUS.WARNING);
            else
                getHolder(this.value);
        }
    })

    let toggleSubmitLoading = (enable) => {
        let element = document.getElementById("fetchHolder");
        if(!enable){
            element.querySelector("span").classList.add("d-none");
            element.removeAttribute("disabled");
        } else {
            element.querySelector("span").classList.remove("d-none");
            element.setAttribute("disabled", true);
        }
    }

    let capitalizeText = (str) => {
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
})();