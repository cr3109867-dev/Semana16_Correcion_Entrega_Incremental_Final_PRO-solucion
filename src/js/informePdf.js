import { ENDPOINTS } from './config.js';
import { obtenerDatos } from './api.js';
import { escaparHtml } from './utils.js';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export async function actualizarResumenInforme() {
    const contenedor = document.getElementById('resumenInforme');
    if (!contenedor) return;

    try {
        const [visitantes, mejoras, decisiones, checklist] = await Promise.all([
            obtenerDatos(ENDPOINTS.visitantes),
            obtenerDatos(ENDPOINTS.mejoras),
            obtenerDatos(ENDPOINTS.decisiones),
            obtenerDatos(ENDPOINTS.checklist)
        ]);

        const cumplidos = checklist.filter((c) => c.cumple).length;
        const porcentajeChecklist = checklist.length > 0 ? Math.round((cumplidos / checklist.length) * 100) : 0;

        contenedor.innerHTML = `
      <h3 class="h5 fw-bold mb-3">Resumen del Informe</h3>
      <ul class="list-group">
        <li class="list-group-item">Total visitantes: ${visitantes.length}</li>
        <li class="list-group-item">Total mejoras: ${mejoras.length}</li>
        <li class="list-group-item">Decisiones técnicas: ${decisiones.length}</li>
        <li class="list-group-item">Checklist cumplido: ${porcentajeChecklist}%</li>
      </ul>
    `;
    } catch (error) {
        console.error('Error actualizando resumen informe', error);
        contenedor.innerHTML = '<p class="text-danger">No se pudo generar el resumen del informe.</p>';
    }
}

export function inicializarGeneradorPdf() {
    const boton = document.getElementById('btnGenerarPdf');
    if (!boton) return;

    boton.addEventListener('click', async() => {
        try {
            const doc = new jsPDF();

            // Logo en encabezado
            const logo = document.getElementById('logoProyecto');
            if (logo) {
                const canvasLogo = await html2canvas(logo);
                const imgData = canvasLogo.toDataURL('image/png');
                doc.addImage(imgData, 'PNG', 10, 10, 30, 30);
            }

            doc.setFontSize(16);
            doc.text('Informe Final del Proyecto', 50, 20);

            const resumen = document.getElementById('resumenInforme');
            if (resumen) {
                const canvas = await html2canvas(resumen);
                const imgData = canvas.toDataURL('image/png');
                doc.addImage(imgData, 'PNG', 10, 50, 180, 100);
            }

            // Numeración de páginas
            const totalPages = doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
                doc.setPage(i);
                doc.setFontSize(10);
                doc.text(`Página ${i} de ${totalPages}`, 180, 290);
            }

            doc.save('informe-final.pdf');
        } catch (error) {
            console.error(error);
            alert('No se pudo generar el PDF. Revisa la consola.');
        }
    });
}