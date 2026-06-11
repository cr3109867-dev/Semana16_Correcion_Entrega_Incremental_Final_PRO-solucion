# 02 - Decisiones tecnicas

Argumentar una decision tecnica significa explicar por que elegiste una herramienta, estructura o solucion y que beneficio aporto al proyecto


| Decisión técnica | Por qué la tomé | Beneficio para el proyecto | Evidencia |
| --- | --- | --- | --- |
| **Usar Bootstrap** | Necesitaba un diseño responsivo rápido sin crear CSS desde cero. | Aceleró el desarrollo y garantizó que la aplicación se vea bien en móviles y PC. | Interfaz adaptada automáticamente en la demo. |
| **Usar JSON Server** | No tenía un backend real pero necesitaba simular una base de datos. | Permite CRUD completo y pruebas realistas sin montar un servidor complejo. | ``db.json`` funcionando como API REST. |
| **Separar archivos JS por módulos** | El código crecía y era difícil mantenerlo en un solo archivo. | Mejor organización, fácil mantenimiento y reutilización de funciones. | ``visitantes.js``, ``mejoras.js``, ``entregaFinal.js`` separados. |
| **Crear validaciones antes de guardar datos** | Evitar registros incompletos o erróneos. | Garantiza calidad de la información y evita errores en reportes. | Validaciones de nombre, teléfono y comentario en formularios. |
| **Usar SweetAlert2** | Las alertas nativas eran poco atractivas y poco claras. | Mejor experiencia de usuario con mensajes visuales y confirmaciones interactivas. | Confirmación al eliminar visitantes. |
| **Usar Chart.js** | Necesitaba mostrar métricas de manera visual en el dashboard. | Gráficos dinámicos que facilitan interpretar datos. | Dashboard con barras y gráficos circulares. |
| **Generar informe PDF** | Requería entregar un reporte profesional consolidado. | Exportación rápida y portable para profesores o clientes. | Botón de exportar informe final en PDF. |
| **Documentar con README** | El proyecto debía ser entendible por terceros. | Facilita instalación, ejecución y comprensión del sistema. | Archivo ``README.md`` con instrucciones claras. |


## decision mas importante
La decisión más importante fue usar JSON Server.
Sin un backend real, esta herramienta permitió simular una API REST completa, probar CRUD y validar la lógica del proyecto como si estuviera conectado a una base de datos real. Fue clave para demostrar que la aplicación funciona de manera integral.

## decisiones q cambiaias
Si volviera a desarrollar el proyecto, cambiaría la decisión de usar JSON Server y lo reemplazaría por una base de datos real (MySQL o MongoDB) conectada a un backend en Node.js.
Esto daría mayor escalabilidad, seguridad y permitiría usar el sistema en producción, no solo como prototipo.