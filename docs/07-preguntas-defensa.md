# 07 - Preguntas de defensa del proyecto

Prepárate para responder estas preguntas durante la exposicion.

1.  ¿Qué problema resuelve tu proyecto?  
Resuelve la falta de digitalización en ferias rurales, permitiendo registrar visitantes y mejoras de forma organizada y sin depender de papel.

2. ¿Para qué tipo de usuario fue pensado?  
Está dirigido a organizadores de ferias rurales, instituciones educativas y comunidades que necesitan registrar visitantes y mejoras de manera sencilla.

3. ¿Qué tecnologías utilizaste y por qué?  
Usé HTML, CSS y JavaScript para la estructura y lógica; Bootstrap para diseño responsivo; JSON Server para simular la base de datos; Chart.js para gráficos; y jsPDF para exportar informes.

4. ¿Por qué usaste JSON Server?  
Porque no tenía un backend real, pero necesitaba simular una API REST. JSON Server permitió realizar CRUD completo y validar la lógica del proyecto como si estuviera conectado a una base real.

5. ¿Cómo se guardan los datos?  
Los datos se almacenan en el archivo db.json de JSON Server, y se consultan mediante endpoints que simulan una API REST.

6. ¿Qué validaciones implementaste?  
Nombre con mínimo 2 palabras, teléfono de 10 dígitos y comentario con al menos 20 caracteres. Esto asegura calidad en la información.

7. ¿Qué evidencia demuestra que el formulario funciona?  
La captura en evidencias/pruebas/formulario-validaciones.png muestra cómo los datos inválidos son rechazados y los correctos se guardan.

8. ¿Qué evidencia demuestra que JSON Server está activo?  
La captura en evidencias/json-server/api-funcionando.png muestra el servidor corriendo en el puerto 3001 y respondiendo a las peticiones.

9. ¿Qué error o reto corregiste durante el proceso?  
El error con ?.value que impedía leer valores de formularios. Lo solucioné usando la alternativa clásica el ? el.value : "".

10. ¿Qué decisión técnica fue la más importante?  
Usar JSON Server, porque permitió demostrar que la aplicación funciona integralmente con datos simulados como si fuera una base real.

11. ¿Qué parte del proyecto mejorarías en una nueva versión?  
Implementaría autenticación de usuarios y migraría a una base de datos real como MySQL o MongoDB.

12. ¿Cómo harías el proyecto más accesible?  
Añadiendo etiquetas ARIA, mejor contraste de colores y soporte para lectores de pantalla.

13. ¿Cómo harías el proyecto más seguro?  
Con autenticación de usuarios, cifrado de contraseñas y control de roles para limitar el acceso.

14. ¿Qué aprendiste sobre validación y corrección?  
Aprendí que validar datos desde el inicio evita errores en reportes y que corregir pequeños detalles técnicos mejora la estabilidad del sistema.

15. ¿Qué aprendiste sobre exposición y argumentación técnica?  
Que no basta con mostrar que funciona: hay que explicar decisiones, evidencias y mejoras futuras para demostrar profesionalismo.

## Respuestas preparadas

Escribe respuestas breves para minimo cinco preguntas.


