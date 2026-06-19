const tombolBeli = document.querySelectorAll(".beli");

tombolBeli.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Terima kasih telah berbelanja di ZIAA STORE!");
    });
});