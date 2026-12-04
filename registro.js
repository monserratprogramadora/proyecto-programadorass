// This JavaScript code allows new users to register by collecting their personal and academic information. It checks that passwords match, contain at least 8 characters, and that the student ID number is not already registered.
// Finally, it saves the information in localStorage, displays a confirmation message, and redirects the user to the login page.

const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get form data
    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const semestre = document.getElementById("semestre").value;
    const turno = document.getElementById("turno").value;
    const especialidad = document.getElementById("especialidad").value;

    // Validate passwords
    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    if (password.length < 8) {
        alert("The password must contain at least 8 characters.");
        return;
    }

    // Get existing users
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Check for duplicate student ID numbers
    const existe = usuarios.some(usuario => 
        usuario.control === control
    );

    if (existe) {
        alert("This student ID number is already registered.");
        return;
    }

    // Create new user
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

    // Add user
    usuarios.push(nuevoUsuario);

    // Save to localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Display confirmation message
    alert("User registered successfully!");

    // Redirect to login
    window.location.href = "login.html";
});
