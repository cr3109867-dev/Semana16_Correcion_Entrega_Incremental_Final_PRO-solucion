05 - Informe del incremento aplicado
Nombre del incremento
Módulo de Entrega Final con exportación de informe PDF

Problema o necesidad que mejora
El proyecto necesitaba consolidar toda la información (visitantes, mejoras y estado final) en un informe profesional que pudiera ser exportado y presentado. Antes, los datos estaban dispersos y no había un documento único que resumiera el avance.

Descripción del incremento
Se implementó un módulo que:

Permite registrar versión, estado, responsable y observaciones del proyecto.

Muestra un resumen en pantalla con los datos consolidados.

Exporta un informe completo en PDF que incluye visitantes, mejoras y estado final.

Actualiza el dashboard y el resumen automáticamente al guardar cambios.

## Archivos modificados

| Archivo | Cambio realizado | Por qué fue necesario |
| --- | --- | --- |
| ``entregaFinal.js`` | Se agregó formulario de estado final, funciones de carga y exportación PDF. | Para consolidar la información y generar un informe profesional. |
| ``dashboard.js`` | Se actualizó para incluir métricas del estado final. | Mostrar datos en tiempo real en el panel. |
| ``informePdf.js`` | Se añadió lógica para exportar informe completo con jsPDF. | Generar reportes integrados en PDF. |
| ``index.html`` | Se incluyó sección de entrega final y botones de exportación. | Dar acceso visual y funcional al usuario. |

| Prueba | Resultado esperado | Resultado obtenido | Evidencia |
| --- | --- | --- | --- |
| Registrar estado final | Guardar versión, estado y responsable en ``db.json``. | Correcto, datos almacenados. | ``evidencias/db-json/estado-final.png`` |
| Mostrar resumen | Visualizar datos en tarjeta resumen. | Correcto, se muestra información actualizada. | ``evidencias/ui/resumen-entrega.png`` |
| Exportar informe PDF | Generar archivo con visitantes, mejoras y estado final. | Correcto, archivo ``informeFinal.pdf`` creado. | ``evidencias/pdf/informe-final.png`` |
| Dashboard actualizado | Mostrar métricas en tiempo real. | Correcto, gráficos reflejan cambios. | ``evidencias/dashboard/dashboard-final.png`` |


Decisión técnica relacionada
La decisión técnica fue usar jsPDF para exportar el informe final.
Se eligió porque permite generar documentos PDF directamente desde el navegador, sin necesidad de servidores externos, asegurando portabilidad y profesionalismo en la entrega.

Resultado final
El incremento funciona porque:

Los datos del estado final se guardan correctamente en db.json.

El resumen se actualiza en pantalla después de cada cambio.

El informe PDF se genera con toda la información consolidada.

Las pruebas muestran que el dashboard refleja los datos en tiempo real.

Este avance demuestra un incremento real y profesional, más allá de cambios estéticos, aportando valor tangible al proyecto.