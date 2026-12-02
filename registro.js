//Este código JavaScript permite registrar nuevos usuarios, obteniendo sus datos personales y escolares.Verifica que las contraseñas coincidan, que tengan al menos 8 caracteres y que el número de control no esté registrado.
//Finalmente, guarda la información en localStorage, muestra un mensaje de confirmación y redirige al inicio de sesión.
const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    // Obtener datos del formulario
    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const semestre = document.getElementById("semestre").value;
    const turno = document.getElementById("turno").value;
    const especialidad = document.getElementById("especialidad").value;

    // Validar contraseñas
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    // Obtener usuarios existentes
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Verificar número de control duplicado
    const existe = usuarios.some(usuario => 
        usuario.control === control
    );

    if (existe) {
        alert("El número de control ya está registrado.");
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        semestre: semestre,
        turno: turno,
        especialidad: especialidad,
        password: password
    };

    // Agregar usuario
    usuarios.push(nuevoUsuario);

    // Guardar en localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Mostrar mensaje
    alert("¡Usuario guardado correctamente!");

    // Redireccionar al login
    window.location.href = "login.html";
});
