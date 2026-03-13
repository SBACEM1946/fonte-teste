(function() {
    "use strict";

    document.getElementById("btnRedefine").addEventListener("click", function() {
        let form = document.getElementById("redefineForm");
        if(document.getElementById("password").value.trim().length === 0 ||
            document.getElementById("password2").value.trim().length === 0){
            form.classList.add("was-validated");
        } else {
            this.querySelector("span").classList.remove("d-none");
            this.setAttribute("disabled", true);
            form.submit();
        }
    });
})();