# ECOBOT - Asistente Ambiental

## Descripción

ECOBOT es un prototipo de asistente ambiental desarrollado para brindar información y orientación sobre el cuidado del medio ambiente. Su propósito es ayudar a las personas a aprender sobre temas ambientales y fomentar hábitos responsables mediante una plataforma interactiva.

## Objetivo

Promover la educación ambiental a través de una herramienta digital que facilite el acceso a información sobre el cuidado de los recursos naturales, la clasificación de residuos y las acciones que contribuyen a proteger el planeta.

## Funcionalidades

- Chat ambiental: permite realizar preguntas sobre temas relacionados con el medio ambiente.
- Clasificación de residuos: brinda orientación sobre la separación adecuada de los residuos.
- Retos ecológicos: propone actividades sencillas para fomentar hábitos responsables.
- Mi impacto: permite visualizar el progreso de los retos realizados.
- IA responsable: presenta información sobre privacidad, transparencia, sesgos y limitaciones del sistema.
- Configuración: permite modificar algunas opciones de la aplicación.


## Evidencias del proyecto

Las evidencias del funcionamiento de ECOBOT se encuentran en la carpeta `evidencias/` dentro del repositorio.

Esta carpeta contiene capturas de pantalla que permiten comprobar las funcionalidades implementadas y los requisitos de la entrega.

### Evidencias incluidas

- `01-inicio.png`: pantalla principal de ECOBOT.
- `02-chat-cargando.png`: estado de carga del chat.
- `03-chat-respuesta.png`: ejemplo de respuesta con fuentes de información.
- `04-chat-error.png`: estado de error del chat.
- `05-aviso-limitaciones.png`: aviso sobre las limitaciones del sistema.
- `06-orientacion-humana.png`: enlace de orientación oficial al Ministerio de Ambiente.
- `07-prueba-equipo.png`: evidencia de la prueba realizada con otro equipo.
Las capturas documentan el funcionamiento y la experiencia de uso del prototipo.

## Tecnologías utilizadas

- HTML5: estructura del sitio web.
- CSS3: diseño y estilos visuales.
- JavaScript: funcionalidades e interactividad.
- LocalStorage: almacenamiento de información en el navegador.

## Estructura del proyecto
ECOBOT/
│
├── index.html
│
├── css/
│   └── style.css
|
|
├── evidencias/
│   ├── 01-inicio.png
    ├── 02-chat-cargando.png
    ├── 03-chat-respuesta.png
    ├── 04-chat-respuesta.png
    ├── 05-chat-error.png
    ├── 06-aviso-limitaciones.png
    └── 07-orientacion-humana.png
|
├── js/
│   └── app.js
│
└── README.md

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Ejecutar el archivo `index.html` en un navegador web.
4. Navegar por las diferentes secciones de ECOBOT.

También se puede utilizar Visual Studio Code con la extensión Live Server.

## Inteligencia artificial responsable

ECOBOT es una demostración educativa que utiliza respuestas programadas en JavaScript.
Actualmente no está conectado a APIs, bases de datos ni servicios de inteligencia artificial externos.

El proyecto tiene en cuenta los siguientes principios:

- Privacidad: recomienda no compartir información personal.
- Transparencia: informa cómo funciona el sistema.
- Limitaciones: reconoce que sus respuestas pueden contener errores.
- Verificación: recomienda consultar fuentes oficiales antes de tomar decisiones.

## Fuentes de información

El proyecto toma como referencia información de las siguientes entidades:

- Ministerio de Ambiente y Desarrollo Sostenible de Colombia.
- IDEAM.
- Área Metropolitana del Valle de Aburrá.
- EPM.
- Naciones Unidas.

## Estado del proyecto

ECOBOT es un prototipo educativo desarrollado con HTML, CSS y JavaScript. 
Su objetivo es demostrar una plataforma interactiva de orientación ambiental y la aplicación de principios de inteligencia artificial responsable.

## Autor
Proyecto desarrollado como parte del proceso de formación en programación e inteligencia artificial.


## Pruebas y mejoras realizadas

Se realizo una prueba de ECOBOT con otro equipo para conocer su opinion y comprobar si la pagina era facil de utilizar.

Durante la prueba, los participantes pudieron ingresar a la pagina, realizar preguntas en el chat, revisar las respuestas y sus fuentes de informacion, probar la clasificacion de residuos y explorar las demas secciones.

### Comentarios recibidos

El equipo compartio sus opiniones sobre el diseño, la navegacion y el funcionamiento de ECOBOT. Sus observaciones permitieron identificar aspectos que podian mejorar para ofrecer una experiencia mas clara y sencilla.

### Mejoras realizadas

Despues de revisar los comentarios y probar el funcionamiento de la aplicacion, se trabajaron los siguientes aspectos:

- Se agrego un aviso visible para explicar que ECOBOT utiliza respuestas programadas y no consulta informacion en tiempo real.
- Se incorporo una opcion para consultar el sitio oficial del Ministerio de Ambiente cuando el usuario necesita orientacion.
- Se agrego un manejo de errores para informar al usuario cuando no se puede procesar una pregunta.
- Se organizaron las evidencias del proyecto en una carpeta para facilitar su revision.

### Conclusion

La prueba permitio revisar el proyecto desde el punto de vista de otros usuarios y reconocer la importancia de crear una aplicacion facil de entender y utilizar. Tambien permitio trabajar en mejoras relacionadas con la informacion, la orientacion al usuario y la transparencia sobre las limitaciones de ECOBOT.

## Ver proyecto

[Ingresar a ECOBOT](https://sergioa33.github.io/IA_chatbot/)

## Repositorio

[Ver codigo fuente en GitHub](https://github.com/sergioA33/IA_chatbot)


## Evidencias de IA responsable

En la carpeta `evidencias` se encuentran `evidencias#2` las pruebas realizadas para comprobar el funcionamiento de las decisiones de IA responsable implementadas en ECOBOT.

Las evidencias incluyen:

1. **Proteccion de datos privados:** ECOBOT detecta información personal y evita mostrarla en el chat.
2. **Prevencion de sesgos:** ECOBOT identifica preguntas que generalizan sobre grupos de personas y responde de manera neutral.
3. **Recomendaciones de alto impacto:** ECOBOT evita dar recomendaciones definitivas sobre temas delicados y orienta al usuario a buscar ayuda profesional.

Las capturas de pantalla de estas pruebas se encuentran en la carpeta `evidencias` de este repositorio.
