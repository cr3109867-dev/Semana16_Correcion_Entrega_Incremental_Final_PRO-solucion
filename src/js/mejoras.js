import { ENDPOINTS } from './config.js';
import { crearDato, obtenerDatos, actualizarDato } from './api.js';
import { escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarTextoObligatorio } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';
import { jsPDF } from 'jspdf';

// Función auxiliar
function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

// Cargar mejoras guardadas
export async function cargarMejoras(filtroPrioridad = null) {
    const lista = document.getElementById('listaMejoras');
    if (!lista) return [];

    try {
        let mejoras = await obtenerDatos(ENDPOINTS.mejoras);
        if (filtroPrioridad) mejoras = mejoras.filter((m) => m.prioridad === filtroPrioridad);

        lista.innerHTML = mejoras.map((mejora) => `
      <article class="p-3 border rounded-4 bg-white">
        <div class="d-flex flex-wrap justify-content-between gap-2">
          <h4 class="h6 fw-bold mb-1">${escaparHtml(mejora.titulo)}</h4>
          <span class="badge text-bg-${mejora.prioridad === 'Alta' ? 'danger' : mejora.prioridad === 'Media' ? 'warning' : 'secondary'}">${escaparHtml(mejora.prioridad)}</span>
        </div>
        <p class="mb-1 small"><strong>Problema:</strong> ${escaparHtml(mejora.problema)}</p>
        <p class="mb-1 small"><strong>Implementación:</strong> ${escaparHtml(mejora.implementacion)}</p>
        <p class="mb-0 small text-muted">Estado: ${escaparHtml(mejora.estado || 'Pendiente')}</p>
        <button class="btn btn-sm btn-outline-success mt-2" data-estado-mejora="${mejora.id}">Marcar como implementada</button>
      </article>
    `).join('');

        lista.querySelectorAll('[data-estado-mejora]').forEach((boton) => {
            boton.addEventListener('click', async() => {
                const id = boton.getAttribute('data-estado-mejora');
                await actualizarEstadoMejora(id);
            });
        });

        return mejoras;
    } catch (error) {
        console.error(error);
        lista.innerHTML = '<p class="text-danger">No se pudieron cargar las mejoras.</p>';
        return [];
    }
}

async function actualizarEstadoMejora(id) {
    try {
        await actualizarDato(ENDPOINTS.mejoras, id, { estado: 'Implementada' });
        await cargarMejoras();
        await actualizarDashboard();
        await actualizarResumenInforme();
        await mostrarExito('Mejora marcada como implementada.');
    } catch (error) {
        console.error(error);
        await mostrarError('No se pudo actualizar la mejora.');
    }
}

// Inicializar formulario y filtro
export function inicializarMejoras() {
    const form = document.getElementById('formMejora');
    const filtro = document.getElementById('filtroPrioridad');

    if (form) {
        form.addEventListener('submit', async(e) => {
            e.preventDefault();

            const data = {
                id: generarId("m"),
                titulo: limpiarTexto(getValue("tituloMejora")),
                problema: limpiarTexto(getValue("problemaMejora")),
                implementacion: limpiarTexto(getValue("implementacionMejora")),
                prioridad: limpiarTexto(getValue("prioridadMejora")),
                estado: "Pendiente",
                creadoEn: fechaActualISO()
            };

            if (!validarTextoObligatorio(data.titulo, 3) || !validarTextoObligatorio(data.problema, 5)) {
                await mostrarError("Datos incompletos o inválidos. Corrige el formulario.");
                return;
            }

            try {
                await crearDato(ENDPOINTS.mejoras, data);
                form.reset();
                await cargarMejoras();
                await actualizarDashboard();
                await actualizarResumenInforme();
                await mostrarExito("Mejora registrada correctamente.");
            } catch (error) {
                console.error(error);
                await mostrarError("No se pudo guardar la mejora. Verifica JSON Server.");
            }
        });
    }

    if (filtro) {
        filtro.addEventListener('change', () => {
            cargarMejoras(filtro.value);
        });
    }

    // Cargar al inicio
    cargarMejoras();
}

// Exportar mejoras a PDF
export async function exportarMejorasPdf() {
    try {
        const mejoras = await obtenerDatos(ENDPOINTS.mejoras);
        const pdf = new jsPDF();
        pdf.text('Plan de Mejora Continua', 10, 10);

        mejoras.forEach((m, i) => {
            pdf.text(`${i + 1}. ${m.titulo} [${m.prioridad}]`, 10, 20 + i * 30);
            pdf.text(`Problema: ${m.problema}`, 10, 25 + i * 30);
            pdf.text(`Implementación: ${m.implementacion}`, 10, 30 + i * 30);
            pdf.text(`Estado: ${m.estado}`, 10, 35 + i * 30);
        });

        pdf.save('mejoras.pdf');
    } catch (error) {
        console.error('No se pudo exportar mejoras', error);
    }
}