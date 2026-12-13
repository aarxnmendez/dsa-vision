export const algorithms = {
  binarySearch: {
    notFound: {
      statusTitle: "Objetivo {{target}} no encontrado en el array",
      statusDetail: "El elemento no existe en este array ordenado.",
      stepExplanation:
        "El espacio de búsqueda está vacío. Ningún elemento coincide con el objetivo.",
    },
    initial: {
      statusTitle: "Inicializando rango de búsqueda",
      statusDetail: "low = {{low}}, high = {{high}}",
      stepExplanation:
        "Establece low en el primer índice y high en el último índice del array.",
    },
    calculateMid: {
      statusTitle: "Calcular mid",
      statusDetail: "mid = ({{low}} + {{high}}) // 2 = {{mid}}",
      stepExplanation:
        "Calcula el índice medio para dividir el espacio de búsqueda en dos.",
      stepFormula: "mid = ({{low}} + {{high}}) // 2 = {{mid}}",
    },
    compare: {
      statusTitle: "{{arrayValue}} == {{target}}?",
      statusDetail: {
        equal: "¡Sí! {{arrayValue}} es igual a {{target}}.",
        less: "No. {{arrayValue}} es menor que {{target}}.",
        greater: "No. {{arrayValue}} es mayor que {{target}}.",
      },
      stepExplanation: "Compara el elemento del medio con el valor objetivo.",
    },
    found: {
      statusTitle: "{{arrayValue}} == {{target}}?",
      statusDetail: "Se encontró {{target}} en el índice {{mid}}.",
      pointerMovement: "Objetivo confirmado en el índice {{mid}}.",
      stepExplanation:
        "El elemento del medio coincide con el objetivo. Búsqueda completada.",
      stepFormula: "return {{mid}}",
    },
    moveLowPointer: {
      statusTitle: "Mover puntero low",
      statusDetail:
        "Descarta la mitad izquierda. La búsqueda continúa desde el índice {{low}} hasta {{high}}.",
      pointerMovement:
        "low se mueve del índice {{previousLow}} al índice {{low}}.",
      stepExplanation:
        "El valor del medio es menor que el objetivo, así que busca en la mitad derecha.",
    },
    moveHighPointer: {
      statusTitle: "Mover puntero high",
      statusDetail:
        "Descarta la mitad derecha. La búsqueda continúa desde el índice {{low}} hasta {{high}}.",
      pointerMovement:
        "high se mueve del índice {{previousHigh}} al índice {{high}}.",
      stepExplanation:
        "El valor del medio es mayor que el objetivo, así que busca en la mitad izquierda.",
    },
  },
  sequentialSearch: {
    intro: {
      statusTitle: "Buscar objetivo {{target}}",
      statusDetail:
        "Recorrer {{length}} elementos del índice 0 al {{length}} - 1 de izquierda a derecha.",
      stepExplanation:
        "La búsqueda lineal comprueba cada posición en orden hasta encontrar el objetivo o terminar el recorrido.",
    },
    compare: {
      statusTitle: "Comparar arr[{{index}}] con {{target}}",
      statusDetail: {
        match: "{{arrayValue}} es igual a {{target}}.",
        noMatch:
          "{{arrayValue}} no es igual a {{target}}. Avanzar al siguiente índice.",
      },
      stepExplanation:
        "En el índice {{index}}, compara arr[{{index}}] ({{arrayValue}}) con el objetivo {{target}}.",
    },
    found: {
      statusTitle: "Encontrado {{target}} en el índice {{index}}",
      statusDetail: "arr[{{index}}] = {{arrayValue}} coincide con el objetivo.",
      pointerMovement: "Objetivo localizado en el índice {{index}}.",
      stepExplanation:
        "Una coincidencia en el índice {{index}} finaliza la búsqueda con éxito.",
    },
    complete: {
      statusTitle: "Búsqueda completada",
      statusDetail: "Devuelto índice {{index}} para el objetivo {{target}}.",
      stepExplanation:
        "Búsqueda lineal finalizada: objetivo {{target}} encontrado en el índice {{index}}.",
    },
    notFound: {
      statusTitle: "Objetivo {{target}} no encontrado",
      statusDetail: "El valor {{target}} no está en el array.",
      stepExplanation:
        "Se revisó cada índice y ninguno coincide con {{target}}. La búsqueda devuelve -1.",
    },
  },
  selectionSort: {
    complete: {
      statusTitle: "Ordenación completada",
      statusDetail: "El array está completamente ordenado en orden ascendente.",
      stepExplanation: "¡Array completamente ordenado!",
    },
    init: {
      statusTitle: "Inicializando",
      statusDetail:
        "Array sin ordenar de {{n}} elementos. Frontera ordenada en el índice 0.",
      stepExplanation:
        "Inicialización: ningún elemento está fijado en su posición final todavía.",
    },
    startPass: {
      statusTitle: "Iniciando pasada {{pass}}",
      statusDetail: "Mínimo inicial: {{value}} en el índice {{index}}.",
      stepExplanation:
        "Iniciando pasada {{pass}}: busca el mínimo desde el índice {{index}}. Establece minIdx = {{index}} (valor {{value}}).",
    },
    comparing: {
      statusTitle: "Comparando {{current}} y {{minimum}}",
      statusDetail: {
        less:
          "{{current}} < {{minimum}}. Se encontró un valor menor en el índice {{comparingIdx}}.",
        greater:
          "{{current}} > {{minimum}}. El mínimo actual sigue siendo {{minimum}} en el índice {{minIdx}}.",
        equal:
          "{{current}} == {{minimum}}. El mínimo actual sigue siendo {{minimum}} en el índice {{minIdx}}.",
      },
      stepExplanation: {
        less:
          "Escaneando índice {{j}} (valor: {{current}}). El valor {{current}} es menor que el mínimo actual {{minimum}}.",
        notLess:
          "Escaneando índice {{j}} (valor: {{current}}). El valor {{current}} no es menor que el mínimo actual {{minimum}}. minIdx permanece en {{minIdx}}.",
      },
    },
    newMinimum: {
      statusTitle: "Nuevo mínimo encontrado",
      statusDetail:
        "{{current}} < {{previousMinimum}}. Mínimo actual actualizado a {{current}} en el índice {{j}}.",
      stepExplanation:
        "Nuevo mínimo encontrado en el índice {{j}} (valor: {{current}}). minIdx se actualiza a {{j}}.",
    },
    placingMinimum: {
      statusTitle: "Colocando el mínimo",
      statusDetail:
        "Intercambiando {{minimumValue}} con {{valueAtOuterIndex}} para fijar la posición [{{i}}].",
      stepExplanation:
        "Intercambiando índice {{i}} (valor {{valueAtOuterIndex}}) e índice mínimo {{minIdx}} (valor {{minimumValue}}). Coloca {{minimumValue}} en el índice {{i}}.",
    },
    passComplete: {
      statusTitle: "Pasada {{pass}} completada",
      statusDetail: {
        swap:
          "Posición [{{i}}] fijada con {{sortedValue}}. Los índices 0..{{i}} están ordenados.",
        noSwap:
          "{{sortedValue}} ya estaba en el índice {{i}}. Los índices 0..{{i}} están ordenados.",
      },
      stepExplanation: {
        swap:
          "Intercambio completado. El subarray [0..{{i}}] está ordenado. Los índices 0 a {{i}} contienen ahora los {{count}} elementos más pequeños en orden.",
        noSwap:
          "El mínimo ya estaba en el índice {{i}}. El subarray [0..{{i}}] está ordenado.",
      },
    },
  },
  insertionSort: {
    complete: {
      statusTitle: "Ordenación completada",
      statusDetail: "El array está completamente ordenado en orden ascendente.",
      stepExplanation: "¡Array completamente ordenado!",
    },
    init: {
      statusTitle: "Inicializando",
      statusDetail:
        "Array de {{n}} elementos. El índice 0 es la partición ordenada inicial.",
      stepExplanation:
        "Inicialización: la partición izquierda [0] está ordenada. La partición sin ordenar comienza en el índice 1.",
    },
    selectKey: {
      statusTitle: "Seleccionando clave {{key}}",
      statusDetail:
        "Clave {{key}} en el índice {{i}}. Partición ordenada: índices 0..{{lastSorted}}.",
      stepExplanation:
        "Pasada {{i}}: selecciona la clave {{key}} en el índice {{i}} e insértala en la partición ordenada de la izquierda.",
    },
    comparing: {
      statusTitle: "Comparando {{compareValue}} con la clave {{key}}",
      statusDetail: {
        shift:
          "{{compareValue}} > {{key}} en el índice {{j}}. Siguiente: copiar {{compareValue}} una posición a la derecha.",
        stop:
          "{{compareValue}} <= {{key}} en el índice {{j}}. Índice destino: {{insertIndex}}.",
      },
      stepExplanation: {
        shift:
          "{{compareValue}} es mayor que la clave {{key}} en el índice {{j}}. El siguiente paso copia {{compareValue}} al índice {{jPlusOne}} (arr[j+1] = arr[j]).",
        stop:
          "{{compareValue}} no es mayor que la clave {{key}} en el índice {{j}}. Hueco destino de la clave: índice {{insertIndex}}.",
      },
    },
    extractKey: {
      statusTitle: "Extrayendo clave {{key}}",
      statusDetail:
        "Guarda la clave {{key}} fuera del array y deja un hueco vacío en el índice {{i}}.",
      stepExplanation:
        "Extrae la clave {{key}} del índice {{i}}. La clave reservada pasa al panel lateral y el índice {{i}} queda vacío antes de desplazar.",
    },
    shifting: {
      statusTitle: "Copiando {{compareValue}} a la derecha",
      statusDetail:
        "Copiando y desplazando {{compareValue}}: arr[{{jPlusOne}}] = arr[{{j}}] (del índice {{j}} al {{jPlusOne}}).",
      stepExplanation:
        "Copiando {{compareValue}} una posición a la derecha. Los índices {{j}} y {{jPlusOne}} muestran el mismo valor mientras el hueco se desplaza hacia {{j}}.",
    },
    inserting: {
      statusTitle: "Insertando clave {{key}} en el índice {{targetIndex}}",
      statusDetail:
        "Insertando clave {{key}} en la posición {{targetIndex}}: arr[{{targetIndex}}] = key.",
      stepExplanation:
        "Inserta la clave {{key}} en el hueco libre del índice {{targetIndex}}. La partición ordenada crece un elemento.",
    },
    insertingInPlace: {
      statusTitle: "Mantenemos la clave {{key}} en el índice {{i}}",
      statusDetail:
        "La clave {{key}} ya es mayor que los elementos de su izquierda. Permanece en el índice {{i}}.",
      stepExplanation:
        "No hubo desplazamientos. La clave {{key}} se queda en el índice {{i}} dentro de la partición ordenada.",
    },
    passComplete: {
      statusTitle: "Pasada {{i}} completada",
      statusDetail:
        "Los índices 0..{{i}} están ordenados. La partición sin ordenar comienza en el índice {{nextIndex}}.",
      stepExplanation:
        "Pasada {{i}} completada. La partición ordenada cubre ahora los índices 0 a {{i}}.",
    },
  },
  mergeSort: {
    ready: {
      statusTitle: "Array inicial listo",
      statusDetail:
        "{{n}} valores cargados. Pulsa Adelante o Reproducir para empezar la división.",
      stepExplanation:
        "El array de entrada completo está visible en la raíz. Los siguientes pasos lo dividen recursivamente antes de fusionar.",
    },
    divide: {
      statusTitle: "Dividiendo el sub-array",
      statusDetail:
        "Se divide por el índice {{mid}} en dos sub-arrays: {{leftRange}} y {{rightRange}}.",
      stepExplanation:
        "Fase de división: se separa el sub-array [{{low}}..{{high}}] en dos nodos hijos por el índice {{mid}}.",
    },
    baseCase: {
      statusTitle: "Caso base alcanzado",
      statusDetail: "Un solo elemento en el índice {{low}} ya está ordenado.",
      stepExplanation:
        "Un segmento de un elemento en el índice {{index}} no requiere más divisiones.",
    },
    mergeStart: {
      statusTitle: "Comienza la fusión",
      statusDetail: "Fusiona hijos ordenados en el rango [{{low}}..{{high}}].",
      stepExplanation:
        "Ambos hijos están ordenados. Empieza a fusionarlos en el rango padre [{{low}}..{{high}}].",
    },
    mergeCompare: {
      statusTitle: "Comparando elementos para fusionar",
      statusDetail:
        "Compara el {{leftValue}} y el {{rightValue}} para copiar el valor menor.",
      stepExplanation:
        "Comparación de fusión: se selecciona el elemento menor entre {{leftValue}} y {{rightValue}}.",
    },
    mergeCopy: {
      statusTitle: "Copiando {{value}} al sub-array fusionado",
      statusDetail:
        "Coloca el {{value}} en la posición {{position}} del rango combinado.",
      stepExplanation:
        "Copia {{value}} al segmento padre fusionado en el índice {{position}} (resaltado en verde).",
    },
    mergeComplete: {
      statusTitle: "Fusión completada",
      statusDetail: "El rango [{{low}}..{{high}}] está completamente ordenado.",
      stepExplanation:
        "Fusión terminada para [{{low}}..{{high}}]. El nodo padre contiene un segmento ordenado.",
    },
    complete: {
      statusTitle: "Ordenación completada",
      statusDetail: "El array está completamente ordenado en orden ascendente.",
      stepExplanation: "Todos los niveles de fusión terminaron. La raíz contiene el array ordenado.",
    },
  },
  quickSort: {
    complete: {
      statusTitle: "Ordenación completada",
      statusDetail: "El array está completamente ordenado en orden ascendente.",
      stepExplanation: "Todas las particiones resueltas. El array está completamente ordenado.",
    },
    singleElement: {
      statusTitle: "Ordenación completada",
      statusDetail: "Un array de un elemento ya está ordenado.",
      stepExplanation: "Caso base: los arrays con un elemento ya están ordenados.",
    },
    init: {
      statusTitle: "Listo para ordenar",
      statusDetail:
        "Array de {{n}} elementos. La Ordenación Rápida particionará de forma recursiva con la estrategia de pivote {{strategy}}.",
      first:
        "Inicia la Ordenación Rápida con pivote en el primer elemento ({{size}} valores). En entrada ya ordenada la recursión se profundiza mucho.",
      last:
        "Inicia la Ordenación Rápida con pivote en el último elemento ({{size}} valores). En entrada inversa las particiones pueden sesgarse.",
      middle:
        "Inicia la Ordenación Rápida con pivote central ({{size}} valores). Suele producir particiones equilibradas.",
      random:
        "Inicia la Ordenación Rápida aleatorizada ({{size}} valores). Cada partición elige un pivote al azar en el sub-array activo.",
    },
    pivot: {
      first: {
        statusTitle: "Pivote: primer elemento",
        statusDetail:
          "Sub-array {{range}}. En el índice {{pivotPick}} (primer elemento) el pivote es {{pivotValue}}.",
        stepExplanation:
          "El pivote del primer elemento siempre usa el índice {{low}}. En datos ya ordenados esto crea particiones máximamente desequilibradas y profundidad de recursión O(n²).",
      },
      last: {
        statusTitle: "Pivote: último elemento",
        statusDetail:
          "Sub-array {{range}}. En el índice {{pivotPick}} (último elemento) el pivote es {{pivotValue}}.",
        stepExplanation:
          "El pivote del último elemento siempre usa el índice {{high}}. En datos ordenados en reversa esto sesga las particiones y puede degradarse a O(n²).",
      },
      middle: {
        statusTitle: "Pivote: elemento central",
        statusDetail:
          "Sub-array {{range}}. En el índice central {{pivotPick}} el pivote es {{pivotValue}}.",
        stepExplanation:
          "El pivote del medio en el índice {{pivotPick}} tiende a dividir {{range}} por la mitad en entrada ordenada o uniforme, manteniendo la profundidad media cerca de O(log n).",
      },
      random: {
        statusTitle: "Pivote aleatorio",
        statusDetail:
          "Sub-array {{range}}. En el índice aleatorio {{pivotPick}} el pivote es {{pivotValue}}.",
        stepExplanation:
          "Un pivote aleatorio en {{range}} (aquí: índice {{pivotPick}}) hace improbables los cortes muy desequilibrados en promedio, preservando un tiempo esperado de O(n log n).",
      },
    },
    movePivotToEnd: {
      statusTitle: "Mover pivote al final",
      statusDetail:
        "Intercambia el índice {{pivotPick}} con {{high}} para que el pivote quede en el límite de la partición.",
      stepExplanation:
        "Mueve el candidato a pivote al índice {{high}} antes de escanear el sub-array.",
    },
    initPartition: {
      statusTitle: "Inicializar partición",
      statusDetail:
        "Pivote = {{pivotValue}} en el índice {{high}}. Establece i = {{i}}.",
      stepExplanation:
        "El valor del pivote es {{pivotValue}}. Inicializa i = {{i}} para marcar el final de la región \"menor o igual\".",
    },
    compare: {
      statusTitle: "Comparar índice {{j}}",
      statusDetail: {
        left:
          "{{currentValue}} <= {{pivotValue}}. El elemento pertenece al lado izquierdo del pivote.",
        right:
          "{{currentValue}} > {{pivotValue}}. El elemento permanece al lado derecho del pivote.",
      },
      stepExplanation: {
        left:
          "Escanea el índice j = {{j}} (valor {{currentValue}}). Es menor o igual que el pivote {{pivotValue}}, así que pertenece a la partición izquierda.",
        right:
          "Escanea el índice j = {{j}} (valor {{currentValue}}). Es mayor que el pivote {{pivotValue}}, así que i no avanza.",
      },
    },
    swapIntoLeft: {
      statusTitle: "Intercambiar a la partición izquierda",
      statusDetail: "Incrementa i a {{i}}, luego intercambia el índice {{i}} con {{j}}.",
      stepExplanation:
        "Avanza i a {{i}} e intercambia arr[{{i}}] con arr[{{j}}] para ampliar la partición izquierda.",
    },
    advanceBoundary: {
      statusTitle: "Avanzar límite de partición",
      statusDetail:
        "Incrementa i a {{i}}. El índice {{j}} ya está en la partición izquierda.",
      stepExplanation: "i avanza a {{i}}. No se necesita intercambio porque j ya es igual a i.",
    },
    placePivot: {
      statusTitle: "Colocar pivote",
      statusDetail:
        "Intercambia el pivote en el índice {{high}} con el índice {{pivotIndex}}. El pivote queda fijado en su posición final.",
      stepExplanation:
        "Intercambia arr[{{pivotIndex}}] con arr[{{high}}] para que el pivote quede en su índice ordenado {{pivotIndex}}.",
    },
    partitionComplete: {
      statusTitle: "Partición completada",
      statusDetail:
        "El pivote {{pivotValue}} queda fijado en el índice {{pivotIndex}}. Recurre en [{{low}}..{{leftHigh}}] y [{{rightLow}}..{{high}}].",
      stepExplanation:
        "Partición completada. El índice {{pivotIndex}} está en su posición final ordenada. Los elementos a su izquierda son <= pivote; los de la derecha son > pivote.",
    },
    baseCase: {
      statusTitle: "Caso base",
      statusDetail: "Un solo elemento en el índice {{low}} ya está ordenado.",
      stepExplanation:
        "Caso base: un sub-array de un elemento no requiere más particiones.",
    },
    recursiveCall: {
      statusTitle: "Nueva llamada recursiva",
      statusDetail:
        "Ordena el sub-array [{{low}}..{{high}}] ({{count}} elementos).",
      stepExplanation:
        "Se particionará el rango de índices {{low}} a {{high}} en el árbol de recursión.",
    },
    recurseLeft: {
      statusTitle: "Recursión en la izquierda",
      statusDetail:
        "El sub-array izquierdo [{{low}}..{{high}}] contiene elementos menores o iguales al pivote.",
      stepExplanation:
        "Ordena recursivamente los índices {{low}} a {{high}} (rama izquierda del árbol).",
    },
    recurseRight: {
      statusTitle: "Recursión en la derecha",
      statusDetail:
        "El sub-array derecho [{{low}}..{{high}}] contiene elementos mayores que el pivote.",
      stepExplanation:
        "Ordena recursivamente los índices {{low}} a {{high}} (rama derecha del árbol).",
    },
  },
  arrayOperations: {
    operations: {
      access: "Acceso por índice",
      "linear-search": "Búsqueda lineal",
      "insert-start": "Insertar al inicio",
      "insert-middle": "Insertar en el medio",
      "insert-end": "Insertar al final",
      "delete-start": "Eliminar al inicio",
      "delete-middle": "Eliminar en el medio",
      "delete-end": "Eliminar al final",
    },
    access: {
      empty: {
        statusTitle: "Array vacío",
        statusDetail: "No hay elementos a los que acceder.",
        stepExplanation: "El acceso por índice requiere al menos un elemento almacenado.",
      },
      intro: {
        statusTitle: "Acceso directo por índice",
        statusDetail: "Solicitando elemento en el índice {{index}}.",
        stepExplanation:
          "Los arrays almacenan elementos en memoria contigua. La CPU salta directamente a base + índice.",
      },
      read: {
        statusTitle: "arr[{{index}}] = {{value}}",
        statusDetail: "Tiempo O(1) — no requiere escaneo ni desplazamiento.",
        pointerMovement: "Dirección de memoria = base + {{index}}",
        stepExplanation:
          "Leer arr[{{index}}] toma tiempo constante porque el desplazamiento se calcula en un paso.",
      },
      complete: {
        statusTitle: "Acceso completado",
        statusDetail: "Valor {{value}} obtenido del índice {{index}}.",
        stepExplanation:
          "El acceso por índice es la razón principal por la que los arrays son rápidos para búsquedas por posición.",
      },
    },
    linearSearch: {
      empty: {
        statusTitle: "Objetivo {{target}} no encontrado",
        statusDetail: "El array está vacío.",
        stepExplanation:
          "La búsqueda lineal comprueba cada índice hasta encontrar una coincidencia o llegar al final del array.",
      },
      intro: {
        statusTitle: "Comienza la búsqueda lineal",
        statusDetail: "Buscando el valor objetivo {{target}}.",
        stepExplanation:
          "A diferencia del acceso por índice, la búsqueda debe inspeccionar los elementos uno por uno de izquierda a derecha.",
      },
      compare: {
        statusTitle: "Comparar arr[{{index}}] con el objetivo",
        statusDetail: "arr[{{index}}] = {{value}}{{matchSuffix}}",
        matchSuffix: " — ¡coincidencia!",
        pointerMovement: "i = {{index}}",
        stepExplanation: {
          match: "Coincidencia encontrada en el índice {{index}}.",
          noMatch: "Aún no hay coincidencia. Avanza i al siguiente índice.",
        },
      },
      found: {
        statusTitle: "Objetivo encontrado en el índice {{index}}",
        statusDetail:
          "Se encontró {{target}} en el índice {{index}} tras {{comparisons}} comparación{{comparisonSuffix}}.",
        comparisonSuffix: "es",
        stepExplanation:
          "La búsqueda lineal es simple pero escala linealmente porque puede ser necesario revisar cada elemento.",
      },
      notFound: {
        statusTitle: "Objetivo {{target}} no encontrado",
        statusDetail: "Se inspeccionó cada índice.",
        stepExplanation:
          "Cuando el objetivo está ausente, la búsqueda lineal siempre visita los n elementos.",
      },
    },
    insert: {
      intro: {
        statusDetail: "Insertar {{value}} en el índice {{index}}.",
        stepExplanation: {
          end: "Añadir al final evita desplazar los elementos existentes.",
          middle:
            "Los elementos desde el índice {{index}} en adelante deben desplazarse un espacio a la derecha.",
        },
      },
      writeEnd: {
        statusTitle: "Insertado {{value}} en el índice {{index}}",
        statusDetail: "O(1) cuando el array tiene capacidad libre al final.",
        stepExplanation:
          "El nuevo valor se escribe directamente en la siguiente ranura contigua.",
      },
      completeEnd: {
        statusTitle: "Inserción completada",
        statusDetail: "La longitud del array es ahora {{length}}.",
        stepExplanation: "La inserción al final es rápida porque ningún elemento necesita moverse.",
      },
      shift: {
        statusTitle: "Desplazar elemento a la derecha",
        statusDetail:
          "Mueve arr[{{sourceIndex}}] ({{value}}) al índice {{targetIndex}}.",
        pointerMovement: "j = {{sourceIndex}}",
        stepExplanation:
          "Cada desplazamiento copia un valor una ranura a la derecha para liberar espacio en la posición de inserción.",
      },
      write: {
        statusTitle: "Escribir {{value}} en el índice {{index}}",
        statusDetail: "La ranura vacante queda ocupada.",
        stepExplanation:
          "Tras el desplazamiento, el nuevo valor se coloca en el índice objetivo.",
      },
      complete: {
        statusTitle: "Inserción completada",
        statusDetail: "La longitud del array es ahora {{length}}.",
        stepExplanation:
          "Insertar lejos del final cuesta O(n) porque hasta n elementos pueden tener que desplazarse.",
      },
    },
    delete: {
      empty: {
        statusTitle: "Nada que eliminar",
        statusDetail: "El array ya está vacío.",
        stepExplanation: "La eliminación requiere al menos un elemento.",
      },
      intro: {
        statusDetail: "Eliminar el valor {{value}} en el índice {{index}}.",
        stepExplanation: {
          end: "Eliminar el último elemento evita desplazamientos.",
          middle:
            "Los elementos a la derecha deben desplazarse un espacio a la izquierda para cerrar el hueco.",
        },
      },
      completeEnd: {
        statusTitle: "Eliminación completada",
        statusDetail: "La longitud del array es ahora {{length}}.",
        stepExplanation:
          "Eliminar el último elemento es O(1) porque no se requiere desplazamiento.",
      },
      shift: {
        statusTitle: "Desplazar elemento a la izquierda",
        statusDetail:
          "Mueve arr[{{sourceIndex}}] ({{value}}) al índice {{targetIndex}}.",
        pointerMovement: "j = {{sourceIndex}}",
        stepExplanation:
          "Cada desplazamiento a la izquierda cierra el hueco copiando el siguiente elemento una ranura a la izquierda.",
      },
      complete: {
        statusTitle: "Eliminación completada",
        statusDetail: "Eliminado {{value}}. La longitud es ahora {{length}}.",
        stepExplanation:
          "Eliminar lejos del final cuesta O(n) porque los elementos restantes deben desplazarse a la izquierda.",
      },
    },
  },
  stackOperations: {
    operations: {
      push: "Apilar",
      pop: "Desapilar",
      peek: "Consultar tope",
      clear: "Vaciar",
    },
    push: {
      intro: {
        statusTitle: "Apilar {{value}} en la pila",
        statusDetail: "Coloca el nuevo elemento encima de la pila actual.",
        stepExplanation:
          "Preparando apilar del valor {{value}}. Las pilas siempre insertan nuevos elementos en cima.",
      },
      overflow: {
        statusTitle: "¡Desbordamiento de pila!",
        statusDetail:
          "¡Desbordamiento de pila! Se alcanzó la capacidad máxima de {{maxCapacity}} elementos. Operación apilar rechazada.",
        stepExplanation:
          "Apilar rechazado en O(1): la pila acotada ya contiene {{maxCapacity}} elementos en capacidad máxima. No queda ranura por encima de cima para una nueva escritura.",
      },
      incoming: {
        statusTitle: "Elemento entrante",
        statusDetail: "Coloca {{value}} en cima.",
        stepMessage: "Valor entrante {{value}} colocado en cima.",
        stepExplanation:
          "Valor {{value}} insertado en el índice {{topIndex}}. El puntero superior avanza para rastrear el nuevo elemento más alto.",
      },
      complete: {
        statusTitle: "Apilar completado",
        statusDetail:
          "Apilar completado: elemento '{{value}}' añadido a cima. Pila actualizada en tiempo O(1) (índice cima: {{topIndex}}).",
        stepExplanation:
          "Apilar completado. Acceder o eliminar este elemento a continuación mantiene el orden LIFO.",
      },
    },
    pop: {
      intro: {
        statusTitle: "Desapilar del elemento superior",
        statusDetail: "Elimina y devuelve el valor insertado más recientemente.",
        stepExplanation: {
          withTop:
            "Preparando pop de la pila. La operación apunta al índice {{topIndex}} (el tope actual).",
          empty:
            "Preparando pop de la pila. La operación apunta al índice superior actual.",
        },
      },
      underflow: {
        statusTitle: "¡Subdesbordamiento de pila!",
        statusDetail:
          "¡Subdesbordamiento de pila! No se puede ejecutar pop o peek en una pila vacía.",
        stepExplanation:
          "Desapilar rechazado en O(1): la pila está vacía — no hay índice superior que eliminar.",
      },
      lift: {
        statusTitle: "Levantar elemento cima",
        statusDetail: "cima = {{value}}",
        stepMessage: "Resalta {{value}} antes de la eliminación.",
        stepExplanation: {
          withNewTop:
            "Apuntando al elemento cima {{value}} en el índice {{topIndex}} antes de ejecutar stack.pop(). Tras la eliminación, el puntero superior se moverá al índice {{newTopIndex}}.",
          emptyAfter:
            "Apuntando al elemento cima {{value}} en el índice {{topIndex}} antes de ejecutar stack.pop(). Tras la eliminación, la pila queda vacía.",
        },
      },
      complete: {
        statusTitle: "Desapilar completado",
        statusDetail:
          "Desapilar completado: elemento '{{value}}' eliminado de cima en tiempo O(1).",
        stepExplanation: {
          withNewTop:
            "Elemento {{value}} eliminado del tope. El puntero superior baja al índice {{newTopIndex}}. Desapilar se completa en O(1) sin desplazar los elementos restantes.",
          emptyAfter:
            "Elemento {{value}} eliminado del tope. La pila queda vacía. Desapilar se completa en O(1) sin desplazar los elementos restantes.",
        },
      },
    },
    peek: {
      intro: {
        statusTitle: "Consultar tope en cima",
        statusDetail: "Inspecciona el elemento superior sin eliminarlo.",
        stepExplanation: {
          withTop:
            "Leyendo el elemento superior en el índice {{topIndex}} (valor: {{value}}). Consultar tope inspecciona el tope sin modificar la pila.",
          empty: "Preparando peek del elemento superior sin modificar la pila.",
        },
      },
      underflow: {
        statusTitle: "¡Subdesbordamiento de pila!",
        statusDetail:
          "¡Subdesbordamiento de pila! No se puede ejecutar pop o peek en una pila vacía.",
        stepExplanation:
          "Consultar tope rechazado en O(1): la pila está vacía — no hay índice superior que leer.",
      },
      read: {
        statusTitle: "Leer cima",
        statusDetail: "cima = {{value}}",
        stepMessage: "Observa {{value}} — el tamaño de la pila no cambia.",
        stepExplanation:
          "Leyendo el elemento superior en el índice {{topIndex}} (valor: {{value}}). Consultar tope inspecciona el tope sin modificar la pila.",
      },
      complete: {
        statusTitle: "Consultar tope completado",
        statusDetail: "Valor {{value}} en cima. Tamaño sigue siendo {{size}}.",
        stepMessage: "No se eliminó ningún elemento.",
        stepExplanation:
          "Consultar tope completado. El tamaño de la pila y el orden LIFO no cambian — solo se inspeccionó el valor superior.",
      },
    },
    clear: {
      intro: {
        statusTitle: "Limpiar la pila",
        statusDetail: "Elimina cada elemento hasta que la estructura quede vacía.",
        stepExplanation: {
          withElements:
            "Preparando limpieza de la pila. Se descartarán {{count}} elemento(s) almacenado(s) desde cima hasta la base.",
          empty: "Preparando limpieza de la pila. No hay elementos almacenados actualmente.",
        },
      },
      alreadyEmpty: {
        statusTitle: "Ya está vacía",
        statusDetail: "Nada que eliminar.",
        stepMessage: "Limpiar una pila vacía no tiene efecto.",
        stepExplanation:
          "Limpiar una pila vacía se completa en O(1) — no hay elementos que eliminar.",
      },
      discard: {
        statusTitle: "Descartar todos los elementos",
        statusDetail: "Eliminando {{count}} elemento(s).",
        stepMessage: "Cada ranura desde cima hasta la base queda vacía.",
        stepExplanation:
          "Liberando secuencialmente los {{count}} elementos de la memoria (O(n)).",
      },
      complete: {
        statusTitle: "Pila limpiada",
        statusDetail: "Pila limpiada: todos los elementos eliminados en tiempo O(n).",
        stepExplanation:
          "Limpieza completada. Cada ranura quedó vacía en tiempo O(n). Apilar puede reanudarse desde una pila vacía en O(1).",
      },
    },
  },
  queueOperations: {
    operations: {
      enqueue: "Encolar",
      dequeue: "Desencolar",
      peek: "Consultar frente",
      clear: "Vaciar",
    },
    enqueue: {
      intro: {
        statusTitle: "Encolar {{value}}",
        statusDetail: "Añade el nuevo elemento al final de la cola.",
        stepExplanation:
          "Preparando encolar el valor {{value}}. Las colas insertan siempre por el final.",
      },
      overflow: {
        statusTitle: "Desbordamiento de cola",
        statusDetail:
          "Desbordamiento: capacidad máxima de {{maxCapacity}} elementos alcanzada. Encolar rechazado.",
        stepExplanation:
          "Encolar rechazado en O(1): la cola acotada ya almacena {{maxCapacity}} elementos. No queda hueco libre al final.",
      },
      incoming: {
        statusTitle: "Elemento entrante",
        statusDetail:
          "Colocando el valor {{value}} en el final de la cola.",
        stepMessage:
          "Colocando el valor {{value}} en el final de la cola.",
        stepExplanation:
          "El nuevo valor {{value}} ocupa la siguiente casilla libre al final. El puntero rear sigue en el último elemento anterior hasta completar el encolado.",
      },
      complete: {
        statusTitle: "Encolar completado",
        statusDetail:
          "Encolado completado: rear apunta ahora al nuevo elemento {{value}}.",
        stepExplanation:
          "Encolado completado: rear apunta ahora al nuevo elemento {{value}}. El frente sigue siendo el siguiente valor a desencolar.",
      },
    },
    dequeue: {
      intro: {
        statusTitle: "Desencolar del frente",
        statusDetail: "Extrae y devuelve el valor más antiguo.",
        stepMessage: "Preparando para desencolar el elemento del frente.",
        stepExplanation: {
          withFront:
            "Preparando desencolar. La operación apunta al frente con valor {{value}}.",
          empty: "Preparando desencolar el elemento del frente.",
        },
      },
      underflow: {
        statusTitle: "Subdesbordamiento de cola",
        statusDetail:
          "Subdesbordamiento: no se puede desencolar ni consultar frente en una cola vacía.",
        stepExplanation:
          "Desencolar rechazado en O(1): la cola está vacía y no hay frente que eliminar.",
      },
      advanceFront: {
        statusTitle: "Avanzar puntero front",
        statusDetail: "Mueve el puntero front al siguiente elemento de la cola.",
        stepMessage:
          "Front avanza al siguiente elemento. {{value}} sigue visible como saliente hasta consolidar.",
        stepExplanation: {
          withNext:
            "El puntero front pasa al índice 1 (valor {{nextValue}}). El valor {{value}} en el índice 0 queda marcado como saliente hacia la salida.",
          emptyAfter:
            "El valor {{value}} en el índice 0 queda marcado como saliente. Tras consolidar, la cola queda vacía.",
        },
      },
      complete: {
        statusTitle: "Desencolar completado",
        statusDetail:
          "Desencolar completado: elemento {{value}} eliminado del frente en O(1).",
        stepExplanation: {
          withNext:
            "El elemento {{value}} salió de la cola. El orden FIFO avanza y el siguiente desencolado leerá el nuevo frente.",
          emptyAfter:
            "El elemento {{value}} salió de la cola. La estructura queda vacía.",
        },
      },
    },
    peek: {
      intro: {
        statusTitle: "Consultar frente",
        statusDetail: "Inspecciona el frente sin eliminarlo.",
        stepExplanation: {
          withFront:
            "Leyendo el frente (valor {{value}}). Consultar no modifica la cola.",
          empty: "Preparando consultar el frente sin modificar la cola.",
        },
      },
      underflow: {
        statusTitle: "Subdesbordamiento de cola",
        statusDetail:
          "Subdesbordamiento: no se puede desencolar ni consultar frente en una cola vacía.",
        stepExplanation:
          "Consultar rechazado en O(1): la cola está vacía y no hay frente que leer.",
      },
      read: {
        statusTitle: "Leer frente",
        statusDetail: "Frente = {{value}}",
        stepMessage: "Observa {{value}}: el tamaño no cambia.",
        stepExplanation:
          "Leyendo el valor {{value}} del frente. Consultar no altera el orden FIFO ni el tamaño.",
      },
      complete: {
        statusTitle: "Consulta completada",
        statusDetail: "Valor {{value}} en el frente. Tamaño sigue siendo {{size}}.",
        stepMessage: "No se eliminó ningún elemento.",
        stepExplanation:
          "Consulta completada. El orden y el tamaño de la cola no cambian.",
      },
    },
    clear: {
      intro: {
        statusTitle: "Vaciar la cola",
        statusDetail: "Elimina todos los elementos hasta dejarla vacía.",
        stepExplanation: {
          withElements:
            "Preparando vaciar la cola. Se descartarán {{count}} elemento(s) del frente al final.",
          empty: "Preparando vaciar la cola. No hay elementos almacenados.",
        },
      },
      alreadyEmpty: {
        statusTitle: "Ya está vacía",
        statusDetail: "No hay nada que eliminar.",
        stepMessage: "Vaciar una cola vacía no hace nada.",
        stepExplanation:
          "Vaciar una cola vacía termina en O(1): no hay elementos que retirar.",
      },
      discard: {
        statusTitle: "Descartar todos los elementos",
        statusDetail: "Eliminando {{count}} elemento(s).",
        stepMessage: "Se limpian todas las posiciones del frente al final.",
        stepExplanation:
          "Eliminando los {{count}} elementos de forma secuencial (O(n)).",
      },
      complete: {
        statusTitle: "Cola vaciada",
        statusDetail: "Cola vaciada: todos los elementos eliminados en O(n).",
        stepExplanation:
          "Vaciado completado. Encolar puede reanudarse desde una cola vacía en O(1).",
      },
    },
  },
  graphStructure: {
    invalid: {
      explanation:
        "La operación se rechaza antes de cambiar nada, así que el grafo se queda como estaba.",
      selfLoopTitle: "No se admiten bucles",
      selfLoopDetail: "Elige dos nodos distintos.",
    },
    lookup: {
      matrix: {
        title: "Leer la celda [{{from}}][{{to}}]",
        found: "La celda no es 0: {{from}} y {{to}} están conectados.",
        missing: "La celda es 0: no hay arista de {{from}} a {{to}}.",
        explanation:
          "Una matriz responde con un único acceso, sea cual sea el tamaño del grafo: O(1).",
      },
      list: {
        title: "Mirar {{neighbor}} en la lista de {{from}}",
        match: "{{neighbor}} es el nodo que buscábamos.",
        noMatch: "{{neighbor}} no es {{to}}: se sigue.",
        emptyTitle: "La lista de {{from}} está vacía",
        emptyDetail: "{{from}} no tiene vecinos que mirar.",
        explanation:
          "Una lista hay que leerla entrada a entrada, así que el coste es el grado de {{from}}: O(deg u).",
      },
    },
    addNode: {
      intro: {
        title: "Añadir el nodo {{id}}",
        detail: "El nodo nuevo empieza sin aristas.",
        explanation:
          "Se toma la etiqueta libre más pequeña, así que los nombres de nodos eliminados se reutilizan.",
      },
      done: {
        title: "{{id}} añadido",
        listDetail: "{{id}} recibe una lista vacía.",
        matrixDetail:
          "{{id}} añade una fila y una columna: {{count}} celdas nuevas.",
        listExplanation:
          "Añadir una lista vacía cuesta lo mismo sea cual sea el tamaño del grafo: O(1).",
        matrixExplanation:
          "Cada fila existente crece una celda y se añade una fila nueva: O(V).",
      },
      full: {
        title: "El grafo está lleno",
        detail: "El visualizador admite hasta {{max}} nodos.",
      },
    },
    removeNode: {
      intro: {
        title: "Eliminar el nodo {{id}}",
        detail: "{{id}} y sus {{count}} arista(s) deben desaparecer.",
        explanation:
          "Eliminar un nodo elimina también toda arista que toque {{id}}, así que hay que actualizar otras filas.",
      },
      scan: {
        title: "Buscar en la lista de {{row}}",
        found: "{{id}} aparece en la lista de {{row}}: se quita.",
        missing: "{{id}} no está en la lista de {{row}}.",
        explanation:
          "Cualquier lista podría mencionar a {{id}}, así que se recorren todas: O(V + E).",
      },
      matrix: {
        title: "Borrar la fila y la columna {{id}}",
        detail: "El resto de celdas se desplaza para cerrar el hueco.",
        explanation:
          "Desplazar celdas en cada fila cuesta hasta V × V operaciones: O(V²).",
      },
      done: {
        title: "{{id}} eliminado",
        detail: "{{id}} y {{count}} arista(s) ya no están.",
        listExplanation: "Se recorrió cada lista una vez: O(V + E).",
        matrixExplanation:
          "La matriz se rehízo sin esa fila y esa columna: O(V²).",
      },
      last: {
        title: "No se puede eliminar el último nodo",
        detail: "El grafo necesita al menos un nodo.",
      },
    },
    addEdge: {
      intro: {
        title: "Añadir la arista {{edge}}",
        detail: "Primero se comprueba que la arista no exista.",
        explanation:
          "Es un grafo simple: como mucho una arista entre dos nodos en cada sentido.",
      },
      duplicate: {
        title: "{{edge}} ya existe",
        detail: "Un grafo simple no admite aristas duplicadas.",
      },
      insert: {
        title: "Guardar {{neighbor}} en la fila de {{row}}",
        listDetail: "{{neighbor}} se añade a la lista de {{row}}.",
        matrixDetail: "La celda [{{row}}][{{neighbor}}] pasa a valer {{value}}.",
        explanation:
          "Escribir la entrada cuesta tiempo constante. Las listas se muestran ordenadas para leerlas mejor.",
      },
      mirror: {
        title: "Reflejarla en la fila de {{row}}",
        detail: "No dirigido: {{to}} también tiene a {{from}} como vecino.",
        explanation:
          "En un grafo no dirigido cada arista se guarda dos veces, una por extremo.",
      },
      done: {
        title: "{{edge}} añadida",
        detail: "Hecho tras {{accesses}} acceso(s).",
        listExplanation:
          "La inserción es O(1); comprobar duplicados la deja en O(deg u).",
        matrixExplanation:
          "Tanto la comprobación como la escritura son accesos directos: O(1).",
      },
    },
    removeEdge: {
      intro: {
        title: "Eliminar la arista {{edge}}",
        detail: "Primero se localiza dónde está guardada.",
        explanation: "Los nodos se quedan: solo desaparece la conexión.",
      },
      missing: {
        title: "{{edge}} no existe",
        detail: "No hay nada que eliminar.",
      },
      drop: {
        title: "Borrar {{neighbor}} de la fila de {{row}}",
        detail: "{{row}} deja de apuntar a {{neighbor}}.",
        explanation:
          "En una lista se quita la entrada; en una matriz su celda vuelve a 0.",
      },
      mirror: {
        detail: "No dirigido: {{from}} también debe salir de la fila de {{to}}.",
        explanation:
          "La arista estaba guardada dos veces, así que hay que borrarla dos veces.",
      },
      done: {
        title: "{{edge}} eliminada",
        detail: "Hecho tras {{accesses}} acceso(s).",
        listExplanation:
          "Domina encontrar la entrada en cada lista: O(deg u + deg v).",
        matrixExplanation: "A cada celda se llega directamente: O(1).",
      },
    },
    hasEdge: {
      intro: {
        title: "¿Hay arista de {{from}} a {{to}}?",
        listDetail: "Se lee la lista de {{from}}.",
        matrixDetail: "Se mira la celda [{{from}}][{{to}}].",
        explanation:
          "Es la operación donde más se diferencian las dos representaciones.",
      },
      yes: {
        title: "Sí: {{from}} y {{to}} están conectados",
      },
      no: {
        title: "No hay arista de {{from}} a {{to}}",
      },
      cost: "Respondido tras {{accesses}} acceso(s).",
      true: "verdadero",
      false: "falso",
      listExplanation: "En el peor caso se lee la lista entera: O(deg u).",
      matrixExplanation: "Basta una celda: O(1).",
    },
    neighbors: {
      intro: {
        title: "Vecinos de {{id}}",
        listDetail: "Se lee la lista de {{id}} de principio a fin.",
        matrixDetail: "Se lee la fila entera de {{id}}.",
        explanation:
          "Recorridos como BFS y DFS repiten esta operación en cada nodo.",
      },
      found: {
        title: "{{neighbor}} es vecino",
        detail: "Hay una arista de {{id}} a {{neighbor}}.",
      },
      skip: {
        title: "La celda [{{row}}][{{column}}] es 0",
        detail: "{{neighbor}} no es vecino de {{id}}, pero había que mirarlo.",
      },
      done: {
        title: "{{id}} tiene {{count}} vecino(s)",
        detail: "Leídos tras {{accesses}} acceso(s).",
      },
      none: "ninguno",
      listExplanation:
        "Solo se guardan los vecinos reales, así que el coste es el grado: O(deg u).",
      matrixExplanation:
        "La fila tiene una celda por nodo, esté conectado o no: O(V).",
    },
  },
  graphAlgorithms: {
    bfs: {
      init: {
        title: "BFS desde {{start}}",
        detail: "Encola {{start}} y márcalo como descubierto.",
        explanation:
          "La búsqueda en anchura recorre el grafo por capas. Empieza metiendo {{start}} en una cola FIFO y marcándolo como descubierto, para no encolarlo dos veces.",
      },
      dequeue: {
        title: "Desencolar {{node}}",
        detail: "Saca {{node}} del frente de la cola y visítalo.",
        explanation:
          "{{node}} sale del frente de la cola. Sus vecinos no visitados se encolarán detrás de todos los nodos de la capa actual, y eso es lo que mantiene el recorrido nivel a nivel.",
      },
      enqueue: {
        title: "Descubrir {{neighbor}}",
        detail: "{{neighbor}} aún no se ha visto: se encola.",
        explanation:
          "La arista desde {{node}} llega a un nodo nuevo. {{neighbor}} se marca como descubierto y entra al final de la cola; la arista pasa a formar parte del árbol BFS.",
      },
      skip: {
        title: "Saltar {{neighbor}}",
        detail: "{{neighbor}} ya estaba descubierto.",
        explanation:
          "{{neighbor}} ya está en la cola o visitado, así que la arista desde {{node}} no aporta nada y se ignora.",
      },
      done: {
        title: "BFS completado",
        detail: "Se visitaron {{count}} nodos en este orden: {{order}}.",
        explanation:
          "La cola está vacía. Cada nodo alcanzable se visitó una vez y cada arista se revisó como mucho dos veces: O(V + E). Las aristas resaltadas forman el árbol BFS, que da el camino con menos aristas desde el inicio.",
      },
    },
    dfs: {
      init: {
        title: "DFS desde {{start}}",
        detail: "Llama a dfs({{start}}) para empezar la recursión.",
        explanation:
          "La búsqueda en profundidad sigue un camino tan lejos como puede antes de retroceder. La recursión guarda el camino actual en la pila de llamadas.",
      },
      visit: {
        title: "Visitar {{node}}",
        detail: "Marca {{node}} como visitado y apílalo en la pila de llamadas.",
        explanation:
          "{{node}} se marca como visitado en cuanto empieza su llamada, así un ciclo nunca puede volver a entrar en él.",
      },
      recurse: {
        title: "Profundizar en {{neighbor}}",
        detail: "{{neighbor}} no está visitado: llama a dfs({{neighbor}}).",
        explanation:
          "En vez de terminar antes los otros vecinos de {{node}}, DFS sigue de inmediato la arista hacia {{neighbor}}. La arista pasa a formar parte del árbol DFS.",
      },
      skip: {
        title: "Saltar {{neighbor}}",
        detail: "{{neighbor}} ya estaba visitado.",
        explanation:
          "{{neighbor}} ya se visitó, así que seguir la arista desde {{node}} solo lo repetiría.",
      },
      backtrack: {
        title: "Retroceder desde {{node}}",
        detailToParent: "Todos los vecinos de {{node}} están hechos: vuelve a {{parent}}.",
        detailToRoot: "Todos los vecinos de {{node}} están hechos: termina la primera llamada.",
        explanation:
          "dfs({{node}}) termina y sale de la pila de llamadas. La ejecución vuelve a quien la llamó, que sigue con su siguiente vecino.",
      },
      done: {
        title: "DFS completado",
        detail: "Se visitaron {{count}} nodos en este orden: {{order}}.",
        explanation:
          "Cada nodo alcanzable se visitó una vez y cada arista se revisó como mucho dos veces: tiempo O(V + E), con una profundidad de recursión de hasta O(V).",
      },
    },
    topologicalSort: {
      indegree: {
        title: "Contar grados de entrada",
        detail: "Cuenta cuántas aristas llegan a cada nodo.",
        explanation:
          "El algoritmo de Kahn necesita el grado de entrada de cada nodo, que se muestra encima de él. Un nodo con grado 0 no tiene requisitos pendientes.",
      },
      seed: {
        title: "Encolar nodos con grado 0",
        detail: "{{nodes}} no tienen aristas de entrada.",
        explanation:
          "Los nodos sin requisitos pueden ir primero, así que todos empiezan en la cola.",
      },
      dequeue: {
        title: "Tomar {{node}}",
        detail: "Añade {{node}} al orden topológico.",
        explanation:
          "Todos los requisitos de {{node}} ya están en el orden, así que puede ir a continuación. Ahora se eliminan sus aristas de salida.",
      },
      decrement: {
        title: "Quitar arista {{node}}→{{neighbor}}",
        detail: "El grado de entrada de {{neighbor}} baja a {{inDegree}}.",
        explanation:
          "A {{neighbor}} todavía le quedan {{inDegree}} requisito(s), así que debe esperar.",
      },
      enqueue: {
        title: "{{neighbor}} está listo",
        detail: "Al quitar {{node}}→{{neighbor}}, {{neighbor}} queda con grado 0: se encola.",
        explanation:
          "Todos los requisitos de {{neighbor}} están hechos, así que entra en la cola.",
      },
      done: {
        title: "Orden topológico encontrado",
        detail: "Orden: {{order}}.",
        explanation:
          "Cada nodo quedó después de todos sus requisitos. Cada nodo y arista se procesó una vez: O(V + E).",
      },
      cycle: {
        title: "Ciclo detectado",
        detail: "Algunos nodos nunca llegaron a grado 0, así que no existe orden topológico.",
        explanation:
          "Solo los grafos dirigidos acíclicos tienen orden topológico. Los nodos restantes dependen unos de otros en un ciclo.",
      },
    },
    kruskal: {
      sort: {
        title: "Ordenar aristas por peso",
        detail: "{{count}} aristas, de la más ligera a la más pesada.",
        explanation:
          "Kruskal prueba primero las aristas más baratas (estrategia voraz). Cada nodo empieza en su propio componente (union-find).",
      },
      add: {
        title: "Añadir {{edge}} ({{weight}})",
        detail: "{{from}} y {{to}} están en componentes distintos: no hay ciclo.",
        explanation:
          "La arista {{edge}} une dos componentes separados, así que no puede cerrar un ciclo. Entra en el árbol y los componentes se fusionan con union.",
      },
      skip: {
        title: "Descartar {{edge}} ({{weight}})",
        detail: "{{from}} y {{to}} ya están conectados: crearía un ciclo.",
        explanation:
          "find({{from}}) y find({{to}}) devuelven la misma raíz, así que añadir {{edge}} cerraría un ciclo. Se descarta.",
      },
      done: {
        title: "Árbol de expansión mínima completo",
        detail: "{{count}} aristas, peso total {{total}}.",
        explanation:
          "Un árbol de expansión de {{nodes}} nodos tiene exactamente {{count}} aristas. El coste lo domina la ordenación: O(E log E).",
      },
    },
    prim: {
      init: {
        title: "Prim desde {{start}}",
        detail: "Añade {{start}} al árbol y encola sus aristas.",
        explanation:
          "Prim hace crecer un único árbol. La cola de prioridad guarda todas las aristas que salen del árbol, ordenadas por peso.",
      },
      add: {
        title: "Añadir {{edge}} ({{weight}})",
        detail: "Arista más barata que sale del árbol: {{to}} se une.",
        explanation:
          "{{edge}} es la arista más ligera que cruza del árbol al resto del grafo, así que es seguro añadirla. Las aristas de {{to}} entran en la cola.",
      },
      skip: {
        title: "Descartar {{edge}} ({{weight}})",
        detail: "{{to}} ya está en el árbol.",
        explanation:
          "Los dos extremos de {{edge}} ya están en el árbol, así que añadirla crearía un ciclo. Las entradas obsoletas como esta se descartan al sacarlas.",
      },
      done: {
        title: "Árbol de expansión mínima completo",
        detail: "{{count}} aristas, peso total {{total}}.",
        explanation:
          "Todos los nodos se unieron al árbol. Con un montículo binario, cada arista entra y sale de la cola una vez: O(E log V).",
      },
    },
    dijkstra: {
      init: {
        title: "Dijkstra desde {{start}}",
        detail: "dist[{{start}}] = 0 y el resto de distancias es ∞.",
        explanation:
          "La distancia encima de cada nodo es el camino más corto encontrado hasta ahora. La cola de prioridad siempre devuelve el nodo sin fijar más cercano.",
      },
      settle: {
        title: "Fijar {{node}} en {{distance}}",
        detail: "{{node}} es el nodo más cercano de la cola: su distancia {{distance}} es definitiva.",
        explanation:
          "Con pesos no negativos, ningún camino posterior puede llegar a {{node}} más barato, así que su distancia queda fijada. Ahora se relajan sus aristas.",
      },
      relax: {
        title: "Relajar {{node}}→{{neighbor}}",
        detail: "{{distance}} + {{weight}} = {{candidate}} < {{old}}: se actualiza {{neighbor}}.",
        explanation:
          "Pasar por {{node}} da a {{neighbor}} un camino más corto ({{candidate}} en vez de {{old}}). Se actualizan la distancia y el predecesor, y {{neighbor}} se encola.",
      },
      keep: {
        title: "Mantener {{neighbor}}",
        detail: "{{distance}} + {{weight}} = {{candidate}} ≥ {{old}}: no mejora.",
        explanation:
          "El camino por {{node}} no es más corto que el que ya se conocía para {{neighbor}}, así que no cambia nada.",
      },
      skip: {
        title: "Saltar entrada obsoleta de {{node}}",
        detail: "Encolado con {{queued}}, pero {{node}} ya tiene {{best}}.",
        explanation:
          "{{node}} se volvió a encolar al encontrar un camino más corto. La entrada antigua está desfasada y se ignora.",
      },
      done: {
        title: "Caminos más cortos encontrados",
        detail: "Distancias finales desde {{start}}.",
        explanation:
          "Todos los nodos alcanzables están fijados. Las aristas resaltadas forman el árbol de caminos más cortos. Con un montículo binario el coste es O((V + E) log V).",
      },
    },
  },
  linkedListOperations: {
    operations: {
      "insert-at-head": "Insertar al inicio",
      "insert-at-tail": "Insertar al final",
      "insert-at-index": "Insertar en índice",
      "delete-head": "Eliminar cabeza",
      "delete-tail": "Eliminar cola",
      "delete-value": "Eliminar por valor",
      search: "Búsqueda",
      reverse: "Invertir",
    },
    insertAtHead: {
      intro: {
        statusDetail: "Insertar {{value}} antes de la cabeza actual.",
        stepExplanation:
          "Crear un nuevo nodo y apuntarlo a la antigua cabeza toma tiempo O(1).",
      },
      allocate: {
        statusTitle: "Asignar nuevo nodo",
        statusDetail: "Nodo node({{value}}) creado en memoria.",
        stepMessage:
          "El nuevo nodo ({{value}}) queda en línea antes de la cabeza actual — aún sin enlazar.",
        stepExplanation:
          "La asignación del nodo es O(1). Los punteros se asignan en el siguiente paso.",
      },
      link: {
        statusTitle: "Enlazar nuevo nodo",
        statusDetail: "node.next = formerHead",
        stepMessage: "Conectar {{value}} → {{formerHeadValue}}.",
        stepExplanation:
          "El nuevo nodo apunta a la cabeza anterior. El puntero head se actualiza a continuación.",
      },
      complete: {
        statusTitle: "Actualizar puntero head",
        statusDetail: "Puntero head actualizado. Operación finalizada en O(1).",
        stepMessage: "{{value}} es ahora la cabeza de la lista.",
        stepExplanation:
          "La inserción en la cabeza es de tiempo constante para las tres variantes de lista.",
      },
    },
    insertAtTail: {
      intro: {
        statusDetail: "Añadir {{value}} después de la cola actual.",
        stepExplanation: {
          circular:
            "El puntero tail da acceso O(1) — añade y luego reconecta tail.next a head.",
          default:
            "Un puntero tail explícito hace el append O(1) sin recorrer desde head.",
        },
      },
      allocate: {
        statusTitle: "Asignar nuevo nodo",
        statusDetail: "Nodo node({{value}}) creado en memoria.",
        stepMessage:
          "El nuevo nodo ({{value}}) queda en línea a la derecha de tail — aún sin enlazar.",
        stepExplanation:
          "La asignación del nodo es O(1). El puntero tail apunta directamente al último nodo actual.",
      },
      link: {
        statusTitle: "Enlazar nuevo nodo",
        statusDetail: "tail.next = newNode",
        stepMessage: "Conectar {{tailValue}} → {{value}}.",
        stepExplanation:
          "Solo cambia el puntero next de tail — sigue siendo O(1), sin recorrido.",
      },
      complete: {
        statusTitle: "Actualizar puntero tail",
        statusDetail: "El puntero tail ahora referencia el nuevo último nodo.",
        stepMessage: {
          circular: "{{value}} es el nuevo tail — next se reconecta a head.",
          default: "{{value}} es el nuevo tail — next es null.",
        },
        stepExplanation: {
          circular:
            "Las listas circulares establecen newTail.next = head tras avanzar el puntero tail.",
          default: "null en el puerto next del nuevo tail marca el final de la lista.",
        },
      },
    },
    insertAtIndex: {
      intro: {
        statusDetail: "Insertar {{value}} en el índice {{index}}.",
        stepExplanation:
          "Recorre hasta el nodo anterior al punto de inserción, luego reenlaza los punteros.",
      },
      traverse: {
        statusTitle: "Recorrer hasta el índice {{index}}",
        statusDetail: "curr en el nodo con valor {{value}}.",
      },
      reachPredecessor: {
        statusTitle: "Alcanzar predecesor en el índice {{index}}",
        statusDetail: "curr en el nodo con valor {{value}}.",
      },
      traverseMessage:
        "Avanza hasta encontrar el hueco de inserción.",
      traverseExplanation:
        "La inserción en el índice i requiere i saltos de puntero desde head.",
      splice: {
        statusTitle: "Empalmar nuevo nodo",
        statusDetail: "prev.next = newNode; newNode.next = next",
        stepMessage:
          "Insertado {{value}} entre {{prevValue}} y el sucesor.",
        stepExplanation:
          "Dos o tres actualizaciones de punteros empalman el nodo en O(1) tras el recorrido.",
      },
      complete: {
        statusTitle: "Inserción completada",
        statusDetail: "El valor {{value}} queda ahora en el índice {{index}}.",
        stepMessage: "Inserción intermedia finalizada.",
        stepExplanation:
          "El tiempo total es O(n) debido al recorrido hasta el índice.",
      },
    },
    deleteHead: {
      empty: {
        statusTitle: "La lista está vacía",
        statusDetail: "Nada que eliminar.",
        stepMessage: "La eliminación de la cabeza requiere al menos un nodo.",
        stepExplanation: "La eliminación de la cabeza requiere al menos un nodo.",
      },
      intro: {
        statusDetail: "Eliminar nodo cabeza ({{value}}).",
        stepExplanation:
          "Avanza head a head.next y descarta el nodo antiguo.",
      },
      unlink: {
        statusTitle: "Desenlazar cabeza",
        statusDetail: {
          circularSingle:
            "Rompe el bucle propio — head y tail pasan a null.",
          default: "head = head.next",
        },
        stepMessage: {
          circularSingle: "Rompiendo el autoenlace circular en {{value}}.",
          default: "Rompiendo el enlace de {{value}} al sucesor.",
        },
        stepExplanation: {
          circularSingle:
            "Una lista circular de un nodo limpia head y tail cuando se rompe el bucle.",
          circular:
            "Avanza head primero, luego reconecta tail.next al nuevo head.",
          default: "La eliminación de la cabeza es O(1) una vez leído el puntero next.",
        },
      },
      relinkTail: {
        statusTitle: "Reenlazar tail → head",
        statusDetail:
          "tail.next debe apuntar al nuevo head en una lista circular.",
        stepMessage:
          "Apuntar tail ({{tailValue}}) al nuevo head ({{headValue}}).",
        stepExplanation:
          "Sin esta actualización, tail.next seguiría referenciando el nodo head eliminado.",
      },
      complete: {
        statusTitle: "Eliminación completada",
        statusDetail: {
          circularSingle: "Eliminado {{value}}. La lista queda vacía.",
          default: "Eliminado {{value}}. Head avanzó en O(1).",
        },
        stepMessage: {
          circularSingle: "Head y tail son null — lista circular vaciada.",
          circular: "Head avanzó y tail.next apunta al nuevo head.",
          doubly: "El nuevo head tiene prev null — enlace forward intacto.",
          default: "Head avanzó al siguiente nodo.",
        },
        stepExplanation: {
          circularSingle:
            "Las listas circulares de un solo nodo requieren limpiar ambos puntos de entrada.",
          circular:
            "tail.next debe seguir al puntero head tras cada eliminación de cabeza.",
          doubly:
            "Las listas dobles también limpian el puntero prev del nuevo head a null.",
          default: "Solo actualizaciones de punteros — no se requiere recorrido.",
        },
      },
    },
    deleteTail: {
      doublyIntro: {
        statusDetail: "Elimina el último nodo usando tail.prev — O(1).",
        stepExplanation:
          "Las listas doblemente enlazadas exponen el predecesor directamente desde el nodo tail.",
      },
      singlyIntro: {
        statusDetail: {
          circular: "Elimina el último nodo en la cadena circular.",
          default: "Elimina el último nodo en la cadena.",
        },
        stepExplanation:
          "Las listas simplemente enlazadas deben recorrer desde head hasta el penúltimo nodo — tiempo O(n).",
      },
      accessTail: {
        statusTitle: "Acceder a tail y predecesor",
        statusDetail: "tail.prev apunta a {{value}}.",
        stepMessage:
          "No se necesita recorrido — salta a tail y sigue prev en O(1).",
        stepExplanation:
          "No se necesita recorrido — salta a tail y sigue prev en O(1).",
      },
      walk: {
        statusTitle: "Recorrer desde head",
        statusDetail: "curr en el nodo {{value}}.",
        stepExplanation:
          "Cada salto cuesta O(1), pero encontrar el penúltimo nodo requiere O(n) saltos.",
      },
      penultimate: {
        statusTitle: "Penúltimo nodo alcanzado",
        statusDetail: "El nodo {{value}} está antes de tail.",
        stepMessage: "Detente aquí — este es el nodo cuyo puntero next debe actualizarse.",
        stepExplanation:
          "Las listas simples no pueden eliminar tail en O(1) sin puntero tail y enlaces hacia atrás.",
      },
      walkMessage: "Avanza curr hacia tail un nodo a la vez.",
      breakLink: {
        statusTitle: "Romper enlace de tail",
        statusDetail: {
          doubly: "Establece penultimate.next = null.",
          circular: "Establece penultimate.next = head.",
          default: "Establece penultimate.next = null.",
        },
        stepMessage: {
          doubly: "Desenlazar {{tailValue}} — penultimate.next pasa a null.",
          circular:
            "Desenlazar {{tailValue}} — penultimate.next apunta a head.",
          default: "Desenlazar {{tailValue}} — penultimate.next pasa a null.",
        },
        stepExplanation: {
          circular:
            "Las listas circulares simples reconectan el penúltimo nodo a head en lugar de null.",
          default:
            "El último nodo se elimina cuando el puntero next de su predecesor pasa a null.",
        },
      },
      complete: {
        statusTitle: "Eliminación completada",
        statusDetail: {
          doubly: "Tail eliminado en tiempo O(1).",
          default: "Tail eliminado y predecesor reenlazado.",
        },
        stepMessage: {
          doubly: "penultimate.next es null — nodo tail liberado.",
          circular: "El penúltimo ahora apunta a head — nodo tail liberado.",
          default: "penultimate.next es null — nodo tail liberado.",
        },
        stepExplanation: {
          doubly:
            "La eliminación de tail en listas dobles evita el recorrido O(n) requerido en listas simples.",
          circular:
            "Las listas circulares reconectan el penúltimo nodo a head.",
          default:
            "null en el puerto next del penúltimo marca la nueva terminación de la lista.",
        },
      },
    },
    deleteValue: {
      intro: {
        statusDetail: "Elimina el primer nodo con valor {{target}}.",
        stepExplanation:
          "Recorre mientras rastreas prev para empalmar y extraer el nodo coincidente.",
      },
      empty: {
        statusTitle: "Valor no encontrado",
        statusDetail: "Lista vacía.",
        stepMessage: "No se puede eliminar {{target}} de una lista vacía.",
        stepExplanation: "La búsqueda y eliminación requieren al menos un nodo.",
      },
      scanning: {
        statusTitle: "Escaneando nodos",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Avanza curr (y prev) hasta que aparezca el objetivo.",
        stepExplanation:
          "La eliminación por valor requiere búsqueda O(n) en el peor caso.",
      },
      match: {
        statusTitle: "Coincidencia encontrada",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Empalmar y extraer el nodo con valor {{target}}.",
        stepExplanation: "Reconecta prev.next para saltar el nodo eliminado.",
      },
      complete: {
        statusTitle: "Eliminación completada",
        statusDetail: "Eliminada la primera ocurrencia de {{target}}.",
        stepMessage: "Punteros reenlazados alrededor del nodo eliminado.",
        stepExplanation: "El tiempo es O(n) por la búsqueda más O(1) por el empalme.",
      },
      notFound: {
        statusTitle: "Valor no encontrado",
        statusDetail: "Ningún nodo almacena {{target}}.",
        stepMessage: "Recorrido finalizado sin coincidencia.",
        stepExplanation: "Se inspeccionó cada nodo — objetivo ausente.",
      },
    },
    search: {
      intro: {
        statusDetail: "Buscar el valor {{target}}.",
        stepExplanation:
          "Recorre nodo a nodo — no hay acceso aleatorio por índice.",
      },
      compare: {
        statusTitle: "Comparar en el nodo {{index}}",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Avanza curr a lo largo de los punteros next.",
        stepExplanation: "Escaneo lineal — peor caso O(n).",
      },
      found: {
        statusTitle: "Objetivo encontrado",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Coincidencia en el índice de nodo {{index}}.",
        stepExplanation: "La búsqueda se detiene en el primer nodo coincidente.",
      },
      notFound: {
        statusTitle: "Objetivo no encontrado",
        statusDetail: "{{target}} no está en la lista.",
        stepMessage: "Se visitó cada nodo.",
        stepExplanation: "El coste de búsqueda es O(n) cuando el valor está ausente.",
      },
    },
    reverse: {
      intro: {
        statusDetail: {
          trivial: "Invierte la dirección del puntero de cada nodo.",
          default: "Invierte la lista enlazada en el lugar.",
        },
        stepExplanation: {
          trivial: "Las listas con cero o un nodo ya están invertidas.",
          default:
            "Rastrea prev, curr y temp mientras inviertes cada puntero next un nodo a la vez.",
        },
      },
      trivialComplete: {
        statusTitle: "Nada que invertir",
        statusDetail: "Lista sin cambios.",
        stepMessage: "Inversión completada trivialmente.",
        stepExplanation: "Itera solo cuando existen al menos dos nodos.",
      },
      breakLink: {
        statusTitle: "Paso {{step}}: romper curr → next",
        statusDetail: {
          withPrev:
            "Desconecta {{value}} de su sucesor — next pasa a null.",
          head: "Desconecta head de su sucesor — next pasa a null.",
        },
        stepMessage:
          "curr en {{value}}. El enlace hacia adelante se corta antes de reenlazar a prev.",
        stepExplanation:
          "Un null explícito marca la terminación mientras se rompe el enlace hacia adelante anterior.",
      },
      relink: {
        statusTitle: "Paso {{step}}: reenlazar {{value}} hacia atrás",
        statusDetail: {
          withPrev:
            "curr.next apunta ahora a {{prevValue}}.",
          head: "Head apunta ahora a null — el antiguo primer enlace quedó invertido.",
        },
        stepMessage: "Enlace hacia adelante eliminado; enlace hacia atrás establecido.",
        stepExplanation:
          "Avanza prev ← curr y curr ← temp tras cada inversión.",
      },
      complete: {
        statusTitle: "Inversión completada",
        statusDetail: {
          circular:
            "Orden visual invertido — head → sucesor y tail → head restaurados.",
          default: "Orden visual invertido — nuevo head al inicio.",
        },
        stepMessage: {
          circular:
            "Cada nodo enlaza hacia adelante; tail cierra el bucle de vuelta a head.",
          default:
            "Los nodos se reordenan de izquierda a derecha según la cadena de punteros invertida.",
        },
        stepExplanation: {
          circular:
            "Las listas circulares nunca terminan en null — tail.next debe apuntar al nuevo head.",
          default:
            "La antigua cola pasa a ser head; la cuadrícula refleja ahora el orden natural de recorrido.",
        },
      },
    },
  },
} as const;
