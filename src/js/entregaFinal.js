import { ENDPOINTS } from './config.js';
import { actualizarDato, crearDato, obtenerDatos } from './api.js';
import { escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarTextoObligatorio } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';
import { jsPDF } from 'jspdf';

// Función auxiliar para obtener valores de inputs
function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

// Cargar estado guardado desde JSON Server
export async function cargarEstadoEntrega() {
    try {
        const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
        const estado = estados[0];
        if (!estado) return;

        document.getElementById('versionProyecto').value = estado.version || '';
        document.getElementById('estadoProyecto').value = estado.estado || 'En revisión';
        document.getElementById('responsableProyecto').value = estado.responsable || '';
        document.getElementById('observacionesProyecto').value = estado.observaciones || '';
    } catch (error) {
        console.error('No se pudo cargar estado final', error);
    }
}

// Inicializar formulario de entrega final
export function inicializarEntregaFinal() {
    const form = document.getElementById('formEntregaFinal');
    if (!form) return;

    form.addEventListener('submit', async(evento) => {
        evento.preventDefault();

        const data = {
            version: limpiarTexto(getValue('versionProyecto')),
            estado: limpiarTexto(getValue('estadoProyecto')),
            responsable: limpiarTexto(getValue('responsableProyecto')),
            observaciones: limpiarTexto(getValue('observacionesProyecto')),
            actualizadoEn: fechaActualISO()
        };

        if (!validarTextoObligatorio(data.version, 3) || !validarTextoObligatorio(data.estado, 3)) {
            await mostrarError('Datos incompletos o inválidos. Corrige el formulario.');
            return;
        }

        try {
            const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
            if (estados.length > 0) {
                await actualizarDato(ENDPOINTS.entregaFinal, estados[0].id, data);
            } else {
                data.id = generarId("ef");
                await crearDato(ENDPOINTS.entregaFinal, data);
            }

            await cargarEstadoEntrega();
            await actualizarDashboard();
            await actualizarResumenInforme();
            await mostrarExito('Estado de entrega final actualizado correctamente.');
        } catch (error) {
            console.error(error);
            await mostrarError('No se pudo guardar el estado final. Verifica JSON Server.');
        }
    });
}

// Exportar solo estado final en PDF
export function exportarEntregaFinalPdf() {
    const pdf = new jsPDF();
    pdf.text('Estado Final del Proyecto', 10, 10);

    pdf.text(`Versión: ${getValue('versionProyecto')}`, 10, 20);
    pdf.text(`Estado: ${getValue('estadoProyecto')}`, 10, 30);
    pdf.text(`Responsable: ${getValue('responsableProyecto')}`, 10, 40);
    pdf.text(`Observaciones: ${getValue('observacionesProyecto')}`, 10, 50);

    pdf.save('entregaFinal.pdf');
}

// Mostrar resumen en pantalla
export async function mostrarResumenEntrega() {
    try {
        const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
        const estado = estados[0];
        if (!estado) return;

        const resumen = document.getElementById('resumenEntregaFinal');
        if (!resumen) return;

        resumen.innerHTML = `
          <div class="card p-3">
            <h5 class="card-title">Entrega Final</h5>
            <p><strong>Versión:</strong> ${escaparHtml(estado.version)}</p>
            <p><strong>Estado:</strong> ${escaparHtml(estado.estado)}</p>
            <p><strong>Responsable:</strong> ${escaparHtml(estado.responsable)}</p>
            <p><strong>Observaciones:</strong> ${escaparHtml(estado.observaciones)}</p>
            <p class="text-muted"><small>Última actualización: ${escaparHtml(estado.actualizadoEn)}</small></p>
          </div>
        `;
    } catch (error) {
        console.error('No se pudo mostrar resumen de entrega', error);
    }
}

// Exportar informe completo en PDF
export async function exportarInformeCompletoPdf() {
    try {
        const visitantes = await obtenerDatos(ENDPOINTS.visitantes);
        const mejoras = await obtenerDatos(ENDPOINTS.mejoras);
        const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
        const estado = estados[0] || {};

        const pdf = new jsPDF();
        pdf.text('Informe Final del Proyecto', 10, 10);

        pdf.text('--- Visitantes ---', 10, 20);
        visitantes.forEach((v, i) => {
            pdf.text(`${i + 1}. ${v.nombre} - ${v.correo} - ${v.telefono}`, 10, 30 + i * 10);
        });

        let offset = 40 + visitantes.length * 10;
        pdf.text('--- Mejoras ---', 10, offset);
        mejoras.forEach((m, i) => {
            pdf.text(`${i + 1}. ${m.titulo} [${m.prioridad}] - ${m.estado}`, 10, offset + 10 + i * 10);
        });

        offset = offset + 20 + mejoras.length * 10;
        pdf.text('--- Estado Final ---', 10, offset);
        pdf.text(`Versión: ${estado.version || ''}`, 10, offset + 10);
        pdf.text(`Estado: ${estado.estado || ''}`, 10, offset + 20);
        pdf.text(`Responsable: ${estado.responsable || ''}`, 10, offset + 30);
        pdf.text(`Observaciones: ${estado.observaciones || ''}`, 10, offset + 40);

        pdf.save('informeFinal.pdf');
    } catch (error) {
        console.error('No se pudo exportar informe completo', error);
    }
}