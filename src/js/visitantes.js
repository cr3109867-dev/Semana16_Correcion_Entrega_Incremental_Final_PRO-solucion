import { ENDPOINTS } from './config.js';
import { crearDato, eliminarDato, obtenerDatos } from './api.js';
import { confirmarAccion, escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarVisitante } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import Swal from 'sweetalert2';

// Función auxiliar para obtener valores sin usar ?.
function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

export async function cargarVisitantes() {
    const tabla = document.getElementById('tablaVisitantes');
    if (!tabla) return [];

    try {
        const visitantes = await obtenerDatos(ENDPOINTS.visitantes);
        tabla.innerHTML = visitantes.map((visitante) => `
      <tr>
        <td>
          <strong>${escaparHtml(visitante.nombre)}</strong><br>
          <span class="text-muted small">${escaparHtml(visitante.telefono)}</span>
        </td>
        <td><span class="badge text-bg-success">${escaparHtml(visitante.interes)}</span></td>
        <td>${escaparHtml(visitante.correo)}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-danger" data-eliminar-visitante="${visitante.id}">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');

        tabla.querySelectorAll('[data-eliminar-visitante]').forEach((boton) => {
            boton.addEventListener('click', async() => {
                const id = boton.getAttribute('data-eliminar-visitante');
                await eliminarVisitante(id);
            });
        });

        return visitantes;
    } catch (error) {
        tabla.innerHTML = `<tr><td colspan="4" class="text-danger">No se pudieron cargar registros. Verifica que JSON Server esté activo.</td></tr>`;
        console.error(error);
        return [];
    }
}

async function eliminarVisitante(id) {
    const confirmado = await confirmarAccion('¿Seguro que quieres eliminar este visitante? Esta acción no se puede deshacer.');
    if (!confirmado) return;

    try {
        await eliminarDato(ENDPOINTS.visitantes, id);
        await cargarVisitantes();
        await actualizarDashboard();
        await actualizarResumenInforme();
        await mostrarExito('Visitante eliminado correctamente.');
    } catch (error) {
        console.error(error);
        await mostrarError('No se pudo eliminar el visitante. Revisa JSON Server.');
    }
}

export function exportarVisitantesExcel(visitantes) {
    const hoja = XLSX.utils.json_to_sheet(visitantes);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Visitantes');
    XLSX.writeFile(libro, 'visitantes.xlsx');
}

export function exportarVisitantesPdf(visitantes) {
    const pdf = new jsPDF();
    pdf.text('Listado de Visitantes', 10, 10);
    visitantes.forEach((v, i) => {
        pdf.text(`${i + 1}. ${v.nombre} - ${v.correo} - ${v.telefono}`, 10, 20 + i * 10);
    });
    pdf.save('visitantes.pdf');
}

function validarFormulario() {
    const nombre = getValue('nombre');
    const telefono = getValue('telefono');
    const comentario = getValue('comentario');

    if (nombre.trim().split(" ").length < 2) {
        alert("El nombre debe tener al menos dos palabras.");
        return false;
    }
    if (!/^\d{10}$/.test(telefono)) {
        alert("El teléfono debe tener exactamente 10 dígitos.");
        return false;
    }
    if (comentario.trim().length < 20) {
        alert("El comentario debe tener mínimo 20 caracteres.");
        return false;
    }
    return true;
}

export function inicializarFormularioVisitantes() {
    const form = document.getElementById('formVisitante');
    const btnRecargar = document.getElementById('btnRecargarVisitantes');
    const btnExportExcel = document.getElementById('btnExportExcel');
    const btnExportPdf = document.getElementById('btnExportPdf');

    if (btnRecargar) {
        btnRecargar.addEventListener('click', async() => {
            await cargarVisitantes();
            await actualizarDashboard();
        });
    }

    if (btnExportExcel) {
        btnExportExcel.addEventListener('click', async() => {
            const visitantes = await obtenerDatos(ENDPOINTS.visitantes);
            exportarVisitantesExcel(visitantes);
        });
    }

    if (btnExportPdf) {
        btnExportPdf.addEventListener('click', async() => {
            const visitantes = await obtenerDatos(ENDPOINTS.visitantes);
            exportarVisitantesPdf(visitantes);
        });
    }

    if (!form) return;

    form.addEventListener("submit", async(e) => {
        e.preventDefault();

        if (!validarFormulario()) return;

        const data = {
            id: generarId("v"),
            nombre: limpiarTexto(getValue("nombre")),
            correo: limpiarTexto(getValue("correo")),
            telefono: limpiarTexto(getValue("telefono")),
            interes: limpiarTexto(getValue("interes")),
            comentario: limpiarTexto(getValue("comentario")),
            creadoEn: fechaActualISO()
        };

        const validacion = validarVisitante(data);
        if (!validacion.ok) {
            await mostrarError('Hay datos incompletos o incorrectos. Corrige el formulario antes de guardar.');
            return;
        }

        try {
            await crearDato(ENDPOINTS.visitantes, data);
            form.reset();
            await cargarVisitantes();
            await actualizarDashboard();
            await actualizarResumenInforme();
            await mostrarExito('Visitante guardado en JSON Server.');
        } catch (error) {
            console.error(error);
            await mostrarError('No se pudo guardar. Verifica que JSON Server esté ejecutándose.');
        }
    });
}