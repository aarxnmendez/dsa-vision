export const explanations = {
  rows: {
    bestCase: "Mejor caso",
    averageCase: "Caso promedio",
    worstCase: "Peor caso",
    space: "Espacio",
    stability: "Estabilidad",
    accessByIndex: "Acceso por índice",
    linearSearch: "Búsqueda lineal",
    insertDeleteEnd: "Insertar / Eliminar (final)",
    insertDeleteMiddle: "Insertar / Eliminar (medio)",
    push: "Apilar",
    pop: "Desapilar",
    peek: "Consultar tope",
    clear: "Vaciar",
    insertHeadTail: "Insertar en cabeza / cola",
    deleteHead: "Eliminar en cabeza",
    deleteTailSingly: "Eliminar en cola (simple)",
    deleteTailDoubly: "Eliminar en cola (doble)",
    searchAccessIndex: "Búsqueda / Acceso por índice",
    reverseInPlace: "Invertir (sin memoria extra)",
  },
  binarySearch: {
    howItWorks:
      "La búsqueda binaria encuentra un valor en un array ordenado partiéndolo por la mitad una y otra vez. Empieza con low y high en los dos extremos, calcula el punto medio (mid) y compara arr[mid] con el objetivo. Si no coinciden, descarta la mitad donde el objetivo no puede estar y repite con la otra, hasta encontrarlo o quedarse sin elementos.",
    keyConcepts: [
      "Array ordenado: la búsqueda binaria solo funciona cuando los elementos están en orden ascendente.",
      "Punteros low, mid y high: marcan los extremos y el centro de lo que queda por buscar.",
      "Divide y vencerás: cada comparación elimina la mitad de los elementos que quedaban.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(1)" },
      { label: "Caso promedio", value: "O(log n)" },
      { label: "Peor caso", value: "O(log n)" },
      { label: "Espacio", value: "O(1)" },
    ],
    whenToUse: [
      "Buscar en arrays ordenados que cambian poco, como tablas de consulta.",
      "Conjuntos de datos grandes donde mirar los elementos uno a uno sería demasiado lento.",
      "Búsquedas repetidas sobre la misma colección ordenada (p. ej. diccionarios, índices).",
    ],
  },
  sequentialSearch: {
    howItWorks:
      "La búsqueda secuencial (o lineal) recorre el array desde el primer elemento. En cada posición compara el elemento con el objetivo; si coinciden, devuelve ese índice. Si llega al final sin ninguna coincidencia, el objetivo no está en el array.",
    keyConcepts: [
      "No hace falta ordenar: funciona con los datos en cualquier orden.",
      "Índice i: recorre 0, 1, 2, … hasta una coincidencia o el final del array.",
      "Salida anticipada: se detiene en cuanto encuentra el objetivo.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(1)" },
      { label: "Caso promedio", value: "O(n)" },
      { label: "Peor caso", value: "O(n)" },
      { label: "Espacio", value: "O(1)" },
    ],
    whenToUse: [
      "Colecciones pequeñas o sin ordenar, donde lo más simple es suficiente.",
      "Búsquedas puntuales, cuando no compensa ordenar los datos para usar la búsqueda binaria.",
      "Listas enlazadas, que solo se pueden recorrer nodo a nodo.",
    ],
  },
  selectionSort: {
    howItWorks:
      "La ordenación por selección mantiene un prefijo ordenado a la izquierda y un sufijo no ordenado a la derecha. Cada paso externo busca el mínimo en la región no ordenada y lo intercambia a la siguiente posición ordenada.",
    keyConcepts: [
      "Prefijo ordenado: los índices 0 a i - 1 quedan en orden final tras cada paso.",
      "Índice externo i: marca la frontera entre prefijo ordenado y sufijo no ordenado.",
      "Escaneo del mínimo: minIdx rastrea el valor más pequeño durante el bucle interno.",
      "Intercambios en el propio array: solo se necesita memoria extra constante además del array.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n²)" },
      { label: "Caso promedio", value: "O(n²)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(1)" },
      { label: "Estabilidad", value: "Inestable" },
    ],
    whenToUse: [
      "Arrays pequeños donde la simplicidad importa más que el rendimiento bruto.",
      "Contextos educativos para ilustrar selección directa sobre el array y pasadas de comparación.",
      "Entornos con memoria limitada donde se requiere espacio auxiliar O(1).",
    ],
  },
  insertionSort: {
    howItWorks:
      "La ordenación por inserción construye un prefijo ordenado a la izquierda un elemento a la vez. Cada paso toma una clave del sufijo no ordenado, la compara de derecha a izquierda contra la partición ordenada, desplaza valores mayores una posición a la derecha e inserta la clave en su posición correcta.",
    keyConcepts: [
      "Prefijo ordenado: los índices 0 a i - 1 están en orden final antes de comenzar el paso i.",
      "Elemento clave: el valor en el índice i que se insertará en la partición ordenada.",
      "Escaneo derecha-izquierda: compara la clave con elementos ordenados y desplaza mayores a la derecha.",
      "Inserción en el propio array: solo se necesita memoria extra constante para índices y la clave.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n)" },
      { label: "Caso promedio", value: "O(n²)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(1)" },
      { label: "Estabilidad", value: "Estable" },
    ],
    whenToUse: [
      "Arrays pequeños o casi ordenados donde el mejor caso adaptativo O(n) ayuda.",
      "Contextos educativos para ilustrar ordenación incremental y desplazamientos.",
      "Escenarios de ordenación online donde los elementos llegan uno a uno.",
    ],
  },
  mergeSort: {
    howItWorks:
      "La Ordenación por Fusión divide repetidamente el array por la mitad hasta que cada segmento tiene un elemento, y luego fusiona pares de hermanos de abajo hacia arriba. Cada fusión compara los frentes de dos listas ordenadas y copia el menor al buffer combinado hasta agotar ambas listas.",
    keyConcepts: [
      "Divide: parte rangos por la mitad hasta casos base de longitud uno.",
      "Conquista: fusiona hermanos ordenados con dos punteros, eligiendo siempre el menor frente.",
      "Fusión estable: valores iguales conservan el orden relativo del segmento izquierdo.",
      "Espacio auxiliar: implementaciones típicas copian a buffers temporales durante la fusión.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n log n)" },
      { label: "Caso promedio", value: "O(n log n)" },
      { label: "Peor caso", value: "O(n log n)" },
      { label: "Espacio", value: "O(n)" },
      { label: "Estabilidad", value: "Estable" },
    ],
    whenToUse: [
      "Listas enlazadas u ordenación externa cuando se requiere O(n log n) estable.",
      "Conjuntos grandes donde el rendimiento log-lineal predecible supera ordenaciones cuadráticas.",
      "Escenarios con estabilidad y memoria auxiliar disponible.",
    ],
  },
  quickSort: {
    howItWorks:
      "La Ordenación Rápida aplica divide y vencerás sobre un array. En cada sub-array activo se elige un pivote según una estrategia, se particiona para que elementos menores o iguales queden a la izquierda y mayores a la derecha, y luego cada lado se ordena recursivamente hasta sub-arrays de un elemento.",
    keyConcepts: [
      "Divide y vencerás: divide en sub-arrays más pequeños, ordénalos independientemente y combina mediante partición.",
      "Selección de pivote: pivotes al inicio o al final con entrada ordenada crean profundidad O(n²); medio o aleatorio mantienen O(n log n) promedio.",
      "Partición: escaneo con índices i y j para reorganizar elementos alrededor del pivote en O(n) por nivel.",
      "Caso base: sub-arrays de cero o un elemento ya están ordenados.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n log n)" },
      { label: "Caso promedio", value: "O(n log n)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(log n) prom., O(n) peor" },
      { label: "Estabilidad", value: "Inestable" },
    ],
    whenToUse: [
      "Ordenación directa sobre el array cuando se requiere O(n log n) promedio.",
      "Conjuntos de datos grandes donde pivotes aleatorios o centrales evitan comportamiento O(n²) patológico.",
      "Sistemas con memoria auxiliar limitada donde una pila de recursión O(log n) es aceptable.",
    ],
  },
  array: {
    howItWorks:
      "Un array guarda sus elementos seguidos en memoria, cada uno con un índice que empieza en 0. Como todos ocupan lo mismo, la posición de cualquiera se calcula al momento: dirección base + índice × tamaño. Por eso leer por índice es muy rápido. En cambio, insertar o eliminar lejos del final obliga a mover los elementos que van detrás.",
    keyConcepts: [
      "Memoria contigua: los índices 0, 1, 2… son posiciones seguidas en la memoria.",
      "Acceso O(1) por índice: la dirección de arr[i] se calcula en un paso, sin recorrer nada.",
      "Desplazamientos O(n): insertar o eliminar al inicio o en el medio mueve todos los elementos que van detrás.",
      "Búsqueda lineal: si no se conoce el índice, hay que mirar los elementos uno a uno.",
    ],
    complexityRows: [
      { label: "Acceso por índice", value: "O(1)" },
      { label: "Búsqueda lineal", value: "O(n)" },
      { label: "Insertar / Eliminar (final)", value: "O(1)" },
      { label: "Insertar / Eliminar (medio)", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Cuando se lee mucho por índice, como en tablas de consulta o buffers.",
      "Cuando se recorren todos los datos: al estar seguidos, la caché del procesador ayuda.",
      "Si se inserta o elimina mucho al inicio, suele convenir una lista enlazada.",
    ],
  },
  linkedList: {
    howItWorks:
      "Una lista enlazada almacena elementos en nodos dispersos en memoria. Cada nodo guarda un valor y puntero(s) a vecinos en lugar de un bloque contiguo. El puntero a cabeza marca la entrada; el recorrido sigue el enlace siguiente (y anterior en listas dobles) hasta nulo o de vuelta a cabeza en variantes circulares.",
    keyConcepts: [
      "Nodos y punteros: los datos viven en objetos nodo enlazados por referencias.",
      "Simple: cada nodo guarda valor + siguiente — memoria mínima, recorrido solo hacia adelante.",
      "Doble: añade enlace anterior para pasos O(1) hacia atrás a costa de espacio extra.",
      "Circular: el enlace de cola vuelve a cabeza — útil para buffers round-robin e iteradores en anillo.",
      "Sin acceso aleatorio: alcanzar índice i requiere O(i) saltos desde la cabeza.",
    ],
    complexityRows: [
      { label: "Insertar en cabeza / cola", value: "O(1) con punteros a cabeza y cola" },
      { label: "Eliminar en cabeza", value: "O(1)" },
      { label: "Eliminar en cola (simple)", value: "O(n) — encontrar penúltimo nodo" },
      { label: "Eliminar en cola (doble)", value: "O(1) con puntero a cola" },
      { label: "Búsqueda / Acceso por índice", value: "O(n)" },
      { label: "Invertir (sin memoria extra)", value: "O(n) tiempo, O(1) espacio" },
      { label: "Espacio", value: "O(n) nodos + sobrecarga de punteros" },
    ],
    whenToUse: [
      "Insertar o eliminar con frecuencia en cabeza o en referencias de nodo conocidas.",
      "Tamaño desconocido o muy variable donde la reasignación contigua es costosa.",
      "Listas de adyacencia, cachés LRU o secuencias tipo playlist.",
      "Preferir arrays cuando necesitas acceso O(1) por índice, localidad de caché o búsqueda binaria.",
    ],
  },
  queue: {
    howItWorks:
      "Una cola es una estructura lineal FIFO (primero en entrar, primero en salir). Los valores entran por el final y salen por el frente. Con punteros explícitos o buffer circular, encolar y desencolar son O(1). Un arreglo dinámico que usa shift o pop(0) en el frente sigue siendo FIFO en la lógica, pero cada desencolado cuesta O(n) porque los elementos restantes se desplazan.",
    keyConcepts: [
      "Orden FIFO: el elemento encolado más antiguo sale primero.",
      "Cola con punteros o buffer circular: O(1) en los extremos sin desplazar todo el arreglo.",
      "Arreglo con shift en el índice 0: semántica FIFO, pero desencolar es O(n) por el movimiento de elementos.",
      "Capacidad limitada: encolar en una cola llena provoca desbordamiento.",
      "Subdesbordamiento: desencolar o consultar frente en cola vacía es inválido y no debe modificar la estructura.",
      "Avance hacia BFS: la búsqueda en anchura en grafos usa una cola para visitar nodos por niveles.",
    ],
    complexityRows: [
      { label: "Encolar", value: "O(1)" },
      { label: "Desencolar", value: "O(1) punteros / O(n) shift" },
      { label: "Consultar frente", value: "O(1)" },
      { label: "Vaciar", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Búsqueda en anchura (BFS) en grafos y árboles.",
      "Planificadores de tareas, colas de impresión y líneas de atención.",
      "Limitación de tasa, brokers de mensajes y cualquier flujo que deba respetar el orden de llegada.",
    ],
  },
  graph: {
    howItWorks:
      "Un grafo es un conjunto de nodos (vértices) unidos por aristas. Las aristas pueden ser dirigidas (un solo sentido) o no dirigidas (ambos sentidos), y pueden llevar un peso, como una distancia o un coste. Una lista de adyacencia guarda, para cada nodo, la lista de sus vecinos. Una matriz de adyacencia es una cuadrícula V × V donde la celda [u][v] dice si hay arista de u a v, o su peso.",
    keyConcepts: [
      "Grado: cuántas aristas tocan un nodo. En un grafo dirigido hay grado de entrada y grado de salida.",
      "Las aristas no dirigidas se guardan dos veces, por eso la matriz es simétrica.",
      "Los grafos dispersos tienen pocas aristas (E cercano a V): una lista no desperdicia nada.",
      "Los grafos densos tienen muchas aristas (E cercano a V²): una matriz es compacta y responde en O(1).",
      "Con conjuntos hash en vez de listas, comprobar una arista pasa a ser O(1) en promedio.",
    ],
    complexityRows: [
      { label: "Añadir nodo", value: "Lista O(1) · Matriz O(V)" },
      { label: "Eliminar nodo", value: "Lista O(V + E) · Matriz O(V²)" },
      { label: "Añadir arista", value: "Lista O(deg u) · Matriz O(1)" },
      { label: "Eliminar arista", value: "Lista O(deg u + deg v) · Matriz O(1)" },
      { label: "¿Hay arista?", value: "Lista O(deg u) · Matriz O(1)" },
      { label: "Vecinos", value: "Lista O(deg u) · Matriz O(V)" },
      { label: "Espacio", value: "Lista O(V + E) · Matriz O(V²)" },
    ],
    whenToUse: [
      "Lista de adyacencia: la opción por defecto para BFS, DFS, Dijkstra y casi cualquier grafo real (disperso).",
      "Matriz de adyacencia: grafos pequeños o densos, o cuando preguntas sin parar si dos nodos están conectados.",
      "Modelar redes sociales, mapas, enlaces web, dependencias o cualquier conjunto de relaciones.",
    ],
  },
  bfs: {
    howItWorks:
      "La búsqueda en anchura empieza en un nodo y visita todos sus vecinos antes de avanzar más lejos. Una cola FIFO guarda la frontera: el nodo inicial se marca como descubierto y se encola, y luego el algoritmo desencola un nodo tras otro y encola cada vecino que aún no se haya descubierto. Así, los nodos se visitan por orden de distancia (en aristas) desde el inicio.",
    keyConcepts: [
      "Cola (FIFO): los nodos se procesan en el orden en que se descubrieron, capa a capa.",
      "Marca los nodos al encolarlos, no al desencolarlos, para que ninguno entre dos veces en la cola.",
      "Las aristas que descubren nodos nuevos forman el árbol BFS: da el camino con menos aristas desde el inicio a cada nodo.",
      "En grafos ponderados BFS no encuentra el camino más barato; para eso se usa Dijkstra.",
      "Funciona en grafos dirigidos y no dirigidos: en uno dirigido solo se siguen las aristas de salida, así que algunos nodos pueden ser inalcanzables desde el inicio.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(V + E)" },
      { label: "Espacio", value: "O(V)" },
      { label: "Camino más corto", value: "Menos aristas (sin pesos)" },
    ],
    whenToUse: [
      "Caminos más cortos en grafos sin pesos: laberintos, cuadrículas, redes sociales (grados de separación).",
      "Recorrido por niveles de árboles y comprobar si un grafo es conexo o bipartito.",
      "Rastreadores web y difusión, donde los nodos cercanos deben alcanzarse primero.",
    ],
  },
  dfs: {
    howItWorks:
      "La búsqueda en profundidad sigue un camino tan lejos como puede antes de retroceder. La versión recursiva marca el nodo actual como visitado y se llama a sí misma sobre el primer vecino no visitado; cuando a un nodo no le quedan vecinos sin visitar, la llamada termina y la búsqueda continúa desde el nodo anterior. La pila de llamadas siempre contiene el camino actual desde el inicio.",
    keyConcepts: [
      "La recursión (o una pila explícita, LIFO) decide el siguiente nodo: siempre el descubierto más recientemente.",
      "El retroceso ocurre cuando una llamada termina: la búsqueda sigue con el siguiente vecino de quien la llamó.",
      "Las aristas usadas para profundizar forman el árbol DFS; las demás llevan a nodos ya visitados.",
      "DFS es la base de la detección de ciclos, la ordenación topológica y las componentes fuertemente conexas.",
      "Funciona en grafos dirigidos y no dirigidos: en uno dirigido solo se siguen las aristas de salida, así que algunos nodos pueden ser inalcanzables desde el inicio.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(V + E)" },
      { label: "Espacio", value: "O(V) de profundidad de recursión" },
      { label: "Orden", value: "Primero en profundidad, luego retrocede" },
    ],
    whenToUse: [
      "Explorar todas las opciones: puzles, laberintos, generar permutaciones y problemas de backtracking.",
      "Detectar ciclos, encontrar componentes conexas y comprobar alcanzabilidad.",
      "En grafos muy profundos, mejor una versión iterativa con pila explícita para evitar desbordar la pila.",
    ],
  },
  topologicalSort: {
    howItWorks:
      "Un orden topológico lista los nodos de un grafo dirigido acíclico (DAG) de forma que cada arista u → v tenga u antes que v. El algoritmo de Kahn cuenta el grado de entrada de cada nodo, mete en una cola todos los de grado 0 y repetidamente saca un nodo, lo añade al orden y elimina sus aristas de salida. Cualquier nodo cuyo grado baje a 0 entra en la cola.",
    keyConcepts: [
      "Grado de entrada: cuántas aristas llegan a un nodo, es decir, cuántos requisitos le faltan.",
      "Solo pueden ir a continuación los nodos con grado 0; puede haber varios órdenes topológicos válidos.",
      "Si algunos nodos nunca llegan a grado 0, el grafo tiene un ciclo y no existe orden topológico.",
      "También hay una variante con DFS: listar los nodos en orden inverso al de finalización de sus llamadas.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(V + E)" },
      { label: "Espacio", value: "O(V)" },
      { label: "Requiere", value: "Grafo dirigido acíclico (DAG)" },
    ],
    whenToUse: [
      "Planificar tareas con dependencias: sistemas de compilación, prerrequisitos de asignaturas, pipelines.",
      "Resolver dependencias de paquetes o módulos antes de instalarlos o compilarlos.",
      "Detectar ciclos en grafos de dependencias.",
    ],
  },
  kruskal: {
    howItWorks:
      "El algoritmo de Kruskal construye un árbol de expansión mínima (MST): un conjunto de aristas que conecta todos los nodos con el menor peso total posible. Ordena todas las aristas por peso y las recorre de la más ligera a la más pesada, añadiendo una arista solo si sus dos extremos siguen en componentes distintos. Una estructura union-find responde a esa pregunta y fusiona los componentes tras cada añadido.",
    keyConcepts: [
      "Elección voraz: la arista más ligera que no crea un ciclo siempre es segura de añadir.",
      "Union-find: find(x) devuelve el representante de un componente y union(a, b) fusiona dos componentes.",
      "Un MST de V nodos tiene exactamente V - 1 aristas; el algoritmo puede parar en cuanto las tiene.",
      "Funciona bien en grafos dispersos y, si el grafo no es conexo, construye un bosque de expansión mínima.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(E log E)" },
      { label: "Espacio", value: "O(V + E)" },
      { label: "Estrategia", value: "Voraz + union-find" },
    ],
    whenToUse: [
      "Diseñar la red más barata que conecte todos los puntos: cableado, carreteras, tuberías.",
      "Clustering: quitar las aristas más pesadas del MST separa los nodos en grupos.",
      "Grafos dispersos donde ya se tiene la lista de aristas.",
    ],
  },
  prim: {
    howItWorks:
      "El algoritmo de Prim también construye un árbol de expansión mínima, pero hace crecer un único árbol desde un nodo inicial. Una cola de prioridad guarda todas las aristas que salen del árbol; el algoritmo toma repetidamente la más barata y, si llega a un nodo fuera del árbol, añade ese nodo y la arista y encola las aristas del nodo nuevo. Las aristas con los dos extremos ya en el árbol se descartan al sacarlas.",
    keyConcepts: [
      "Propiedad del corte: la arista más barata que cruza del árbol al resto del grafo siempre pertenece a algún MST.",
      "Cola de prioridad (montículo mínimo) ordenada por el peso de las aristas.",
      "Versión perezosa: las aristas obsoletas se quedan en el montículo y simplemente se saltan al sacarlas.",
      "Obtiene el mismo peso total que Kruskal; las aristas elegidas pueden variar si hay empates de peso.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(E log V)" },
      { label: "Espacio", value: "O(V + E)" },
      { label: "Estrategia", value: "Voraz + cola de prioridad" },
    ],
    whenToUse: [
      "Árboles de expansión mínima en grafos densos, sobre todo con lista o matriz de adyacencia.",
      "Cuando quieres que el árbol crezca desde un nodo concreto.",
      "Problemas de diseño de redes, igual que Kruskal.",
    ],
  },
  dijkstra: {
    howItWorks:
      "El algoritmo de Dijkstra encuentra el camino más corto desde un nodo inicial a todos los demás cuando todos los pesos son no negativos. Mantiene una distancia provisional para cada nodo (0 para el inicio, ∞ para el resto) y una cola de prioridad de nodos por distancia. Repetidamente fija el nodo más cercano y relaja sus aristas: si pasar por él da a un vecino un camino más corto, se actualizan la distancia y el predecesor del vecino y se vuelve a encolar.",
    keyConcepts: [
      "Relajación: si dist[u] + w < dist[v], se actualiza dist[v] y se recuerda u como predecesor de v.",
      "Cuando un nodo sale de la cola con su distancia actual, esa distancia es definitiva.",
      "Borrado perezoso: las entradas obsoletas de la cola se saltan en vez de actualizarse.",
      "Los pesos negativos rompen el algoritmo; para esos grafos se usa Bellman-Ford.",
      "Funciona en grafos dirigidos y no dirigidos: en uno dirigido solo se siguen las aristas de salida, así que algunos nodos pueden ser inalcanzables desde el inicio.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O((V + E) log V)" },
      { label: "Espacio", value: "O(V + E)" },
      { label: "Requiere", value: "Pesos no negativos" },
    ],
    whenToUse: [
      "Planificación de rutas y navegación: el camino más barato en redes de carreteras o transporte.",
      "Protocolos de enrutamiento de redes (por ejemplo OSPF) y caminos por latencia.",
      "Cualquier problema de caminos más cortos con costes no negativos, desde un origen a muchos destinos.",
    ],
  },
  stack: {
    howItWorks:
      "Una pila es una estructura lineal LIFO (último en entrar, primero en salir). Los elementos se añaden y eliminan estrictamente desde la cima. Apilar inserta en la cima, desapilar elimina el más reciente y consultar tope accede sin modificar la pila.",
    keyConcepts: [
      "Orden LIFO: el elemento apilado más recientemente se elimina primero.",
      "Puntero de cima: apilar, desapilar y consultar tope referencian el índice superior en O(1).",
      "Capacidad limitada: apilar en pila llena provoca desbordamiento.",
      "Subdesbordamiento: desapilar o consultar tope en pila vacía es inválido y no debe modificar la estructura.",
    ],
    complexityRows: [
      { label: "Apilar", value: "O(1)" },
      { label: "Desapilar", value: "O(1)" },
      { label: "Consultar tope", value: "O(1)" },
      { label: "Vaciar", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Mecanismos deshacer/rehacer y navegación del historial del navegador.",
      "Pilas de llamadas en recursión y análisis de expresiones (p. ej. notación postfija).",
      "Algoritmos de backtracking y recorrido DFS en grafos.",
    ],
  },
} as const;
