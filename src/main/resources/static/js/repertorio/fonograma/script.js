let REFERENCE = null;
(function() {
    "use strict";
    let getPhonogram = async (name) => {
        toggleSubmitLoading(true);
        await fetch("https://app.sbacem.org.br/consulta/fonograma/titulo/" + name.normalize('NFD').replace(/[\u0300-\u036f]/g, ""), {
            method: "GET",
            headers: {"Content-type": "application/json; charset=UTF-8"}
        }).then(function(response) {
            if(response.status !== 200 && response.status !== 404)
                throw "Ocorreu um erro ao consultar fonogramas do titular. Por favor, tente novamente em breve.";
            else if(response.status == 404)
                throw "Nenhum fonograma encontrado com o nome informado";
            else
                return response.json();
        }).then(function(data) {
            if(!data) {
                throw "Ocorreu um erro ao consultar fonogramas do titular. Por favor, tente novamente em breve.";
            } else if(data.length == 0) {
                throw "Nenhum fonograma encontrado com o nome informado";
            }

            renderPhonogramData(data);
            toggleSubmitLoading(false);
        }).catch(error => {
            toggleSubmitLoading(false);
            document.getElementById("phonogramTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderPhonogramData = (data) => {
        let template = document.getElementById("tplPhonogramData").innerHTML;
        document.getElementById("phonogramTbody").innerHTML = Mustache.render(template, { phonograms : formatPhonogramData(data) });
        bindParticipants();
    }

    let bindParticipants = () => {
        document.querySelectorAll(".phonogram-participants").forEach(e => e.removeEventListener("click", openParticipantsModal));
        document.querySelectorAll(".phonogram-participants").forEach(e => e.addEventListener("click", openParticipantsModal));
    }

    let openParticipantsModal = (element) => {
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
        renderParticipantsTable();
    });

    let renderParticipantsTable = () => {
        let template = document.getElementById("tplParticipantsTable").innerHTML;
        document.querySelector("#participantsModal .modal-body").innerHTML = Mustache.render(template, {});;

        if(REFERENCE)
            getParticipants();
    }

    let getParticipants = async () => {
        await fetch("https://app.sbacem.org.br/consulta/fonograma/participantes/" + REFERENCE, {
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
                renderNoParticipantsFound();
            else
                renderParticipantsData(data);
        }).catch(error => {
            document.getElementById("participantsTbody").innerHTML = "";
            showToast("Atenção", error, TOAST_STATUS.DANGER);
        });
    }

    let renderNoParticipantsFound = () => {
        let template = document.getElementById("tplNoParticipantsFound").innerHTML;
        document.getElementById("participantsTbody").innerHTML = Mustache.render(template, {});
    }

    let renderParticipantsData = (data) => {
        let template = document.getElementById("tplParticipantsData").innerHTML;
        document.getElementById("participantsTbody").innerHTML = Mustache.render(template, { participants : formatParticipantsData(data) });
    }

    let formatPhonogramData = (data) => {
        let newData = [];
        for(let d in data) {
            newData.push({
                codecad : !data[d].codecad ? data[d].codecad : data[d].codecad.trim(),
                isrc : !data[d].isrc ? data[d].isrc : data[d].isrc.trim(),
                titulo : !data[d].obraDTO.titulo ? data[d].obraDTO.titulo : capitalizeText(data[d].obraDTO.titulo.trim()),
                objref : !data[d].objref ? null : data[d].objref
            })
        }
        return newData;
    }

    let formatParticipantsData = (data) => {
        let newData = [];
        for(let d in data) {
            newData.push({
                codecad : !data[d].codecad ? data[d].codecad : data[d].codecad.trim(),
                nome : !data[d].nome ? data[d].nome : capitalizeText(data[d].nome.trim()),
                categoria : !data[d].categoria ? data[d].categoria : data[d].categoria.trim(),
            })
        }
        return newData;
    }


    document.getElementById("fetchPhonogram").addEventListener("click", function(ev) {
        let phonogram = document.getElementById("phonogramName").value;
        if(phonogram.trim().length == 0)
            showToast("Atenção", "Informe o nome do fonograma", TOAST_STATUS.WARNING);
        else
            getPhonogram(phonogram);
    });

    document.getElementById("phonogramName").addEventListener("keyup", function(ev) {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
            if(this.value.trim().length == 0)
                showToast("Atenção", "Informe o nome do fonograma", TOAST_STATUS.WARNING);
            else
                getPhonogram(this.value);
        }
    })

    let toggleSubmitLoading = (enable) => {
        let element = document.getElementById("fetchPhonogram");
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