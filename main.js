import { Usuario } from "./usuarios.js"; 

//const usuarios = []; ya no lo uso
const form = document.getElementById("formUsuario");
const tabla = document.getElementById("tablaUsuarios");



function cargarTabla() {
    tabla.innerHTML = ""; 

    Usuario.item.forEach(usuario => {
        const fila = document.createElement("tr"); 

        fila.innerHTML = `
            <td>${usuario.nombre}</td>
            <td>${usuario.edad}</td>
            <td>${usuario.email}</td>
        `;

        tabla.appendChild(fila); 
    });
}

cargarTabla()

//añadimos a usuario
form.addEventListener("submit", (e) =>{
    e.preventDefault(); // detengo la accion predeterminada del navegador
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const email = document.getElementById("email").value;

    const nuevoUsuario = new Usuario(nombre, edad, email);
    Usuario.item.push(nuevoUsuario);

    Usuario.guardarEnLocal();


    cargarTabla();
    form.reset();
});
