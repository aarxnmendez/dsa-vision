export const pages = {
  binarySearch: {
    title: "Búsqueda binaria",
    description:
      "Encuentra un valor en un array ordenado descartando la mitad de los elementos en cada paso.",
    customInputHint:
      "Los valores se ordenan automáticamente para la búsqueda binaria.",
    complexity: {
      time: {
        title: "Tiempo logarítmico",
        text: "Cada paso descarta la mitad de lo que queda, así que duplicar los datos solo añade un paso más. En un millón de elementos bastan unas 20 comparaciones.",
      },
      space: {
        title: "Espacio constante",
        text: "Solo se guardan tres índices (low, mid y high), sea cual sea el tamaño del array.",
      },
    },
  },
  sequentialSearch: {
    title: "Búsqueda secuencial",
    description:
      "Recorre el array de izquierda a derecha y compara cada elemento con el objetivo.",
    customInputHint:
      "Introduce valores en cualquier orden. El array no se ordena para la búsqueda lineal.",
    complexity: {
      time: {
        title: "Tiempo lineal",
        text: "En el peor caso se mira cada elemento una vez, así que el tiempo crece igual que el array: O(n).",
      },
      space: {
        title: "Espacio constante",
        text: "Solo hace falta el índice del bucle: O(1) de espacio extra.",
      },
    },
  },
  selectionSort: {
    title: "Ordenación por selección",
    description:
      "En cada pasada busca el mínimo de lo que queda y lo intercambia a su posición final.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación por selección los ordenará en el propio array.",
    complexity: {
      time: {
        title: "Tiempo cuadrático",
        text: "La ordenación por selección busca el mínimo entre todos los elementos que quedan, una vez por posición: siempre hace las mismas comparaciones, O(n²), aunque el array ya esté ordenado.",
      },
      space: {
        title: "Espacio constante",
        text: "Ordena sobre el propio array: solo necesita unos índices y una variable para el intercambio.",
      },
    },
  },
  insertionSort: {
    title: "Ordenación por inserción",
    description:
      "Toma los elementos de uno en uno y los inserta en su sitio dentro de la parte ya ordenada.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación por inserción los ordenará en el propio array.",
    complexity: {
      time: {
        title: "Tiempo cuadrático adaptativo",
        text: "La ordenación por inserción cuesta O(n) si el array ya está ordenado, y O(n²) en el caso promedio y en el peor, porque cada elemento puede tener que desplazar a todos los anteriores.",
      },
      space: {
        title: "Espacio constante",
        text: "Ordena sobre el propio array: solo guarda aparte la clave y los índices del bucle.",
      },
    },
  },
  mergeSort: {
    title: "Ordenación por fusión",
    description:
      "Parte el array por la mitad hasta tener trozos de un elemento y los fusiona ya ordenados.",
    customInputHint:
      "Introduce entre 4 y 20 valores en cualquier orden. La ordenación por fusión usa espacio extra al fusionar niveles del árbol.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(n)",
    },
    complexity: {
      time: {
        title: "Tiempo log-lineal",
        text: "Siempre cuesta O(n log n): hay unos log n niveles de división y en cada uno se copian los n elementos.",
      },
      space: {
        title: "Espacio auxiliar lineal",
        text: "Para fusionar hay que copiar los elementos a un array auxiliar: O(n) de espacio extra.",
      },
    },
  },
  quickSort: {
    title: "Ordenación rápida",
    description:
      "Elige un pivote, deja los menores a un lado y los mayores al otro, y repite con cada lado.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación rápida los ordenará en el propio array.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(log n)",
    },
    complexity: {
      time: {
        title: "Tiempo log-lineal de media",
        text: "Si los pivotes parten bien el array, hay unos log n niveles y cada uno cuesta O(n): O(n log n) en total. Con pivotes muy malos, un lado siempre queda vacío y el tiempo llega a O(n²).",
      },
      space: {
        title: "Pila de recursión logarítmica",
        text: "La partición trabaja sobre el propio array, pero las llamadas recursivas ocupan la pila: O(log n) de media y O(n) en el peor caso.",
      },
    },
  },
  array: {
    title: "Array",
    description:
      "Elementos seguidos en memoria: leer por índice es O(1); insertar o eliminar lejos del final, O(n).",
    complexity: {
      time: {
        title: "Depende de la operación",
        text: "Leer por índice es O(1). Insertar o eliminar lejos del final puede mover hasta n elementos: O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "Guardar n valores ocupa O(n), más el sitio que se reserve para crecer.",
      },
    },
  },
  linkedList: {
    title: "Lista enlazada",
    description:
      "Nodos unidos por punteros, en versión simple, doble y circular. Insertar al inicio siempre es O(1).",
    complexity: {
      time: {
        title: "Depende de la posición",
        text: "Con punteros head y tail, insertar en los extremos y eliminar la cabeza es O(1). Eliminar la cola es O(1) en una lista doble y O(n) en las demás. Buscar, llegar a un índice o invertir la lista es O(n).",
      },
      space: {
        title: "Espacio lineal, más los punteros",
        text: "Cada nodo guarda un valor y uno o dos punteros. Las listas dobles ocupan más, pero se pueden recorrer en los dos sentidos.",
      },
    },
  },
  queue: {
    title: "Cola",
    description:
      "El primero en entrar es el primero en salir (FIFO). Encolar, desencolar y consultar el frente es O(1).",
    complexity: {
      time: {
        title: "Operaciones en tiempo constante",
        text:
          "Con punteros al frente y al final, encolar, desencolar y consultar el frente es O(1). Con shift o pop(0) sobre un array, desencolar pasa a ser O(n). Vaciar la cola es O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "Guardar n elementos ocupa O(n), más los dos punteros.",
      },
    },
  },
  hashTable: {
    title: "Tabla hash",
    description:
      "Guarda parejas clave y valor, y encuentra cualquiera con una cuenta: la función hash dice en qué cubo está.",
    complexity: {
      time: {
        title: "Constante de media",
        text: "La función hash lleva directamente al cubo, así que guardar, buscar y eliminar son O(1) de media. Si todas las claves cayeran en el mismo cubo habría que recorrerlas: O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "Se guardan las n parejas y los cubos. Como la tabla crece a la vez que los datos, siempre son O(n) en total.",
      },
    },
  },
  openAddressing: {
    title: "Direccionamiento abierto",
    description:
      "Una tabla hash sin listas: si la casilla de una clave está ocupada, se busca otra dentro de la misma tabla.",
    complexity: {
      time: {
        title: "Constante si hay sitio",
        text: "Mientras quede bastante espacio libre, se miran una o dos casillas: O(1) de media. Al llenarse, los caminos se alargan, y en el peor caso se mira la tabla entera: O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "Todo está en un solo array, sin listas ni punteros. Tiene algunas casillas más que claves, así que ocupa O(n).",
      },
    },
  },
  set: {
    title: "Conjunto",
    description:
      "Una colección sin repetidos que sabe al momento si tiene un valor. Quita duplicados y combina dos grupos.",
    complexity: {
      time: {
        title: "Una pregunta por valor",
        text: "Saber si un valor está en el conjunto es O(1) de media, así que recorrer n valores preguntando por cada uno es O(n). La unión pasa por los dos conjuntos: O(n + m).",
      },
      space: {
        title: "Espacio lineal",
        text: "El conjunto que se obtiene guarda, como mucho, cada valor una vez: O(n), u O(n + m) en la unión.",
      },
    },
  },
  binarySearchTree: {
    title: "Árbol binario de búsqueda",
    description:
      "Cada nodo tiene los valores menores a la izquierda y los mayores a la derecha, así que cada comparación descarta una rama entera.",
    complexity: {
      time: {
        title: "Depende de la altura",
        text: "Buscar, insertar y eliminar bajan por un solo camino: O(h). Con el árbol equilibrado la altura es log n; si los valores llegaron ordenados, el árbol es una lista y la altura es n.",
      },
      space: {
        title: "Espacio lineal",
        text: "Cada valor ocupa un nodo con dos enlaces: O(n). Las versiones recursivas usan además O(h) de pila.",
      },
    },
  },
  treeTraversals: {
    title: "Recorridos de árboles",
    description:
      "Cuatro formas de visitar todos los nodos: inorden, preorden y postorden con la pila de llamadas, y por niveles con una cola.",
    complexity: {
      time: {
        title: "Tiempo lineal",
        text: "Cada nodo se visita exactamente una vez, sea cual sea el orden y la forma del árbol: O(n).",
      },
      space: {
        title: "Lo que espera su turno",
        text: "La pila de llamadas guarda el camino desde la raíz, O(h). La cola del recorrido por niveles puede llegar a guardar un nivel entero, que en un árbol lleno es la mitad de los nodos: O(n).",
      },
    },
  },
  avlTree: {
    title: "Árbol AVL",
    description:
      "Un árbol de búsqueda que se equilibra solo: tras cada cambio, rota los nodos cuyos dos lados difieren en más de un nivel.",
    complexity: {
      time: {
        title: "Tiempo logarítmico garantizado",
        text: "La altura nunca pasa de unas 1,44 · log n, así que buscar, insertar y eliminar son O(log n) también en el peor caso.",
      },
      space: {
        title: "Espacio lineal",
        text: "Cada nodo guarda, además de su valor y sus dos enlaces, su altura: O(n) en total.",
      },
    },
  },
  heap: {
    title: "Montículo",
    description:
      "Un árbol completo guardado en un array, con el mayor o el menor valor siempre a mano. Es la forma habitual de hacer una cola de prioridad.",
    complexity: {
      time: {
        title: "Tiempo logarítmico",
        text: "Al insertar o extraer, un valor sube o baja por un solo camino, y un árbol completo tiene unos log₂ n niveles. Leer la cima es O(1).",
      },
      space: {
        title: "Espacio lineal",
        text: "Solo hace falta el array con los n valores. El árbol sale de los índices, sin guardar ningún enlace.",
      },
    },
  },
  heapSort: {
    title: "Ordenación por montículo",
    description:
      "Convierte el array en un montículo de máximos y va llevando la cima al final, hasta que todo queda ordenado.",
    customInputHint:
      "Introduce valores en cualquier orden. La ordenación por montículo los ordenará en el propio array.",
    complexity: {
      time: {
        title: "Tiempo log-lineal siempre",
        text: "Construir el montículo es O(n) y cada una de las n − 1 extracciones cuesta O(log n). El total es O(n log n) también en el peor caso.",
      },
      space: {
        title: "Espacio constante",
        text: "El montículo y la parte ordenada comparten el mismo array: solo hacen falta unas pocas variables.",
      },
    },
  },
  graph: {
    title: "Grafo",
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
      "El último en entrar es el primero en salir (LIFO). Apilar, desapilar y consultar la cima es O(1).",
    complexity: {
      time: {
        title: "Operaciones en tiempo constante",
        text: "Apilar, desapilar y consultar la cima solo tocan el elemento de arriba, así que son O(1) con cualquier tamaño. Vaciar la pila es O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "Guardar n elementos ocupa O(n), más el puntero a la cima.",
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
  activitySelection: {
    title: "Selección de actividades",
    description:
      "Una sala y varias actividades: cómo elegir el máximo sin que coincidan. La estrategia voraz funciona, pero solo con la regla correcta.",
    complexity: {
      time: {
        title: "Lo que cuesta ordenar",
        text: "Ordenar por la hora de fin es O(n log n), y elegir es pasar una vez por la lista: O(n). Con la regla de la más corta hay que comparar cada una con todas las elegidas, y es O(n²).",
      },
      space: {
        title: "Espacio lineal",
        text: "La lista ordenada y la de elegidas tienen, como mucho, todas las actividades: O(n).",
      },
    },
  },
  fibonacci: {
    title: "Fibonacci con memoria",
    description:
      "El mismo cálculo de tres formas. Guardar los resultados convierte un árbol enorme de llamadas en unas pocas: es la idea de la programación dinámica.",
    complexity: {
      time: {
        title: "De exponencial a lineal",
        text: "Sin memoria, cada llamada hace otras dos y el trabajo casi se dobla con cada número: O(2ⁿ). Con memoria o con tabla, cada F se calcula una vez: O(n).",
      },
      space: {
        title: "Espacio lineal",
        text: "La memoria o la tabla guardan un número por cada F: O(n). Sin memoria también es O(n), por las llamadas que esperan en la pila.",
      },
    },
  },
  coinChange: {
    title: "Cambio de monedas",
    description:
      "Pagar una cantidad con las menos monedas posibles. Coger siempre la más grande parece buena idea, hasta que falla.",
    complexity: {
      time: {
        title: "Una cuenta por cantidad y moneda",
        text: "La programación dinámica prueba las n clases de moneda en cada cantidad, de 1 a C: O(n · C). La voraz solo pasa por las monedas y por las que paga: O(n + C).",
      },
      space: {
        title: "Una casilla por cantidad",
        text: "La tabla tiene una casilla por cada cantidad hasta C: O(C). La voraz solo guarda las monedas que paga, que como mucho también son C.",
      },
    },
  },
  knapsack: {
    title: "Mochila 0/1",
    description:
      "Qué objetos meter en una mochila para llevar el mayor valor sin pasarse de peso. Cada uno va entero o no va.",
    complexity: {
      time: {
        title: "Una cuenta por casilla",
        text: "La tabla tiene una fila por cada uno de los n objetos y una columna por cada kilo hasta W, la capacidad. En cada casilla se comparan dos números: O(n · W).",
      },
      space: {
        title: "La tabla entera",
        text: "Se guarda toda para poder volver atrás y saber qué objetos son: O(n · W). Si solo importa el valor, basta con una fila: O(W).",
      },
    },
  },
  lcs: {
    title: "Subsecuencia común más larga",
    description:
      "Lo que dos textos tienen en común, en el mismo orden. Es la idea que usa git diff para enseñar qué ha cambiado.",
    complexity: {
      time: {
        title: "Una cuenta por casilla",
        text: "La tabla cruza las n letras de un texto con las m del otro, y en cada casilla solo se miran tres vecinas: O(n · m).",
      },
      space: {
        title: "La tabla entera",
        text: "Se guarda toda para poder volver atrás y saber qué letras son: O(n · m). Si solo importa cuántas, basta con dos filas.",
      },
    },
  },
} as const;
