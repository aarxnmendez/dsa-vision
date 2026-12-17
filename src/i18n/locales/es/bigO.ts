export const bigO = {
  title: "Notación Big-O",
  description:
    "Cómo crece el trabajo de un algoritmo cuando crece su entrada, en ocho capítulos cortos e interactivos.",
  chapterOf: "Capítulo {{current}} de {{total}}",
  chaptersAria: "Capítulos de la lección",
  goToChapter: "Capítulo {{number}}: {{title}}",
  previousChapter: "Capítulo anterior",
  nextChapter: "Capítulo siguiente",
  keyIdea: "Idea clave",
  controls: {
    animate: "Animar",
    pause: "Pausar",
    search: "Buscar",
    sizeAria: "Tamaño de la entrada n",
    caseAria: "Caso de búsqueda",
    cases: {
      best: "Mejor",
      average: "Medio",
      worst: "Peor",
    },
    score: "{{correct}}/{{total}} aciertos",
    retry: "Empezar de nuevo",
  },
  operations_one: "{{count}} operación",
  operations_other: "{{count}} operaciones",
  chapters: {
    count: {
      title: "Contar operaciones",
      body: "Un mismo programa tarda más en un portátil viejo que en un servidor, así que los segundos no sirven para comparar algoritmos. Lo que sí podemos medir es cuántas operaciones básicas hace y cómo cambia esa cantidad cuando crece la entrada. Al tamaño de la entrada lo llamamos n.\n\nEsta función suma una lista: prepara el total, hace una suma por cada elemento y devuelve el resultado.",
      live: "Con n = {{n}}: {{n}} + 2 = {{ops}} operaciones",
      key: "Las 2 operaciones fijas dejan de importar cuando la lista es grande. Lo que importa es que el trabajo crece igual que n: eso es O(n).",
    },
    shapes: {
      title: "Tres formas de crecer",
      body: "Aquí hay tres fragmentos que trabajan con la misma lista. Leer un elemento cuesta lo mismo tenga la lista 4 elementos o 4 millones. Recorrerla cuesta una operación por elemento. Comparar cada elemento con todos los demás cuesta una operación por cada pareja.\n\nMueve n y mira cómo se llena cada cuadrícula.",
      live: "Con n = {{n}}: 1, {{n}} y {{n2}} operaciones",
      key: "Si duplicas n, O(1) se queda igual, O(n) se duplica y O(n²) se multiplica por cuatro.",
    },
    dominant: {
      title: "Manda el término más grande",
      body: "Al contar con detalle salen fórmulas como 2n² + 20n + 100. Con n pequeño, los 100 pasos fijos son casi todo el trabajo. Pero el término n² crece tan deprisa que enseguida ocupa casi toda la barra.\n\nPor eso Big-O se queda solo con el término dominante y le quita la constante.",
      live: "Con n = {{n}}, 2n² es el {{share}} del trabajo",
      key: "2n² + 20n + 100 es O(n²). Las constantes cambian la velocidad, no la forma de crecer.",
    },
    curves: {
      title: "Las curvas más comunes",
      body: "Casi todos los algoritmos que vas a ver caen en una de estas familias. Pulsa Animar para dibujarlas a medida que crece n.\n\nCuanto más plana es la curva, mejor aguanta el algoritmo entradas grandes.",
      live: "Con n = {{n}}: O(n²) hace {{quadratic}} operaciones y O(log n) solo {{log}}",
      key: "O(1) y O(log n) apenas se mueven. O(n²) y O(2ⁿ) se salen de la gráfica casi enseguida.",
    },
    scale: {
      title: "Qué pasa a gran escala",
      body: "Supongamos que cada operación tarda un microsegundo, una millonésima de segundo. Ve subiendo n hasta mil millones y mira cuánto tardaría cada familia.\n\nVerde es menos de un segundo; ámbar, hasta un día; rojo, más.",
      live: "Con n = {{n}}, O(n log n) tarda {{linearithmic}} y O(n²) tarda {{quadratic}}",
      key: "Elegir un algoritmo mejor ahorra mucho más tiempo que comprar un ordenador más rápido.",
    },
    cases: {
      title: "Mejor, medio y peor caso",
      body: "La búsqueda lineal mira los elementos uno a uno hasta encontrar el que busca. Si está al principio acaba enseguida; si no está, tiene que mirarlos todos.\n\nElige un caso abajo y pulsa Buscar.",
      live: "{{comparisons}} de {{n}} comparaciones",
      key: "Big-O suele describir el peor caso porque es una garantía: la búsqueda lineal es O(n) aunque a veces acierte a la primera.",
    },
    space: {
      title: "La memoria también cuenta",
      body: "La complejidad espacial mide la memoria extra que necesita un algoritmo, sin contar la entrada. Aquí hay dos formas de dar la vuelta a una lista.\n\nIntercambiar los extremos hacia el centro solo necesita dos índices. Hacer una copia necesita una lista nueva tan grande como la original.",
      live: "Con n = {{n}}: 2 casillas extra frente a {{n}}",
      key: "Invertir en el sitio usa O(1) de memoria extra; hacer una copia usa O(n).",
    },
    quiz: {
      title: "Ponte a prueba",
      body: "Cuatro fragmentos de código. Para cada uno, elige su complejidad temporal. Si fallas, verás por qué.\n\nTruco: fíjate en los bucles. Los bucles seguidos se suman, los anidados se multiplican y dividir a la mitad en cada vuelta da log n.",
      live: "{{correct}} de {{total}} aciertos",
      key: "Ya puedes leer la complejidad de cualquier visualizador de la ruta. Lo siguiente: los arrays.",
    },
  },
  visuals: {
    count: {
      list: "Lista",
      operations: "Operaciones",
      fixed: "fijas",
      perElement: "una por elemento",
    },
    shapes: {
      access: "Leer un elemento",
      walk: "Recorrer la lista",
      pairs: "Comparar cada pareja",
    },
    dominant: {
      total: "Trabajo total",
      share: "{{share}} del trabajo",
      verdict: "Término dominante",
    },
    curves: {
      chartAria: "Curvas de crecimiento hasta n = {{n}}",
      axisOperations: "operaciones",
      offChart: "fuera de la gráfica",
    },
    scale: {
      assumption: "1 operación = 1 µs",
      tableAria: "Tiempo estimado para n = {{n}}",
      fast: "menos de 1 s",
      slow: "menos de 1 día",
      tooSlow: "más",
      oneSecond: "1 s",
      oneDay: "1 día",
      oneYear: "1 año",
    },
    cases: {
      target: "Buscamos",
      found: "Encontrado en la posición {{index}}",
      notFound: "No está en la lista",
      searching: "Buscando…",
      comparisons: "Comparaciones",
    },
    space: {
      inPlace: "Invertir en el sitio",
      copy: "Copia invertida",
      input: "Entrada",
      inputNote: "no cuenta",
      extra: "Memoria extra",
    },
    quiz: {
      prompt: "¿Qué complejidad temporal tiene este código?",
      question: "Pregunta {{number}}",
      questionsAria: "Preguntas",
      correct: "¡Correcto!",
      wrong: "No exactamente: es {{answer}}.",
      next: "Siguiente pregunta",
      explanations: {
        halving:
          "i se divide entre 2 en cada vuelta, así que el bucle se repite unas log₂ n veces.",
        sequential:
          "Dos bucles seguidos se suman: n + n = 2n, y las constantes se descartan.",
        triangle:
          "El bucle interno da n, n − 1, …, 1 vueltas: n(n + 1)/2 en total, que crece como n².",
        searchEach:
          "n búsquedas binarias de log n pasos cada una: n · log n.",
      },
    },
  },
  units: {
    microseconds: "{{value}} µs",
    milliseconds: "{{value}} ms",
    seconds: "{{value}} s",
    minutes: "{{value}} min",
    hours: "{{value}} h",
    days_one: "{{value}} día",
    days_other: "{{value}} días",
    years_one: "{{value}} año",
    years_other: "{{value}} años",
    forever: "más que la edad del universo",
  },
  reference: {
    intro:
      "Referencia rápida de las familias que verás en cada lección. El tiempo cuenta operaciones; el espacio, memoria extra.",
    examples: "Ejemplos",
    time: {
      label: "Complejidad temporal",
      rows: [
        {
          family: "constant",
          name: "Constante",
          description: "El tiempo es el mismo sea cual sea el tamaño de la entrada.",
          examples: "Búsqueda en tabla hash, acceso por índice en un array",
        },
        {
          family: "log",
          name: "Logarítmica",
          description: "Cada paso descarta una gran parte del trabajo que queda.",
          examples: "Búsqueda binaria en un array ordenado",
        },
        {
          family: "linear",
          name: "Lineal",
          description: "El tiempo crece en proporción directa al tamaño de la entrada.",
          examples: "Búsqueda lineal en un array sin ordenar",
        },
        {
          family: "linearithmic",
          name: "Linealítmica",
          description: "Algo peor que lineal, pero sigue escalando bien con muchos datos.",
          examples: "Merge sort, quicksort (caso medio), heap sort",
        },
        {
          family: "quadratic",
          name: "Cuadrática",
          description: "Duplicar la entrada puede cuadruplicar el tiempo.",
          examples: "Bubble sort, ordenación por selección, bucles anidados",
        },
      ],
    },
    space: {
      label: "Complejidad espacial",
      rows: [
        {
          family: "constant",
          name: "Constante",
          description: "Una cantidad fija de memoria extra sea cual sea la entrada.",
          examples: "Búsqueda binaria iterativa, ordenar en el propio array",
        },
        {
          family: "log",
          name: "Logarítmica",
          description: "La memoria extra crece con la profundidad de la recursión, no con la entrada.",
          examples: "Pila de llamadas de una búsqueda binaria recursiva",
        },
        {
          family: "linear",
          name: "Lineal",
          description: "Necesita estructuras auxiliares que crecen con la entrada.",
          examples: "Arrays auxiliares, mapas hash, el buffer de merge sort",
        },
      ],
    },
  },
} as const;
