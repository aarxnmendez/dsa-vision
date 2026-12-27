export const catalog = {
  home: {
    eyebrow: "Algoritmos, paso a paso",
    titleStart: "Aprende algoritmos",
    titleHighlight: "viéndolos funcionar",
    subtitle:
      "Una ruta guiada de lecciones interactivas. Cada paso está explicado, puedes usar tus propios datos y el código es real: Python, JavaScript, Java y C.",
    start: "Empezar la ruta",
    continue: "Continuar: {{title}}",
    demoAria: "Ordenación por selección funcionando como ejemplo",
    demoPause: "Pausar el ejemplo",
    demoPlay: "Reproducir el ejemplo",
    demoOpen: "Abrir la lección de ordenación por selección",
    routeTitle: "La ruta",
    routeSubtitle:
      "De Big-O a la programación dinámica. Síguela en orden o salta directamente a cualquier lección.",
    lessons_one: "{{count}} lección",
    lessons_other: "{{count}} lecciones",
    cheatSheetLink: "Tabla de complejidades",
    cheatSheetText: "Toda la ruta en una página",
    costs: {
      constant: "Apilar un valor",
      logarithmic: "Búsqueda binaria",
      linear: "Búsqueda secuencial",
      linearithmic: "Ordenación por fusión",
      quadratic: "Ordenación por selección",
      exponential: "Fibonacci sin memoria",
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
  table: {
    structuresTitle: "Estructuras de datos",
    algorithmsTitle: "Algoritmos de búsqueda, ordenación y recorrido",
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
    techniquesTitle: "Algoritmos voraces y programación dinámica",
    approach: "Técnica",
    approaches: { greedy: "Voraz", dynamic: "Programación dinámica" },
    notes: {
      array: "Array: insertar y eliminar al final es O(1); en medio hay que desplazar elementos, O(n).",
      linkedList: "Lista enlazada: insertar y eliminar es O(1) en la cabeza. Llegar a cualquier otra posición es O(n).",
      stackQueue: "Pila y cola: solo la cima o el frente son accesibles directamente (consultar es O(1)); leer un elemento cualquiera es O(n).",
      hashTables:
        "Tablas hash y conjuntos: los costes son de media. Si muchas claves chocan pasan a O(n), y no hay acceso por posición: para eso hay que recorrerlos.",
      searchTrees:
        "Árbol binario de búsqueda: los costes son de media. Si los valores llegan ordenados acaba siendo una lista y pasan a O(n); el árbol AVL asegura O(log n) siempre.",
      heap: "Montículo: solo la cima es accesible directamente, y eliminar es extraerla. Cualquier otro valor hay que buscarlo, O(n).",
      techniques:
        "n es el número de actividades, de monedas o de objetos. C es la cantidad a pagar y W, la capacidad de la mochila. En la subsecuencia, n y m son las letras de cada texto.",
    },
  },
  emptyResults: "Ningún algoritmo coincide con tu búsqueda.",
  algorithms: {
    array: {
      title: "Array",
      description:
        "Elementos seguidos en memoria: leer por índice es O(1), insertar o eliminar en medio es O(n).",
      complexity: "O(1)–O(n)",
    },
    "linked-list": {
      title: "Lista enlazada",
      description:
        "Nodos unidos por punteros, en versión simple, doble y circular.",
      complexity: "O(1)–O(n)",
    },
    stack: {
      title: "Pila",
      description:
        "El último en entrar es el primero en salir (LIFO).",
      complexity: "O(1)–O(n)",
    },
    queue: {
      title: "Cola",
      description:
        "El primero en entrar es el primero en salir (FIFO).",
      complexity: "O(1)",
    },
    graph: {
      title: "Grafo",
      description:
        "Nodos y aristas como lista o matriz de adyacencia: construye tu grafo y compara costes.",
      complexity: "O(1)–O(V²)",
    },
    "hash-table": {
      title: "Tabla hash",
      description:
        "Parejas clave y valor repartidas en cubos: una cuenta dice dónde está cada una.",
      complexity: "O(1)–O(n)",
    },
    "open-addressing": {
      title: "Direccionamiento abierto",
      description:
        "Una tabla hash sin listas: si la casilla está ocupada, se salta a otra.",
      complexity: "O(1)–O(n)",
    },
    set: {
      title: "Conjunto",
      description:
        "Valores sin repetidos: quitar duplicados, unión, intersección y diferencia.",
      complexity: "O(n)",
    },
    "binary-search-tree": {
      title: "Árbol binario de búsqueda",
      description:
        "Menores a la izquierda y mayores a la derecha: cada comparación descarta una rama entera.",
      complexity: "O(log n)–O(n)",
    },
    "tree-traversals": {
      title: "Recorridos de árboles",
      description:
        "Inorden, preorden, postorden y por niveles: cuatro formas de visitar todos los nodos de un árbol.",
      complexity: "O(n)",
    },
    "avl-tree": {
      title: "Árbol AVL",
      description:
        "Un árbol de búsqueda que se equilibra solo con rotaciones, así que nunca acaba siendo una lista.",
      complexity: "O(log n)",
    },
    heap: {
      title: "Montículo",
      description:
        "Un árbol completo guardado en un array, con el mayor o el menor valor siempre en la cima.",
      complexity: "O(log n)",
    },
    "heap-sort": {
      title: "Ordenación por montículo",
      description:
        "Convierte el array en un montículo y va llevando la cima al final, hasta que todo queda ordenado.",
      complexity: "O(n log n)",
    },
    "binary-search": {
      title: "Búsqueda binaria",
      description:
        "Encuentra un valor en un array ordenado descartando la mitad en cada paso.",
      complexity: "O(log n)",
    },
    "sequential-search": {
      title: "Búsqueda secuencial",
      description:
        "Mira los elementos uno a uno hasta encontrar el objetivo o llegar al final.",
      complexity: "O(n)",
    },
    "selection-sort": {
      title: "Ordenación por selección",
      description:
        "Busca el menor de los que quedan y lo intercambia a su posición.",
      complexity: "O(n²)",
    },
    "insertion-sort": {
      title: "Ordenación por inserción",
      description:
        "Inserta cada elemento en su sitio dentro de la parte ya ordenada.",
      complexity: "O(n²)",
    },
    "merge-sort": {
      title: "Ordenación por fusión",
      description:
        "Parte el array por la mitad una y otra vez y fusiona las mitades ya ordenadas.",
      complexity: "O(n log n)",
    },
    "quick-sort": {
      title: "Ordenación rápida",
      description:
        "Reparte los elementos a los lados de un pivote y repite con cada lado.",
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
    "activity-selection": {
      title: "Selección de actividades",
      description:
        "Elige el máximo de actividades sin que coincidan. Una estrategia voraz que funciona, si la regla es buena.",
      complexity: "O(n log n)",
    },
    fibonacci: {
      title: "Fibonacci con memoria",
      description:
        "El árbol de llamadas repite trabajo, y al guardar los resultados desaparece.",
      complexity: "O(2ⁿ)–O(n)",
    },
    "coin-change": {
      title: "Cambio de monedas",
      description:
        "Pagar con las menos monedas posibles: la voraz a veces falla y la programación dinámica no.",
      complexity: "O(n · C)",
    },
    knapsack: {
      title: "Mochila 0/1",
      description:
        "El mayor valor que cabe en una mochila, con una tabla que se rellena casilla a casilla.",
      complexity: "O(n · W)",
    },
    "longest-common-subsequence": {
      title: "Subsecuencia común más larga",
      description:
        "Lo que dos textos tienen en común, en el mismo orden: la idea de git diff.",
      complexity: "O(n · m)",
    },
  },
} as const;
