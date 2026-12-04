// This JavaScript code validates the login by obtaining the student ID number and password. Then, it searches for the user's information saved in local storage.
// If the information is correct, it displays a welcome message and redirects the user to their corresponding semester. If the information is incorrect, it displays an error alert.

const formulario = document.getElementById("loginForm");
//programadorass

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {
        alert("Welcome, " + usuarioEncontrado.nombre + "!");

        sessionStorage.setItem(
            "usuarioActivo",
            usuarioEncontrado.control
        );

        window.location.href = "semestre" + usuarioEncontrado.semestre + ".html";

    } else {
        alert("Incorrect student ID number or password.");
    }
});
