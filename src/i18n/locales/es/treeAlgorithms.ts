/** Narration of the lessons about trees and heaps. */
export const treeAlgorithms = {
  searchTree: {
    compare: {
      left: {
        title: "{{value}} < {{node}}: a la izquierda",
        detail: "{{node}} no tiene hijo derecho: no hay nada que descartar.",
        detailDiscards: "Lo que hay a la derecha de {{node}} es mayor: se descarta.",
        explanation:
          "A la izquierda de {{node}} solo hay valores menores que él. {{value}} es menor, así que su sitio está en ese lado.",
      },
      right: {
        title: "{{value}} > {{node}}: a la derecha",
        detail: "{{node}} no tiene hijo izquierdo: no hay nada que descartar.",
        detailDiscards: "Lo que hay a la izquierda de {{node}} es menor: se descarta.",
        explanation:
          "A la derecha de {{node}} solo hay valores mayores que él. {{value}} es mayor, así que su sitio está en ese lado.",
      },
    },
    notFound: {
      title: "{{value}} no está en el árbol",
      detail: {
        search: "El camino termina en un hueco: ahí tendría que estar {{value}}.",
        delete: "No hay nada que eliminar: el árbol se queda igual.",
      },
      explanation:
        "Si {{value}} estuviera en el árbol, estaría en este camino y en ningún otro. Por eso basta con llegar a un hueco, sin mirar el resto de nodos.",
    },
    search: {
      intro: {
        title: "Buscar {{value}}",
        detail: "Se empieza por la raíz, {{root}}.",
        explanation:
          "Cada comparación elige un lado y descarta el otro, como en la búsqueda binaria. Como mucho se baja tantas veces como niveles tiene el árbol: O(h), donde h es la altura.",
      },
      found: {
        title: "{{value}} encontrado",
        detail_one: "Con {{count}} comparación en un árbol de {{total}} nodos.",
        detail_other: "Con {{count}} comparaciones en un árbol de {{total}} nodos.",
        explanation:
          "Cada comparación baja un nivel, así que nunca hacen falta más que la altura del árbol: O(log n) si está equilibrado y O(n) si ha acabado siendo una lista.",
      },
    },
    insert: {
      intro: {
        title: "Insertar {{value}}",
        detail: "Primero se busca el hueco de {{value}}.",
        explanation:
          "Insertar es buscar el valor hasta dar con un hueco. Ese hueco es el único sitio donde encaja sin romper el orden del árbol.",
      },
      create: {
        title: "Hueco encontrado",
        detail: {
          left: "{{parent}} no tiene hijo izquierdo: {{value}} va ahí.",
          right: "{{parent}} no tiene hijo derecho: {{value}} va ahí.",
          root: "El árbol está vacío: {{value}} será la raíz.",
        },
        explanation:
          "La llamada ha llegado a un nodo vacío, así que crea el nodo y lo devuelve. Un valor nuevo siempre entra como hoja: no hay que mover ningún otro nodo.",
      },
      done: {
        title: "{{value}} insertado",
        detail: {
          left: "{{value}} es ahora el hijo izquierdo de {{parent}}.",
          right: "{{value}} es ahora el hijo derecho de {{parent}}.",
          root: "{{value}} es ahora la raíz del árbol.",
        },
        explanation:
          "Enlazar el nodo es O(1). Lo que cuesta es bajar hasta su hueco, que depende de la altura del árbol: O(h).",
      },
      duplicate: {
        title: "{{value}} ya está en el árbol",
        detail: "No se inserta otra vez: el árbol no cambia.",
        explanation:
          "Este árbol guarda cada valor una sola vez. Para admitir repetidos se suele llevar un contador en cada nodo.",
      },
    },
    delete: {
      intro: {
        title: "Eliminar {{value}}",
        detail: "Primero se busca {{value}}.",
        explanation:
          "Una vez encontrado, lo que hay que hacer depende de cuántos hijos tenga: ninguno, uno o dos.",
      },
      found: {
        title: "{{value}} encontrado",
        leaf: {
          detail: "No tiene hijos: se quita sin más.",
          explanation:
            "Una hoja no sujeta a ningún otro nodo. Basta con dejar vacío el enlace que llegaba a ella.",
        },
        oneChild: {
          detail: "Tiene un solo hijo, {{child}}, que ocupará su lugar.",
          explanation:
            "Todo lo que cuelga de ese hijo ya estaba en el lado correcto, así que puede subir con su subárbol entero sin romper el orden.",
        },
        twoChildren: {
          detail: "Tiene dos hijos: hay que buscarle un sustituto.",
          explanation:
            "Si se quitara el nodo, quedarían dos subárboles sueltos. En su lugar se pone el sucesor, el valor que va justo después en orden: es el menor de su subárbol derecho.",
        },
      },
      successor: {
        walk: {
          title: "{{node}} tiene hijo izquierdo",
          detail: "Hay algo menor que {{node}}: se sigue a la izquierda.",
          explanation:
            "Se busca el menor valor a la derecha de {{value}}. El menor de un subárbol siempre está al final del camino hacia la izquierda.",
        },
        found: {
          title: "El sucesor es {{successor}}",
          detail: "No tiene hijo izquierdo: es el menor de la derecha.",
          explanation:
            "{{successor}} va justo después de {{value}} en orden: es mayor que todo lo de la izquierda y menor que el resto de la derecha. Por eso puede ocupar su sitio.",
        },
      },
      copy: {
        title: "Copiar {{successor}} sobre {{value}}",
        detail: "El nodo no se mueve: solo cambia su valor.",
        explanation:
          "{{value}} ya no está, pero ahora {{successor}} aparece dos veces. Falta quitar el nodo del que se ha copiado.",
      },
      removeSuccessor: {
        title: "Quitar el {{successor}} repetido",
        leaf: "Es una hoja: se quita sin más.",
        oneChild: "Su hijo derecho, {{child}}, ocupará su lugar.",
        explanation:
          "El sucesor nunca tiene hijo izquierdo, así que quitarlo siempre es uno de los dos casos fáciles.",
      },
      done: {
        title: "{{value}} eliminado",
        leaf: "El resto del árbol no cambia.",
        lastNode: "Era el único nodo: el árbol queda vacío.",
        oneChild: "{{child}} ocupa el lugar de {{value}}.",
        twoChildren: "{{successor}} ocupa el lugar de {{value}}.",
        explanation:
          "Todo el trabajo es bajar por un único camino, así que eliminar cuesta la altura del árbol: O(h).",
      },
    },
    min: {
      intro: {
        title: "Buscar el mínimo",
        detail: "Se baja siempre a la izquierda, desde la raíz.",
        explanation:
          "Los valores menores están siempre a la izquierda, así que ni siquiera hace falta comparar.",
      },
      walk: {
        title: "{{node}} tiene hijo izquierdo",
        detail: "A su izquierda hay algo menor: se sigue bajando.",
        explanation:
          "Mientras quede un hijo izquierdo, el nodo actual no puede ser el mínimo. Todo lo que hay a su derecha es mayor y se descarta.",
      },
      found: {
        title: "El mínimo es {{node}}",
        detail: "{{node}} no tiene hijo izquierdo: no hay nada menor.",
        explanation:
          "Solo se ha recorrido el borde izquierdo del árbol, así que cuesta su altura: O(h).",
      },
    },
    max: {
      intro: {
        title: "Buscar el máximo",
        detail: "Se baja siempre a la derecha, desde la raíz.",
        explanation:
          "Los valores mayores están siempre a la derecha, así que ni siquiera hace falta comparar.",
      },
      walk: {
        title: "{{node}} tiene hijo derecho",
        detail: "A su derecha hay algo mayor: se sigue bajando.",
        explanation:
          "Mientras quede un hijo derecho, el nodo actual no puede ser el máximo. Todo lo que hay a su izquierda es menor y se descarta.",
      },
      found: {
        title: "El máximo es {{node}}",
        detail: "{{node}} no tiene hijo derecho: no hay nada mayor.",
        explanation:
          "Solo se ha recorrido el borde derecho del árbol, así que cuesta su altura: O(h).",
      },
    },
  },
  traversals: {
    inorder: {
      name: "Recorrido inorden",
      rule: "Primero la izquierda, después el nodo y al final la derecha.",
      intro:
        "La función se llama a sí misma con cada hijo. Lo único que distingue a inorden, preorden y postorden es en qué momento se visita el nodo.",
      call: "Primero va todo lo que cuelga a su izquierda. {{node}} espera en la pila hasta que termine.",
      callReady: "{{node}} no tiene hijo izquierdo, así que no hay nada que vaya antes: le toca a él.",
      visit:
        "Todo lo que hay a la izquierda de {{node}} ya está visitado, y es menor que él. Por eso los valores van saliendo de menor a mayor.",
      done: "En un árbol de búsqueda, el inorden da los valores ordenados. Cada nodo se visita una vez: O(n) de tiempo.",
    },
    preorder: {
      name: "Recorrido preorden",
      rule: "Primero el nodo, después la izquierda y al final la derecha.",
      intro:
        "La función se llama a sí misma con cada hijo. Lo único que distingue a inorden, preorden y postorden es en qué momento se visita el nodo.",
      call: "En preorden, cada nodo se visita nada más entrar en él, antes que cualquiera de sus hijos.",
      visit:
        "{{node}} sale antes que todo lo que cuelga de él. Ahora se baja a la izquierda y, cuando termine, a la derecha.",
      done: "Los padres salen siempre antes que sus hijos. Si se insertan los valores en este orden en un árbol vacío, sale el mismo árbol.",
    },
    postorder: {
      name: "Recorrido postorden",
      rule: "Primero la izquierda, después la derecha y al final el nodo.",
      intro:
        "La función se llama a sí misma con cada hijo. Lo único que distingue a inorden, preorden y postorden es en qué momento se visita el nodo.",
      call: "Primero va todo lo que cuelga de él. {{node}} espera en la pila hasta que sus hijos terminen.",
      callReady: "{{node}} es una hoja: no tiene hijos que vayan antes, así que le toca a él.",
      visit:
        "Todo lo que cuelga de {{node}} ya está visitado. Por eso este orden sirve para liberar un árbol o para calcular alturas.",
      done: "Los hijos salen siempre antes que su padre, y la raíz es la última. Cada nodo se visita una vez: O(n) de tiempo.",
    },
    level: {
      name: "Recorrido por niveles",
      enqueueRoot: "La raíz, {{root}}, entra en la cola.",
      intro:
        "Una cola devuelve los nodos en el orden en que entraron. Como los hijos se ponen siempre al final, cada nivel termina antes de que empiece el siguiente.",
      dequeue: "Sale del frente de la cola. Está en el nivel {{level}}.",
      visit:
        "{{node}} era el nodo que más tiempo llevaba esperando. Ahora sus hijos se ponen a la cola, detrás de los que quedan de este nivel.",
      enqueue: {
        title: "{{child}} entra en la cola",
        left: "Es el hijo izquierdo de {{node}}.",
        right: "Es el hijo derecho de {{node}}.",
        explanation:
          "{{child}} se pone al final. Le tocará cuando se hayan visitado todos los nodos que ya estaban esperando.",
      },
      done: "La cola está vacía y todos los nodos se han visitado de arriba abajo. Es la búsqueda en anchura (BFS) aplicada a un árbol: O(n) de tiempo.",
    },
    call: {
      title: "Entrar en {{node}}",
      detail: {
        root: "Primera llamada, con la raíz del árbol.",
        left: "Llamada con el hijo izquierdo de {{parent}}.",
        right: "Llamada con el hijo derecho de {{parent}}.",
      },
    },
    visit: {
      title: "Visitar {{node}}",
      detail: "Es el número {{position}} del recorrido.",
    },
    return: {
      title: "{{node}} terminado",
      detail: {
        parent: "Se vuelve a la llamada de {{parent}}.",
        root: "Termina la primera llamada.",
      },
      explanation:
        "La llamada de {{node}} sale de la pila. En la pila solo están los nodos del camino hasta la raíz, así que ocupa como mucho la altura del árbol: O(h).",
    },
    done: {
      title: "Recorrido completo",
    },
  },
  avl: {
    balanced: {
      title: "Equilibrio de {{node}}: {{balance}}",
      detail: "Altura izquierda {{left}}, derecha {{right}}: está bien.",
      explanation:
        "Al volver hacia arriba se recalcula el equilibrio de cada nodo: la altura de su lado izquierdo menos la del derecho. Con −1, 0 o +1 no hay que hacer nada.",
    },
    unbalanced: {
      title: "{{node}} está desequilibrado: {{balance}}",
      detail: "Altura izquierda {{left}}, derecha {{right}}: la diferencia es 2.",
      left: {
        outer:
          "Pesa el lado izquierdo de {{node}}, y {{child}} no se inclina hacia dentro. Es el caso izquierda-izquierda: basta con una rotación a la derecha.",
        inner:
          "Pesa el lado izquierdo de {{node}}, pero {{child}} se inclina hacia la derecha. Es el caso izquierda-derecha: hacen falta dos rotaciones.",
      },
      right: {
        outer:
          "Pesa el lado derecho de {{node}}, y {{child}} no se inclina hacia dentro. Es el caso derecha-derecha: basta con una rotación a la izquierda.",
        inner:
          "Pesa el lado derecho de {{node}}, pero {{child}} se inclina hacia la izquierda. Es el caso derecha-izquierda: hacen falta dos rotaciones.",
      },
    },
    rotate: {
      left: {
        title: "Rotar {{node}} a la izquierda",
        detail: "{{child}} sube y {{node}} baja a su izquierda.",
      },
      right: {
        title: "Rotar {{node}} a la derecha",
        detail: "{{child}} sube y {{node}} baja a su derecha.",
      },
      first:
        "Esta primera rotación saca el peso hacia fuera. Ahora el nodo de arriba está en el caso sencillo, y la segunda rotación lo arregla.",
      explanation:
        "De izquierda a derecha, los valores siguen en el mismo orden: solo cambia quién cuelga de quién. Son unos pocos enlaces, así que rotar es O(1).",
      middle:
        "El subárbol de {{middle}} estaba entre los dos, así que pasa a colgar de {{node}}. El orden de los valores no cambia, y rotar solo toca unos pocos enlaces: O(1).",
    },
    done: {
      title: "Árbol equilibrado",
      detail_zero: "No ha hecho falta ninguna rotación.",
      detail_one: "Ha bastado con {{count}} rotación.",
      detail_other: "Han hecho falta {{count}} rotaciones.",
      insert:
        "Al insertar, como mucho hay que arreglar un nodo, con una o dos rotaciones. El resto es bajar y volver a subir por el mismo camino: O(log n).",
      delete:
        "Al eliminar, a veces hay que rotar en varios niveles del camino. Como el árbol nunca es alto, sigue siendo O(log n).",
    },
  },
  heap: {
    top: {
      title: "La cima es {{top}}",
      detail: {
        max: "El mayor valor siempre está en el índice 0.",
        min: "El menor valor siempre está en el índice 0.",
      },
      explanation: {
        max: "En un montículo de máximos ningún hijo supera a su padre, así que el mayor de todos solo puede estar en la raíz. Leerlo es O(1).",
        min: "En un montículo de mínimos ningún hijo es menor que su padre, así que el menor de todos solo puede estar en la raíz. Leerlo es O(1).",
      },
    },
    peek: {
      detail: "Se lee sin quitarla: el montículo no cambia.",
    },
    insert: {
      append: {
        title: "{{value}} entra al final",
        detail: "Va al índice {{index}}, el primero libre.",
        explanation:
          "Un montículo es un árbol completo: se llena nivel a nivel, de izquierda a derecha y sin huecos. Por eso cabe en un array, y añadir al final es O(1).",
      },
      parent: "El padre del índice {{child}} está en el {{index}}.",
      rises: {
        title: "{{value}} {{relation}} {{parent}}: tiene que subir",
        explanation: {
          max: "El padre del índice i está en (i − 1) / 2, sin decimales. En un montículo de máximos, un hijo no puede ser mayor que su padre.",
          min: "El padre del índice i está en (i − 1) / 2, sin decimales. En un montículo de mínimos, un hijo no puede ser menor que su padre.",
        },
      },
      stays: {
        title: "{{value}} {{relation}} {{parent}}: no sube más",
        explanation: {
          max: "Lo que hay por encima de {{parent}} es igual o mayor que él, así que tampoco hace falta mirarlo.",
          min: "Lo que hay por encima de {{parent}} es igual o menor que él, así que tampoco hace falta mirarlo.",
        },
      },
      swap: {
        title: "{{value}} y {{parent}} se intercambian",
        detail: "{{value}} sube al índice {{index}}.",
        explanation:
          "Este nivel ya está bien, pero {{value}} tiene ahora otro padre: hay que volver a comparar.",
        top: "{{value}} ha llegado al índice 0, que no tiene padre: no puede subir más.",
      },
      done: {
        title: "{{value}} insertado",
        top: "Es la nueva cima del montículo.",
        still: "Se queda donde ha entrado.",
        climbed_one: "Ha subido {{count}} nivel.",
        climbed_other: "Ha subido {{count}} niveles.",
        explanation:
          "Solo se mira el camino hasta la raíz, con una comparación por nivel. Un árbol completo tiene unos log₂ n niveles, así que insertar es O(log n).",
      },
    },
    child: {
      title: {
        max: "El hijo mayor de {{value}} es {{child}}",
        min: "El hijo menor de {{value}} es {{child}}",
      },
      detail: "Hijos: {{left}} (índice {{leftIndex}}) y {{right}} (índice {{rightIndex}}).",
      explanation: {
        max: "Los hijos del índice i están en 2i + 1 y 2i + 2. Si uno tiene que subir, será el mayor, porque va a quedar por encima del otro.",
        min: "Los hijos del índice i están en 2i + 1 y 2i + 2. Si uno tiene que subir, será el menor, porque va a quedar por encima del otro.",
      },
      only: {
        title: "{{value}} solo tiene un hijo, {{child}}",
        detail: "Está en el índice {{leftIndex}}.",
        explanation:
          "Los hijos del índice i están en 2i + 1 y 2i + 2, pero aquí el segundo ya cae fuera del montículo.",
      },
    },
    swap: {
      title: "{{child}} {{relation}} {{value}}: se intercambian",
      detail: "{{child}} sube al índice {{from}} y {{value}} baja al {{to}}.",
      explanation:
        "Arriba ya está bien. Falta ver si {{value}} tiene que seguir bajando desde su nuevo sitio.",
      leaf: "En el índice {{index}}, {{value}} ya no tiene hijos: no puede bajar más.",
    },
    stop: {
      title: "{{value}} {{relation}} {{child}}: no baja más",
      detail: "{{value}} se queda en el índice {{index}}.",
      explanation: {
        max: "Si no es menor que su hijo mayor, tampoco lo es que el otro. Y todo lo que hay debajo ya cumplía la regla.",
        min: "Si no es mayor que su hijo menor, tampoco lo es que el otro. Y todo lo que hay debajo ya cumplía la regla.",
      },
    },
    extract: {
      moveLast: {
        title: "{{value}} pasa a la cima",
        detail: "Era el último, en el índice {{index}}.",
        explanation:
          "Quitar el último de un array es O(1), y así el árbol no se queda con huecos. Ahora hay que hundir {{value}} hasta su sitio.",
      },
      done: {
        title: "{{top}} extraído",
        newTop: "La nueva cima es {{value}}.",
        empty: "Era el único valor: el montículo queda vacío.",
        explanation:
          "Bajar un nivel cuesta dos comparaciones como mucho, y un árbol completo tiene unos log₂ n niveles: extraer la cima es O(log n).",
      },
    },
    build: {
      start: {
        title: "Un array sin ordenar",
        detail_one: "{{count}} valor, visto como un árbol.",
        detail_other: "{{count}} valores, vistos como un árbol.",
        explanation:
          "El índice 0 es la raíz, y los hijos del índice i están en 2i + 1 y 2i + 2. El árbol no se guarda aparte: es otra forma de mirar el array.",
      },
      loop: {
        title: "Índice {{index}}: hundir {{value}}",
        first: "Es el último nodo que tiene hijos.",
        next: "Los subárboles de sus hijos ya son montículos.",
        explanation:
          "Se va hacia atrás desde el último nodo con hijos. Las hojas ya son montículos de un solo valor, así que al llegar a cada nodo solo falta colocarlo a él.",
      },
      done: {
        title: "Montículo construido",
        detail: {
          max: "{{top}} es el mayor y está en la cima.",
          min: "{{top}} es el menor y está en la cima.",
        },
        explanation:
          "La mitad de los nodos son hojas, que no se mueven, y casi todos los demás bajan muy poco. En total sale O(n), menos que insertar los valores uno a uno.",
      },
    },
  },
  heapSort: {
    start: {
      title: "Un array sin ordenar",
      detail: "Primero se convierte en un montículo de máximos.",
      explanation:
        "Un montículo de máximos tiene siempre el mayor valor en la cima. Si se saca la cima una y otra vez, los valores van saliendo de mayor a menor.",
    },
    top: {
      title: "{{top}} es el mayor que queda",
      detail: "Le toca el índice {{end}}, el último del montículo.",
      built:
        "El array ya es un montículo de máximos: ningún hijo supera a su padre. Ahora se saca la cima una y otra vez, y cada una va al final.",
      explanation:
        "Todo lo que queda en el montículo es menor o igual que {{top}}, y lo que ya está ordenado es mayor o igual. Por eso ese es su sitio definitivo.",
    },
    place: {
      title: "{{top}} queda en el índice {{end}}",
      detail: "{{last}} pasa a la cima y el montículo pierde un sitio.",
      last: "Y {{last}}, el único que queda, ya está en el suyo.",
      explanation:
        "El sitio que deja libre el montículo es justo el que necesita el valor ordenado, así que no hace falta otro array. Ahora hay que hundir {{last}}.",
      lastExplanation:
        "Un montículo de un solo valor ya está ordenado: {{last}} es el menor de todos.",
    },
    done: {
      title: "Array ordenado",
      detail: "El montículo se ha vaciado y cada valor está en su sitio.",
      explanation:
        "Construir el montículo es O(n). Después se saca la cima n − 1 veces, y volver a colocar cada una cuesta O(log n): en total, O(n log n) sea cual sea el orden inicial.",
    },
  },
} as const;
