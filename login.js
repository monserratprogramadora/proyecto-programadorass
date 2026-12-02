//Este código JavaScript valida el inicio de sesión,obteniendo el número de control y la contraseña.Después busca los datos del usuario guardados en el almacenamiento local.
//Si los datos son correctos, muestra un mensaje de bienvenida y lo dirige a su semestre correspondiente; si son incorrectos, muestra una alerta de error.
const formulario = document.getElementById("loginForm");
//programadorass
formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const usuarios = JSON.parse(
localStorage.getItem("usuarios") ||"[]"
    );
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );
    if (usuarioEncontrado) {
        alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");
        sessionStorage.setItem(
            "usuarioActivo",
            usuarioEncontrado.control
        );
        window.location.href = "semestre" + usuarioEncontrado.semestre + ".html";

    }else{
        alert("Numero de control o contraseña incorrectos.");
    }
})
