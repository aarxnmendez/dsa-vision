/** Narration of the lessons about hash tables and sets. */
export const hashAlgorithms = {
  hashTable: {
    quoted: "«{{key}}»",
    sum: {
      title: "Las letras de «{{key}}» suman {{total}}",
      detail: "Cada letra tiene un código: {{codes}}.",
      explanation:
        "Una función hash convierte la clave en un número. Esta suma los códigos de sus letras, así que la misma clave da siempre el mismo número. Cuesta lo que mide la clave, no lo que mide la tabla.",
    },
    index: {
      title: "{{total}} % {{capacity}} = {{index}}",
      detail: "«{{key}}» solo puede estar en el cubo {{index}}.",
      explanation:
        "El resto de dividir entre {{capacity}} va de 0 a {{last}}: siempre es uno de los cubos. Con una cuenta se llega al sitio, sin mirar el resto de la tabla. De ahí sale el O(1).",
    },
    compare: {
      title: "«{{other}}» no es «{{key}}»",
      first: "«{{other}}» también ha caído en el cubo {{index}}.",
      next: "En el cubo {{index}} hay más claves: se sigue por la cadena.",
      explanation:
        "Dos claves distintas pueden acabar en el mismo cubo: es una colisión. Por eso la tabla guarda también la clave, y hay que compararla con las que haya en el cubo.",
    },
    append: {
      title: "«{{key}}» entra en el cubo {{index}}",
      empty: "El cubo estaba vacío: no hay colisión.",
      collision: "Comparte cubo con {{others}}: es una colisión.",
      explanation:
        "Cada cubo guarda una lista con todas las parejas que caen en él. A esto se le llama encadenamiento. Mientras las listas sean cortas, recorrer una es casi gratis.",
    },
    load: {
      fits: {
        title: "«{{key}}» ya está en la tabla",
        detail: "Carga: {{size}} / {{capacity}} = {{load}}. No pasa de {{limit}}, así que no crece.",
        explanation:
          "La carga es el número de parejas entre el número de cubos: cuántas tocan a cada uno. Si se mantiene baja, las listas son cortas y todo sigue siendo O(1) de media.",
      },
      over: {
        title: "Carga {{load}}: la tabla se queda pequeña",
        detail: "{{size}} / {{capacity}} = {{load}}, y el límite es {{limit}}.",
        explanation:
          "Con demasiadas parejas para tan pocos cubos, las listas se alargan y buscar se vuelve lento. Al pasar del límite, la tabla crece antes de que se note.",
      },
    },
    grow: {
      title: "La tabla pasa de {{from}} a {{to}} cubos",
      detail: "Ahora hay que recolocar todas las parejas.",
      explanation:
        "El cubo sale de dividir entre el número de cubos. Si ese número cambia, el resto también puede cambiar, así que no basta con copiar: hay que repetir la cuenta de cada clave.",
    },
    move: {
      title: "«{{key}}»: {{total}} % {{capacity}} = {{index}}",
      stays: "Se queda en el cubo {{to}}.",
      moves: "Pasa del cubo {{from}} al {{to}}.",
      explanation:
        "Al duplicar los cubos, una clave solo tiene dos destinos: el cubo donde estaba o el que está {{before}} más adelante. Así, las que compartían cubo se reparten.",
    },
    grown: {
      title: "«{{key}}» está en la tabla, que ahora tiene {{capacity}} cubos",
      detail: "Carga: {{size}} / {{capacity}} = {{load}}. Vuelve a haber sitio.",
      explanation:
        "Crecer cuesta O(n), porque se mueve todo. Pero como la tabla se duplica, tarda cada vez más en volver a pasar. Repartido entre todas las inserciones sale a O(1): es un coste amortizado.",
    },
    update: {
      title: "«{{key}}» ya estaba: se cambia su valor",
      detail: "Pasa de {{from}} a {{to}}. No se añade ninguna pareja.",
      explanation:
        "Cada clave aparece una sola vez en la tabla. Por eso, antes de añadir una pareja, hay que comprobar que la clave no esté ya en su cubo.",
    },
    found: {
      title: "«{{key}}» vale {{value}}",
      detail_one: "Con {{count}} comparación, en una tabla de {{total}}.",
      detail_other: "Con {{count}} comparaciones, en una tabla de {{total}}.",
      explanation:
        "Solo se han mirado las claves de su cubo. Con una función hash que reparta bien, son una o dos aunque la tabla tenga millones: O(1) de media.",
    },
    missing: {
      title: "«{{key}}» no está en la tabla",
      empty: "El cubo {{index}} está vacío: no hay nada que comparar.",
      compared: "Ninguna clave del cubo {{index}} es «{{key}}».",
      explanation:
        "La función hash da siempre el mismo cubo para la misma clave. Si no está en ese, no está en ninguno: no hace falta mirar más.",
    },
    leaving: {
      title: "«{{key}}» encontrada en el cubo {{index}}",
      detail: "Es la clave que hay que quitar.",
      explanation:
        "Eliminar empieza como buscar: se calcula el cubo y se comparan sus claves hasta dar con la que se quiere quitar.",
    },
    removed: {
      title: "«{{key}}» eliminada",
      empty: "El cubo {{index}} se queda vacío.",
      left_one: "En el cubo {{index}} queda {{count}} pareja.",
      left_other: "En el cubo {{index}} quedan {{count}} parejas.",
      explanation:
        "Sacar la pareja de su lista no afecta a los demás cubos: O(1) de media. La tabla no encoge al vaciarse, porque lo normal es que se vuelva a llenar.",
    },
  },
  openAddressing: {
    home: {
      detail: "La casilla de {{key}} es la {{index}}: se empieza por ahí.",
      explanation:
        "La función hash es el resto de dividir la clave entre el número de casillas. Aquí no hay listas: en cada casilla cabe una sola clave, así que si está ocupada habrá que ir a otra.",
    },
    stride: {
      title: "Salto: 1 + {{key}} % {{rest}} = {{stride}}",
      detail: "Si hay colisión, se avanza de {{stride}} en {{stride}}.",
      explanation:
        "Es una segunda función hash, de ahí el nombre de doble hash. El 1 evita saltos de cero. Como {{capacity}} es primo, cualquier salto acaba pasando por todas las casillas.",
    },
    look: {
      first: "Es la primera casilla en la que se busca {{key}}.",
      next: "({{from}} + {{stride}}) % {{capacity}} = {{index}}",
    },
    taken: {
      title: "La casilla {{index}} tiene el {{other}}",
      linear:
        "Es una colisión. Se prueba la casilla siguiente y, al llegar al final, se vuelve al principio. Eso hace el resto de la división.",
      double:
        "Es una colisión. Esta clave avanza de {{stride}} en {{stride}}; otra que chocara aquí lo haría con su propio salto. Al llegar al final se vuelve al principio.",
    },
    mark: {
      title: "La casilla {{index}} tiene una marca de borrado",
      free: "Aquí hubo una clave, así que el {{key}} puede quedarse con el sitio. Pero antes hay que seguir: quizá ya esté guardado más adelante.",
      again:
        "Otra marca. Ya hay un sitio reservado para el {{key}}, así que solo queda comprobar que no esté más adelante.",
      pass: "Aquí hubo una clave que se borró. El {{key}} pudo entrar cuando la casilla estaba ocupada y acabar más adelante, así que hay que seguir.",
    },
    empty: {
      title: "La casilla {{index}} está vacía",
      explanation:
        "Una casilla que nunca se ha usado termina la búsqueda: si el {{key}} estuviera en la tabla, se habría guardado aquí o antes.",
    },
    placed: {
      title: "{{key}} se guarda en la casilla {{index}}",
      detail_one: "Con {{count}} casilla mirada.",
      detail_other: "Con {{count}} casillas miradas.",
      reused: "Ocupa la primera marca de borrado del camino.",
      linear:
        "El sondeo lineal es muy rápido, porque las casillas vecinas están juntas en memoria. A cambio, las ocupadas se van juntando en grupos, y cada colisión los alarga.",
      double:
        "Con doble hash, cada clave tiene su propio salto. Dos que empiezan en la misma casilla se separan enseguida, y no se forman grupos.",
    },
    duplicate: {
      title: "{{key}} ya estaba en la tabla",
      detail: "Está en la casilla {{index}}: no se añade otra vez.",
      explanation:
        "Cada clave aparece una sola vez. Por eso insertar empieza siempre buscando, aunque encuentre un sitio libre por el camino.",
    },
    found: {
      title: "{{key}} está en la casilla {{index}}",
      detail_one: "Con {{count}} casilla mirada.",
      detail_other: "Con {{count}} casillas miradas.",
      explanation:
        "Buscar repite el mismo camino que se siguió al insertar. Con la tabla medio vacía suelen bastar una o dos casillas: O(1) de media.",
    },
    missing: {
      title: "{{key}} no está en la tabla",
      detail_one: "Ha bastado con mirar {{count}} casilla.",
      detail_other: "Ha bastado con mirar {{count}} casillas.",
      all: "Se han mirado todas las casillas.",
      explanation:
        "Las casillas vacías son las que terminan las búsquedas. Cuantas menos quedan, más largos son los caminos: por eso estas tablas crecen mucho antes de llenarse.",
    },
    leaving: {
      title: "{{key}} encontrado en la casilla {{index}}",
      detail: "Es la clave que hay que borrar.",
      explanation:
        "Borrar empieza buscando, por el mismo camino que se siguió al insertar. El truco viene ahora: no se puede vaciar la casilla sin más.",
    },
    marked: {
      title: "{{key}} borrado",
      detail: "En la casilla {{index}} queda una marca.",
      explanation:
        "Si se vaciara, las claves que pasaron por aquí de largo dejarían de encontrarse. La marca dice: aquí hubo algo, sigue buscando. Otra clave podrá usar el sitio.",
      example:
        "Si se vaciara, buscar el {{other}} pararía en la casilla {{index}} y parecería que no está. La marca dice: aquí hubo algo, sigue buscando. Otra clave podrá usar el sitio.",
    },
  },
  set: {
    empty: "Es el conjunto vacío: { }",
    add: {
      title: "El {{value}} entra en el resultado",
      detail_one: "Ya tiene {{count}} valor.",
      detail_other: "Ya tiene {{count}} valores.",
      explanation:
        "Añadir a un conjunto también es O(1) de media: la función hash dice en qué sitio va. El orden no importa, porque un conjunto no tiene posiciones.",
    },
    unique: {
      keep: {
        title: "El {{value}} es nuevo",
        detail: "El conjunto todavía no lo tiene.",
        explanation:
          "Un conjunto es una tabla hash que solo guarda claves. Preguntarle por un valor es una cuenta: da igual que tenga tres valores o tres millones, es O(1) de media.",
      },
      skip: {
        title: "El {{value}} está repetido",
        detail: "El conjunto ya lo tiene, así que se salta.",
        explanation:
          "Un conjunto guarda cada valor una sola vez. En los lenguajes de verdad ni siquiera hace falta preguntar: añadir un valor que ya está no cambia nada.",
      },
      done: {
        title_one: "La lista tiene {{count}} valor distinto",
        title_other: "La lista tiene {{count}} valores distintos",
        explanation:
          "Una pregunta por cada valor: O(n). Con una lista en vez de un conjunto, habría que comparar cada valor con todos los que ya se han visto, y sería O(n²).",
      },
    },
    union: {
      copy: {
        title: "El resultado empieza siendo una copia de A",
        detail_one: "Entra {{count}} valor sin preguntar nada.",
        detail_other: "Entran {{count}} valores sin preguntar nada.",
        explanation:
          "La unión tiene todo lo que está en A, en B o en los dos. Lo de A entra seguro, así que solo queda añadir lo que falte de B.",
      },
      keep: {
        title: "El {{value}} solo está en B",
        detail: "El resultado todavía no lo tiene.",
        explanation:
          "Se le pregunta al resultado, que ya tiene todo lo de A. Es una cuenta, por grande que sea: O(1) de media.",
      },
      skip: {
        title: "El {{value}} está en los dos",
        detail: "Ya entró con A, así que se salta.",
        explanation:
          "Un valor que está en A y en B aparece una sola vez en la unión, porque un conjunto no guarda repetidos.",
      },
      done: {
        title_one: "A ∪ B tiene {{count}} valor",
        title_other: "A ∪ B tiene {{count}} valores",
        explanation:
          "Cada valor de A y de B se ha tratado una vez: O(n + m). Con listas, cada valor de B se compararía con los de A, y sería O(n · m).",
      },
    },
    intersection: {
      keep: {
        title: "El {{value}} está en A y en B",
        detail: "Es un valor común.",
        explanation:
          "Se recorre A y se le pregunta a B por cada valor. B responde con una cuenta, sin que haya que recorrerlo: O(1) de media.",
      },
      skip: {
        title: "El {{value}} no está en B",
        detail: "Solo está en A, así que se queda fuera.",
        explanation:
          "En la intersección solo entra lo que está en los dos. Para saber que B no lo tiene tampoco hay que recorrerlo: basta con mirar el sitio en el que estaría.",
      },
      done: {
        title_one: "A ∩ B tiene {{count}} valor",
        title_other: "A ∩ B tiene {{count}} valores",
        explanation:
          "Una pregunta por cada valor de A: O(n). Como da igual cuál de los dos se recorra, conviene elegir el más pequeño. Con listas sería O(n · m).",
      },
    },
    difference: {
      keep: {
        title: "El {{value}} no está en B",
        detail: "Solo está en A, así que se queda.",
        explanation:
          "La diferencia tiene lo que está en A pero no en B. Se recorre A y se le pregunta a B por cada valor, que responde con una cuenta: O(1) de media.",
      },
      skip: {
        title: "El {{value}} también está en B",
        detail: "Se resta: no entra en el resultado.",
        explanation:
          "Basta con que B lo tenga para que quede fuera. Los valores que solo están en B no aparecen nunca, porque lo que se recorre es A.",
      },
      done: {
        title_one: "A − B tiene {{count}} valor",
        title_other: "A − B tiene {{count}} valores",
        explanation:
          "Una pregunta por cada valor de A: O(n). Aquí el orden sí importa: A − B y B − A son conjuntos distintos.",
      },
    },
  },
} as const;
