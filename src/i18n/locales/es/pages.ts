export const pages = {
  binarySearch: {
    title: "Búsqueda binaria",
    description:
      "Búsqueda divide y vencerás en un array ordenado que divide el intervalo activo a cada paso.",
    customInputHint:
      "Los valores se ordenan automáticamente para la búsqueda binaria.",
    complexity: {
      time: {
        title: "Tiempo logarítmico",
        text: "El tiempo de ejecución crece logarítmicamente respecto al tamaño de entrada. Al dividir el espacio de búsqueda a cada paso, sigue siendo extremadamente rápido incluso con conjuntos de datos masivos.",
      },
      space: {
        title: "Espacio constante",
        text: "El algoritmo usa una cantidad fija de memoria adicional (solo punteros), independientemente del tamaño del array.",
      },
    },
  },
  sequentialSearch: {
    title: "Búsqueda secuencial",
    description:
      "Recorre el array desde el primer índice hasta el último comparando cada elemento con el objetivo.",
    customInputHint:
      "Introduce valores en cualquier orden. El array no se ordena para la búsqueda lineal.",
    complexity: {
      time: {
        title: "Tiempo lineal",
        text: "En el peor caso se inspecciona cada elemento una vez, así que el tiempo crece proporcionalmente a la longitud: O(n).",
      },
      space: {
        title: "Espacio constante",
        text: "Solo hace falta el índice del bucle y unas pocas variables: O(1) de espacio auxiliar.",
      },
    },
  },
  selectionSort: {
    title: "Ordenación por selección",
    description:
      "Ordenación que selecciona el mínimo en cada paso y lo intercambia hacia adelante, trabajando directamente sobre el array.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación por selección los ordenará en el propio array.",
    complexity: {
      time: {
        title: "Tiempo cuadrático",
        text: "La ordenación por selección compara elementos en bucles anidados, resultando en tiempo O(n²) en casos típicos.",
      },
      space: {
        title: "Espacio constante",
        text: "El algoritmo ordena directamente sobre el array, usando solo memoria extra constante para índices e intercambios.",
      },
    },
  },
  insertionSort: {
    title: "Ordenación por inserción",
    description:
      "Ordenación que inserta cada elemento en el prefijo ordenado creciente a la izquierda, sin copias adicionales del array.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación por inserción los ordenará en el propio array.",
    complexity: {
      time: {
        title: "Tiempo cuadrático adaptativo",
        text: "La ordenación por inserción corre en O(n) con entrada ya ordenada y O(n²) en casos promedio y peor por comparaciones y desplazamientos anidados.",
      },
      space: {
        title: "Espacio constante",
        text: "El algoritmo ordena directamente sobre el array, usando solo memoria extra constante para la clave e índices del bucle.",
      },
    },
  },
  mergeSort: {
    title: "Ordenación por Fusión",
    description:
      "Ordenación estable de tipo divide y vencerás que fusiona sub-arrays ordenados con memoria auxiliar.",
    customInputHint:
      "Introduce entre 4 y 20 valores en cualquier orden. La Ordenación por Fusión usa espacio extra al fusionar niveles del árbol.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(n)",
    },
    complexity: {
      time: {
        title: "Tiempo log-lineal",
        text: "La Ordenación por Fusión siempre ejecuta en O(n log n) porque cada nivel procesa los n elementos una vez en log n niveles de división.",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "La fase de fusión copia elementos en buffers auxiliares, requiriendo O(n) de espacio extra en implementaciones recursivas habituales.",
      },
    },
  },
  quickSort: {
    title: "Ordenación Rápida",
    description:
      "Algoritmo de ordenación de tipo divide y vencerás que particiona alrededor de un pivote y ordena los sub-arrays de forma recursiva.",
    customInputHint:
      "Introduce valores en cualquier orden. Quicksort los ordenará en el propio array.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(log n)",
    },
    complexity: {
      time: {
        title: "Tiempo logarítmico promedio",
        text: "Quicksort con pivote aleatorio elige un pivote aleatorio en cada partición, manteniendo profundidad de recursión esperada O(log n). Los casos promedio y mejor se ejecutan en O(n log n); una secuencia de pivotes desafortunada puede llegar a O(n²).",
      },
      space: {
        title: "Pila de recursión logarítmica",
        text: "La partición trabaja sobre el propio array con memoria auxiliar O(1), pero las llamadas recursivas consumen espacio de pila O(log n) en promedio y O(n) en el peor caso.",
      },
    },
  },
  array: {
    title: "Array",
    description:
      "Estructura de memoria contigua con acceso O(1) por índice y desplazamientos O(n) en inserciones y eliminaciones.",
    complexity: {
      time: {
        title: "Complejidad mixta",
        text: "El acceso por índice es O(1), pero inserciones y eliminaciones lejos del final pueden desplazar hasta n elementos, costando O(n).",
      },
      space: {
        title: "Almacenamiento contiguo",
        text: "Los elementos se guardan en ranuras de memoria adyacentes. La estructura usa espacio O(n) para n valores más capacidad reservada.",
      },
    },
  },
  linkedList: {
    title: "Lista enlazada",
    description:
      "Nodos con punteros en variantes simple, doble y circular con operaciones O(1) en la cabeza.",
    complexity: {
      time: {
        title: "Complejidad basada en punteros",
        text: "Con punteros a cabeza y cola, insertar en cabeza y cola es O(1). Eliminar en cabeza también es O(1). Eliminar en cola sigue siendo O(n) en listas simples; las dobles logran O(1). Búsqueda, acceso por índice e invertir siguen siendo O(n).",
      },
      space: {
        title: "Sobrecarga de nodos",
        text: "Cada nodo almacena un valor más puntero(s). Las listas dobles usan espacio extra para enlaces previos pero permiten recorrido O(1) hacia atrás.",
      },
    },
  },
  queue: {
    title: "Cola",
    seoTitle: "Estructura de Datos Cola",
    description:
      "Estructura FIFO con encolar, desencolar y consultar frente en O(1). La capacidad limitada provoca desbordamiento al encolar.",
    complexity: {
      time: {
        title: "Operaciones nucleares en tiempo constante",
        text:
          "Con punteros de frente y final (o buffer circular), encolar y consultar el frente son O(1). Desencolar es O(1) si el frente avanza sin desplazar todo el arreglo; shift o pop(0) en un arreglo simple es O(n). Vaciar todos los elementos requiere O(n).",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "La complejidad espacial es O(n) según los elementos almacenados, más O(1) para los punteros de frente y final.",
      },
    },
  },
  graph: {
    title: "Grafo",
    seoTitle: "Estructura de datos grafo: lista y matriz de adyacencia",
    description:
      "Nodos unidos por aristas. Compara cómo los guardan una lista y una matriz de adyacencia y cuánto cuesta cada operación.",
    complexity: {
      time: {
        title: "Depende de la representación",
        text:
          "Con lista de adyacencia, añadir un nodo es O(1), consultar o cambiar aristas es O(deg u) y eliminar un nodo es O(V + E). Con matriz, las operaciones de aristas son O(1), listar vecinos o añadir un nodo es O(V) y eliminar un nodo es O(V²).",
      },
      space: {
        title: "Lista: O(V + E), matriz: O(V²)",
        text:
          "Una lista solo guarda las aristas que existen. Una matriz reserva una celda para cada pareja posible de nodos, se use o no.",
      },
    },
  },
  bfs: {
    title: "Búsqueda en anchura (BFS)",
    seoTitle: "Visualizador de búsqueda en anchura (BFS)",
    description:
      "Recorre un grafo por capas con una cola. BFS encuentra el camino con menos aristas desde el nodo inicial.",
    complexity: {
      time: {
        title: "Lineal en el tamaño del grafo",
        text: "Cada nodo se encola y desencola una vez, y cada arista se revisa como mucho dos veces en un grafo no dirigido, así que BFS cuesta O(V + E) con listas de adyacencia.",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "El conjunto de visitados y la cola guardan como mucho V nodos: O(V) de espacio extra.",
      },
    },
  },
  dfs: {
    title: "Búsqueda en profundidad (DFS)",
    seoTitle: "Visualizador de búsqueda en profundidad (DFS)",
    description:
      "Sigue cada camino tan lejos como pueda y luego retrocede. DFS usa recursión, así que la pila de llamadas guarda el camino actual.",
    complexity: {
      time: {
        title: "Lineal en el tamaño del grafo",
        text: "Cada nodo se visita una vez y cada arista se revisa como mucho dos veces: O(V + E) con listas de adyacencia.",
      },
      space: {
        title: "Recursión de hasta V niveles",
        text: "El conjunto de visitados y la pila de llamadas pueden llegar a V entradas en un camino largo: O(V) de espacio extra.",
      },
    },
  },
  topologicalSort: {
    title: "Ordenación topológica",
    seoTitle: "Visualizador de ordenación topológica (algoritmo de Kahn)",
    description:
      "Ordena los nodos de un grafo dirigido acíclico para que todas las aristas apunten hacia delante, usando grados de entrada y una cola (algoritmo de Kahn).",
    complexity: {
      time: {
        title: "Lineal en el tamaño del grafo",
        text: "Contar los grados de entrada recorre cada arista una vez, y cada nodo entra en la cola una vez: O(V + E).",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "La tabla de grados, la cola y el resultado guardan como mucho V entradas cada uno: O(V).",
      },
    },
  },
  kruskal: {
    title: "Algoritmo de Kruskal",
    seoTitle: "Visualizador del árbol de expansión mínima de Kruskal",
    description:
      "Construye un árbol de expansión mínima tomando aristas de la más ligera a la más pesada y descartando las que cerrarían un ciclo.",
    complexity: {
      time: {
        title: "Lo domina ordenar las aristas",
        text: "Ordenar cuesta O(E log E). Con union-find (compresión de caminos y unión por rango) cada find es casi O(1), así que el total es O(E log E).",
      },
      space: {
        title: "Aristas más union-find",
        text: "La lista ordenada de aristas ocupa O(E) y los padres de union-find O(V): O(V + E).",
      },
    },
  },
  prim: {
    title: "Algoritmo de Prim",
    seoTitle: "Visualizador del árbol de expansión mínima de Prim",
    description:
      "Hace crecer un árbol de expansión mínima desde un nodo inicial, añadiendo siempre la arista más barata que sale del árbol.",
    complexity: {
      time: {
        title: "Logarítmico por arista",
        text: "Con un montículo binario, cada arista entra y sale como mucho una vez: O(E log E), que equivale a O(E log V).",
      },
      space: {
        title: "Montículo de aristas candidatas",
        text: "La cola de prioridad puede guardar hasta E aristas y el árbol V nodos: O(V + E).",
      },
    },
  },
  dijkstra: {
    title: "Algoritmo de Dijkstra",
    seoTitle: "Visualizador de caminos más cortos de Dijkstra",
    description:
      "Encuentra el camino más corto desde un nodo a todos los demás en un grafo con pesos no negativos, usando una cola de prioridad.",
    complexity: {
      time: {
        title: "Logarítmico por relajación",
        text: "Con un montículo binario, cada nodo se fija una vez y cada relajación con éxito inserta una entrada: O((V + E) log V).",
      },
      space: {
        title: "Distancias más montículo",
        text: "Las distancias y predecesores ocupan O(V), y el montículo perezoso puede guardar hasta E entradas: O(V + E).",
      },
    },
  },
  stack: {
    title: "Pila",
    description:
      "Estructura LIFO con apilar, desapilar y consultar tope en O(1). Capacidad limitada provoca desbordamiento al apilar.",
    complexity: {
      time: {
        title: "Operaciones en tiempo constante",
        text: "Apilar, desapilar y consultar tope acceden solo al puntero de cima en O(1) sin importar la cantidad de elementos. Operaciones que recorren toda la estructura, como vaciar, corren en O(n).",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "La complejidad espacial es O(n) proporcional al máximo de elementos almacenados, más O(1) para el puntero de cima.",
      },
    },
  },
  codeLanguages: {
    aria: "Lenguaje del código",
    names: {
      python: "Python",
      javascript: "JavaScript",
      java: "Java",
      c: "C",
      pseudocode: "Pseudocódigo",
    },
    short: {
      python: "Python",
      javascript: "JS",
      java: "Java",
      c: "C",
      pseudocode: "Pseudo",
    },
  },
} as const;
