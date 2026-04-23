function login(e) {
    e.preventDefault();
    window.location.href = "menu.html";
}

function guardarCita(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;
    let servicio = document.getElementById("servicio").value;

    if (!nombre || !fecha || !hora || !servicio) {
        alert("Por favor completa todos los campos");
        return;
    }

    let citas = JSON.parse(localStorage.getItem("citas")) || [];

    citas.push({ nombre, fecha, hora, servicio });

    localStorage.setItem("citas", JSON.stringify(citas));

    alert("Cita guardada correctamente");

    
    document.querySelector(".form-cita").reset();
    window.location.href = "consultar.html";
}

window.onload = function() {
    const tabla = document.querySelector("#tabla tbody");

    function cargarTabla() {
        if (!tabla) return;

        const citas = JSON.parse(localStorage.getItem("citas")) || [];
        tabla.innerHTML = ""; 

        citas.forEach((cita, index) => {
            const fila = tabla.insertRow();

            fila.insertCell(0).textContent = cita.nombre;
            fila.insertCell(1).textContent = cita.fecha;
            fila.insertCell(2).textContent = cita.hora;
            fila.insertCell(3).textContent = cita.servicio;
            
            const celdaAcciones = fila.insertCell(4);
            const btnEliminar = document.createElement("button");
            
            btnEliminar.textContent = "Eliminar";
            btnEliminar.style.cssText = "background: #e74c3c; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;";

            btnEliminar.addEventListener("click", function() {
                eliminarCita(index);
            });

            celdaAcciones.appendChild(btnEliminar);
        });
    }

    function eliminarCita(index) {
        if (confirm("¿Deseas eliminar esta cita?")) {
            let citas = JSON.parse(localStorage.getItem("citas")) || [];
            
          
            citas.splice(index, 1);
            
            
            localStorage.setItem("citas", JSON.stringify(citas));
            
            
            cargarTabla();
        }
    }

    
    cargarTabla();
};

