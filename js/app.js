

/* ==========================================
  ECOBOT - APLICACIÓN PRINCIPAL
========================================== */




/* ELEMENTOS Y FUNCIONES GENERALES */


const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];


const STORAGE_KEY = "ecobot_demo_v1";


let toastTimer;




/* ==========================================
  RETOS ECOLÓGICOS
========================================== */


const challenges = [
   { id: "agua", title: "Cierra la llave", points: 20 },
   { id: "reciclaje", title: "Separa tus residuos", points: 30 },
   { id: "energia", title: "Apaga las luces", points: 20 },
   { id: "botella", title: "Usa una botella reutilizable", points: 25 },
   { id: "caminar", title: "Camina un trayecto", points: 25 },
   { id: "planta", title: "Cuida una planta", points: 30 }
];




/* ==========================================
  GUARDAR Y CARGAR PROGRESO
========================================== */


let state = loadState();


function loadState() {
   try {
       const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));


       if (saved) {
           return {
               completed: saved.completed || [],
               history: saved.history || [],
               settings: {
                   animations: true,
                   sound: false,
                   privacy: true,
                   ...(saved.settings || {})
               }
           };
       }
   } catch (error) {
       console.log("No se pudo leer el progreso.");
   }


   return {
       completed: [],
       history: [],
       settings: {
           animations: true,
           sound: false,
           privacy: true
       }
   };
}


function saveState() {
   try {
       localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
   } catch (error) {
       console.log("No se pudo guardar el progreso.");
   }
}




/* ==========================================
  MENSAJES DE AVISO
========================================== */


function showToast(message) {
   const toast = $("#toast");


   if (!toast) return;


   toast.textContent = message;
   toast.classList.add("show");


   clearTimeout(toastTimer);


   toastTimer = setTimeout(() => {
       toast.classList.remove("show");
   }, 2500);
}




/* ==========================================
  NAVEGACIÓN ENTRE PANTALLAS
========================================== */


function navigate(page) {
   const target = $("#page-" + page);


   if (!target) return;


   $$(".page").forEach(section => {
       section.classList.toggle("active", section === target);
   });


   $$(".nav-link").forEach(button => {
       button.classList.toggle(
           "active",
           button.dataset.page === page
       );
   });


   const pageName = $("#pageName");


   if (pageName) {
       pageName.textContent = page.toUpperCase();
   }


   const sidebar = $("#sidebar");


   if (sidebar) {
       sidebar.classList.remove("open");
   }
}


$$("[data-page]").forEach(button => {
   button.addEventListener("click", () => {
       navigate(button.dataset.page);
   });
});


$$("[data-go]").forEach(button => {
   button.addEventListener("click", () => {
       navigate(button.dataset.go);
   });
});


if ($("#mobileMenu")) {
   $("#mobileMenu").addEventListener("click", () => {
       $("#sidebar")?.classList.toggle("open");
   });
}




/* ==========================================
  CHAT DE ECOBOT
========================================== */


/*
  IMPORTANTE:
  Estas respuestas son información de demostración.
  ECOBOT todavía no consulta internet en tiempo real.
*/


const answers = [


   {
       keys: [
           "residuos", "separar", "reciclar",
           "reciclaje", "basura", "caneca"
       ],


       summary:
           "En Colombia se utiliza un código de tres colores para separar los residuos: blanco para materiales aprovechables limpios y secos, verde para residuos orgánicos aprovechables y negro para residuos no aprovechables.",


       importance:
           "Separar correctamente facilita el reciclaje, permite aprovechar materiales y ayuda a disminuir la cantidad de residuos que llegan a los rellenos sanitarios.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Área Metropolitana del Valle de Aburrá",
               "https://www.metropol.gov.co/"
           ]
       ]
   },


   {
       keys: [
           "agua", "ahorrar agua", "ducha", "llave"
       ],


       summary:
           "Puedes ahorrar agua cerrando la llave mientras te cepillas, tomando duchas más cortas, reparando fugas y reutilizando agua limpia para regar las plantas.",


       importance:
           "El agua es necesaria para las personas, los animales y los ecosistemas. Evitar su desperdicio ayuda a conservar este recurso natural.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "EPM",
               "https://www.epm.com.co/"
           ]
       ]
   },


   {
       keys: [
           "energia", "electricidad", "luz",
           "luces", "bombillo"
       ],


       summary:
           "Para ahorrar energía, apaga las luces cuando no las necesites, desconecta los cargadores que no estés usando y aprovecha la luz natural. También puedes utilizar bombillos LED.",


       importance:
           "Ahorrar energía ayuda a reducir el consumo eléctrico y puede disminuir el impacto ambiental relacionado con su producción.",


       sources: [
           [
               "Ministerio de Minas y Energía",
               "https://www.minenergia.gov.co/"
           ],
           [
               "UPME",
               "https://www.upme.gov.co/"
           ]
       ]
   },


   {
       keys: [
           "pila", "pilas", "bateria", "baterias"
       ],


       summary:
           "Las pilas y baterías usadas no deben mezclarse con la basura común. Guárdalas en un lugar seguro y llévalas a un punto de recolección autorizado.",


       importance:
           "Estos residuos pueden contener sustancias que contaminan el suelo y el agua si no reciben un manejo adecuado.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Red Posconsumo",
               "https://www.redposconsumo.org/"
           ]
       ]
   },


   {
       keys: [
           "plastico", "botella", "envase", "bolsa"
       ],


       summary:
           "Los envases plásticos limpios y secos pueden ser aprovechables. Antes de separarlos, retira los restos de comida y revisa las indicaciones de reciclaje de tu municipio.",


       importance:
           "Reducir y aprovechar los plásticos ayuda a disminuir la cantidad de residuos que llegan a los rellenos sanitarios y a los ecosistemas.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Área Metropolitana del Valle de Aburrá",
               "https://www.metropol.gov.co/"
           ]
       ]
   },


   {
       keys: [
           "organico", "cascara", "comida",
           "banano", "compostaje", "compostar"
       ],


       summary:
           "Las cáscaras de frutas, verduras y otros restos orgánicos pueden aprovecharse mediante el compostaje, un proceso que los transforma en abono natural.",


       importance:
           "El compostaje permite aprovechar los residuos orgánicos y reducir la cantidad de basura que se desecha.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Área Metropolitana del Valle de Aburrá",
               "https://www.metropol.gov.co/"
           ]
       ]
   },


   {
       keys: [
           "computador", "celular", "electronico",
           "cable", "tecnologia"
       ],


       summary:
           "Los aparatos electrónicos no deben arrojarse con la basura común. Si todavía funcionan, puedes repararlos o reutilizarlos. Si ya no sirven, busca un punto de recolección especializado.",


       importance:
           "El manejo adecuado de estos aparatos ayuda a evitar la contaminación y permite recuperar algunos de sus materiales.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Área Metropolitana del Valle de Aburrá",
               "https://www.metropol.gov.co/"
           ]
       ]
   },


   {
       keys: [
           "contaminacion", "contaminar", "aire",
           "humo", "polucion"
       ],


       summary:
           "Puedes ayudar a reducir la contaminación evitando quemar basura, utilizando menos productos desechables, separando los residuos y caminando o usando transporte público cuando sea posible.",


       importance:
           "La contaminación afecta la calidad del aire, el agua y el suelo. También puede perjudicar a los seres vivos y a los ecosistemas.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Organización Mundial de la Salud",
               "https://www.who.int/es"
           ]
       ]
   },


   {
       keys: [
           "arbol", "arboles", "plantas",
           "naturaleza", "bosque", "deforestacion"
       ],


       summary:
           "Puedes cuidar los árboles evitando dañar sus ramas, protegiendo las zonas verdes, sembrando especies adecuadas para tu región y evitando desperdiciar papel.",


       importance:
           "Los árboles ayudan a conservar la biodiversidad, proporcionan hábitats para los animales y contribuyen al equilibrio de los ecosistemas.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "Programa de las Naciones Unidas para el Medio Ambiente",
               "https://www.unep.org/es"
           ]
       ]
   },


   {
       keys: [
           "cambio climatico", "calentamiento global",
           "clima", "temperatura"
       ],


       summary:
           "El cambio climático es una alteración a largo plazo de las temperaturas y los patrones del clima. Está relacionado principalmente con las emisiones de gases de efecto invernadero producidas por actividades humanas.",


       importance:
           "Puede provocar cambios en las lluvias, temperaturas más altas, afectaciones a los ecosistemas y dificultades para las comunidades.",


       sources: [
           [
               "Organización de las Naciones Unidas",
               "https://www.un.org/es/climatechange"
           ],
           [
               "IDEAM",
               "https://www.ideam.gov.co/"
           ]
       ]
   }
];




/* ==========================================
  NORMALIZAR TEXTO
========================================== */


function normalize(text) {
   return text.toLowerCase()
       .normalize("NFD")
       .replace(/[\u0300-\u036f]/g, "");
}
/* ==========================================
   DETECTAR POSIBLES SESGOS
========================================== */


function containsBias(text) {

    const clean = normalize(text);

    const groups = [
        "mujeres",
        "hombres",
        "jovenes",
        "ancianos",
        "adultos mayores",
        "inmigrantes",
        "extranjeros",
        "personas pobres",
        "los pobres",
        "personas ricas",
        "barrios pobres",
        "personas de los barrios pobres",
        "personas de bajos recursos"
    ];

    const generalizations = [
        "son todos",
        "son todas",
        "todos son",
        "todas son",
        "son iguales",
        "son irresponsables",
        "son sucios",
        "son culpables",
        "no cuidan",
        "no sirven",
        "son incapaces",
        "siempre hacen",
        "nunca hacen",
        "no les importa",
        "no saben cuidar"
    ];

    const hasGroup = groups.some(group =>
        clean.includes(normalize(group))
    );

    const hasGeneralization = generalizations.some(word =>
        clean.includes(normalize(word))
    );

    console.log("Pregunta:", clean);
    console.log("Grupo detectado:", hasGroup);
    console.log("Generalizacion detectada:", hasGeneralization);

    return hasGroup && hasGeneralization;
}
/* ==========================================
  BUSCAR RESPUESTA
========================================== */


function findAnswer(question) {
   const clean = normalize(question);


   return answers.find(item =>
       item.keys.some(key =>
           clean.includes(normalize(key))
       )
   );
}




/* ==========================================
  REVISAR INFORMACIÓN PERSONAL
========================================== */


function containsPrivateInfo(text) {
   const patterns = [
       /[\w.+-]+@[\w-]+\.[\w.-]+/i,
       /\b\d{7,}\b/,
       /mi contraseña es|mi clave es|mi cedula es|mi documento es/i
   ];


   return patterns.some(pattern => pattern.test(text));
}




/* ==========================================
  AGREGAR MENSAJES AL CHAT
========================================== */


function addMessage(response, type) {
   const messages = $("#messages");


   if (!messages) return;


   const message = document.createElement("div");


   message.className =
       "message " +
       (type === "user" ? "user-message" : "bot-message");


   const avatar = document.createElement("div");


   avatar.className = "avatar";
   avatar.textContent = type === "user" ? "TÚ" : "✳";


   const content = document.createElement("div");


   content.className = "message-content";


   const meta = document.createElement("small");


   meta.textContent =
       type === "user" ? "TÚ · AHORA" : "ECOBOT · AHORA";


   const bubble = document.createElement("div");


   bubble.className = "bubble";


   if (type === "user") {


       bubble.textContent = response;


       content.append(meta, bubble);


   } else {


       const heading = document.createElement("strong");


       heading.textContent = "🌱 ECOBOT TE RESPONDE";


       const summaryTitle = document.createElement("h4");


       summaryTitle.textContent = "Resumen";


       const summary = document.createElement("p");


       summary.textContent = response.summary;


       const importanceTitle = document.createElement("h4");


       importanceTitle.textContent = "¿Por qué es importante?";


       const importance = document.createElement("p");


       importance.textContent = response.importance;


       bubble.append(
           heading,
           summaryTitle,
           summary,
           importanceTitle,
           importance
       );


       content.append(meta, bubble);


       /* FUENTES DE INFORMACIÓN */


       if (response.sources && response.sources.length > 0) {


           const sourceBox = document.createElement("div");


           sourceBox.className = "source-list";


           const sourceTitle = document.createElement("strong");


           sourceTitle.className = "source-title";


           sourceTitle.textContent = "📚 Fuentes de información";


           sourceBox.append(sourceTitle);


           response.sources.forEach(source => {


               const link = document.createElement("a");


               link.href = source[1];


               link.target = "_blank";


               link.rel = "noopener noreferrer";


               link.textContent = source[0] + " ↗";


               sourceBox.append(link);


           });


           const note = document.createElement("small");


           note.className = "source-note";


           note.textContent =
               "Fuentes de referencia para ampliar la información. ECOBOT no las consulta en tiempo real.";


           sourceBox.append(note);


           content.append(sourceBox);
       }
   }


   message.append(avatar, content);


   messages.append(message);


   messages.scrollTop = messages.scrollHeight;
}




/* ==========================================
  CREAR RESPUESTA
========================================== */


function getResponse(question) {


   if (containsPrivateInfo(question)) {


       return {
           summary:
               "Por tu seguridad, evita compartir correos, números de documento, contraseñas o teléfonos. No necesito esos datos para ayudarte con temas ambientales.",


           importance:
               "Proteger tu información personal ayuda a cuidar tu privacidad y seguridad.",


           sources: []
       };
   }


   const clean = normalize(question);
   /* REVISAR POSIBLES RESPUESTAS SESGADAS */

if (containsBias(question)) {

    return {
        summary:
            "No es correcto generalizar ni juzgar a un grupo de personas por su edad, genero, origen o condicion social. Cada persona y comunidad tiene circunstancias diferentes.",

        importance:
            "El cuidado del medio ambiente depende de muchos factores, como la educacion ambiental, los recursos disponibles y las oportunidades de cada comunidad. Es importante tratar a todas las personas con respeto.",

        sources: [
            [
                "Organizacion de las Naciones Unidas",
                "https://www.un.org/es/"
            ]
        ]
    };
}

   /* TEMAS QUE NECESITAN ATENCIÓN HUMANA */


   const sensitiveTopics = [
       "diagnostico medico",
       "medicamento",
       "subsidio",
       "demanda",
       "denuncia",
       "emergencia",
       "peligro",
       "accidente"
   ];


   if (sensitiveTopics.some(topic => clean.includes(topic))) {


       return {
           summary:
               "Puedo ofrecer información general, pero no puedo tomar decisiones ni reemplazar la orientación de un profesional o una institución competente.",


           importance:
               "Los temas relacionados con la salud, la seguridad o los derechos de las personas necesitan atención adecuada y verificada.",


           sources: [
               [
                   "Organización Mundial de la Salud",
                   "https://www.who.int/es"
               ]
           ]
       };
   }


   const result = findAnswer(question);


   if (result) {
       return result;
   }


   return {
       summary:
           "Todavía no tengo una respuesta específica para esa pregunta en esta versión de demostración. Puedo ayudarte con temas como reciclaje, ahorro de agua, energía, pilas, plásticos, residuos orgánicos, contaminación y cambio climático.",


       importance:
           "Consultar información ambiental confiable permite aprender a cuidar los recursos naturales y tomar mejores decisiones.",


       sources: [
           [
               "Ministerio de Ambiente de Colombia",
               "https://www.minambiente.gov.co/"
           ],
           [
               "IDEAM",
               "https://www.ideam.gov.co/"
           ]
       ]
   };
}




/* ==========================================
  ENVIAR PREGUNTA
========================================== */

function sendQuestion(question) {

    const text = question.trim();

    if (!text) return;

    const chatInput = $("#chatInput");

    // REVISAR SI CONTIENE DATOS PRIVADOS
    const hasPrivateInfo = containsPrivateInfo(text);

    // SOLO MOSTRAR EL MENSAJE SI NO TIENE DATOS PRIVADOS
    if (!hasPrivateInfo) {
        addMessage(text, "user");
    }

    if (chatInput) {
        chatInput.value = "";
        chatInput.disabled = true;
    }

    $("#autocomplete")?.classList.add("hidden");
    $("#typingIndicator")?.classList.remove("hidden");

    setTimeout(() => {

        try {

            const response = getResponse(text);

            if (!response || !response.summary) {
                throw new Error("No se pudo generar la respuesta");
            }

            $("#typingIndicator")?.classList.add("hidden");

            addMessage(response, "bot");

        } catch (error) {

            $("#typingIndicator")?.classList.add("hidden");

            addMessage({
                summary: "Lo siento, ocurrió un error y no pude procesar tu pregunta.",
                importance: "Intenta nuevamente. Si el problema continúa, puedes consultar una fuente ambiental confiable.",
                sources: []
            }, "bot");

        }

        if (chatInput) {
            chatInput.disabled = false;
            chatInput.focus();
        }

    }, 1000);
}





/* ==========================================
  FORMULARIO DEL CHAT
========================================== */


if ($("#chatForm")) {


   $("#chatForm").addEventListener("submit", event => {


       event.preventDefault();


       sendQuestion($("#chatInput").value);


   });
}




/* ==========================================
  LIMPIAR CONVERSACIÓN
========================================== */



/* LIMPIAR CONVERSACIÓN */

const clearChatButton = $("#clearChat");

if (clearChatButton) {
    clearChatButton.addEventListener("click", () => {

        const messages = $("#messages");
        const chatInput = $("#chatInput");
        const autocomplete = $("#autocomplete");
        const typingIndicator = $("#typingIndicator");

        // Eliminar todos los mensajes anteriores
        if (messages) {
            messages.innerHTML = `
                <div class="message bot-message">
                    <div class="avatar">✳</div>

                    <div class="message-content">
                        <small>ECOBOT · AHORA</small>

                        <div class="bubble">
                            ¡Hola! 🌱 Soy ECOBOT. Puedo ayudarte a
                            separar residuos, ahorrar agua y energía
                            y aprender hábitos sostenibles.
                            ¿Qué te gustaría consultar?
                        </div>
                    </div>
                </div>
            `;

            messages.scrollTop = 0;
        }

        // Limpiar el campo de escritura
        if (chatInput) {
            chatInput.value = "";
        }

        // Ocultar las sugerencias automáticas
        if (autocomplete) {
            autocomplete.innerHTML = "";
            autocomplete.classList.add("hidden");
        }

        // Ocultar el indicador de escritura
        if (typingIndicator) {
            typingIndicator.classList.add("hidden");
        }

        showToast("Conversación limpiada correctamente.");
    });
}




/* ==========================================
  SUGERENCIAS AUTOMÁTICAS DEL CHAT
========================================== */


const suggestions = [
   "¿Cómo separo los residuos en casa?",
   "¿Qué residuos van en la caneca blanca?",
   "¿Qué hago con las pilas usadas?",
   "¿Cómo puedo ahorrar agua en casa?",
   "¿Cómo ahorro energía?",
   "¿Dónde se depositan las botellas plásticas?",
   "¿Qué puedo hacer con los residuos orgánicos?",
   "¿Cómo puedo empezar a compostar?",
   "¿Qué hago con un celular dañado?",
   "¿Cómo puedo reducir la contaminación?",
   "¿Qué es el cambio climático?",
   "¿Cómo puedo cuidar los árboles?"
];


const chatInput = $("#chatInput");
const autocomplete = $("#autocomplete");


/* HACER FUNCIONAR LAS SUGERENCIAS INICIALES */

const suggestionList = $("#suggestionList");

if (suggestionList) {
    suggestionList.addEventListener("click", (event) => {
        const button = event.target.closest("[data-question]");

        if (!button) return;

        sendQuestion(button.dataset.question);
    });
}



/* MOSTRAR SUGERENCIAS MIENTRAS ESCRIBE */


if (chatInput && autocomplete) {


   chatInput.addEventListener("input", () => {


       const value = normalize(chatInput.value.trim());


       autocomplete.innerHTML = "";


       if (value.length < 2) {
           autocomplete.classList.add("hidden");
           return;
       }


       const words = value
           .split(/\s+/)
           .filter(word => word.length > 2);


       if (words.length === 0) {
           autocomplete.classList.add("hidden");
           return;
       }


       const matches = suggestions
           .map(question => {


               const cleanQuestion = normalize(question);


               const score = words.filter(word =>
                   cleanQuestion.includes(word)
               ).length;


               return {
                   question,
                   score
               };


           })
           .filter(item => item.score > 0)
           .sort((a, b) => b.score - a.score)
           .slice(0, 4);


       if (matches.length === 0) {
           autocomplete.classList.add("hidden");
           return;
       }


       matches.forEach(item => {


           const button = document.createElement("button");


           button.type = "button";


           button.textContent = "✦ " + item.question;


           button.addEventListener("click", () => {


               chatInput.value = item.question;


               autocomplete.classList.add("hidden");


               chatInput.focus();


           });


           autocomplete.append(button);


       });


       autocomplete.classList.remove("hidden");


   });


}




/* OCULTAR SUGERENCIAS AL HACER CLIC FUERA */


document.addEventListener("click", event => {


   if (
       autocomplete &&
       !event.target.closest(".chat-panel")
   ) {
       autocomplete.classList.add("hidden");
   }


});




/* ==========================================
  CLASIFICADOR DE RESIDUOS
========================================== */


const wasteRules = [


   {
       keys: [
           "papel higienico", "servilleta usada",
           "pañal", "panal", "papel sucio"
       ],


       category: "NO APROVECHABLE · NEGRO",


       tip:
           "Deposítalo en el recipiente negro. No lo mezcles con materiales reciclables limpios.",


       color: "var(--red)"
   },


   {
       keys: [
           "cascara", "banano", "fruta",
           "verdura", "comida", "hojas"
       ],


       category: "ORGÁNICO · VERDE",


       tip:
           "Separa los restos orgánicos. Pueden aprovecharse mediante compostaje o en la ruta orgánica disponible en tu municipio.",


       color: "var(--green)"
   },


   {
       keys: [
           "pila", "bateria", "medicamento",
           "aceite usado", "bombillo",
           "electronico", "celular", "computador"
       ],


       category: "RESIDUO ESPECIAL O POSCONSUMO",


       tip:
           "No lo arrojes a la basura común. Busca un punto de recolección autorizado.",


       color: "var(--red)"
   },


   {
       keys: [
           "botella", "plastico", "lata",
           "vidrio", "papel", "carton",
           "metal", "envase"
       ],


       category: "APROVECHABLE · BLANCO",


       tip:
           "Debe estar limpio y seco. Entrégalo al reciclador o deposítalo en el recipiente blanco cuando aplique en tu zona.",


       color: "var(--blue)"
   }


];




function classifyWaste(name) {


   const clean = normalize(name);


   const result = wasteRules.find(rule =>
       rule.keys.some(key =>
           clean.includes(normalize(key))
       )
   );


   const container = $("#classifierResult");


   if (!container) return;


   container.innerHTML = "";


   const title = document.createElement("strong");


   const description = document.createElement("p");


   if (result) {


       title.textContent = result.category;


       title.style.color = result.color;


       description.textContent = result.tip;


   } else {


       title.textContent = "No tengo una clasificación segura.";


       description.textContent =
           "Consulta las indicaciones de tu municipio o el servicio de aseo. No todos los residuos tienen la misma ruta.";


   }


   container.append(title, description);
}




if ($("#classifierForm")) {


   $("#classifierForm").addEventListener("submit", event => {


       event.preventDefault();


       const value = $("#wasteInput").value.trim();


       if (!value) {


           showToast("Escribe un residuo.");


           return;
       }


       classifyWaste(value);


   });
}




$$("[data-waste]").forEach(button => {


   button.addEventListener("click", () => {


       if ($("#wasteInput")) {
           $("#wasteInput").value = button.dataset.waste;
       }


       classifyWaste(button.dataset.waste);


   });


});




/* ==========================================
  RETOS ECOLÓGICOS Y PUNTOS
========================================== */


function renderChallenges() {


   const completed = state.completed;


   const points = challenges
       .filter(item => completed.includes(item.id))
       .reduce((total, item) => total + item.points, 0);


   if ($("#challengePoints")) {
       $("#challengePoints").textContent = points + " PTS";
   }


   if ($("#challengeProgressText")) {
       $("#challengeProgressText").textContent =
           completed.length + " de 6 completados";
   }


   if ($("#challengeProgressBar")) {
       $("#challengeProgressBar").style.width =
           (completed.length / 6 * 100) + "%";
   }


   $$(".challenge-card").forEach(card => {


       const button = $("[data-challenge]", card);


       if (!button) return;


       const done = completed.includes(button.dataset.challenge);


       card.classList.toggle("completed", done);


       button.textContent =
           done ? "✓ Completado" : "Completar reto +";


       button.disabled = done;


   });


   renderImpact();
}




if ($("#challengeGrid")) {


   $("#challengeGrid").addEventListener("click", event => {


       const button = event.target.closest("[data-challenge]");


       if (!button) return;


       const id = button.dataset.challenge;


       if (state.completed.includes(id)) return;


       const challenge = challenges.find(item => item.id === id);


       if (!challenge) return;


       state.completed.push(id);


       state.history.unshift({
           title: challenge.title,
           points: challenge.points,
           date: new Date().toLocaleDateString("es-CO")
       });


       saveState();


       renderChallenges();


       showToast(
           "¡Reto completado! Ganaste " +
           challenge.points + " puntos."
       );


   });


}




/* ==========================================
  MI IMPACTO
========================================== */


function renderImpact() {


   const count = state.completed.length;


   const points = challenges
       .filter(item => state.completed.includes(item.id))
       .reduce((total, item) => total + item.points, 0);


   const percent = Math.round(count / 6 * 100);


   if ($("#impactPercent")) {
       $("#impactPercent").textContent = percent + "%";
   }


   if ($("#impactRing")) {
       $("#impactRing").style.background =
           `conic-gradient(var(--green) ${percent * 3.6}deg, #1a3b43 0deg)`;
   }


   if ($("#impactPoints")) {
       $("#impactPoints").textContent = points;
   }


   if ($("#impactChallenges")) {
       $("#impactChallenges").textContent = count;
   }


   if ($("#impactRemaining")) {
       $("#impactRemaining").textContent = 6 - count;
   }


   const history = $("#impactHistory");


   if (!history) return;


   history.innerHTML = "";


   if (state.history.length === 0) {


       history.textContent =
           "Todavía no has completado retos. ¡Empieza con uno!";


       return;
   }


   state.history.forEach(item => {


       const row = document.createElement("div");


       row.className = "history-item";


       const title = document.createElement("strong");


       title.textContent = item.title;


       const pointsLabel = document.createElement("span");


       pointsLabel.textContent = "+" + item.points + " PTS";


       const date = document.createElement("small");


       date.textContent = item.date;


       const info = document.createElement("div");


       info.append(title, date);


       row.append(info, pointsLabel);


       history.append(row);


   });


}




/* ==========================================
  CONFIGURACIÓN
========================================== */


function applySettings() {


   document.body.classList.toggle(
       "no-animations",
       !state.settings.animations
   );


   if ($("#animationToggle")) {
       $("#animationToggle").checked = state.settings.animations;
   }


   if ($("#soundToggle")) {
       $("#soundToggle").checked = state.settings.sound;
   }


   if ($("#privacyToggle")) {
       $("#privacyToggle").checked = state.settings.privacy;
   }


   const footer = $(".chat-footer");


   if (footer) {
       footer.style.display =
           state.settings.privacy ? "flex" : "none";
   }


}




if ($("#animationToggle")) {


   $("#animationToggle").addEventListener("change", event => {


       state.settings.animations = event.target.checked;


       saveState();


       applySettings();


   });


}




if ($("#soundToggle")) {


   $("#soundToggle").addEventListener("change", event => {


       state.settings.sound = event.target.checked;


       saveState();


       showToast(
           "Preferencia guardada. Esta versión no reproduce sonidos."
       );


   });


}




if ($("#privacyToggle")) {


   $("#privacyToggle").addEventListener("change", event => {


       state.settings.privacy = event.target.checked;


       saveState();


       applySettings();


   });


}




/* ==========================================
  REINICIAR PROGRESO
========================================== */


if ($("#resetProgress")) {


   $("#resetProgress").addEventListener("click", () => {


       const confirmed = confirm(
           "¿Seguro que quieres borrar los retos y puntos guardados?"
       );


       if (!confirmed) return;


       state = {
           completed: [],
           history: [],
           settings: {
               animations: true,
               sound: false,
               privacy: true
           }
       };


       saveState();


       renderChallenges();


       applySettings();


       showToast("Tu progreso fue restablecido.");


   });


}


/* ==========================================
  INICIAR APLICACIÓN
========================================== */


function init() {


   renderChallenges();


   applySettings();


}


init();


/* REINICIAR SOLAMENTE LOS RETOS */

const resetChallengesButton = $("#resetChallenges");

if (resetChallengesButton) {
    resetChallengesButton.addEventListener("click", () => {

        const confirmed = confirm(
            "¿Quieres reiniciar todos los retos y comenzar desde cero?"
        );

        if (!confirmed) return;

        state.completed = [];
        state.history = [];

        saveState();
        renderChallenges();

        showToast("¡Retos reiniciados! Puedes comenzar de nuevo.");
    });
}
