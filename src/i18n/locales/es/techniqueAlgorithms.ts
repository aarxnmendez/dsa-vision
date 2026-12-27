/** Narración de las lecciones de estrategias voraces y programación dinámica. */
export const techniqueAlgorithms = {
  activitySelection: {
    sort: {
      detail: "Orden: {{order}}.",
      end: {
        title: "Primero, las que acaban antes",
        explanation:
          "Es una estrategia voraz: se elige siempre lo que mejor pinta tiene según una regla, sin volver atrás. Aquí la regla es la hora de fin, así que lo primero es ordenar por ella.",
      },
      start: {
        title: "Primero, las que empiezan antes",
        explanation:
          "Parece una buena regla: la sala se llena cuanto antes. Pero una actividad que empieza pronto puede ser muy larga. A ver qué pasa.",
      },
      shortest: {
        title: "Primero, las más cortas",
        explanation:
          "Parece una buena regla: las cortas ocupan poco. Pero una corta puede caer justo entre dos que cabían juntas. A ver qué pasa.",
      },
    },
    fits: {
      title: "{{id}} cabe",
      detail: {
        first: "Va de {{start}} a {{end}}, y la sala está libre todo el día.",
        last: "Va de {{start}} a {{end}}. Fin de la última elegida, {{other}}: {{otherEnd}}.",
        shortest: "Va de {{start}} a {{end}} y no coincide con ninguna de las elegidas.",
      },
      explanation: {
        first: "Todavía no hay ninguna elegida, así que la primera siempre cabe.",
        last: "Basta con una comparación: si empieza cuando la última elegida ya ha acabado, no puede coincidir con ninguna de las anteriores.",
        shortest:
          "Con esta regla las elegidas quedan repartidas por el día, así que hay que compararla con cada una. Por eso, además, es más lenta: O(n²).",
      },
    },
    take: {
      title: "Se elige {{id}}",
      detail_one: "Ya hay {{count}} elegida.",
      detail_other: "Ya hay {{count}} elegidas.",
      end: "De las que todavía caben, es la que acaba antes: la que más tiempo deja para las demás. Por eso elegirla nunca estropea el resultado.",
      start: "La sala queda ocupada hasta su hora de fin, {{end}}. Todo lo que empiece antes de esa hora se queda fuera.",
      shortest:
        "Dura poco, pero también importa dónde cae: todo lo que coincida con ella se queda fuera.",
    },
    clash: {
      title: "{{id}} coincide con {{other}}",
      detail: "{{id}} va de {{start}} a {{end}}, y {{other}}, de {{otherStart}} a {{otherEnd}}.",
      end: "No se puede elegir, porque la sala ya está dada. Tampoco conviene cambiarla: la que ya está elegida acaba antes o a la vez.",
      start:
        "No se puede elegir, aunque sea más corta o acabe antes. Una estrategia voraz no cambia lo que ya ha decidido.",
      shortest:
        "No se puede elegir. Una estrategia voraz no cambia lo que ya ha decidido, aunque quitar una dejara sitio para dos.",
    },
    done: {
      detail: "Elegidas: {{chosen}}.",
      best: {
        title_one: "Cabe {{count}} actividad, y es el máximo",
        title_other: "Caben {{count}} actividades, y es el máximo",
        explanation:
          "Ordenar cuesta O(n log n) y después se mira cada actividad una vez. Probar todas las combinaciones sería O(2ⁿ): con 30 actividades, más de mil millones.",
      },
      worse: {
        title_one: "Sale {{count}}, pero caben {{best}}",
        title_other: "Salen {{count}}, pero caben {{best}}",
        detail: "Elegidas: {{chosen}}. Mejor: {{best}}.",
        start:
          "Una que empieza pronto y dura mucho deja fuera a varias. Una estrategia voraz solo vale si se demuestra que su regla no falla nunca, y aquí la única de las tres que no falla es la de acabar antes.",
        shortest:
          "Una corta que cae entre dos deja fuera a las dos. Una estrategia voraz solo vale si se demuestra que su regla no falla nunca, y aquí la única de las tres que no falla es la de acabar antes.",
      },
      lucky: {
        title_one: "Sale {{count}}, y es el máximo",
        title_other: "Salen {{count}}, y es el máximo",
        start:
          "Esta vez sale bien, pero es suerte: con otras actividades, esta regla falla. Prueba con 8-18, 9-11 y 12-14.",
        shortest:
          "Esta vez sale bien, pero es suerte: con otras actividades, esta regla falla. Prueba con 8-12, 11-13 y 12-16.",
      },
    },
  },
  fibonacci: {
    asked: "Es la {{count}}.ª vez que se pide.",
    call: {
      title: "Se pide F({{n}})",
      detail: "Hacen falta F({{first}}) y F({{second}}).",
      root: "Cada número de Fibonacci es la suma de los dos anteriores. Para saber F({{n}}), la función se llama a sí misma con {{first}} y con {{second}}.",
      waiting:
        "La llamada que lo ha pedido se queda esperando la respuesta. Esta hace lo mismo: primero pide F({{first}}) y, cuando la tenga, F({{second}}).",
      repeated:
        "F({{n}}) ya se había calculado, pero nadie guardó el resultado. Se repite todo el trabajo, con todas las llamadas que salen de aquí.",
      memo: "No está en la memoria, así que hay que calcularlo. Se guardará en cuanto se sepa.",
    },
    base: {
      title: "F({{n}}) = {{result}}",
      detail: "Es un caso base: se sabe sin calcular nada.",
      explanation:
        "Los casos base paran la recursión. Sin ellos, la función se llamaría a sí misma para siempre.",
    },
    saved: {
      title: "F({{n}}) = {{result}}, ya está en la memoria",
      detail: "No hace falta ninguna llamada más.",
      base: "F(0) y F(1) están en la memoria desde el principio. Son los casos base, los que paran la recursión.",
      explanation:
        "Ya se calculó antes, así que toda la rama que saldría de aquí desaparece. Esa es la idea de la programación dinámica: no resolver dos veces el mismo problema.",
    },
    sum: {
      title: "F({{n}}) = {{first}} + {{second}} = {{result}}",
      naive: "Ya han vuelto F({{first}}) y F({{second}}).",
      memo: "Se guarda en la memoria.",
      naiveExplanation:
        "El resultado vuelve a la llamada que lo pidió, pero no se guarda en ningún sitio. Si vuelve a hacer falta, habrá que calcularlo otra vez.",
      memoExplanation:
        "A partir de ahora, si se vuelve a pedir F({{n}}), la respuesta ya está apuntada.",
      repeated:
        "Sale lo mismo que la otra vez. Todo lo que cuelga de esta llamada se podía haber ahorrado.",
    },
    table: {
      base: {
        title: "F(0) = 0 y F(1) = 1",
        detail: "Son los casos base: la tabla empieza con ellos.",
        explanation:
          "En vez de ir de F(n) hacia abajo con recursión, se empieza por los más pequeños. Cuando toca calcular uno, los que necesita ya están en la tabla.",
      },
      sum: {
        detail: "Se suman las casillas {{first}} y {{second}}.",
        first:
          "Cada casilla es la suma de las dos anteriores, que ya están calculadas. No hay llamadas ni nada que esperar.",
        explanation:
          "F({{before}}) se acaba de calcular y ya se está usando. Es programación dinámica de abajo arriba: cada problema se apoya en otros más pequeños, ya resueltos.",
      },
    },
    done: {
      title: "Resultado: F({{n}}) = {{result}}",
      naive: {
        detail: "Han hecho falta {{count}} llamadas. Con memoria serían {{other}}.",
        explanation:
          "Cada número más multiplica el trabajo por 1,6, más o menos. Pedir F(40) así son 331 millones de llamadas; con memoria, 79.",
      },
      memo: {
        detail: "Han hecho falta {{count}} llamadas. Sin memoria serían {{other}}.",
        explanation:
          "Cada F se calcula una sola vez: O(n). A usar recursión y guardar los resultados se le llama memoización, o programación dinámica de arriba abajo.",
      },
      table: {
        detail_one: "Ha bastado {{count}} suma. Con recursión y sin memoria serían {{calls}} llamadas.",
        detail_other: "Han bastado {{count}} sumas. Con recursión y sin memoria serían {{calls}} llamadas.",
        explanation:
          "Cada casilla se rellena una vez: O(n). Y como solo se miran las dos últimas, bastaría con guardar dos números: O(1) de memoria.",
      },
    },
  },
  coinChange: {
    greedy: {
      start: {
        title: "Hay que pagar {{amount}} con las menos monedas posibles",
        detail: "Monedas: {{coins}}. Hay todas las que hagan falta de cada una.",
        explanation:
          "La estrategia voraz es la que se usa al dar el cambio en una tienda: coger siempre la moneda más grande que quepa.",
      },
      take: {
        title: "Una moneda de {{coin}}",
        detail: "Falta por pagar: {{before}} − {{coin}} = {{left}}.",
        first:
          "Es la más grande que cabe. No se mira si con otras saldrían menos: una estrategia voraz decide con lo que ve en ese momento y no vuelve atrás.",
        explanation: "Se repite con lo que queda: otra vez, la moneda más grande que quepa.",
      },
      skip: {
        title: "La de {{coin}} no cabe",
        detail: "Falta por pagar: {{left}}.",
        explanation:
          "Se pasa a la siguiente. Como van de mayor a menor y lo que falta solo baja, esta ya no volverá a caber.",
      },
      best: {
        title_one: "Pagado con {{count}} moneda",
        title_other: "Pagado con {{count}} monedas",
        detail: "{{paid}} = {{amount}}. No se puede con menos.",
        explanation:
          "Esta vez la estrategia voraz acierta. Con los euros acierta siempre, porque sus monedas están pensadas para eso, pero con otras puede fallar: prueba a pagar 6 con 1, 3 y 4.",
      },
      worse: {
        title_one: "Pagado con {{count}} moneda, y se podía con menos",
        title_other: "Pagado con {{count}} monedas, y se podía con menos",
        detail_one: "Con {{count}} moneda: {{best}} = {{amount}}.",
        detail_other: "Con {{count}} monedas: {{best}} = {{amount}}.",
        explanation:
          "Coger la más grande parecía lo mejor, pero ha dejado un resto caro de pagar. Para acertar siempre hay que comparar todas las opciones, y eso es lo que hace la programación dinámica.",
      },
      stuck: {
        title: "Ninguna moneda sirve para lo que falta: {{left}}",
        detail: "Y sí se podía pagar: {{best}} = {{amount}}.",
        explanation:
          "Una estrategia voraz no vuelve atrás, así que se queda atascada aunque haya solución. La programación dinámica sí la encuentra.",
      },
      impossible: {
        title: "Ninguna moneda sirve para lo que falta: {{left}}",
        detail: "Con estas monedas no se puede pagar {{amount}} de ninguna forma.",
        explanation:
          "Aquí no es culpa de la estrategia, porque no hay ninguna combinación que sirva. Con una moneda de 1 siempre se puede.",
      },
    },
    dynamic: {
      option: "Una de {{coin}}",
      base: {
        title: "Para pagar 0 no hace falta ninguna moneda",
        detail: "La tabla tiene una casilla por cantidad, de 0 a {{amount}}.",
        explanation:
          "Cada casilla dirá cuántas monedas hacen falta, como mínimo, para esa cantidad. Se empieza por la más fácil, y cada una se apoya en las anteriores.",
      },
      choose: {
        title_one: "Para pagar {{total}} basta {{count}} moneda",
        title_other: "Para pagar {{total}} bastan {{count}} monedas",
        detail: "Una de {{coin}} y lo mejor para {{rest}}, que ya se sabe: {{before}}.",
        single:
          "Solo cabe una clase de moneda, así que no hay nada que elegir: una de esas y lo mejor para el resto, que ya está en la tabla.",
        explanation:
          "Una de las monedas tiene que ser alguna de las que caben. Se prueban todas: esa moneda y lo mejor para el resto, que ya está en la tabla. Gana la que dé menos.",
      },
      none: {
        title: "No se puede pagar {{total}}",
        detail: "Ninguna moneda deja un resto que se pueda pagar.",
        explanation:
          "Se apunta como infinito (∞). Así, ninguna cantidad mayor se apoyará en esta casilla.",
      },
      impossible: {
        title: "No se puede pagar {{amount}} con estas monedas",
        detail: "Ninguna combinación da esa cantidad.",
        explanation:
          "La tabla lo asegura, porque se han probado todas las formas. Con una moneda de 1 siempre habría solución.",
      },
      take: {
        title: "Para {{left}}, una moneda de {{coin}}",
        detail: "Falta por pagar: {{left}} − {{coin}} = {{rest}}.",
        first:
          "La tabla dice cuántas monedas, pero no cuáles. Para saberlo se hace el camino de vuelta: en cada casilla quedó apuntada la moneda que ganó.",
        explanation:
          "Se salta a la casilla de lo que falta y se mira qué moneda ganó en ella, hasta llegar a 0.",
      },
      done: {
        title_one: "{{amount}} se paga con {{count}} moneda",
        title_other: "{{amount}} se paga con {{count}} monedas",
        same: "La estrategia voraz también habría usado {{count}}, pero sin saber si era lo mejor. Aquí es seguro, y cuesta una cuenta por cada cantidad y cada moneda: O(n · C).",
        greedyWorse:
          "La estrategia voraz habría usado {{count}}. Aquí se han comparado todas las opciones, con una cuenta por cada cantidad y cada moneda: O(n · C).",
        greedyStuck:
          "La estrategia voraz se habría quedado atascada. Aquí se han comparado todas las opciones, con una cuenta por cada cantidad y cada moneda: O(n · C).",
      },
    },
  },
  knapsack: {
    without: "Sin {{id}}",
    with: "Con {{id}}",
    base: {
      title: "Sin objetos o sin sitio, el valor es 0",
      detail: "Cada fila añade un objeto, y cada columna es una capacidad.",
      explanation:
        "Cada casilla dirá el mayor valor que se puede llevar con los objetos hasta esa fila y esos kilos como límite. La última, abajo a la derecha, es la respuesta.",
    },
    tooHeavy: {
      title: "{{id}} no cabe en {{room}} kg",
      detail: "Pesa {{weight}} kg, así que se copia lo de arriba: {{result}} €.",
      explanation:
        "Si el objeto no cabe, lo mejor es lo mismo que se conseguía sin él. Eso está justo en la casilla de arriba.",
    },
    take: {
      title: "Con {{room}} kg, {{id}} merece la pena: {{result}} €",
      detail: "Con {{id}} son {{with}} €, y sin {{id}}, {{without}} €.",
      explanation:
        "{{id}} pesa {{weight}} kg, así que quedan {{rest}}. Lo mejor para {{rest}} kg con los objetos anteriores ya está en la fila de arriba: {{before}} €. A eso se le suman los {{value}} € de {{id}}.",
    },
    leave: {
      title: "Con {{room}} kg, {{id}} no mejora nada: {{result}} €",
      detail: "Sin {{id}} son {{without}} €, y con {{id}}, {{with}} €.",
      explanation:
        "Meterlo obliga a dejar fuera algo que vale lo mismo o más. No basta con mirar cuánto vale un objeto: hay que compararlo con lo que quita.",
    },
    back: {
      first:
        "La tabla dice cuánto, pero no qué objetos. Para saberlo se vuelve fila a fila: si el número cambia respecto al de arriba, es que ese objeto entró.",
      taken: {
        title: "{{id}} va en la mochila",
        detail: "Aquí hay {{value}} € y arriba {{above}} €. Quedan {{rest}} kg.",
        explanation:
          "Al cogerlo se gasta su peso, así que se sigue en la fila de arriba, con los kilos que quedan.",
      },
      left: {
        title: "{{id}} se queda fuera",
        detail: "Arriba hay lo mismo: {{above}} €.",
        explanation: "Se consigue lo mismo sin él, así que se sube una fila sin gastar kilos.",
      },
    },
    done: {
      title: "La mochila lleva {{total}} €, y es el máximo",
      empty: "No cabe ningún objeto.",
      detail: "{{items}}: {{weight}} de {{capacity}} kg.",
      explanation:
        "Una cuenta por casilla: O(n · W), con W como capacidad. Probar todas las combinaciones de objetos sería O(2ⁿ), que se dobla con cada uno.",
      greedyWorse:
        "Elegir primero lo que más vale por kilo daría {{greedy}} €. La tabla compara todas las opciones con una cuenta por casilla: O(n · W), con W como capacidad.",
    },
  },
  lcs: {
    option: {
      both: "Con la {{letter}}",
      without: "Sin la {{letter}}",
    },
    base: {
      title: "Con un texto vacío no hay nada en común",
      detail: "La primera fila y la primera columna son 0.",
      explanation:
        "Cada casilla dirá cuántas letras tienen en común los dos textos hasta ahí, en el mismo orden. No hace falta que vayan seguidas: por eso se llama subsecuencia.",
    },
    match: {
      title: "La {{letter}} coincide",
      detail: "Una más que en la diagonal: {{before}} + 1 = {{result}}.",
      explanation:
        "Si las dos letras son iguales, se emparejan. A eso se le suma lo mejor que había antes de las dos, que está en la diagonal.",
    },
    differ: {
      title: "{{a}} y {{b}} son distintas",
      detail: "Arriba hay {{above}} y a la izquierda {{left}}: se queda el {{result}}.",
      equal: "Arriba y a la izquierda hay lo mismo: {{result}}.",
      explanation:
        "No se pueden emparejar, así que sobra una de las dos. Se copia lo mejor entre quitar la {{a}} (arriba) y quitar la {{b}} (a la izquierda).",
    },
    back: {
      first:
        "La tabla dice cuántas letras, pero no cuáles. Para saberlo se vuelve desde la última casilla: si las letras coinciden, son de la solución; si no, se va a la casilla de la que salió el número.",
      take: {
        title: "La {{letter}} es de las dos",
        detail: "En común, por ahora: {{common}}.",
        explanation:
          "Al coincidir se salta en diagonal, porque esa letra ya está usada en los dos textos.",
      },
      up: {
        title: "Esta {{letter}} solo está en el primero",
        detail: "Se sube una fila.",
        explanation:
          "En un diff sería una línea quitada: estaba en la versión vieja y no está en la nueva.",
      },
      left: {
        title: "Esta {{letter}} solo está en el segundo",
        detail: "Se va una columna a la izquierda.",
        explanation:
          "En un diff sería una línea añadida: no estaba en la versión vieja y está en la nueva.",
      },
    },
    done: {
      title_one: "Tienen {{count}} letra en común",
      title_other: "Tienen {{count}} letras en común, en el mismo orden",
      detail: "La subsecuencia común más larga es {{common}}.",
      empty: "No coincide ninguna letra.",
      explanation:
        "Una cuenta por casilla: O(n · m). Es la idea que hay detrás de git diff, con líneas en vez de letras: lo común se queda igual y el resto son líneas quitadas o añadidas.",
    },
  },
} as const;
