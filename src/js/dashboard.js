import Chart from 'chart.js/auto';
import { ENDPOINTS } from './config.js';
import { obtenerDatos } from './api.js';

let graficoIntereses = null;
let graficoMejoras = null;
let graficoTemporal = null;

function contarPorInteres(visitantes) {
    return visitantes.reduce((acumulado, visitante) => {
        const clave = visitante.interes || 'Sin clasificar';
        acumulado[clave] = (acumulado[clave] || 0) + 1;
        return acumulado;
    }, {});
}

function renderIndicadores({ visitantes, mejoras, decisiones, checklist }) {
    const contenedor = document.getElementById('indicadoresDashboard');
    if (!contenedor) return;

    const mejorasAltas = mejoras.filter((m) => m.prioridad === 'Alta').length;
    const cumplidos = checklist.filter((c) => c.cumple).length;
    const porcentajeChecklist = checklist.length > 0 ? Math.round((cumplidos / checklist.length) * 100) : 0;

    const indicadores = [
        { titulo: 'Visitantes', valor: visitantes.length, icono: 'bi-people' },
        { titulo: 'Mejoras', valor: mejoras.length, icono: 'bi-arrow-up-right-circle' },
        { titulo: 'Prioridad alta', valor: mejorasAltas, icono: 'bi-exclamation-triangle' },
        { titulo: 'Decisiones', valor: decisiones.length, icono: 'bi-diagram-3' },
        { titulo: 'Checklist', valor: `${porcentajeChecklist}%`, icono: 'bi-list-check' }
    ];

    contenedor.innerHTML = indicadores
        .map((item) => `
      <div class="col-6">
        <div class="metric-card p-3 rounded-4">
          <i class="bi ${item.icono} fs-3 text-success"></i>
          <p class="mb-0 small text-muted">${item.titulo}</p>
          <strong class="fs-3">${item.valor}</strong>
        </div>
      </div>
    `)
        .join('');
}

function renderGraficoIntereses(visitantes) {
    const canvas = document.getElementById('graficoIntereses');
    if (!canvas) return;

    const conteo = contarPorInteres(visitantes);
    const labels = Object.keys(conteo);
    const data = Object.values(conteo);

    if (graficoIntereses) graficoIntereses.destroy();

    graficoIntereses = new Chart(canvas, {
        type: 'bar',
        data: {
            labels,
            datasets: [{ label: 'Visitantes por interés', data, borderWidth: 1 }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
        }
    });
}

function renderGraficoMejoras(mejoras) {
    const canvas = document.getElementById('graficoMejoras');
    if (!canvas) return;

    const conteo = mejoras.reduce((acc, m) => {
        acc[m.prioridad] = (acc[m.prioridad] || 0) + 1;
        return acc;
    }, {});

    if (graficoMejoras) graficoMejoras.destroy();

    graficoMejoras = new Chart(canvas, {
        type: 'pie',
        data: {
            labels: Object.keys(conteo),
            datasets: [{ data: Object.values(conteo) }]
        },
        options: { responsive: true }
    });
}

function renderGraficoTemporal(visitantes) {
    const canvas = document.getElementById('graficoTemporal');
    if (!canvas) return;

    const conteoPorMes = visitantes.reduce((acc, v) => {
        const fecha = new Date(v.creadoEn);
        const mes = fecha.toLocaleString('es-CO', { month: 'short' });
        acc[mes] = (acc[mes] || 0) + 1;
        return acc;
    }, {});

    if (graficoTemporal) graficoTemporal.destroy();

    graficoTemporal = new Chart(canvas, {
        type: 'line',
        data: {
            labels: Object.keys(conteoPorMes),
            datasets: [{ label: 'Visitantes por mes', data: Object.values(conteoPorMes), fill: false, borderColor: '#198754' }]
        },
        options: { responsive: true }
    });
}

export async function actualizarDashboard() {
    try {
        const [visitantes, mejoras, decisiones, checklist] = await Promise.all([
            obtenerDatos(ENDPOINTS.visitantes),
            obtenerDatos(ENDPOINTS.mejoras),
            obtenerDatos(ENDPOINTS.decisiones),
            obtenerDatos(ENDPOINTS.checklist)
        ]);
        renderIndicadores({ visitantes, mejoras, decisiones, checklist });
        renderGraficoIntereses(visitantes);
        renderGraficoMejoras(mejoras);
        renderGraficoTemporal(visitantes);
    } catch (error) {
        console.error('Error actualizando dashboard', error);
    }
}