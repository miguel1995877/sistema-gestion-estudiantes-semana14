// ==========================================
// CONFIGURACIÓN DE LA API
// ==========================================

const API_URL = "/api/estudiantes";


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

    const errores = [];

    if (
        !estudiante.nombres ||
        estudiante.nombres.length < 2 ||
        estudiante.nombres.length > 100
    ) {

        errores.push(
            "Los nombres deben tener entre 2 y 100 caracteres."
        );

    }

    if (
        !estudiante.apellidos ||
        estudiante.apellidos.length < 2 ||
        estudiante.apellidos.length > 100
    ) {

        errores.push(
            "Los apellidos deben tener entre 2 y 100 caracteres."
        );

    }

    if (!/^[0-9]{8}$/.test(estudiante.dni)) {

        errores.push(
            "El DNI debe tener exactamente 8 dígitos numéricos."
        );

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)) {

        errores.push(
            "Ingresa un correo electrónico válido."
        );

    }

    if (estudiante.correo.length > 150) {

        errores.push(
            "El correo no debe superar los 150 caracteres."
        );

    }

    return errores;

}


// ==========================================
// VERIFICAR RESPUESTAS DEL SERVIDOR
// ==========================================

async function verificarRespuesta(respuesta) {

    if (respuesta.ok) {

        return;

    }

    let errorAPI = null;

    try {

        errorAPI = await respuesta.json();

    } catch {

        // La respuesta podría no contener JSON.

    }

    if (respuesta.status >= 500) {

        throw new Error(
            "Ocurrió un error interno. Intente nuevamente."
        );

    }

    if (errorAPI?.detalles) {

        const detalles = Object.values(errorAPI.detalles)
            .filter(Boolean)
            .join(" ");

        if (detalles) {

            throw new Error(detalles);

        }

    }

    if (errorAPI?.mensaje) {

        throw new Error(errorAPI.mensaje);

    }

    if (respuesta.status === 400) {

        throw new Error("Los datos ingresados son inválidos.");

    }

    if (respuesta.status === 404) {

        throw new Error("El estudiante no existe.");

    }

    if (respuesta.status === 409) {

        throw new Error("El estudiante ya se encuentra registrado.");

    }

    throw new Error(
        `Error del servidor. Código HTTP: ${respuesta.status}`
    );

}


// ==========================================
// MANEJAR ERRORES DE CONEXIÓN
// ==========================================

function manejarError(error) {

    console.error(error);

    if (error instanceof TypeError) {

        mostrarMensaje(
            "No se pudo conectar con el servidor. Intente más tarde.",
            "danger"
        );

    } else {

        mostrarMensaje(error.message, "danger");

    }

}


// ==========================================
// LISTAR ESTUDIANTES
// ==========================================

async function cargarEstudiantes() {

    try {

        const respuesta = await fetch(API_URL);

        await verificarRespuesta(respuesta);

        estudiantesActuales = await respuesta.json();

        mostrarEstudiantes(estudiantesActuales);

        return true;

    } catch (error) {

        estudiantesActuales = [];

        tabla.replaceChildren();

        const fila = tabla.insertRow();
        const celda = fila.insertCell();

        celda.colSpan = 6;
        celda.className = "text-center text-danger";

        celda.textContent =
            "No se pudieron cargar los estudiantes.";

        manejarError(error);

        return false;

    }

}


// ==========================================
// MOSTRAR ESTUDIANTES EN LA TABLA
// PROTECCIÓN CONTRA XSS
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

    const errores = validarEstudiante(estudiante);

    if (errores.length > 0) {

        mostrarMensaje(errores.join(" "), "warning");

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

        await verificarRespuesta(respuesta);

        limpiarFormulario();

        const listaActualizada = await cargarEstudiantes();

        if (listaActualizada) {

            mostrarMensaje(
                "Estudiante registrado correctamente.",
                "success"
            );

        }

    } catch (error) {

        manejarError(error);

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

    const errores = validarEstudiante(estudiante);

    if (errores.length > 0) {

        mostrarMensaje(errores.join(" "), "warning");

        return;

    }

    // CONSERVAR LA CARRERA ORIGINAL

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

        await verificarRespuesta(respuesta);

        limpiarFormulario();

        const listaActualizada = await cargarEstudiantes();

        if (listaActualizada) {

            mostrarMensaje(
                "Estudiante actualizado correctamente.",
                "success"
            );

        }

    } catch (error) {

        manejarError(error);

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

        await verificarRespuesta(respuesta);

        if (String(inputId.value) === String(id)) {

            limpiarFormulario();

        }

        const listaActualizada = await cargarEstudiantes();

        if (listaActualizada) {

            mostrarMensaje(
                "Estudiante eliminado correctamente.",
                "success"
            );

        }

    } catch (error) {

        manejarError(error);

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