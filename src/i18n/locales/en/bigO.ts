export const bigO = {
  title: "Big-O notation",
  description:
    "How an algorithm's work grows when its input grows, in eight short interactive chapters.",
  chapterOf: "Chapter {{current}} of {{total}}",
  chaptersAria: "Lesson chapters",
  goToChapter: "Chapter {{number}}: {{title}}",
  previousChapter: "Previous chapter",
  nextChapter: "Next chapter",
  keyIdea: "Key idea",
  controls: {
    animate: "Animate",
    pause: "Pause",
    search: "Search",
    sizeAria: "Input size n",
    caseAria: "Search case",
    cases: {
      best: "Best",
      average: "Average",
      worst: "Worst",
    },
    score: "{{correct}}/{{total}} correct",
    retry: "Start over",
  },
  operations_one: "{{count}} operation",
  operations_other: "{{count}} operations",
  chapters: {
    count: {
      title: "Counting operations",
      body: "The same program runs slower on an old laptop than on a server, so seconds are no good for comparing algorithms. What we can measure is how many basic operations it performs and how that number changes as the input grows. We call the input size n.\n\nThis function adds up a list: it sets up the total, does one addition per element and returns the result.",
      live: "With n = {{n}}: {{n}} + 2 = {{ops}} operations",
      key: "The 2 fixed operations stop mattering once the list is large. What matters is that the work grows just like n does: that is O(n).",
    },
    shapes: {
      title: "Three ways to grow",
      body: "Here are three snippets that work on the same list. Reading one element costs the same whether the list has 4 items or 4 million. Walking through it costs one operation per element. Comparing every element with every other one costs one operation per pair.\n\nMove n and watch each grid fill up.",
      live: "With n = {{n}}: 1, {{n}} and {{n2}} operations",
      key: "Double n and O(1) stays the same, O(n) doubles and O(n²) quadruples.",
    },
    dominant: {
      title: "The biggest term wins",
      body: "Counting in detail gives formulas like 2n² + 20n + 100. With a small n, the 100 fixed steps are almost all the work. But the n² term grows so fast that it soon fills nearly the whole bar.\n\nThat is why Big-O keeps only the dominant term and drops its constant.",
      live: "With n = {{n}}, 2n² is {{share}} of the work",
      key: "2n² + 20n + 100 is O(n²). Constants change the speed, not the shape of the growth.",
    },
    curves: {
      title: "The usual curves",
      body: "Almost every algorithm you will meet falls into one of these families. Press Animate to draw them as n grows.\n\nThe flatter the curve, the better the algorithm copes with large inputs.",
      live: "With n = {{n}}: O(n²) does {{quadratic}} operations and O(log n) only {{log}}",
      key: "O(1) and O(log n) barely move. O(n²) and O(2ⁿ) shoot off the chart almost at once.",
    },
    scale: {
      title: "What happens at scale",
      body: "Say each operation takes one microsecond, a millionth of a second. Raise n up to a billion and see how long each family would take.\n\nGreen is under a second, amber is up to a day and red is longer.",
      live: "With n = {{n}}, O(n log n) takes {{linearithmic}} and O(n²) takes {{quadratic}}",
      key: "Picking a better algorithm saves far more time than buying a faster computer.",
    },
    cases: {
      title: "Best, average and worst case",
      body: "Linear search checks the elements one by one until it finds the one it wants. If it is at the start, it finishes at once; if it is missing, it has to check them all.\n\nPick a case below and press Search.",
      live: "{{comparisons}} of {{n}} comparisons",
      key: "Big-O usually describes the worst case because it is a guarantee: linear search is O(n) even when it gets lucky on the first try.",
    },
    space: {
      title: "Memory counts too",
      body: "Space complexity measures the extra memory an algorithm needs, not counting the input. Here are two ways to reverse a list.\n\nSwapping the ends towards the middle needs only two indexes. Making a copy needs a new list as large as the original.",
      live: "With n = {{n}}: 2 extra cells versus {{n}}",
      key: "Reversing in place uses O(1) extra memory; making a copy uses O(n).",
    },
    quiz: {
      title: "Test yourself",
      body: "Four code snippets. For each one, choose its time complexity. If you miss, you will see why.\n\nTip: look at the loops. Loops one after another add up, nested loops multiply and halving on every pass gives log n.",
      live: "{{correct}} of {{total}} correct",
      key: "You can now read the complexity of every visualizer on the route. Next up: arrays.",
    },
  },
  visuals: {
    count: {
      list: "List",
      operations: "Operations",
      fixed: "fixed",
      perElement: "one per element",
    },
    shapes: {
      access: "Read one element",
      walk: "Walk the list",
      pairs: "Compare every pair",
    },
    dominant: {
      total: "Total work",
      share: "{{share}} of the work",
      verdict: "Dominant term",
    },
    curves: {
      chartAria: "Growth curves up to n = {{n}}",
      axisOperations: "operations",
      offChart: "off the chart",
    },
    scale: {
      assumption: "1 operation = 1 µs",
      tableAria: "Estimated time for n = {{n}}",
      fast: "under 1 s",
      slow: "under 1 day",
      tooSlow: "longer",
      oneSecond: "1 s",
      oneDay: "1 day",
      oneYear: "1 year",
    },
    cases: {
      target: "Looking for",
      found: "Found at position {{index}}",
      notFound: "Not in the list",
      searching: "Searching…",
      comparisons: "Comparisons",
    },
    space: {
      inPlace: "Reverse in place",
      copy: "Reversed copy",
      input: "Input",
      inputNote: "does not count",
      extra: "Extra memory",
    },
    quiz: {
      prompt: "What is the time complexity of this code?",
      question: "Question {{number}}",
      questionsAria: "Questions",
      correct: "Correct!",
      wrong: "Not quite: it is {{answer}}.",
      next: "Next question",
      explanations: {
        halving:
          "i is halved on every pass, so the loop runs about log₂ n times.",
        sequential:
          "Two loops one after another add up: n + n = 2n, and constants are dropped.",
        triangle:
          "The inner loop runs n, n − 1, …, 1 times: n(n + 1)/2 in total, which grows like n².",
        searchEach:
          "n binary searches of log n steps each: n · log n.",
      },
    },
  },
  units: {
    microseconds: "{{value}} µs",
    milliseconds: "{{value}} ms",
    seconds: "{{value}} s",
    minutes: "{{value}} min",
    hours: "{{value}} h",
    days_one: "{{value}} day",
    days_other: "{{value}} days",
    years_one: "{{value}} year",
    years_other: "{{value}} years",
    forever: "longer than the universe has existed",
  },
  reference: {
    intro:
      "Quick reference for the families you will see in every lesson. Time counts operations; space counts extra memory.",
    examples: "Examples",
    time: {
      label: "Time complexity",
      rows: [
        {
          family: "constant",
          name: "Constant",
          description: "The time stays the same whatever the input size.",
          examples: "Hash table lookup, array access by index",
        },
        {
          family: "log",
          name: "Logarithmic",
          description: "Each step discards a large share of the remaining work.",
          examples: "Binary search on a sorted array",
        },
        {
          family: "linear",
          name: "Linear",
          description: "The time grows in direct proportion to the input size.",
          examples: "Linear search in an unsorted array",
        },
        {
          family: "linearithmic",
          name: "Linearithmic",
          description: "A little worse than linear, yet it still scales to large data.",
          examples: "Merge sort, quicksort (average), heap sort",
        },
        {
          family: "quadratic",
          name: "Quadratic",
          description: "Doubling the input can quadruple the running time.",
          examples: "Bubble sort, selection sort, nested loops",
        },
      ],
    },
    space: {
      label: "Space complexity",
      rows: [
        {
          family: "constant",
          name: "Constant",
          description: "A fixed amount of extra memory whatever the input size.",
          examples: "Iterative binary search, in-place sorting",
        },
        {
          family: "log",
          name: "Logarithmic",
          description: "Extra memory grows with the recursion depth, not with the input itself.",
          examples: "Call stack of a recursive binary search",
        },
        {
          family: "linear",
          name: "Linear",
          description: "Needs helper structures that grow with the input.",
          examples: "Helper arrays, hash maps, the merge sort buffer",
        },
      ],
    },
  },
} as const;
