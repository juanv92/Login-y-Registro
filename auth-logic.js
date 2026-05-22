// js/auth.js

const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');

// Obtener usuarios ya registrados o crear un array vacío si es el primero
function obtenerUsuarios() {
    const usuarios = localStorage.getItem('usuarios_parqueadero');
    return usuarios ? JSON.parse(usuarios) : [];
}

// Función para Registrar Usuario Localmente
document.getElementById('btn-register')?.addEventListener('click', () => {
    const email = emailInput.value.trim();
    const password = passInput.value.trim();

    if (!email || !password) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    if (password.length < 4) {
        alert("La contraseña debe tener al menos 4 caracteres.");
        return;
    }

    const listaUsuarios = obtenerUsuarios();

    // Validar si el correo ya existe
    const usuarioExiste = listaUsuarios.find(u => u.email === email);
    if (usuarioExiste) {
        alert("Este correo ya está registrado. Intenta iniciar sesión.");
        return;
    }

    // Guardar nuevo usuario
    listaUsuarios.push({ email: email, password: password });
    localStorage.setItem('usuarios_parqueadero', JSON.stringify(listaUsuarios));

    alert("¡Usuario registrado con éxito! Ya puedes iniciar sesión.");
    passInput.value = ""; // Limpiar contraseña por seguridad
});

// Función para Iniciar Sesión Localmente
document.getElementById('btn-login')?.addEventListener('click', () => {
    const email = emailInput.value.trim();
    const password = passInput.value.trim();

    if (!email || !password) {
        alert("Por favor, ingresa tu correo y contraseña.");
        return;
    }

    const listaUsuarios = obtenerUsuarios();

    // Buscar si coinciden las credenciales
    const usuarioValido = listaUsuarios.find(u => u.email === email && u.password === password);

    if (usuarioValido) {
        // Guardamos una "sesión activa" temporal
        localStorage.setItem('sesion_activa', email);
        alert("¡Ingreso exitoso!");
        window.location.href = 'parqueadero.html';
    } else {
        alert("Correo o contraseña incorrectos. Verifica tus datos.");
    }
});