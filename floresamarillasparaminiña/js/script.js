function entrar() {

    const nombre = document
        .getElementById("nombre")
        .value
        .trim()
        .toLowerCase();

    const error = document
        .getElementById("mensajeError");

    if (nombre === "rosa luz") {

        document.getElementById("login")
            .style.display = "none";

        document.getElementById("contenido")
            .style.display = "block";

        crearFlores();

        const musica = document.getElementById("musica");

        musica.volume = 0.35;

        musica.play();

    } else {

        error.style.display = "block";

    }
}