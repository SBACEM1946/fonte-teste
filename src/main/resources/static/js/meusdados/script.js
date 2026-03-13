(function() {
    "use strict";

    let getData = async function() {
        await fetch("/associado/api/mydata")
            .then(function(response) {
                if(response.status !== 200)
                    throw "Ocorreu um erro ao consultar seus dados. Por favor, tente novamente em breve.";
                return response.json();
            }).then(function(data) {
                if(!data){
                    throw "Ocorreu um erro ao consultar seus dados. Por favor, tente novamente em breve.";
                }

                let template = document.getElementById("tplData").innerHTML
                let html = Mustache.render(template, data);
                document.getElementsByClassName("form-data")[0].innerHTML = html;
            }).catch(function(error) {
                showToast("Atenção", error, TOAST_STATUS.DANGER);
            });
    }

    document.getElementById("btnChangePassword").addEventListener("click", function() {
        let form = document.getElementById("changePasswordForm");
        if(document.getElementById("currentPassword").value.trim().length == 0 ||
            document.getElementById("newPassword").value.trim().length == 0 ||
            document.getElementById("newPassword2").value.trim().length == 0){
            form.classList.add("was-validated");
        } else {
            toogleSubmitLoading(true);
            changePassword();
        }
    });

    let changePassword = async () => {
        await fetch("/associado/api/changepw", {
                method: "POST",
                body: JSON.stringify({
                    "oldPassword" : document.getElementById("currentPassword").value,
                    "newPassword" : document.getElementById("newPassword").value,
                    "newPasswordRepit" : document.getElementById("newPassword2").value
                }),
                headers: {"Content-type": "application/json; charset=UTF-8"}
            }).then(function(response) {
                if(response.status !== 200 && response.status !== 400)
                    throw "Ocorreu um erro ao alterar a senha. Por favor, tente novamente em breve.";
                return response.json();
            }).then(function(data) {
                if(!data || data.message === undefined){
                    throw "Ocorreu um erro ao alterar sua senha. Por favor, tente novamente em breve.";
                } else if(data.message !== "OK") {
                    throw data.message;
                }
                toogleSubmitLoading(false);
                showToast("Atenção", "Sua nova senha foi definida.", TOAST_STATUS.SUCCESS);
                document.getElementById("changePasswordForm").classList.remove("was-validated");
                clearFields();
            }).catch(error => {
                toogleSubmitLoading(false);
                showToast("Atenção", error, TOAST_STATUS.DANGER);
            });
    }

    let toogleSubmitLoading = (enable) => {
        let element = document.getElementById("btnChangePassword");
        if(!enable){
            element.querySelector("span").classList.add("d-none");
            element.removeAttribute("disabled");
        } else {
            element.querySelector("span").classList.remove("d-none");
            element.setAttribute("disabled", true);
        }
    }

    let clearFields = () => {
        document.getElementById("currentPassword").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("newPassword2").value = "";
    }
    getData();
})();