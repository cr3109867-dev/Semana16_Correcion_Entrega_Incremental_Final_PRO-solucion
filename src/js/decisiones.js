import { ENDPOINTS } from './config.js';
import { crearDato, obtenerDatos } from './api.js';
import { escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { jsPDF } from 'jspdf';

// Función auxiliar
function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

// Cargar decisiones guardadas
export async function cargarDecisiones() {
    try {
        const decisiones = await obtenerDatos(ENDPOINTS.decisiones);
        renderizarDecisiones(decisiones);
    } catch (error) {
        console.error('No se pudieron cargar decisiones', error);
    }
}

// Renderizar en pantalla
function renderizarDecisiones(decisiones) {
    const lista = document.getElementById('listaDecisiones');
    if (!lista) return;
    lista.innerHTML = '';

    decisiones.forEach(d => {
        const card = document.createElement('div');
        card.className = 'col-12 col-md-6';
        card.innerHTML = `
          <div class="card p-3 h-100">
            <h6 class="fw-bold">${escaparHtml(d.decision)}</h6>
            <p><strong>Justificación:</strong> ${escaparHtml(d.justificacion)}</p>
            <p><strong>Beneficio:</strong> ${escaparHtml(d.beneficio)}</p>
            <p class="text-muted"><small>Registrado: ${escaparHtml(d.fecha)}</small></p>
          </div>
        `;
        lista.appendChild(card);
    });
}

// Inicializar formulario
export function inicializarDecisiones() {
    const form = document.getElementById('formDecision');
    if (!form) return;

    form.addEventListener('submit', async(e) => {
        e.preventDefault();

        const data = {
            id: generarId("dec"),
            decision: limpiarTexto(getValue('decision')),
            justificacion: limpiarTexto(getValue('justificacion')),
            beneficio: limpiarTexto(getValue('beneficio')),
            fecha: fechaActualISO()
        };

        if (!data.decision || !data.justificacion) {
            await mostrarError('Debes completar decisión y justificación.');
            return;
        }

        try {
            await crearDato(ENDPOINTS.decisiones, data);
            await mostrarExito('Decisión técnica registrada.');
            await cargarDecisiones();
        } catch (error) {
            console.error(error);
            await mostrarError('No se pudo guardar la decisión.');
        }
    });

    // Cargar al inicio
    cargarDecisiones();
}

// Exportar decisiones a PDF
export async function exportarDecisionesPdf() {
    try {
        const decisiones = await obtenerDatos(ENDPOINTS.decisiones);
        const pdf = new jsPDF();
        pdf.text('Decisiones Técnicas', 10, 10);

        decisiones.forEach((d, i) => {
            pdf.text(`${i + 1}. ${d.decision}`, 10, 20 + i * 30);
            pdf.text(`Justificación: ${d.justificacion}`, 10, 25 + i * 30);
            pdf.text(`Beneficio: ${d.beneficio}`, 10, 30 + i * 30);
        });

        pdf.save('decisiones.pdf');
    } catch (error) {
        console.error('No se pudo exportar decisiones', error);
    }
}