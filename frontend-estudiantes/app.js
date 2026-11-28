// ==========================================
// CONFIGURACIÓN DE LA API
// ==========================================

const API_URL = "http://localhost:8080/api/estudiantes";


// ==========================================
// ELEMENTOS DEL HTML
// ==========================================

const formulario = document.getElementById("form-estudiante");
const tabla = document.getElementById("tabla-estudiantes");
const mensaje = document.getElementById("mensaje");

const inputId = document.getElementById("id-estudiante");

const btnRegistrar = document.getElementById("btn-registrar");
const btnActualizar = document.getElementById("btn-actualizar");
const btnCancelar = document.getElementById("btn-cancelar");

let estudiantesActuales = [];
let temporizadorMensaje;


// ==========================================
// MOSTRAR MENSAJES
// ==========================================

function mostrarMensaje(texto, tipo) {

    clearTimeout(temporizadorMensaje);

    const alerta = document.createElement("div");

    alerta.className = `alert alert-${tipo}`;
    alerta.setAttribute("role", "alert");
    alerta.textContent = texto;

    mensaje.replaceChildren(alerta);

    temporizadorMensaje = setTimeout(() => {
        alerta.remove();
    }, 5000);

}


// ==========================================
// OBTENER DATOS DEL FORMULARIO
// ==========================================

function obtenerDatosFormulario() {

    return {

        nombres: document.getElementById("nombres").value.trim(),

        apellidos: document.getElementById("apellidos").value.trim(),

        dni: document.getElementById("dni").value.trim(),

        correo: document.getElementById("correo").value.trim()

    };

}


// ==========================================
// VALIDAR DATOS
// ==========================================

function validarEstudiante(estudiante) {

    if (
        !estudiante.nombres ||
        !estudiante.apellidos ||
        !estudiante.dni ||
        !estudiante.correo
    ) {

        return "Todos los campos son obligatorios.";

    }

    if (!/^[0-9]{8}$/.test(estudiante.dni)) {

        return "El DNI debe tener exactamente 8 dígitos numéricos.";

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)) {

        return "Ingresa un correo electrónico válido.";

    }

    return null;

}


// ==========================================
// VERIFICAR RESPUESTAS DEL SERVIDOR
// ==========================================

function verificarRespuesta(respuesta, operacion) {

    if (respuesta.ok) {
        return;
    }

    if (respuesta.status === 404) {

        throw new Error(
            "El estudiante no existe o ya fue eliminado."
        );

    }

    if (
        respuesta.status === 500 &&
        (operacion === "registrar" || operacion === "actualizar")
    ) {

        throw new Error(
            "No se pudo guardar. Verifica que el DNI y el correo no estén repetidos."
        );

    }

    throw new Error(
        `Error del servidor. Código HTTP: ${respuesta.status}`
    );

}


// ==========================================
// LISTAR ESTUDIANTES
// ==========================================

async function cargarEstudiantes() {

    try {

        const respuesta = await fetch(API_URL);

        verificarRespuesta(respuesta, "listar");

        estudiantesActuales = await respuesta.json();

        mostrarEstudiantes(estudiantesActuales);

    } catch (error) {

        console.error(error);

        estudiantesActuales = [];

        tabla.replaceChildren();

        const fila = tabla.insertRow();
        const celda = fila.insertCell();

        celda.colSpan = 6;
        celda.className = "text-center text-danger";

        celda.textContent = "No se pudieron cargar los estudiantes.";

        mostrarMensaje(
            "Error de conexión. Verifica que el backend esté funcionando.",
            "danger"
        );

    }

}


// ==========================================
// MOSTRAR ESTUDIANTES EN LA TABLA
// ==========================================

function mostrarEstudiantes(estudiantes) {

    tabla.replaceChildren();

    if (estudiantes.length === 0) {

        const fila = tabla.insertRow();
        const celda = fila.insertCell();

        celda.colSpan = 6;
        celda.className = "text-center text-muted";

        celda.textContent = "No hay estudiantes registrados.";

        return;

    }

    estudiantes.forEach(estudiante => {

        const fila = tabla.insertRow();

        // COLUMNAS DE INFORMACIÓN

        [
            estudiante.id,
            estudiante.nombres,
            estudiante.apellidos,
            estudiante.dni,
            estudiante.correo

        ].forEach(valor => {

            const celda = document.createElement("td");

            celda.textContent = valor ?? "";

            fila.appendChild(celda);

        });


        // COLUMNA DE ACCIONES

        const acciones = document.createElement("td");

        acciones.className = "text-nowrap";


        // BOTÓN EDITAR

        const botonEditar = document.createElement("button");

        botonEditar.type = "button";
        botonEditar.className = "btn btn-sm btn-warning me-2";
        botonEditar.textContent = "Editar";

        botonEditar.addEventListener("click", () => {

            cargarParaEditar(estudiante);

        });


        // BOTÓN ELIMINAR

        const botonEliminar = document.createElement("button");

        botonEliminar.type = "button";
        botonEliminar.className = "btn btn-sm btn-danger";
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {

            eliminarEstudiante(estudiante.id);

        });


        acciones.appendChild(botonEditar);
        acciones.appendChild(botonEliminar);

        fila.appendChild(acciones);

    });

}


// ==========================================
// REGISTRAR ESTUDIANTE (POST)
// ==========================================

async function registrarEstudiante(evento) {

    evento.preventDefault();

    const estudiante = obtenerDatosFormulario();

    const error = validarEstudiante(estudiante);

    if (error) {

        mostrarMensaje(error, "warning");

        return;

    }

    try {

        const respuesta = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(estudiante)

        });

        verificarRespuesta(respuesta, "registrar");

        limpiarFormulario();

        await cargarEstudiantes();

        mostrarMensaje(
            "Estudiante registrado correctamente.",
            "success"
        );

    } catch (error) {

        console.error(error);

        mostrarMensaje(error.message, "danger");

    }

}


// ==========================================
// CARGAR DATOS PARA EDITAR
// ==========================================

function cargarParaEditar(estudiante) {

    inputId.value = estudiante.id;

    document.getElementById("nombres").value =
        estudiante.nombres;

    document.getElementById("apellidos").value =
        estudiante.apellidos;

    document.getElementById("dni").value =
        estudiante.dni;

    document.getElementById("correo").value =
        estudiante.correo;


    // OCULTAR REGISTRAR

    btnRegistrar.classList.add("d-none");


    // MOSTRAR ACTUALIZAR Y CANCELAR

    btnActualizar.classList.remove("d-none");

    btnCancelar.classList.remove("d-none");


    mostrarMensaje(
        "Modifica los datos del estudiante y pulsa Actualizar cambios.",
        "info"
    );

    formulario.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==========================================
// CANCELAR EDICIÓN
// ==========================================

function cancelarEdicion() {

    limpiarFormulario();

    mostrarMensaje(
        "Edición cancelada.",
        "secondary"
    );

}


// ==========================================
// LIMPIAR FORMULARIO
// ==========================================

function limpiarFormulario() {

    formulario.reset();

    inputId.value = "";

    btnRegistrar.classList.remove("d-none");

    btnActualizar.classList.add("d-none");

    btnCancelar.classList.add("d-none");

}


// ==========================================
// ACTUALIZAR ESTUDIANTE (PUT)
// ==========================================

async function actualizarEstudiante() {

    const id = inputId.value;

    if (!id) {

        mostrarMensaje(
            "Primero selecciona un estudiante para editar.",
            "warning"
        );

        return;

    }

    const estudiante = obtenerDatosFormulario();

    const error = validarEstudiante(estudiante);

    if (error) {

        mostrarMensaje(error, "warning");

        return;

    }

    // Recuperar la carrera original para no perderla
    // si el estudiante ya tenía una registrada.

    const original = estudiantesActuales.find(
        e => String(e.id) === String(id)
    );

    try {

        const respuesta = await fetch(`${API_URL}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                ...estudiante,

                carrera: original?.carrera ?? null

            })

        });

        verificarRespuesta(respuesta, "actualizar");

        limpiarFormulario();

        await cargarEstudiantes();

        mostrarMensaje(
            "Estudiante actualizado correctamente.",
            "success"
        );

    } catch (error) {

        console.error(error);

        mostrarMensaje(error.message, "danger");

    }

}


// ==========================================
// ELIMINAR ESTUDIANTE (DELETE)
// ==========================================

async function eliminarEstudiante(id) {

    const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este estudiante?"
    );

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        verificarRespuesta(respuesta, "eliminar");

        if (String(inputId.value) === String(id)) {

            limpiarFormulario();

        }

        await cargarEstudiantes();

        mostrarMensaje(
            "Estudiante eliminado correctamente.",
            "success"
        );

    } catch (error) {

        console.error(error);

        mostrarMensaje(error.message, "danger");

    }

}


// ==========================================
// EVENTOS DE LOS BOTONES
// ==========================================

formulario.addEventListener(
    "submit",
    registrarEstudiante
);

btnActualizar.addEventListener(
    "click",
    actualizarEstudiante
);

btnCancelar.addEventListener(
    "click",
    cancelarEdicion
);


// ==========================================
// CARGAR DATOS AL ABRIR LA PÁGINA
// ==========================================

cargarEstudiantes();