(function() {
    "use strict";

    document.getElementById("btnLogin").addEventListener("click", function() {
        let form = document.getElementById("loginForm");
        if(document.getElementById("username").value.trim().length == 0 || document.getElementById("password").value.trim().length == 0){
            form.classList.add("was-validated");
        } else {
            this.querySelector("span").classList.remove("d-none");
            this.setAttribute("disabled", true);
            form.submit();
        }
    });

    IMask(
        document.getElementById('username'), {
        mask: '00000000000000'
    });
})();