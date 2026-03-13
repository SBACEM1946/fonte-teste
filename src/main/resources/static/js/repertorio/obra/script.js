let REFERENCE = null;
(function() {
    "use strict";
    let getWork = async (name) => {
        toggleSubmitLoading(true);
        await fetch("https://app.sbacem.org.br/consulta//obra/titulo/" + name.normalize('NFD').replace(/[\u0300-\u036f]/g, ""), {
            method: "GET",
            headers: {"Content-type": "application/json; charset=UTF-8"}
        }).then(function(response) {
            if(response.status !== 200 && response.status !== 404)
                throw "Ocorreu um erro ao consultar obras. Por favor, tente novamente em breve.";
            else if(response.status == 404)
                throw "Nenhuma obra encontrada com o título informado";
            else
                return response.json();
        }).then(function(data) {
            if(!data){
                throw "Ocorreu um erro ao consultar obras. Por favor, tente novamente em breve.";
            } else if(data.length == 0) {
                throw "Nenhuma obra encontrada com o título informado";
            }
            renderWorkData(data);
            toggleSubmitLoading(false);
        }).catch(error => {
            toggleSubmitLoading(false);
            document.getElementById("workTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderWorkData = (data) => {
        let template = document.getElementById("tplWorkData").innerHTML;
        document.getElementById("workTbody").innerHTML = Mustache.render(template, {works : formatWorkData(data)});
        bindParticipants();
    }

    let bindParticipants = () => {
        document.querySelectorAll(".work-works").forEach(e => e.removeEventListener("click", openParticipantModal));
        document.querySelectorAll(".work-works").forEach(e => e.addEventListener("click", openParticipantModal));
    }

    let openParticipantModal = (element) => {
        REFERENCE = element.currentTarget.getAttribute("ref");
        $('#participantsModal').modal("show");
    }

    $('#participantsModal').on('show.bs.modal', function (e) {
        document.querySelectorAll(".close-modal").forEach(e => {
            e.addEventListener("click", function (e) {
                $('#participantsModal').modal("hide");
                document.querySelector("#participantsModal .modal-body").innerHTML = "";
                REFERENCE = null;
            });
        });
        renderParticipantTable();
    });

    let renderParticipantTable = () => {
        let template = document.getElementById("tplParticipantsTable").innerHTML;
        document.querySelector("#participantsModal .modal-body").innerHTML = Mustache.render(template, {});;

        if(REFERENCE)
            getParticipants();
    }

    let getParticipants = async () => {
        await fetch("https://app.sbacem.org.br/consulta/obra/participantes/" + REFERENCE, {
            method: "GET",
            headers: {"Content-type": "application/json; charset=UTF-8"}
        }).then(function(response) {
            if(response.status !== 200 && response.status !== 404)
                throw "Ocorreu um erro ao consultar os participantes. Por favor, tente novamente em breve.";
            else
                return response.json();
        }).then(function(data) {
            if(!data){
                throw "Ocorreu um erro ao consultar os participantes. Por favor, tente novamente em breve.";
            }
            if(data.length == 0)
                renderNoParticipantFound();
            else
                renderParticipantData(data);
        }).catch(error => {
            document.getElementById("participantsTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderNoParticipantFound = () => {
        let template = document.getElementById("tplNoParticipantFound").innerHTML;
        document.getElementById("participantsTbody").innerHTML = Mustache.render(template, {});
    }

    let renderParticipantData = (data) => {
        let template = document.getElementById("tplParticipantData").innerHTML;
        document.getElementById("participantsTbody").innerHTML = Mustache.render(template, {works : formatParticipantsData(data)});
    }

    let formatParticipantsData = (data) => {
        let newData = [];
        for(let d in data) {
            newData.push({
                codecad : !data[d].codecad ? data[d].codecad : data[d].codecad.trim(),
                nome : !data[d].nome ? data[d].nome : capitalizeText(data[d].nome.trim()),
                categoria : !data[d].categoria ? null : capitalizeText(data[d].categoria.trim())
            })
        }
        return newData;
    }

    let formatWorkData = (data) => {
        let newData = [];
        for(let d in data) {
            newData.push({
                dtcriacao : !data[d].dtcriacao ? data[d].dtcriacao : new Date(data[d].dtcriacao.trim()).toLocaleDateString(),
                codecad : !data[d].codecad ? data[d].codecad : data[d].codecad.trim(),
                iswc : !data[d].iswc ? data[d].iswc : data[d].iswc.trim(),
                titulo : !data[d].titulo ? null : capitalizeText(data[d].titulo.trim()),
                objref : !data[d].objref ? null : data[d].objref
            })
        }
        return newData;
    }

    document.getElementById("fetchWork").addEventListener("click", function(ev) {
        let title = document.getElementById("workName").value;
        if(title.trim().length == 0)
            showToast("Atenção", "Informe o título da obra", TOAST_STATUS.WARNING);
        else
            getWork(title);
    });

    document.getElementById("workName").addEventListener("keyup", function(ev) {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
            if(this.value.trim().length == 0)
                showToast("Atenção", "Informe o título da obra", TOAST_STATUS.WARNING);
            else
                getWork(this.value);
        }
    })

    let toggleSubmitLoading = (enable) => {
        let element = document.getElementById("fetchWork");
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