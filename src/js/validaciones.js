import { limpiarTexto } from './utils.js';

function limpiarErrores(campos) {
    campos.forEach((campo) => {
        const input = document.getElementById(campo.input);
        const error = document.getElementById(campo.error);
        if (input) input.classList.remove('is-invalid');
        if (error) error.textContent = '';
    });
}

function marcarError(inputId, errorId, mensaje) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input) input.classList.add('is-invalid');
    if (error) error.textContent = mensaje;
}

export function validarVisitante(data) {
    const campos = [
        { input: 'nombre', error: 'errorNombre' },
        { input: 'correo', error: 'errorCorreo' },
        { input: 'telefono', error: 'errorTelefono' },
        { input: 'interes', error: 'errorInteres' },
        { input: 'comentario', error: 'errorComentario' }
    ];
    limpiarErrores(campos);

    const errores = [];
    // Nombre completo: al menos dos palabras
    if (!/^\w+\s+\w+/.test(limpiarTexto(data.nombre))) {
        errores.push('El nombre debe incluir nombre y apellido.');
        marcarError('nombre', 'errorNombre', 'Escribe nombre completo.');
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpiarTexto(data.correo));
    if (!correoValido) {
        errores.push('El correo no tiene un formato válido.');
        marcarError('correo', 'errorCorreo', 'Escribe un correo válido.');
    }

    // Teléfono: exactamente 10 dígitos
    const telefonoValido = /^\d{10}$/.test(limpiarTexto(data.telefono));
    if (!telefonoValido) {
        errores.push('El teléfono debe tener exactamente 10 dígitos.');
        marcarError('telefono', 'errorTelefono', 'El teléfono debe tener 10 dígitos.');
    }

    if (!limpiarTexto(data.interes)) {
        errores.push('Debes seleccionar un interés.');
        marcarError('interes', 'errorInteres', 'Selecciona una opción.');
    }

    if (limpiarTexto(data.comentario).length < 20) {
        errores.push('El comentario debe tener al menos 20 caracteres.');
        marcarError('comentario', 'errorComentario', 'Explica mejor el interés del visitante.');
    }

    return { ok: errores.length === 0, errores };
}

export function validarTextoObligatorio(valor, minimo = 4) {
    return limpiarTexto(valor).length >= minimo;
}