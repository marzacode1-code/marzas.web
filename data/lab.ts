/* Archivo del laboratorio (2013–2018). Fuente única de las tarjetas del recorrido y del índice. */

export type Proyecto = {
  h3: string;
  title: string;
  year: string;
  badge: string;
  who: string;
  p: string;
  /** categorías separadas por espacio: cg apps ml robots xp papers code */
  cat: string;
  tags: string[];
  img: string | null;
  alt: string;
  /** "vm:<id>" (Vimeo) o "yt:<id>" (YouTube) */
  video: string | null;
  /** rutas separadas por "|" */
  gallery: string | null;
  link: { href: string; text: string } | null;
};

export const proyectos: Proyecto[] = [
  {
    "h3": "Interactivos?'17",
    "title": "Interactivos?'17 — Medialab Prado, Madrid",
    "year": "2017",
    "badge": "Gráficos & VR",
    "who": "Medialab Prado · Madrid, España",
    "p": "Híbrido entre taller de producción, seminario y exhibición: un espacio de investigación y trabajo colaborativo donde se desarrollan —y luego se muestran— las propuestas seleccionadas en una convocatoria internacional, en un proceso abierto al público de principio a fin.",
    "cat": "cg apps",
    "tags": [
      "Prototipado",
      "Instalación",
      "Convocatoria internacional"
    ],
    "img": "/assets/work/interactivos17.webp",
    "alt": "Interactivos?'17",
    "video": "vm:221778705",
    "gallery": null,
    "link": {
      "href": "https://www.medialab-matadero.es/actividades/interactivos17-presentacion-final-de-proyectos",
      "text": "Ver los proyectos finales"
    }
  },
  {
    "h3": "Relatos en la Espera",
    "title": "Relatos en la Espera — Medialab Prado",
    "year": "2017",
    "badge": "Apps",
    "who": "Medialab Prado · Madrid, España",
    "p": "Convierte el tiempo de espera del viajero en transporte público en una nueva experiencia narrativa a través de microrrelatos servidos en el punto exacto de la parada.",
    "cat": "cg apps",
    "tags": [
      "Narrativa",
      "Espacio público",
      "Interacción"
    ],
    "img": "/assets/work/relatos-espera.webp",
    "alt": "Relatos en la Espera",
    "video": "vm:250328627",
    "gallery": null,
    "link": {
      "href": "https://www.medialab-matadero.es/videos/relatos-en-la-espera",
      "text": "Ver el proyecto"
    }
  },
  {
    "h3": "Durex Feel Sync",
    "title": "Durex Feel Sync — instalación interactiva y advergame",
    "year": "2016",
    "badge": "Apps",
    "who": "Mario Alzate",
    "p": "Instalación interactiva con un advergame Android que sincroniza a las personas con la música. Para construirla se embebieron Pure Data, Processing y Firebase dentro de Android Studio.",
    "cat": "cg apps",
    "tags": [
      "Android",
      "Pure Data",
      "Processing",
      "Firebase"
    ],
    "img": "/assets/work/durex-feelsync.webp",
    "alt": "Durex Feel Sync",
    "video": "yt:64eE2WGRo1A",
    "gallery": null,
    "link": null
  },
  {
    "h3": "Chatbot entrenado con Torch",
    "title": "Chatbot entrenado con Torch — red neuronal recurrente",
    "year": "2016",
    "badge": "Machine Learning",
    "who": "Mario Alzate · para Imaginamos S.A.",
    "p": "Experimento de conversación automática entrenando un chatbot con Torch —framework de deep learning— sobre una red neuronal recurrente. El antecesor directo de los agentes de IA que hoy montamos en producción.",
    "cat": "ml xp",
    "tags": [
      "Torch",
      "RNN",
      "Deep Learning",
      "NLP"
    ],
    "img": "/assets/work/chatbot-torch.webp",
    "alt": "Chatbot entrenado con Torch",
    "video": "vm:171876904",
    "gallery": null,
    "link": null
  },
  {
    "h3": "El dinosaurio de Google con SVM",
    "title": "Dinosaurio de Google jugando con una SVM",
    "year": "2016",
    "badge": "Experimento",
    "who": "Mario Alzate · Big Family Studios",
    "p": "Un experimento divertido: entrenar una máquina de vectores de soporte con 100 valores de píxel para clasificar, en tiempo real, si el T-Rex de Chrome necesita saltar. Visión por computador reducida a lo esencial.",
    "cat": "ml xp",
    "tags": [
      "SVM",
      "Visión por computador",
      "Processing"
    ],
    "img": "/assets/work/google-dino.webp",
    "alt": "El dinosaurio de Google con SVM",
    "video": "vm:166246358",
    "gallery": null,
    "link": null
  },
  {
    "h3": "Microcosmos y tecnología para niños",
    "title": "Microcosmos y tecnología para niños — comunidad rural de Populus",
    "year": "2015",
    "badge": "Robótica · Educación",
    "who": "Mario Alzate · Luisa Ortiz",
    "p": "Una llegada a la comunidad rural de Populus. El curso se enfocó en explicar las relaciones entre la naturaleza, el cosmos y la tecnología, poniendo sensores, cables y código en manos de los niños del pueblo.",
    "cat": "robots",
    "tags": [
      "Arduino",
      "Educación",
      "Territorio rural",
      "Talleres"
    ],
    "img": "/assets/work/microcosmos.webp",
    "alt": "Microcosmos y tecnología para niños",
    "video": null,
    "gallery": "/assets/work/microcosmos.webp|/assets/work/microcosmos-2.webp|/assets/work/microcosmos-3.webp|/assets/work/microcosmos-4.webp",
    "link": {
      "href": "https://www.youtube.com/watch?v=1-QoO6J2R-g",
      "text": "Ver el video del taller"
    }
  },
  {
    "h3": "Virtual Ciudad",
    "title": "Virtual Ciudad",
    "year": "2015",
    "badge": "Data Viz · VR",
    "who": "Citizen Lab · LABiCBR · Río de Janeiro, Brasil",
    "p": "Proyecto de visualización de datos y realidad virtual para entender indicadores sociales de discriminación racial en Río de Janeiro. Toda la implementación se hizo sobre el motor gráfico Unity.",
    "cat": "cg ml",
    "tags": [
      "Unity",
      "Realidad Virtual",
      "Data Viz",
      "Datos sociales"
    ],
    "img": "/assets/work/virtual-ciudad.webp",
    "alt": "Virtual Ciudad",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://virtualciudad.wordpress.com/",
      "text": "Visitar el sitio"
    }
  },
  {
    "h3": "Halloween Face Substitution",
    "title": "Halloween Face Substitution — OpenFrameworks + GLSL",
    "year": "2015",
    "badge": "Gráficos",
    "who": "Big Family Studios · Cali, Colombia",
    "p": "Interfaz interactiva construida en OpenFrameworks: usa texturas GLSL y la librería FaceTracker para ajustar la máscara al rostro del visitante en tiempo real, cuadro a cuadro.",
    "cat": "cg ml xp",
    "tags": [
      "OpenFrameworks",
      "GLSL",
      "FaceTracker",
      "C++"
    ],
    "img": "/assets/work/halloween-face.webp",
    "alt": "Halloween Face Substitution",
    "video": "vm:141112650",
    "gallery": null,
    "link": null
  },
  {
    "h3": "LABiCBR",
    "title": "LABiCBR — Laboratorio de Innovación Ciudadana, Brasil",
    "year": "2015",
    "badge": "Innovación ciudadana",
    "who": "SEGIB · Min. de Cultura de Brasil · Medialab Prado",
    "p": "Iniciativa de la Secretaría General Iberoamericana, el Ministerio de Cultura de Brasil y Medialab Prado para generar nuevas plataformas de innovación ciudadana en Iberoamérica.",
    "cat": "cg apps xp",
    "tags": [
      "Innovación abierta",
      "Prototipado",
      "Iberoamérica"
    ],
    "img": "/assets/work/labicbr.webp",
    "alt": "LABiCBR",
    "video": "yt:g-Su_1p3CaE",
    "gallery": null,
    "link": null
  },
  {
    "h3": "Digitalized me",
    "title": "Digitalized me — nube de puntos con Kinect",
    "year": "2015",
    "badge": "Gráficos",
    "who": "Mario Alzate",
    "p": "Experimento rápido con Kinect: capturar la nube de puntos del propio cuerpo, adherirla a un esqueleto bípedo y animar ese bípedo con los movimientos reales de la persona, usando Kinect y Brekel.",
    "cat": "cg xp",
    "tags": [
      "Kinect",
      "Point Cloud",
      "Motion Capture",
      "Brekel"
    ],
    "img": "/assets/work/digitalized-me.webp",
    "alt": "Digitalized me",
    "video": "vm:139431007",
    "gallery": null,
    "link": null
  },
  {
    "h3": "ofxResolume",
    "title": "ofxResolume",
    "year": "2015",
    "badge": "Librería",
    "who": "Mario Alzate · Open source",
    "p": "Librería en C++ para controlar el software de VJ Resolume directamente desde OpenFrameworks, enrutando la señal en vivo sin salir del código.",
    "cat": "code",
    "tags": [
      "C++",
      "OpenFrameworks",
      "OSC",
      "VJing"
    ],
    "img": null,
    "alt": "",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://github.com/barneyElDinosaurio/ofxResolume",
      "text": "Ver en GitHub"
    }
  },
  {
    "h3": "P5irebase",
    "title": "P5irebase",
    "year": "2015",
    "badge": "Librería",
    "who": "Mario Alzate · Open source",
    "p": "Librería para el IDE de Processing que gestiona Firebase, el servicio de base de datos en la nube de Google, y permite sincronizar datos en tiempo real desde un sketch.",
    "cat": "code",
    "tags": [
      "Processing",
      "Firebase",
      "Java",
      "Tiempo real"
    ],
    "img": null,
    "alt": "",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://github.com/barneyElDinosaurio/P5ireBase",
      "text": "Ver en GitHub"
    }
  },
  {
    "h3": "Clasificar situaciones de peligro con audio",
    "title": "Clasificar situaciones de peligro con audio",
    "year": "2014",
    "badge": "Paper",
    "who": "Mario Alzate · César Penilla",
    "p": "Artículo de investigación sobre la posibilidad de clasificar situaciones peligrosas usando estructuras de machine learning —máquinas de vectores de soporte— y técnicas de extracción de características de audio.",
    "cat": "papers xp ml",
    "tags": [
      "SVM",
      "Audio Features",
      "Investigación"
    ],
    "img": null,
    "alt": "",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://drive.google.com/file/d/0B1rbo5ZHHgdoa05vZE5oUTJiT00/view",
      "text": "Leer el paper"
    }
  },
  {
    "h3": "Evasión de obstáculos dinámicos",
    "title": "Evasión de obstáculos dinámicos",
    "year": "2014",
    "badge": "Paper",
    "who": "Mario Alzate · César Penilla",
    "p": "Propuesta para usar el algoritmo de búsqueda de rutas de Dijkstra junto a una cámara en tiempo real, controlando agentes móviles capaces de esquivar obstáculos que se mueven.",
    "cat": "papers xp",
    "tags": [
      "Dijkstra",
      "Pathfinding",
      "Visión por computador",
      "Robótica"
    ],
    "img": null,
    "alt": "",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://drive.google.com/file/d/0B7KCPz66ZJdgVUZJZ3pBOVBjV0U/view",
      "text": "Leer el paper"
    }
  },
  {
    "h3": "Symbiosis",
    "title": "Symbiosis — entorno robótico, ganador de la beca BLOC",
    "year": "2013",
    "badge": "Robótica · Arte",
    "who": "GTA · Precarius Tecnologicus · Lugar a Dudas",
    "p": "Un entorno robótico donde las máquinas conviven y dependen unas de otras. Ganador de la BLOC —Becas Locales de Creación Artística— patrocinadas por Lugar a Dudas, uno de los espacios de arte contemporáneo más importantes de Cali.",
    "cat": "robots",
    "tags": [
      "Robótica",
      "Instalación",
      "Arte contemporáneo",
      "Beca BLOC"
    ],
    "img": "/assets/work/symbiosis.webp",
    "alt": "Symbiosis",
    "video": null,
    "gallery": "/assets/work/symbiosis.webp",
    "link": null
  },
  {
    "h3": "Curso de robótica y sistemas embebidos",
    "title": "Curso de robótica y sistemas embebidos",
    "year": "2013",
    "badge": "Robótica",
    "who": "GTA · con Sergio Bromberg y Junior Paladines",
    "p": "Una semana enseñando a conectar sensores y hardware con Arduino y Raspberry Pi para construir pequeños robots de madera. Las guías y referencias siguen abiertas para quien quiera repetirlo.",
    "cat": "robots",
    "tags": [
      "Arduino",
      "Raspberry Pi",
      "Sensores",
      "Docencia"
    ],
    "img": null,
    "alt": "",
    "video": null,
    "gallery": null,
    "link": {
      "href": "https://drive.google.com/drive/folders/0B7KCPz66ZJdgb3J3ZTFhMjhiVDg?usp=sharing",
      "text": "Ver guías y referencias"
    }
  },
  {
    "h3": "Deopies — Advergame de VR",
    "title": "Deopies Carrera de la Mujer — advergame de realidad virtual",
    "year": "2013",
    "badge": "Apps & juegos",
    "who": "Mario Alzate",
    "p": "Advergame de realidad virtual para Android alrededor de la Carrera de la Mujer: la jugadora esquiva obstáculos a lo largo del recorrido hasta cruzar la meta.",
    "cat": "cg apps",
    "tags": [
      "Unity",
      "Realidad Virtual",
      "Android",
      "Game Design"
    ],
    "img": "/assets/work/deopies-vr.webp",
    "alt": "Deopies — Advergame de VR",
    "video": "yt:c2Ar61qhLlo",
    "gallery": null,
    "link": null
  }
];

/** Medidas reales de cada imagen, para reservar su espacio. */
export const medidas: Record<string, [number, number]> = {"interactivos17": [1200, 675], "relatos-espera": [1200, 675], "durex-feelsync": [900, 675], "chatbot-torch": [1200, 675], "google-dino": [960, 533], "microcosmos": [900, 600], "virtual-ciudad": [1200, 480], "halloween-face": [1200, 667], "labicbr": [1200, 675], "digitalized-me": [960, 538], "symbiosis": [900, 618], "deopies-vr": [1200, 675]};

/** Recorrido de lado: proyecto, tamaño de tarjeta y hallazgo opcional. */
export const pista: { nombre: string; t: 's' | 'm' | 'l'; dato?: string }[] = [
  { nombre: 'Symbiosis', t: 'l', dato: 'Ganó la BLOC —Becas Locales de Creación Artística— de Lugar a Dudas, uno de los espacios de arte contemporáneo más importantes de Cali.' },
  { nombre: 'Deopies — Advergame de VR', t: 's' },
  { nombre: 'Microcosmos y tecnología para niños', t: 'm', dato: 'Sensores, cables y código en manos de los niños de la comunidad rural de Populus.' },
  { nombre: 'Virtual Ciudad', t: 'l', dato: 'Indicadores de discriminación racial en Río de Janeiro, convertidos en realidad virtual sobre Unity.' },
  { nombre: 'El dinosaurio de Google con SVM', t: 's', dato: 'Bastaron 100 valores de píxel para que una SVM decida, en tiempo real, cuándo salta el T-Rex de Chrome.' },
  { nombre: 'Chatbot entrenado con Torch', t: 'm', dato: 'El antecesor directo de los agentes de IA que hoy montamos en producción.' },
  { nombre: "Interactivos?'17", t: 'l' },
];

export const filtros: { code: string; label: string }[] = [
  { code: 'all', label: 'Todos' },
  { code: 'cg', label: 'Gráficos & VR' },
  { code: 'apps', label: 'Apps & juegos' },
  { code: 'ml', label: 'Machine Learning' },
  { code: 'robots', label: 'Robótica' },
  { code: 'xp', label: 'Experimentos' },
  { code: 'papers', label: 'Papers' },
  { code: 'code', label: 'Librerías' },
];
