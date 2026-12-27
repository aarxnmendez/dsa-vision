export const catalog = {
  home: {
    eyebrow: "Algorithms, step by step",
    titleStart: "Learn algorithms",
    titleHighlight: "by watching them run",
    subtitle:
      "A guided route of interactive lessons. Every step is explained, you can use your own data, and the code is real: Python, JavaScript, Java and C.",
    start: "Start the route",
    continue: "Continue: {{title}}",
    demoAria: "Selection sort running as an example",
    demoPause: "Pause the example",
    demoPlay: "Play the example",
    demoOpen: "Open the selection sort lesson",
    routeTitle: "The route",
    routeSubtitle:
      "From Big-O to dynamic programming. Follow it in order or jump straight to any lesson.",
    lessons_one: "{{count}} lesson",
    lessons_other: "{{count}} lessons",
    cheatSheetLink: "Complexity table",
    cheatSheetText: "The whole route on one page",
    costs: {
      constant: "Pushing onto a stack",
      logarithmic: "Binary search",
      linear: "Linear search",
      linearithmic: "Merge sort",
      quadratic: "Selection sort",
      exponential: "Fibonacci without memory",
    },
  },
  cheatSheet: {
    backToLesson: "Back to {{lesson}}",
    backToHome: "Back to the home page",
    eyebrow: "Cheat sheet",
    title: "Complexity at a glance",
    subtitle:
      "Time and memory for every data structure and algorithm on the route, on one page. Click a name to open its lesson.",
    bigOLink: "Not sure how to read O(n) yet? Start with the Big-O lesson",
  },
  table: {
    structuresTitle: "Data structures",
    algorithmsTitle: "Search, sorting and traversal algorithms",
    name: "Name",
    access: "Access",
    search: "Search",
    insert: "Insert",
    remove: "Delete",
    space: "Space",
    best: "Best",
    average: "Average",
    worst: "Worst",
    stable: "Stable",
    yes: "Yes",
    no: "No",
    notApplicable: "N/A",
    representationsTitle: "Graph representations",
    representations: {
      list: "Adjacency list",
      matrix: "Adjacency matrix",
      addNode: "Add node",
      removeNode: "Remove node",
      addEdge: "Add edge",
      removeEdge: "Remove edge",
      hasEdge: "Has edge?",
      neighbors: "Neighbors",
      space: "Space",
    },
    graphsTitle: "Graph algorithms",
    time: "Time",
    graph: "Graph",
    graphKinds: {
      any: "Directed or undirected",
      dag: "Directed acyclic (DAG)",
      weighted: "Weighted, undirected",
      nonNegative: "Weighted, non-negative (directed or not)",
    },
    techniquesTitle: "Greedy algorithms and dynamic programming",
    approach: "Technique",
    approaches: { greedy: "Greedy", dynamic: "Dynamic programming" },
    notes: {
      array: "Array: insert and delete at the end are O(1); in the middle they shift elements, O(n).",
      linkedList: "Linked list: insert and delete are O(1) at the head. Reaching any other position is O(n).",
      stackQueue: "Stack and queue: only the top or front is directly reachable (peek is O(1)); reading an arbitrary element is O(n).",
      hashTables:
        "Hash tables and sets: these are average costs. If many keys collide they become O(n), and there is no access by position: for that they have to be walked.",
      searchTrees:
        "Binary search tree: these are average costs. If the values arrive sorted it turns into a list and they become O(n); an AVL tree guarantees O(log n) every time.",
      heap: "Heap: only the top is directly reachable, and deleting means extracting it. Any other value has to be searched for, O(n).",
      techniques:
        "n is the number of activities, coins or items. C is the amount to pay and W, the capacity of the knapsack. In the subsequence, n and m are the letters of each text.",
    },
  },
  emptyResults: "No algorithms match your search.",
  algorithms: {
    array: {
      title: "Array",
      description:
        "Contiguous memory block with O(1) index access and O(n) insert/delete shifts.",
      complexity: "O(1)–O(n)",
    },
    "linked-list": {
      title: "Linked List",
      description:
        "Pointer-based nodes supporting singly, doubly, and circular variants with O(1) head ops.",
      complexity: "O(1)–O(n)",
    },
    stack: {
      title: "Stack",
      description:
        "LIFO stack with O(1) push, pop, and peek. Bounded capacity triggers overflow.",
      complexity: "O(1)–O(n)",
    },
    queue: {
      title: "Queue",
      description:
        "FIFO queue with O(1) enqueue, dequeue, and peek. Foundation for breadth-first search.",
      complexity: "O(1)",
    },
    graph: {
      title: "Graph",
      description:
        "Nodes and edges as an adjacency list or matrix: build your own graph and compare costs.",
      complexity: "O(1)–O(V²)",
    },
    "hash-table": {
      title: "Hash Table",
      description:
        "Key and value pairs spread over buckets: one calculation says where each one is.",
      complexity: "O(1)–O(n)",
    },
    "open-addressing": {
      title: "Open Addressing",
      description:
        "A hash table with no lists: if the slot is taken, it jumps to another one.",
      complexity: "O(1)–O(n)",
    },
    set: {
      title: "Set",
      description:
        "Values with no repeats: remove duplicates, union, intersection and difference.",
      complexity: "O(n)",
    },
    "binary-search-tree": {
      title: "Binary Search Tree",
      description:
        "Smaller values to the left, larger to the right: each comparison rules out a whole branch.",
      complexity: "O(log n)–O(n)",
    },
    "tree-traversals": {
      title: "Tree Traversals",
      description:
        "Inorder, preorder, postorder and level order: four ways to visit every node of a tree.",
      complexity: "O(n)",
    },
    "avl-tree": {
      title: "AVL Tree",
      description:
        "A search tree that balances itself with rotations, so it never turns into a list.",
      complexity: "O(log n)",
    },
    heap: {
      title: "Heap",
      description:
        "A complete tree stored in an array, with the largest or the smallest value always on top.",
      complexity: "O(log n)",
    },
    "heap-sort": {
      title: "Heap Sort",
      description:
        "Turns the array into a heap and keeps moving its top to the end until everything is sorted.",
      complexity: "O(n log n)",
    },
    "binary-search": {
      title: "Binary Search",
      description:
        "Find an element in a sorted array by repeatedly halving the search interval.",
      complexity: "O(log n)",
    },
    "sequential-search": {
      title: "Linear Search",
      description:
        "Scan from the first index to the last until the target is found or the array ends.",
      complexity: "O(n)",
    },
    "selection-sort": {
      title: "Selection Sort",
      description:
        "Repeatedly select the smallest element from the unsorted portion and swap it into place.",
      complexity: "O(n²)",
    },
    "insertion-sort": {
      title: "Insertion Sort",
      description:
        "Build a sorted prefix by inserting each element into its correct position with right-to-left shifts.",
      complexity: "O(n²)",
    },
    "merge-sort": {
      title: "Merge Sort",
      description:
        "Recursively divide the array and merge sorted halves with a stable combine step.",
      complexity: "O(n log n)",
    },
    "quick-sort": {
      title: "Quicksort",
      description:
        "Partition around a pivot and recursively sort subarrays using divide-and-conquer.",
      complexity: "O(n log n)",
    },
    bfs: {
      title: "BFS",
      description:
        "Breadth-first search explores a graph layer by layer with a queue and finds fewest-edge paths.",
      complexity: "O(V + E)",
    },
    dfs: {
      title: "DFS",
      description:
        "Depth-first search follows each path as deep as possible, then backtracks using the call stack.",
      complexity: "O(V + E)",
    },
    "topological-sort": {
      title: "Topological Sort",
      description:
        "Orders the nodes of a directed acyclic graph so every edge points forward (Kahn's algorithm).",
      complexity: "O(V + E)",
    },
    kruskal: {
      title: "Kruskal",
      description:
        "Minimum spanning tree built from the cheapest edges that do not close a cycle (union-find).",
      complexity: "O(E log E)",
    },
    prim: {
      title: "Prim",
      description:
        "Minimum spanning tree grown from one node, always taking the cheapest edge leaving the tree.",
      complexity: "O(E log V)",
    },
    dijkstra: {
      title: "Dijkstra",
      description:
        "Shortest paths from one node in a graph with non-negative weights, using a priority queue.",
      complexity: "O((V + E) log V)",
    },
    "activity-selection": {
      title: "Activity Selection",
      description:
        "Choose as many activities as possible without overlaps. A greedy strategy that works, if the rule is right.",
      complexity: "O(n log n)",
    },
    fibonacci: {
      title: "Fibonacci with Memoization",
      description:
        "The tree of calls repeats work, and saving the results makes it disappear.",
      complexity: "O(2ⁿ)–O(n)",
    },
    "coin-change": {
      title: "Coin Change",
      description:
        "Pay with as few coins as possible: greedy sometimes fails and dynamic programming does not.",
      complexity: "O(n · C)",
    },
    knapsack: {
      title: "0/1 Knapsack",
      description:
        "The most value that fits in a knapsack, with a table filled cell by cell.",
      complexity: "O(n · W)",
    },
    "longest-common-subsequence": {
      title: "Longest Common Subsequence",
      description:
        "What two texts have in common, in the same order: the idea behind git diff.",
      complexity: "O(n · m)",
    },
  },
} as const;
