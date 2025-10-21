document.querySelector('form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const form = this;

    try {
        
        const res = await fetch('usuarios.json');
        const usuarios = await res.json();

       
        const usuarioValido = usuarios.find(u => u.email === email && u.password === password);

        if(usuarioValido){
            alert('¡Bienvenido ' + email + '!');
           
        } else {
            alert('Correo o contraseña incorrectos');
        }

    } catch(err){
        console.error('Error cargando usuarios:', err);
        alert('Error al intentar iniciar sesión. Intenta más tarde.');
    }
});
