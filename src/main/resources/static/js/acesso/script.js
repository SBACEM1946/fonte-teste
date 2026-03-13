(function() {
    "use strict";

    document.getElementById("btnRequestAcess").addEventListener("click", function() {
        let form = document.getElementById("requestAccessForm");
        if(document.getElementById("cpfcnpj").value.trim().length === 0){
            form.classList.add("was-validated");
        } else {
            this.querySelector("span").classList.remove("d-none");
            this.setAttribute("disabled", true);
            form.submit();
        }
    });

    IMask(document.getElementById('cpfcnpj'), {
        mask: '00000000000000'
    });
})();