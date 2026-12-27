/**
 * Títulos y descripciones para buscadores y vistas previas de enlaces. Los títulos
 * no pasan de 60 caracteres con el sufijo ni las descripciones de 160.
 */
export const seo = {
  siteUrl: "https://www.dsavision.dev",
  titleSuffix: " | DSAVision",
  home: {
    title: "DSAVision - Algoritmos y estructuras de datos paso a paso",
    description:
      "Aprende estructuras de datos y algoritmos viéndolos funcionar: lecciones interactivas paso a paso con código en Python, JavaScript, Java y C.",
  },
  pages: {
    bigO: {
      title: "Notación Big-O: complejidad de algoritmos",
      description:
        "Aprende la notación Big-O de forma interactiva: cuenta operaciones, compara curvas de crecimiento, mejor y peor caso y memoria extra, y ponte a prueba.",
    },
    cheatSheet: {
      title: "Chuleta Big-O: complejidad temporal y espacial",
      description:
        "Complejidad temporal y espacial de arrays, listas, pilas, colas, tablas hash, árboles, montículos, búsqueda, ordenación y grafos, con una lección para cada uno.",
    },
    array: {
      title: "Array (arreglo): visualizador paso a paso",
      description:
        "Mira cómo un array lee, inserta y elimina elementos paso a paso, por qué acceder por índice es O(1) y por qué insertar en medio desplaza a los demás.",
    },
    linkedList: {
      title: "Listas enlazadas: simple, doble y circular",
      description:
        "Inserta, elimina y busca en listas enlazadas simples, dobles y circulares paso a paso, viendo cambiar cada puntero con el código al lado.",
    },
    stack: {
      title: "Pila (stack): visualizador paso a paso",
      description:
        "Apila, desapila y consulta la cima paso a paso. Mira por qué todo es O(1) y qué pasa al desbordarse, con código en Python, JavaScript, Java y C.",
    },
    queue: {
      title: "Cola (queue): visualizador paso a paso",
      description:
        "Encola, desencola y consulta el frente paso a paso. Mira por qué todo es O(1) y cómo una cola guía la búsqueda en anchura, con código real.",
    },
    sequentialSearch: {
      title: "Búsqueda secuencial (lineal) paso a paso",
      description:
        "Mira cómo la búsqueda secuencial compara cada elemento con el objetivo, paso a paso, con la línea de código resaltada en Python, JavaScript, Java y C.",
    },
    binarySearch: {
      title: "Búsqueda binaria paso a paso",
      description:
        "Mira cómo la búsqueda binaria parte un array ordenado por la mitad hasta dar con el objetivo, paso a paso y con el código resaltado. Usa tus números.",
    },
    selectionSort: {
      title: "Selection sort: ordenación por selección",
      description:
        "Mira cómo la ordenación por selección busca el mínimo y lo lleva a su sitio, paso a paso, con cada comparación explicada y código en Python, Java y C.",
    },
    insertionSort: {
      title: "Insertion sort: ordenación por inserción",
      description:
        "Mira cómo la ordenación por inserción coloca cada elemento en la parte ordenada, paso a paso, con cada comparación explicada y código en Python, Java y C.",
    },
    mergeSort: {
      title: "Merge sort: ordenación por fusión paso a paso",
      description:
        "Mira cómo merge sort divide el array y fusiona las mitades ordenadas, paso a paso, con el árbol de recursión y el código en Python, JavaScript, Java y C.",
    },
    quickSort: {
      title: "Quicksort: ordenación rápida paso a paso",
      description:
        "Mira cómo quicksort reparte el array alrededor de un pivote, paso a paso, con el árbol de recursión y el código en Python, JavaScript, Java y C.",
    },
    hashTable: {
      title: "Tabla hash (hash map) paso a paso",
      description:
        "Guarda, busca y elimina en una tabla hash paso a paso: la función hash, las colisiones, la carga y cómo crece, con código en Python, JavaScript, Java y C.",
    },
    openAddressing: {
      title: "Direccionamiento abierto: sondeo lineal y doble hash",
      description:
        "Resuelve colisiones sin listas, paso a paso: sondeo lineal, doble hash y por qué borrar deja una marca, con código en Python, JavaScript, Java y C.",
    },
    set: {
      title: "Conjuntos (set): unión, intersección y diferencia",
      description:
        "Quita repetidos y calcula la unión, la intersección y la diferencia de dos conjuntos paso a paso, con código en Python, JavaScript, Java, C y pseudocódigo.",
    },
    binarySearchTree: {
      title: "Árbol binario de búsqueda (BST) paso a paso",
      description:
        "Busca, inserta y elimina en un árbol binario de búsqueda paso a paso, con los tres casos de borrado, la altura a la vista y código en Python, Java y C.",
    },
    treeTraversals: {
      title: "Recorridos de árboles: inorden, preorden…",
      description:
        "Recorre un árbol binario en inorden, preorden, postorden y por niveles, paso a paso, con la pila de llamadas o la cola a la vista y código real.",
    },
    avlTree: {
      title: "Árbol AVL: rotaciones paso a paso",
      description:
        "Inserta y elimina en un árbol AVL y mira cómo se equilibra con rotaciones simples y dobles, paso a paso, con el factor de equilibrio de cada nodo.",
    },
    heap: {
      title: "Montículo (heap): inserción y extracción paso a paso",
      description:
        "Inserta, extrae la cima y construye un montículo de máximos o de mínimos, y mira cada intercambio a la vez en el árbol y en el array que lo guarda.",
    },
    heapSort: {
      title: "Heapsort: ordenación por montículo paso a paso",
      description:
        "Mira cómo heapsort convierte el array en un montículo y lleva la cima al final una y otra vez, en el árbol y en el array, con código en Python, JavaScript, Java y C.",
    },
    graph: {
      title: "Grafos: lista y matriz de adyacencia",
      description:
        "Crea tu propio grafo y compara cómo lo guardan una lista y una matriz de adyacencia, y cuánto cuesta añadir, quitar y buscar aristas en cada una.",
    },
    bfs: {
      title: "Búsqueda en anchura (BFS) paso a paso",
      description:
        "Mira cómo la búsqueda en anchura recorre un grafo por capas con una cola y encuentra el camino con menos aristas, paso a paso y con código real.",
    },
    dfs: {
      title: "Búsqueda en profundidad (DFS) paso a paso",
      description:
        "Mira cómo la búsqueda en profundidad sigue cada camino hasta el fondo y retrocede, paso a paso, con la pila de llamadas y el código junto al grafo.",
    },
    topologicalSort: {
      title: "Ordenación topológica (algoritmo de Kahn)",
      description:
        "Mira cómo el algoritmo de Kahn ordena un grafo dirigido acíclico con grados de entrada y una cola, paso a paso y con la línea de código resaltada.",
    },
    kruskal: {
      title: "Kruskal: árbol de expansión mínima paso a paso",
      description:
        "Mira cómo el algoritmo de Kruskal construye un árbol de expansión mínima con las aristas más ligeras, sin cerrar ciclos, paso a paso y con union-find.",
    },
    prim: {
      title: "Prim: árbol de expansión mínima paso a paso",
      description:
        "Mira cómo el algoritmo de Prim hace crecer un árbol de expansión mínima desde un nodo, añadiendo siempre la arista más barata, paso a paso y con código.",
    },
    dijkstra: {
      title: "Algoritmo de Dijkstra paso a paso",
      description:
        "Mira cómo el algoritmo de Dijkstra encuentra el camino más corto a cada nodo con una cola de prioridad, paso a paso y con código en Python, Java y C.",
    },
    activitySelection: {
      title: "Selección de actividades: algoritmo voraz",
      description:
        "Mira cómo un algoritmo voraz elige el máximo de actividades sin que coincidan, y por qué otras reglas fallan, paso a paso y con código en Python, Java y C.",
    },
    fibonacci: {
      title: "Fibonacci: recursión, memoización y tabla",
      description:
        "Mira el árbol de llamadas de Fibonacci y cómo la programación dinámica lo reduce guardando resultados: recursión, memoización y tabla, paso a paso.",
    },
    coinChange: {
      title: "Cambio de monedas: voraz y dinámica",
      description:
        "Paga una cantidad con el mínimo de monedas: mira cuándo falla el algoritmo voraz y cómo lo resuelve la programación dinámica, paso a paso y con código.",
    },
    knapsack: {
      title: "Mochila 0/1: programación dinámica",
      description:
        "Rellena la tabla de la mochila 0/1 casilla a casilla y recupera qué objetos van dentro, paso a paso y con código en Python, JavaScript, Java y C.",
    },
    lcs: {
      title: "Subsecuencia común más larga (LCS)",
      description:
        "Rellena la tabla de la LCS letra a letra y recupera lo que dos textos tienen en común, la idea de git diff, con código en Python, JavaScript, Java y C.",
    },
  },
  notFound: {
    title: "Página no encontrada",
    description: "La dirección no corresponde a ninguna página de DSAVision.",
  },
  /** Texto que leen buscadores y herramientas de IA antes de que arranque la app. */
  fallback: {
    lessonsHeading: "Lecciones",
    otherLanguage: "Read in English",
  },
  /** La imagen de las vistas previas de enlaces: su descripción y los textos que lleva. */
  previewImage: {
    homeAlt: "DSAVision. Aprende algoritmos viéndolos funcionar.",
    lessonAlt: "{lesson} paso a paso en DSAVision",
    time: "Tiempo",
    space: "Espacio",
  },
} as const;
