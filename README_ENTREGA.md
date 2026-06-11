README de entrega del estudiante
1. Datos generales
Nombre del estudiante o equipo: Cristian David Ramírez Cuervo

Curso / grupo: Desarrollo Web – Grupo 16

Fecha: 11/06/2026

Nombre del proyecto: Plataforma de Registro de Visitantes con JSON Server

2. Descripción del proyecto
El proyecto es una aplicación web que permite registrar visitantes mediante un formulario validado, almacenar la información en un servidor simulado con JSON Server y mostrar los registros en tablas y dashboards interactivos.

3. Problema o necesidad que resuelve
Facilita la gestión de visitantes en eventos comunitarios o ferias, evitando el uso de registros manuales y permitiendo exportar la información en formatos digitales.

4. Tecnologías utilizadas
[x] HTML: estructura de la aplicación.

[x] CSS: estilos y diseño responsivo.

[x] JavaScript: lógica de validaciones y conexión con el servidor.

[x] Vite: entorno de desarrollo rápido.

[x] JSON Server: simulación de base de datos local.

[x] Bootstrap: componentes y diseño responsivo.

[x] SweetAlert2: alertas y confirmaciones visuales.

[x] Chart.js: gráficos en el dashboard.

[x] jsPDF/html2canvas: generación de informes en PDF.

5. Instrucciones de instalación

npm install
npm install json-server --save-dev

6. Instrucciones de ejecución

npm run dev
json-server --watch db.json --port 3001

7. Funcionalidades principales
Registro de visitantes con validaciones.

Visualización de registros en tabla.

Exportación de datos a PDF y Excel.

Dashboard con métricas gráficas.

Checklist interactivo para validar requisitos.

8. Incremento aplicado
Se agregó la funcionalidad de exportar registros a PDF usando jsPDF y html2canvas, permitiendo generar informes profesionales.

9. Pruebas realizadas

| Prueba | Resultado esperado | Evidencia |
| --- | --- | --- |
| Registro válido | Se guarda en db.json | evidencia-formulario-validaciones.png |
| Registro inválido | Se rechaza con alerta | evidencia-formulario-validaciones.png |
| Recarga de tabla | Muestra registros actualizados | evidencia-tabla-registros.png |
| Exportar PDF | Genera archivo con registros | evidencia-informe-final-pdf.png |
| Dashboard | Muestra métricas correctas | evidencia-dashboard.png |

10. Errores encontrados y correcciones

| Error | Archivo o módulo | Corrección aplicada | Evidencia |
| --- | --- | --- | --- |
| Duplicación de función | app.js | Eliminación de import repetido | evidencia-consola-sin-errores.png |
| Validación de teléfono | validaciones.js | Regla ajustada a 10 dígitos | evidencia-bug-correccion.png |

11. Decisiones técnicas importantes

| Decisión | Justificación | Beneficio |
| --- | --- | --- |
| Uso de JSON Server | Simular base sin backend real | Facilita pruebas rápidas |
| Uso de Bootstrap | Diseño responsivo | Mejor experiencia en móvil |
| Uso de jsPDF | Exportar informes | Entregas profesionales |

12. Mejora continua

| Mejora | Prioridad | Cómo se implementaría |
| --- | --- | --- |
| Autenticación de usuarios | Alta | Integrar JWT o Firebase |
| Filtros avanzados | Media | Añadir búsqueda por interés |
| Exportación a CSV | Baja | Implementar librería adicional |

13. Evidencias incluidas
[x] Proyecto funcionando

[x] Consola sin errores críticos

[x] JSON Server activo

[x] Formulario probado

[x] Vista responsive

[x] Incremento final

[x] Informe final PDF

[x] Exposición preparada

14. Reflexión final
Aprendí a integrar múltiples tecnologías modernas en un solo proyecto, a documentar de manera profesional y a justificar decisiones técnicas. Además, comprendí la importancia de las pruebas y evidencias para demostrar el funcionamiento real de una aplicación.
