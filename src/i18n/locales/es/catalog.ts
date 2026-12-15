export const catalog = {
  hero: {
    title: "Explora y visualiza algoritmos",
    subtitle:
      "Domina estructuras de datos y algoritmos con visualizadores interactivos y gamificados. Aprendizaje táctil.",
    bigOLink: "¿Nuevo en Big-O? Lee la guía de notación",
  },
  search: {
    placeholder: "Buscar algoritmos (ej. Búsqueda binaria)...",
    ariaLabel: "Buscar algoritmos",
  },
  filters: {
    all: "Todos",
    dataStructures: "Estructuras de datos",
    arrays: "Arrays",
    searching: "Búsqueda",
    sorting: "Ordenación",
    trees: "Árboles",
    graphs: "Grafos",
    ariaLabel: "Filtrar por categoría",
  },
  sections: {
    dataStructures: { title: "Estructuras de datos" },
    searching: { title: "Algoritmos de búsqueda" },
    sorting: { title: "Algoritmos de ordenación" },
    graphs: { title: "Algoritmos de grafos" },
  },
  resume: {
    ariaLabel: "Retomar tu último visualizador",
    label: "Continúa donde lo dejaste",
    action: "Continuar",
    dismiss: "Cerrar",
  },
  upcoming: {
    title: "Próximamente",
    items: {
      hashTables: {
        title: "Tablas hash",
        description: "Funciones hash, colisiones y búsquedas O(1) en promedio.",
      },
      trees: {
        title: "Árboles",
        description: "Árboles binarios de búsqueda y recorridos.",
      },
    },
  },
  view: {
    ariaLabel: "Vista del catálogo",
    cards: "Tarjetas",
    table: "Tabla comparativa",
  },
  table: {
    structuresTitle: "Estructuras de datos",
    algorithmsTitle: "Algoritmos de búsqueda y ordenación",
    name: "Nombre",
    access: "Acceso",
    search: "Búsqueda",
    insert: "Inserción",
    remove: "Eliminación",
    space: "Espacio",
    best: "Mejor",
    average: "Promedio",
    worst: "Peor",
    stable: "Estable",
    yes: "Sí",
    no: "No",
    notApplicable: "N/A",
    representationsTitle: "Representaciones de un grafo",
    representations: {
      list: "Lista de adyacencia",
      matrix: "Matriz de adyacencia",
      addNode: "Añadir nodo",
      removeNode: "Eliminar nodo",
      addEdge: "Añadir arista",
      removeEdge: "Eliminar arista",
      hasEdge: "¿Hay arista?",
      neighbors: "Vecinos",
      space: "Espacio",
    },
    graphsTitle: "Algoritmos de grafos",
    time: "Tiempo",
    graph: "Grafo",
    graphKinds: {
      any: "Dirigido o no dirigido",
      dag: "Dirigido acíclico (DAG)",
      weighted: "Ponderado, no dirigido",
      nonNegative: "Ponderado, pesos no negativos (dirigido o no)",
    },
    notes: {
      array: "Array: insertar y eliminar al final es O(1); en medio hay que desplazar elementos, O(n).",
      linkedList: "Lista enlazada: insertar y eliminar es O(1) en la cabeza. Llegar a cualquier otra posición es O(n).",
      stackQueue: "Pila y cola: solo la cima o el frente son accesibles directamente (consultar es O(1)); leer un elemento cualquiera es O(n).",
    },
  },
  emptyResults: "Ningún algoritmo coincide con tu búsqueda.",
  algorithms: {
    array: {
      title: "Array",
      description:
        "Bloque de memoria contigua con acceso O(1) por índice y desplazamientos O(n) al insertar/eliminar.",
      complexity: "O(1)–O(n)",
    },
    "linked-list": {
      title: "Lista enlazada",
      description:
        "Nodos con punteros que soportan variantes simple, doble y circular con operaciones O(1) en la cabeza.",
      complexity: "O(1)–O(n)",
    },
    stack: {
      title: "Pila",
      description:
        "Pila LIFO con apilar, desapilar y consultar tope en O(1). Capacidad limitada provoca desbordamiento.",
      complexity: "O(1)–O(n)",
    },
    queue: {
      title: "Cola",
      description:
        "Cola FIFO con encolar, desencolar y consultar frente en O(1). Base conceptual para búsqueda en anchura.",
      complexity: "O(1)",
    },
    graph: {
      title: "Grafo",
      description:
        "Nodos y aristas como lista o matriz de adyacencia: construye tu grafo y compara costes.",
      complexity: "O(1)–O(V²)",
    },
    "binary-search": {
      title: "Búsqueda binaria",
      description:
        "Encuentra un elemento en un array ordenado dividiendo repetidamente el intervalo de búsqueda.",
      complexity: "O(log n)",
    },
    "sequential-search": {
      title: "Búsqueda secuencial",
      description:
        "Recorre desde el primer índice hasta el último hasta encontrar el objetivo o agotar el array.",
      complexity: "O(n)",
    },
    "selection-sort": {
      title: "Ordenación por selección",
      description:
        "Selecciona repetidamente el menor de la porción no ordenada y lo intercambia a su posición.",
      complexity: "O(n²)",
    },
    "insertion-sort": {
      title: "Ordenación por inserción",
      description:
        "Construye un prefijo ordenado insertando cada elemento en su posición con desplazamientos hacia la derecha.",
      complexity: "O(n²)",
    },
    "merge-sort": {
      title: "Ordenación por Fusión",
      description:
        "Divide el array de forma recursiva y fusiona mitades ordenadas con una fusión estable.",
      complexity: "O(n log n)",
    },
    "quick-sort": {
      title: "Ordenación Rápida",
      description:
        "Particiona alrededor de un pivote y ordena sub-arrays recursivamente con divide y vencerás.",
      complexity: "O(n log n)",
    },
    bfs: {
      title: "BFS",
      description:
        "La búsqueda en anchura recorre un grafo por capas con una cola y encuentra los caminos con menos aristas.",
      complexity: "O(V + E)",
    },
    dfs: {
      title: "DFS",
      description:
        "La búsqueda en profundidad sigue cada camino hasta el fondo y luego retrocede usando la pila de llamadas.",
      complexity: "O(V + E)",
    },
    "topological-sort": {
      title: "Ordenación topológica",
      description:
        "Ordena los nodos de un grafo dirigido acíclico para que todas las aristas apunten hacia delante (algoritmo de Kahn).",
      complexity: "O(V + E)",
    },
    kruskal: {
      title: "Kruskal",
      description:
        "Árbol de expansión mínima formado con las aristas más baratas que no cierran un ciclo (union-find).",
      complexity: "O(E log E)",
    },
    prim: {
      title: "Prim",
      description:
        "Árbol de expansión mínima que crece desde un nodo tomando siempre la arista más barata que sale del árbol.",
      complexity: "O(E log V)",
    },
    dijkstra: {
      title: "Dijkstra",
      description:
        "Caminos más cortos desde un nodo en un grafo con pesos no negativos, usando una cola de prioridad.",
      complexity: "O((V + E) log V)",
    },
  },
  cheatSheet: {
    backToLesson: "Volver a {{lesson}}",
    backToHome: "Volver a la portada",
    eyebrow: "Chuleta",
    title: "Complejidades de un vistazo",
    subtitle:
      "El tiempo y la memoria de cada estructura y algoritmo de la ruta, en una sola página. Pulsa un nombre para abrir su lección.",
    bigOLink: "¿Aún no sabes leer O(n)? Empieza por la lección de Big-O",
  },
} as const;
