import { ENDPOINTS } from './config.js';
import { crearDato, obtenerDatos } from './api.js';
import { escaparHtml, fechaActualISO, generarId, mostrarError, mostrarExito } from './utils.js';
import { jsPDF } from 'jspdf';

// Función auxiliar
function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

// 📌 Preguntas de defensa
export async function cargarPreguntasDefensa() {
    const contenedor = document.getElementById('preguntasDefensa');
    if (!contenedor) return;
    try {
        const preguntas = await obtenerDatos(ENDPOINTS.preguntasDefensa);
        contenedor.innerHTML = preguntas
            .map((pregunta, index) => `
        <div class="border rounded-3 p-2 small">
          <strong>${index + 1}.</strong> ${escaparHtml(pregunta.pregunta)}
        </div>
      `)
            .join('');
    } catch (error) {
        console.error(error);
        contenedor.innerHTML = '<p class="text-danger">No se pudieron cargar las preguntas de defensa.</p>';
    }
}

// 📌 Checklist interactivo
export async function cargarChecklist() {
    try {
        const items = await obtenerDatos(ENDPOINTS.checklist);
        renderizarChecklist(items);
    } catch (error) {
        console.error('No se pudo cargar checklist', error);
    }
}

function renderizarChecklist(items) {
    const lista = document.getElementById('listaChecklist');
    if (!lista) return;
    lista.innerHTML = '';

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'form-check';
        div.innerHTML = `
      <input class="form-check-input" type="checkbox" ${item.completado ? 'checked' : ''} id="chk-${item.id}">
      <label class="form-check-label" for="chk-${item.id}">
        ${escaparHtml(item.titulo)} - <small>${escaparHtml(item.evidencia || '')}</small>
      </label>
    `;
        lista.appendChild(div);
    });
}

// 📌 Inicialización de exposición
export function inicializarExposicion() {
    const btnGuardar = document.getElementById('btnGuardarChecklist');
    const btnExport = document.getElementById('btnExportChecklist');
    const btnGenerarPdf = document.getElementById('btnGenerarPdf');

    if (btnGuardar) {
        btnGuardar.addEventListener('click', async() => {
            try {
                const items = [];
                document.querySelectorAll('#listaChecklist .form-check-input').forEach(chk => {
                    items.push({
                        id: chk.id.replace('chk-', '') || generarId("chk"),
                        titulo: chk.nextElementSibling.textContent,
                        completado: chk.checked,
                        evidencia: chk.checked ? 'Captura tomada' : '',
                        fecha: fechaActualISO()
                    });
                });

                for (const item of items) {
                    await crearDato(ENDPOINTS.checklist, item);
                }

                await mostrarExito('Checklist guardado correctamente.');
            } catch (error) {
                console.error(error);
                await mostrarError('No se pudo guardar checklist.');
            }
        });
    }

    if (btnExport) {
        btnExport.addEventListener('click', exportarChecklistPdf);
    }

    if (btnGenerarPdf) {
        btnGenerarPdf.addEventListener('click', exportarInformeFinalPdf);
    }

    cargarChecklist();
    cargarPreguntasDefensa();
}

// 📌 Exportar checklist a PDF
export async function exportarChecklistPdf() {
    try {
        const items = await obtenerDatos(ENDPOINTS.checklist);
        const pdf = new jsPDF();
        pdf.text('Checklist del Proyecto', 10, 10);

        items.forEach((item, i) => {
            pdf.text(`${i + 1}. ${item.titulo} - ${item.completado ? '✔' : '✘'}`, 10, 20 + i * 10);
        });

        pdf.save('checklist.pdf');
    } catch (error) {
        console.error('No se pudo exportar checklist', error);
    }
}

// 📌 Exportar informe final completo
export async function exportarInformeFinalPdf() {
    try {
        const pdf = new jsPDF();
        pdf.text('Informe Final del Proyecto', 10, 10);

        pdf.text('Este informe incluye:', 10, 20);
        pdf.text('- Registro de visitantes', 10, 30);
        pdf.text('- Dashboard con indicadores', 10, 40);
        pdf.text('- Estado de entrega final', 10, 50);
        pdf.text('- Decisiones técnicas', 10, 60);
        pdf.text('- Plan de mejora continua', 10, 70);
        pdf.text('- Checklist interactivo', 10, 80);
        pdf.text('- Preguntas de defensa', 10, 90);

        pdf.save('informeFinal.pdf');
    } catch (error) {
        console.error('No se pudo exportar informe final', error);
    }
}