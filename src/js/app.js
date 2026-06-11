import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { inicializarFormularioVisitantes, cargarVisitantes } from './visitantes.js';
import { inicializarMejoras, cargarMejoras } from './mejoras.js';
import { inicializarEntregaFinal } from './entregaFinal.js';
import { inicializarDecisiones } from './decisiones.js';
import { actualizarDashboard } from './dashboard.js';
import { cargarPreguntasDefensa } from './exposicion.js';
import { actualizarResumenInforme, inicializarGeneradorPdf } from './informePdf.js';

async function iniciarAplicacion() {
    // Inicializaciones
    inicializarFormularioVisitantes();
    inicializarMejoras();
    inicializarGeneradorPdf();
    inicializarEntregaFinal();
    inicializarDecisiones();

    // Cargas asincrónicas
    await cargarVisitantes();
    await cargarMejoras();
    await cargarPreguntasDefensa();
    await actualizarDashboard();
    await actualizarResumenInforme();

    console.info('Proyecto Semana 16 listo. Revisa TODO ESTUDIANTE en el código y completa documentos en /docs.');
}

iniciarAplicacion().catch((error) => {
    console.error('Error iniciando la aplicación:', error);
});