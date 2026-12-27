export const explanations = {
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
      "La ordenación por selección divide el array en una parte ordenada, a la izquierda, y otra por ordenar, a la derecha. En cada pasada busca el mínimo de la parte por ordenar y lo intercambia con su primer elemento, así que la parte ordenada crece de uno en uno.",
    keyConcepts: [
      "Parte ordenada: los índices 0 a i - 1 ya tienen su valor definitivo al empezar la pasada i.",
      "Índice i: marca dónde acaba la parte ordenada y empieza la que falta.",
      "Búsqueda del mínimo: se guarda el índice del valor más pequeño visto hasta el momento.",
      "Como mucho un intercambio por pasada, y siempre dentro del propio array.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n²)" },
      { label: "Caso promedio", value: "O(n²)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(1)" },
      { label: "Estabilidad", value: "Inestable" },
    ],
    whenToUse: [
      "Arrays pequeños, donde la simplicidad importa más que la velocidad.",
      "Cuando escribir en memoria es caro: hace muy pocos intercambios.",
      "Entornos con poca memoria, porque solo usa O(1) de espacio extra.",
    ],
  },
  insertionSort: {
    howItWorks:
      "La ordenación por inserción funciona como ordenar cartas en la mano. Toma el siguiente elemento (la clave), lo compara de derecha a izquierda con los que ya están ordenados, desplaza los mayores una posición a la derecha y coloca la clave en el hueco que queda.",
    keyConcepts: [
      "Parte ordenada: antes de la pasada i, los índices 0 a i - 1 están ordenados entre sí, pero aún pueden moverse.",
      "Clave: el valor del índice i, que se va a insertar en la parte ordenada.",
      "De derecha a izquierda: se para en cuanto encuentra un valor que no es mayor que la clave.",
      "Trabaja sobre el propio array: solo guarda aparte la clave y un par de índices.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n)" },
      { label: "Caso promedio", value: "O(n²)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(1)" },
      { label: "Estabilidad", value: "Estable" },
    ],
    whenToUse: [
      "Arrays pequeños o casi ordenados, donde se acerca a su mejor caso, O(n).",
      "Como último paso de otros algoritmos, para ordenar los trozos pequeños.",
      "Datos que llegan de uno en uno y tienen que estar siempre ordenados.",
    ],
  },
  mergeSort: {
    howItWorks:
      "La ordenación por fusión parte el array por la mitad una y otra vez, hasta que cada trozo tiene un solo elemento. Después une los trozos de dos en dos: compara el primer valor de cada uno, copia el menor y repite hasta vaciar los dos. Como los trozos ya están ordenados, el resultado también lo está.",
    keyConcepts: [
      "Dividir: cada rango se parte por la mitad hasta llegar a un solo elemento.",
      "Fusionar: dos punteros recorren las dos mitades ordenadas y siempre se copia el menor.",
      "Es estable: si dos valores son iguales, va primero el de la izquierda.",
      "Memoria extra: la fusión necesita copiar los valores a un array auxiliar.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n log n)" },
      { label: "Caso promedio", value: "O(n log n)" },
      { label: "Peor caso", value: "O(n log n)" },
      { label: "Espacio", value: "O(n)" },
      { label: "Estabilidad", value: "Estable" },
    ],
    whenToUse: [
      "Listas enlazadas y datos que no caben en memoria (ordenación externa).",
      "Conjuntos grandes que necesitan un tiempo predecible: siempre es O(n log n).",
      "Cuando los elementos iguales deben conservar su orden y hay memoria de sobra.",
    ],
  },
  quickSort: {
    howItWorks:
      "La ordenación rápida elige un elemento como pivote y reparte los demás: los menores o iguales a su izquierda y los mayores a su derecha. Con eso, el pivote ya está en su posición final. Después repite lo mismo con cada lado, hasta que solo quedan subarrays de un elemento.",
    keyConcepts: [
      "Divide y vencerás: todo el trabajo se hace al particionar, así que al final no hay nada que combinar.",
      "Selección de pivote: con datos ya ordenados, un pivote al inicio o al final lleva a O(n²); el central o uno aleatorio se mantienen en O(n log n) de media.",
      "Partición: j recorre el subarray e i marca dónde acaban los menores o iguales que el pivote. Cuesta O(n) por nivel.",
      "Caso base: subarrays de cero o un elemento ya están ordenados.",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n log n)" },
      { label: "Caso promedio", value: "O(n log n)" },
      { label: "Peor caso", value: "O(n²)" },
      { label: "Espacio", value: "O(log n) prom., O(n) peor" },
      { label: "Estabilidad", value: "Inestable" },
    ],
    whenToUse: [
      "Ordenar arrays en memoria: suele ser de los más rápidos en la práctica.",
      "Conjuntos grandes, con un pivote aleatorio o central para evitar el peor caso, O(n²).",
      "Cuando hay poca memoria extra: de media solo necesita la pila de llamadas, O(log n).",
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
      "Una lista enlazada guarda cada elemento en un nodo, y los nodos pueden estar en cualquier sitio de la memoria. Cada nodo tiene un valor y un puntero al siguiente (next); en las listas dobles, también al anterior (prev). Se entra por la cabeza y se sigue next hasta llegar a null o, en las circulares, hasta volver a la cabeza.",
    keyConcepts: [
      "Nodos y punteros: insertar o eliminar solo cambia un par de enlaces, no mueve elementos.",
      "Simple: cada nodo guarda valor + next. Es la que menos memoria usa y solo se recorre hacia delante.",
      "Doble: añade prev, que permite ir hacia atrás a cambio de más memoria.",
      "Circular: el next de la cola apunta a la cabeza. Sirve para repartir turnos en bucle.",
      "Sin acceso directo: para llegar al índice i hay que dar i saltos desde la cabeza.",
    ],
    complexityRows: [
      { label: "Insertar al inicio / final", value: "O(1) con punteros head y tail" },
      { label: "Eliminar la cabeza", value: "O(1)" },
      { label: "Eliminar la cola (simple)", value: "O(n): hay que llegar al penúltimo" },
      { label: "Eliminar la cola (doble)", value: "O(1) con puntero tail" },
      { label: "Búsqueda / Acceso por índice", value: "O(n)" },
      { label: "Invertir", value: "O(n), con O(1) de espacio" },
      { label: "Espacio", value: "O(n), más los punteros" },
    ],
    whenToUse: [
      "Cuando se inserta o elimina mucho al inicio, o junto a un nodo que ya se tiene.",
      "Cuando el tamaño cambia mucho y no interesa copiar todo a un bloque mayor.",
      "Listas de adyacencia, cachés LRU o listas de reproducción.",
      "Si se necesita leer por índice o usar búsqueda binaria, es mejor un array.",
    ],
  },
  queue: {
    howItWorks:
      "Una cola funciona como la fila de una tienda: el primero en entrar es el primero en salir (FIFO). Los valores entran por el final y salen por el frente. Con un puntero a cada extremo, o con un buffer circular, encolar y desencolar son O(1). Si se usa un array normal y se quita el primer elemento con shift o pop(0), cada salida cuesta O(n), porque los demás se desplazan.",
    keyConcepts: [
      "Orden FIFO: sale primero el elemento que lleva más tiempo esperando.",
      "Con punteros o buffer circular, los dos extremos son O(1) y no se mueve ningún elemento.",
      "Con un array y shift, el resultado es el mismo, pero desencolar pasa a ser O(n).",
      "Desbordamiento (overflow): ocurre al encolar en una cola llena.",
      "Subdesbordamiento (underflow): ocurre al desencolar o consultar una cola vacía.",
      "La búsqueda en anchura (BFS) usa una cola para visitar los nodos de un grafo por niveles.",
    ],
    complexityRows: [
      { label: "Encolar", value: "O(1)" },
      { label: "Desencolar", value: "O(1) con punteros, O(n) con shift" },
      { label: "Consultar el frente", value: "O(1)" },
      { label: "Vaciar", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Búsqueda en anchura (BFS) en grafos y árboles.",
      "Tareas pendientes, colas de impresión y turnos de atención.",
      "Colas de mensajes entre servicios y cualquier proceso que respete el orden de llegada.",
    ],
  },
  hashTable: {
    howItWorks:
      "Una tabla hash guarda parejas de clave y valor en un array de cubos. Para saber en qué cubo va una clave no se busca: se calcula. La función hash convierte la clave en un número, y el resto de dividirlo entre el número de cubos da el índice. Si dos claves caen en el mismo cubo hay una colisión, y las dos se guardan en una lista dentro de él. Cuando hay demasiadas parejas para los cubos que tiene, la tabla crece: dobla los cubos y vuelve a colocar cada clave.",
    keyConcepts: [
      "Función hash: da siempre el mismo número para la misma clave, y tiene que repartir bien las distintas.",
      "Colisión: dos claves en el mismo cubo. No se pueden evitar del todo, así que hay que saber resolverlas.",
      "Encadenamiento: cada cubo guarda una lista con todo lo que cae en él. Es lo que hace esta lección.",
      "Carga: parejas entre cubos. Al pasar de 0,75 la tabla dobla su tamaño, igual que HashMap en Java.",
      "Coste amortizado: crecer es O(n), pero pasa tan pocas veces que cada inserción sale a O(1).",
      "Sumar letras es fácil de seguir, pero «amor» y «roma» chocan siempre. Las funciones de verdad también tienen en cuenta el orden.",
    ],
    complexityRows: [
      { label: "Guardar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Buscar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Eliminar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Crecer", value: "O(n), repartido entre las inserciones" },
      { label: "Recorrerla entera", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Para buscar por un nombre o un identificador en vez de por una posición: usuarios, precios, cachés.",
      "Para contar cuántas veces aparece cada cosa, o recordar lo que ya se ha calculado.",
      "Si hacen falta los datos en orden, o el menor y el mayor, va mejor un árbol de búsqueda.",
      "Ya viene hecha en casi todos los lenguajes: dict en Python, Map en JavaScript y HashMap en Java.",
    ],
  },
  openAddressing: {
    howItWorks:
      "En el direccionamiento abierto cada casilla guarda una sola clave, dentro del propio array. La función hash da la casilla en la que empezar. Si está ocupada por otra clave, se salta a otra, y luego a otra, siempre en el mismo orden: eso es sondear. Para buscar se repite el mismo camino hasta dar con la clave o con una casilla vacía. Al borrar no se puede vaciar la casilla, porque cortaría el camino de otras claves: se deja una marca.",
    keyConcepts: [
      "Sondeo lineal: si la casilla está ocupada, se prueba la siguiente. Es el más sencillo y el que mejor aprovecha la memoria caché.",
      "Agrupamiento: con sondeo lineal, las casillas ocupadas se juntan en grupos, y cuanto más largo es uno, más fácil es que crezca.",
      "Doble hash: una segunda función da el salto de cada clave, así que las que chocan toman caminos distintos.",
      "Marca de borrado: indica que ahí hubo una clave. Una búsqueda pasa de largo, y una inserción puede usar el sitio.",
      "Las marcas también alargan los caminos. Cuando hay muchas, se vuelve a construir la tabla sin ellas.",
      "La tabla nunca se llena: suele crecer al pasar de entre la mitad y tres cuartos de su tamaño.",
    ],
    complexityRows: [
      { label: "Insertar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Buscar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Borrar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Sondeo lineal con media tabla ocupada", value: "Unas 1,5 casillas si la clave está y 2,5 si no" },
      { label: "Sondeo lineal con el 90 % ocupado", value: "Unas 5,5 casillas si está y 50 si no" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Con claves pequeñas y pocas eliminaciones: al estar todo en un array, el procesador lo lee muy rápido.",
      "Cuando la memoria importa: no hacen falta punteros ni listas aparte.",
      "Si se borra mucho, o no se sabe cuántas claves habrá, las listas de la lección anterior dan menos problemas.",
      "Es lo que hay dentro de los diccionarios y conjuntos de Python, y de las tablas de Rust.",
    ],
  },
  set: {
    howItWorks:
      "Un conjunto guarda valores sin repetidos y sin orden. Por dentro es una tabla hash que solo tiene claves, así que saber si un valor está dentro es una cuenta y no una búsqueda. Esa pregunta es la base de todo lo demás. Para quitar repetidos se pregunta por cada valor de la lista antes de añadirlo. Para la intersección y la diferencia se recorre un conjunto y se le pregunta al otro.",
    keyConcepts: [
      "Pertenencia: preguntar si un valor está es O(1) de media. En una lista hay que recorrerla: O(n).",
      "Sin repetidos: añadir un valor que ya está no cambia nada.",
      "Sin orden: no hay primero ni último, y no se puede pedir el valor de una posición.",
      "Unión (A ∪ B): lo que está en uno, en el otro o en los dos.",
      "Intersección (A ∩ B): solo lo que está en los dos. Conviene recorrer el más pequeño.",
      "Diferencia (A − B): lo que está en A y no en B. Es la única de las tres en la que importa el orden.",
    ],
    complexityRows: [
      { label: "Preguntar, añadir o quitar", value: "O(1) de media, O(n) en el peor caso" },
      { label: "Quitar repetidos de una lista", value: "O(n) de media" },
      { label: "Unión", value: "O(n + m) de media" },
      { label: "Intersección", value: "O(min(n, m)) si se recorre el menor" },
      { label: "Diferencia", value: "O(n) de media" },
      { label: "Lo mismo con listas", value: "O(n²) u O(n · m)" },
    ],
    whenToUse: [
      "Para recordar lo que ya se ha visto. Es lo que hacen BFS y DFS con los nodos visitados.",
      "Para quitar duplicados, o saber si los hay sin comparar todos con todos.",
      "Para comparar dos grupos: contactos en común, permisos que faltan, archivos nuevos.",
      "Python lo trae con los operadores |, & y −, y JavaScript, con los métodos union, intersection y difference de Set.",
    ],
  },
  binarySearchTree: {
    howItWorks:
      "Un árbol binario de búsqueda (BST) guarda cada valor en un nodo con hasta dos hijos. La regla es siempre la misma: todo lo que cuelga a la izquierda de un nodo es menor que él, y todo lo que cuelga a la derecha es mayor. Para buscar se empieza en la raíz y cada comparación dice por qué lado seguir, como en la búsqueda binaria. Insertar es buscar hasta encontrar un hueco. Eliminar tiene tres casos, según si el nodo tiene cero, uno o dos hijos.",
    keyConcepts: [
      "La altura (h) es el número de niveles. Es lo que cuesta casi todo: cada operación baja por un solo camino.",
      "Árbol equilibrado: la altura es de unos log n niveles. Con un millón de nodos bastan unas 20 comparaciones.",
      "Árbol degenerado: si los valores entran ya ordenados, cada nodo cuelga del anterior y el árbol es una lista.",
      "Sucesor: el valor que va justo después de otro. Si hay hijo derecho, es el menor de esa rama.",
      "Eliminar con dos hijos: se copia el sucesor en el nodo y luego se quita el sucesor, que tiene un hijo como mucho.",
      "Recorrido inorden: izquierda, nodo, derecha. Da los valores ordenados.",
    ],
    complexityRows: [
      { label: "Buscar", value: "O(log n) de media, O(n) en el peor caso" },
      { label: "Insertar", value: "O(log n) de media, O(n) en el peor caso" },
      { label: "Eliminar", value: "O(log n) de media, O(n) en el peor caso" },
      { label: "Mínimo / máximo", value: "O(h)" },
      { label: "Recorrerlo en orden", value: "O(n)" },
      { label: "Espacio", value: "O(n), más los enlaces" },
    ],
    whenToUse: [
      "Cuando se insertan y eliminan valores sin parar y a la vez hace falta tenerlos ordenados.",
      "Para buscar el mínimo, el máximo, el siguiente valor o todos los de un rango.",
      "Si los datos pueden llegar ordenados, mejor un árbol que se equilibra solo, como el AVL o el rojo-negro.",
      "Si solo importa saber si un valor está, una tabla hash suele ser más rápida.",
    ],
  },
  treeTraversals: {
    howItWorks:
      "Recorrer un árbol es visitar todos sus nodos una vez. Hay dos maneras de hacerlo. En profundidad, la función se llama a sí misma con cada hijo y baja hasta el fondo antes de volver; según cuándo se visita el nodo, el recorrido es preorden (antes que los hijos), inorden (entre el izquierdo y el derecho) o postorden (después de los dos). Por niveles, una cola guarda los nodos pendientes y el árbol se visita de arriba abajo.",
    keyConcepts: [
      "Inorden (izquierda, nodo, derecha): en un árbol de búsqueda da los valores ordenados.",
      "Preorden (nodo, izquierda, derecha): los padres van antes que los hijos. Sirve para copiar un árbol o guardarlo.",
      "Postorden (izquierda, derecha, nodo): los hijos van antes que el padre. Sirve para liberar memoria o calcular alturas y tamaños.",
      "Por niveles: de arriba abajo y de izquierda a derecha. Es la búsqueda en anchura (BFS) en un árbol.",
      "La pila de llamadas hace el trabajo de recordar por dónde volver. También se puede escribir con un bucle y una pila propia.",
    ],
    complexityRows: [
      { label: "Tiempo", value: "O(n) en los cuatro" },
      { label: "Espacio en profundidad", value: "O(h): la pila de llamadas" },
      { label: "Espacio por niveles", value: "O(n): la cola" },
      { label: "h en un árbol equilibrado", value: "O(log n)" },
      { label: "h en un árbol degenerado", value: "O(n)" },
    ],
    whenToUse: [
      "Inorden: sacar los valores de un árbol de búsqueda en orden, o buscar el k-ésimo menor.",
      "Preorden: copiar, guardar o imprimir la estructura de un árbol, como un índice o un árbol de carpetas.",
      "Postorden: borrar un árbol, sumar el tamaño de las carpetas o evaluar una expresión.",
      "Por niveles: encontrar el nodo más cercano a la raíz o trabajar nivel a nivel.",
    ],
  },
  avlTree: {
    howItWorks:
      "Un árbol AVL es un árbol binario de búsqueda con una regla más: en cada nodo, las alturas de los dos lados se diferencian como mucho en un nivel. Se busca, se inserta y se elimina igual que en un árbol de búsqueda normal. Después, al volver hacia la raíz, se comprueba cada nodo del camino, y si alguno se ha desequilibrado se arregla con una o dos rotaciones. Su nombre viene de sus autores, Adelson-Velski y Landis, que lo publicaron en 1962.",
    keyConcepts: [
      "Factor de equilibrio: altura izquierda menos altura derecha. Tiene que ser −1, 0 o +1.",
      "Rotación: un hijo sube, su padre baja y el subárbol que había entre los dos cambia de padre. El orden no se altera.",
      "Caso izquierda-izquierda o derecha-derecha: el peso está por fuera y basta una rotación.",
      "Caso izquierda-derecha o derecha-izquierda: el peso está por dentro. Se rota primero el hijo y después el nodo.",
      "Cada nodo guarda su altura, así que conocer su equilibrio es O(1).",
      "Los árboles rojo-negro siguen una idea parecida, con un equilibrio menos estricto y menos rotaciones.",
    ],
    complexityRows: [
      { label: "Buscar", value: "O(log n)" },
      { label: "Insertar", value: "O(log n), con 2 rotaciones como mucho" },
      { label: "Eliminar", value: "O(log n), con hasta O(log n) rotaciones" },
      { label: "Una rotación", value: "O(1)" },
      { label: "Altura", value: "Menos de 1,45 · log n" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Cuando los datos pueden llegar ordenados y un árbol normal acabaría siendo una lista.",
      "Cuando se busca mucho más de lo que se modifica: es más bajo que un rojo-negro.",
      "Cuando hace falta que ninguna operación sea lenta, ni siquiera en el peor caso.",
      "En la práctica, muchas bibliotecas usan rojo-negros (TreeMap en Java, std::map en C++), que rotan menos al modificar.",
    ],
  },
  heap: {
    howItWorks:
      "Un montículo (heap) es un árbol binario con dos reglas. La primera, que es completo: se llena nivel a nivel y sin huecos, así que cabe en un array sin guardar enlaces. La segunda, que cada padre va por delante de sus hijos: es mayor o igual en un montículo de máximos, y menor o igual en uno de mínimos. Por eso la cima siempre es el valor más importante. Al insertar, el valor entra al final y sube hasta su sitio. Al extraer la cima, el último valor ocupa su lugar y se hunde.",
    keyConcepts: [
      "Índices: el padre de i está en (i − 1) / 2, sin decimales, y sus hijos, en 2i + 1 y 2i + 2.",
      "Subir: un valor recién insertado se intercambia con su padre mientras vaya por delante de él.",
      "Hundir: un valor se intercambia con el hijo que va por delante, el mayor o el menor, hasta que ninguno lo supera.",
      "No está ordenado: solo se sabe cómo va cada padre respecto a sus hijos, no los hermanos entre sí.",
      "Construir: hundir los nodos desde el último con hijos hasta la raíz convierte cualquier array en un montículo en O(n).",
    ],
    complexityRows: [
      { label: "Leer la cima", value: "O(1)" },
      { label: "Insertar", value: "O(log n)" },
      { label: "Extraer la cima", value: "O(log n)" },
      { label: "Construir desde un array", value: "O(n)" },
      { label: "Buscar otro valor", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Colas de prioridad: atender siempre lo más urgente, como hacen los planificadores de tareas.",
      "Algoritmos que piden el mínimo una y otra vez, como Dijkstra o Prim.",
      "Quedarse con los k mayores de muchos datos sin ordenarlos todos.",
      "Si hay que buscar cualquier valor, o recorrerlos en orden, va mejor un árbol de búsqueda.",
      "Ya viene hecho en muchos lenguajes: heapq en Python y PriorityQueue en Java, los dos de mínimos.",
    ],
  },
  heapSort: {
    howItWorks:
      "La ordenación por montículo (heapsort) tiene dos fases. En la primera convierte el array en un montículo de máximos, hundiendo los nodos desde el último con hijos hasta la raíz. En la segunda intercambia la cima, que es el mayor valor, con el último del montículo: ese valor ya está en su sitio, el montículo pierde un elemento y la nueva cima se hunde. Al repetirlo, la parte ordenada crece desde el final hasta ocupar todo el array.",
    keyConcepts: [
      "Dos partes en un mismo array: el montículo a la izquierda y lo ya ordenado a la derecha.",
      "Montículo de máximos: para ordenar de menor a mayor se saca el mayor, que va al final.",
      "Es una selección con un truco: en vez de buscar el máximo en O(n), el montículo lo tiene siempre en la cima.",
      "Hundir: tras cada intercambio, la nueva cima baja por un solo camino, O(log n).",
    ],
    complexityRows: [
      { label: "Mejor caso", value: "O(n log n)" },
      { label: "Caso promedio", value: "O(n log n)" },
      { label: "Peor caso", value: "O(n log n)" },
      { label: "Espacio", value: "O(1)" },
      { label: "Estabilidad", value: "Inestable" },
    ],
    whenToUse: [
      "Cuando hace falta asegurar O(n log n) sin usar memoria extra.",
      "Como red de seguridad de la ordenación rápida: introsort cambia a este método si la recursión se alarga demasiado.",
      "Cuando solo se necesitan los k mayores: basta con parar tras k extracciones.",
      "En la práctica, la ordenación rápida suele ganarle, porque recorre la memoria seguida y aprovecha mejor la caché.",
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
      "Una pila funciona como un montón de platos: el último en entrar es el primero en salir (LIFO). Todo ocurre en la cima. Apilar pone un elemento encima, desapilar quita el de arriba y consultar la cima lo lee sin quitarlo.",
    keyConcepts: [
      "Orden LIFO: sale primero el último elemento que entró.",
      "Puntero top: marca la cima, por eso apilar, desapilar y consultar son O(1).",
      "Desbordamiento (overflow): ocurre al apilar en una pila llena.",
      "Subdesbordamiento (underflow): ocurre al desapilar o consultar una pila vacía.",
    ],
    complexityRows: [
      { label: "Apilar", value: "O(1)" },
      { label: "Desapilar", value: "O(1)" },
      { label: "Consultar la cima", value: "O(1)" },
      { label: "Vaciar", value: "O(n)" },
      { label: "Espacio", value: "O(n)" },
    ],
    whenToUse: [
      "Deshacer y rehacer, o el botón Atrás del navegador.",
      "La pila de llamadas de un programa y la evaluación de expresiones.",
      "Algoritmos de backtracking y búsqueda en profundidad (DFS).",
    ],
  },
  activitySelection: {
    howItWorks:
      "Hay una sala y varias actividades, cada una con su hora de inicio y de fin, y se quiere que quepan todas las posibles sin que coincidan. La solución es una estrategia voraz: se ordenan por la hora de fin, se recorren en ese orden y se elige cada una que empiece cuando la última elegida ya ha acabado. Funciona porque la que acaba antes deja libre el mayor tiempo posible para las demás. Con otras reglas que también parecen buenas, como empezar por la más corta, el resultado puede ser peor.",
    keyConcepts: [
      "Estrategia voraz: en cada paso se elige lo que mejor pinta tiene y no se vuelve atrás.",
      "La regla lo es todo: con la hora de fin acierta siempre, y con la de inicio o la duración puede fallar.",
      "Se puede demostrar: si una solución óptima no tiene la que acaba antes, se cambia su primera actividad por ella y sigue siendo óptima.",
      "Un ejemplo en contra basta para descartar una regla. Un ejemplo a favor no la demuestra.",
      "Una actividad puede empezar a la misma hora a la que acaba otra: no coinciden.",
    ],
    complexityRows: [
      { label: "Ordenar por la hora de fin", value: "O(n log n)" },
      { label: "Recorrer y elegir", value: "O(n)" },
      { label: "Total", value: "O(n log n)" },
      { label: "Espacio", value: "O(n)" },
      { label: "Probar todas las combinaciones", value: "O(2ⁿ)" },
    ],
    whenToUse: [
      "Para repartir algo que solo puede usar uno a la vez: una sala, una máquina, una pista.",
      "Cuando importa cuántas actividades caben. Si cada una tiene un valor distinto, hace falta programación dinámica.",
      "Como modelo de estrategia voraz: Dijkstra, Prim y Kruskal también eligen lo mejor en cada paso.",
    ],
  },
  fibonacci: {
    howItWorks:
      "Cada número de Fibonacci es la suma de los dos anteriores. Escrito tal cual, con recursión, la función se llama a sí misma dos veces y acaba calculando lo mismo muchas veces: el árbol de llamadas crece sin parar. La programación dinámica lo arregla guardando cada resultado. Se puede hacer con recursión y una memoria (de arriba abajo) o sin recursión, rellenando una tabla desde los casos más pequeños (de abajo arriba). En los dos casos, cada valor se calcula una sola vez.",
    keyConcepts: [
      "Subproblemas que se repiten: F(5) necesita F(3) dos veces. Es la señal de que la programación dinámica sirve.",
      "Memoización: antes de calcular se mira si ya está guardado, y al acabar se guarda.",
      "De abajo arriba: se rellena una tabla en un orden en el que lo que hace falta ya está calculado.",
      "Casos base: F(0) = 0 y F(1) = 1. Sin ellos la recursión no acabaría.",
      "Tiempo a cambio de memoria: se guarda un número por cada F y se ahorra casi todo el trabajo.",
    ],
    complexityRows: [
      { label: "Sin memoria", value: "O(2ⁿ) de tiempo y O(n) de pila" },
      { label: "Con memoria", value: "O(n) de tiempo y O(n) de espacio" },
      { label: "Con tabla", value: "O(n) de tiempo y O(n) de espacio" },
      { label: "Con tabla y solo los dos últimos", value: "O(n) de tiempo y O(1) de espacio" },
    ],
    whenToUse: [
      "Cuando una recursión se llama varias veces con los mismos datos.",
      "Con memoria, si solo hacen falta algunos de los subproblemas o si la recursión ya está escrita.",
      "Con tabla, si hacen falta todos: no gasta pila y se puede guardar solo lo último.",
      "Python lo trae hecho: el decorador functools.cache guarda los resultados de una función.",
    ],
  },
  coinChange: {
    howItWorks:
      "Se quiere pagar una cantidad con el menor número de monedas. La estrategia voraz coge siempre la más grande que quepa: es rápida, pero según las monedas que haya puede dar más de las necesarias o quedarse atascada. La programación dinámica calcula lo mejor para cada cantidad, de 0 a la que se pide. Para una cantidad prueba con cada moneda y suma 1 a lo mejor del resto, que ya está en la tabla. Después hace el camino de vuelta para saber qué monedas son.",
    keyConcepts: [
      "Por qué falla la voraz: para pagar 6 con 1, 3 y 4 coge 4 + 1 + 1, cuando 3 + 3 es mejor.",
      "Subestructura óptima: si la mejor forma de pagar 6 acaba en un 3, el resto es la mejor forma de pagar 3.",
      "La cuenta de cada casilla: mejor[t] es el mínimo de mejor[t − moneda] + 1 entre las monedas que caben.",
      "Infinito (∞) marca las cantidades que no se pueden pagar.",
      "Camino de vuelta: al lado de cada casilla se apunta la moneda que ganó, y así se recupera la solución.",
    ],
    complexityRows: [
      { label: "Voraz, con las monedas ordenadas", value: "O(n + C)" },
      { label: "Programación dinámica", value: "O(n · C)" },
      { label: "Espacio", value: "O(C)" },
      { label: "n y C", value: "Clases de moneda y cantidad a pagar" },
    ],
    whenToUse: [
      "Voraz, si se sabe que las monedas lo permiten, como los euros o los dólares.",
      "Programación dinámica, con cualquier otro juego de monedas, sellos o paquetes de tamaño fijo.",
      "Para entender cuándo vale una estrategia voraz: si aparece un ejemplo en el que falla, hay que comparar todas las opciones.",
    ],
  },
  knapsack: {
    howItWorks:
      "Hay una mochila que aguanta un peso y varios objetos, cada uno con su peso y su valor. Se quiere el mayor valor posible sin pasarse, y cada objeto va entero o no va: por eso se llama 0/1. Se rellena una tabla en la que cada fila añade un objeto y cada columna es una capacidad. En cada casilla solo hay dos opciones: dejar el objeto fuera, y vale lo mismo que la de arriba, o meterlo, y vale lo suyo más lo mejor para los kilos que quedan. La última casilla es la respuesta.",
    keyConcepts: [
      "Dos opciones por casilla: sin el objeto o con él. Se queda la mayor.",
      "Sin él se copia la casilla de arriba. Con él se mira la fila de arriba, tantas columnas a la izquierda como pesa.",
      "Mirar siempre la fila de arriba asegura que cada objeto se use una vez como mucho.",
      "Elegir por valor o por valor por kilo es una estrategia voraz, y aquí puede fallar.",
      "Camino de vuelta: si una casilla es distinta de la de arriba, ese objeto está en la solución.",
    ],
    complexityRows: [
      { label: "Rellenar la tabla", value: "O(n · W)" },
      { label: "Saber qué objetos son", value: "O(n)" },
      { label: "Espacio", value: "O(n · W)" },
      { label: "Espacio si solo importa el valor", value: "O(W), con una sola fila" },
      { label: "Probar todas las combinaciones", value: "O(2ⁿ)" },
    ],
    whenToUse: [
      "Para repartir un presupuesto, un tiempo o un espacio entre cosas que no se pueden partir.",
      "Si los pesos son enteros y la capacidad no es enorme: la tabla tiene una columna por cada unidad.",
      "Si las cosas se pueden partir, como un líquido, basta con una estrategia voraz por valor por kilo.",
    ],
  },
  lcs: {
    howItWorks:
      "Dados dos textos, se busca la serie de letras más larga que aparece en los dos en el mismo orden, aunque no vayan seguidas. Se rellena una tabla con las letras de uno en las filas y las del otro en las columnas. Si las dos letras de una casilla son iguales, vale uno más que la de la diagonal. Si son distintas, vale la mayor entre la de arriba y la de la izquierda. Al volver desde la última casilla se recupera la subsecuencia, y también lo que le falta o le sobra a cada texto. Es la idea que hay detrás de git diff.",
    keyConcepts: [
      "Subsecuencia: letras en el mismo orden, aunque haya otras en medio. En una subcadena tienen que ir seguidas.",
      "Si coinciden: diagonal + 1.",
      "Si no coinciden: la mayor entre quitar una letra del primero (arriba) y quitar una del segundo (izquierda).",
      "Camino de vuelta: en diagonal, la letra es común. Hacia arriba está solo en el primero, y hacia la izquierda, solo en el segundo.",
      "Puede haber varias igual de largas. La tabla da una de ellas.",
    ],
    complexityRows: [
      { label: "Rellenar la tabla", value: "O(n · m)" },
      { label: "Camino de vuelta", value: "O(n + m)" },
      { label: "Espacio", value: "O(n · m)" },
      { label: "Espacio si solo importa la longitud", value: "O(min(n, m)), con dos filas" },
      { label: "Probar todas las subsecuencias", value: "O(2ⁿ · m)" },
    ],
    whenToUse: [
      "Para comparar dos versiones de un archivo, línea a línea, como hacen diff y git.",
      "Para medir cuánto se parecen dos cadenas de ADN o dos textos.",
      "Como base de otros problemas parecidos, como la distancia de edición, que usan los correctores ortográficos.",
    ],
  },
} as const;
