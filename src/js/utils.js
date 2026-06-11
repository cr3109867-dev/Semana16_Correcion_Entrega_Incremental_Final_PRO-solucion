import Swal from 'sweetalert2';

export function generarId(prefijo = 'id') {
    return `${prefijo}${Date.now()}${Math.floor(Math.random() * 999)}`;
}

export function fechaActualISO() {
    return new Date().toISOString();
}

export function formatearFecha(valor) {
    if (!valor) return 'Sin fecha';
    return new Date(valor).toLocaleString('es-CO', {
        dateStyle: 'short',
        timeStyle: 'short'
    });
}

export function limpiarTexto(valor = '') {
    return String(valor).trim();
}

export function escaparHtml(valor = '') {
    return String(valor)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function mostrarExito(mensaje) {
    return Swal.fire({
        icon: 'success',
        title: 'Proceso correcto',
        text: mensaje,
        confirmButtonColor: '#198754'
    });
}

export function mostrarError(mensaje) {
    return Swal.fire({
        icon: 'error',
        title: 'Revisa la informacion',
        text: mensaje,
        confirmButtonColor: '#198754'
    });
}

export async function confirmarAccion(mensaje) {
    const respuesta = await Swal.fire({
        icon: 'warning',
        title: 'Confirmar accion',
        text: mensaje,
        showCancelButton: true,
        confirmButtonText: 'Si, continuar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#198754'
    });
    return respuesta.isConfirmed;
}