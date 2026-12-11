document.addEventListener("DOMContentLoaded", function () {

    fetch("navbar.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Navbar 載入失敗");
            }
            return response.text();
        })
        .then(data => {
            document.getElementById("navbar-placeholder").innerHTML = data;
        })
        .catch(error => console.error(error));

});