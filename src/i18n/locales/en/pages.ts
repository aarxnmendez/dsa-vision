export const pages = {
  binarySearch: {
    title: "Binary Search",
    description:
      "Divide-and-conquer search on a sorted array by halving the active interval each step.",
    customInputHint: "Values are automatically sorted for Binary Search.",
    complexity: {
      time: {
        title: "Logarithmic Time",
        text: "Execution time grows logarithmically relative to the input size. By halving the search space at each step, it remains exceptionally fast even for massive datasets.",
      },
      space: {
        title: "Constant Space",
        text: "The algorithm uses a fixed amount of additional memory (pointers only), regardless of the array size.",
      },
    },
  },
  sequentialSearch: {
    title: "Linear Search",
    description:
      "Walk the array from the first index to the last, comparing each element with the target.",
    customInputHint:
      "Enter values in any order. The array is not sorted for linear search.",
    complexity: {
      time: {
        title: "Linear time",
        text: "In the worst case every element is inspected once, so runtime grows proportionally with array length: O(n).",
      },
      space: {
        title: "Constant space",
        text: "Only the loop index and a few variables are needed: O(1) auxiliary space.",
      },
    },
  },
  selectionSort: {
    title: "Selection Sort",
    description:
      "In-place comparison sort that selects the minimum each pass and swaps it forward.",
    customInputHint: "Enter values in any order. Selection Sort will sort them in place.",
    complexity: {
      time: {
        title: "Quadratic Time",
        text: "Selection Sort looks for the minimum among all the remaining elements, once per position: it always makes the same O(n²) comparisons, even when the array is already sorted.",
      },
      space: {
        title: "Constant Space",
        text: "The algorithm sorts in place using only a constant amount of extra memory for indices and swaps.",
      },
    },
  },
  insertionSort: {
    title: "Insertion Sort",
    description:
      "In-place comparison sort that inserts each element into the growing sorted prefix on the left.",
    customInputHint: "Enter values in any order. Insertion Sort will sort them in place.",
    complexity: {
      time: {
        title: "Adaptive Quadratic Time",
        text: "Insertion Sort runs in O(n) time on already sorted input and O(n²) in average and worst cases due to nested comparisons and shifts.",
      },
      space: {
        title: "Constant Space",
        text: "The algorithm sorts in place using only a constant amount of extra memory for the key and loop indices.",
      },
    },
  },
  mergeSort: {
    title: "Merge Sort",
    description:
      "Stable divide-and-conquer sort that merges sorted subarrays with auxiliary buffer space.",
    customInputHint:
      "Enter 4 to 20 values in any order. Merge Sort uses extra space while merging levels of the recursion tree.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(n)",
    },
    complexity: {
      time: {
        title: "Log-linear time",
        text: "Merge Sort always runs in O(n log n) time because each level processes all n elements once across log n divide levels.",
      },
      space: {
        title: "Linear auxiliary space",
        text: "The merge step copies elements into auxiliary buffers, requiring O(n) extra space for typical top-down implementations.",
      },
    },
  },
  quickSort: {
    title: "Quicksort",
    description:
      "Divide-and-conquer sort that partitions around a pivot and recursively sorts subarrays.",
    customInputHint: "Enter values in any order. Quicksort will sort them in place.",
    headerComplexity: {
      time: "O(n log n)",
      space: "O(log n)",
    },
    complexity: {
      time: {
        title: "Log-linear Average Time",
        text: "Randomized Quicksort picks a random pivot each partition, keeping expected recursion depth at O(log n). Average and best cases run in O(n log n) time; a rare unlucky pivot sequence can still reach O(n²).",
      },
      space: {
        title: "Logarithmic Recursion Stack",
        text: "The in-place partition uses O(1) auxiliary memory, but recursive calls consume O(log n) stack space on average and O(n) in the worst case.",
      },
    },
  },
  array: {
    title: "Array",
    description:
      "Contiguous memory structure with O(1) index access and O(n) shifts for insertions and deletions.",
    complexity: {
      time: {
        title: "Mixed Complexity",
        text: "Index access is O(1), but insertions and deletions away from the end may shift up to n elements, costing O(n) time.",
      },
      space: {
        title: "Contiguous Storage",
        text: "Elements are stored in adjacent memory slots. The structure uses O(n) space for n values plus any reserved capacity.",
      },
    },
  },
  linkedList: {
    title: "Linked List",
    description:
      "Pointer-based nodes with singly, doubly, and circular variants supporting O(1) head operations.",
    complexity: {
      time: {
        title: "Pointer-Based Complexity",
        text: "With head and tail pointers, insert at head and insert at tail are O(1). Delete at head is also O(1). Delete at tail stays O(n) in singly linked lists because you must walk to the penultimate node; doubly linked lists achieve O(1) tail deletion. Search, access by index, and reverse remain O(n).",
      },
      space: {
        title: "Node Overhead",
        text: "Each node stores a value plus one or two pointers. Doubly linked lists use extra space for prev links but enable O(1) backward traversal.",
      },
    },
  },
  queue: {
    title: "Queue",
    description:
      "FIFO structure with O(1) enqueue, dequeue, and peek. Bounded capacity triggers overflow on enqueue.",
    complexity: {
      time: {
        title: "Constant time core operations",
        text:
          "With front and rear pointers (or a circular buffer), enqueue and peek are O(1). Dequeue is O(1) when the front advances without shifting the whole array; shift or pop(0) on a plain array is O(n). Clearing every stored element requires O(n) work.",
      },
      space: {
        title: "Linear auxiliary space",
        text: "Space complexity is O(n) proportional to the number of stored elements, plus O(1) for front and rear pointers.",
      },
    },
  },
  hashTable: {
    title: "Hash Table",
    description:
      "Stores pairs of keys and values, and finds any of them with one calculation: the hash function says which bucket it is in.",
    complexity: {
      time: {
        title: "Constant on average",
        text: "The hash function leads straight to the bucket, so put, get and remove are O(1) on average. If every key landed in the same bucket, all of them would have to be walked: O(n).",
      },
      space: {
        title: "Linear space",
        text: "It stores the n pairs and the buckets. As the table grows along with the data, that is always O(n) in total.",
      },
    },
  },
  openAddressing: {
    title: "Open Addressing",
    description:
      "A hash table with no lists: if the slot of a key is taken, another one is found inside the same table.",
    complexity: {
      time: {
        title: "Constant if there is room",
        text: "As long as there is enough free space, one or two slots are looked at: O(1) on average. As it fills up the paths get longer and, in the worst case, the whole table is looked at: O(n).",
      },
      space: {
        title: "Linear space",
        text: "Everything is in a single array, with no lists or pointers. It has a few more slots than keys, so it takes O(n).",
      },
    },
  },
  set: {
    title: "Set",
    description:
      "A collection with no repeated values that knows at once whether it has one. It removes duplicates and combines two groups.",
    complexity: {
      time: {
        title: "One question per value",
        text: "Knowing whether a value is in the set is O(1) on average, so walking n values and asking for each one is O(n). The union goes through both sets: O(n + m).",
      },
      space: {
        title: "Linear space",
        text: "The set that comes out stores each value once at most: O(n), or O(n + m) in the union.",
      },
    },
  },
  binarySearchTree: {
    title: "Binary Search Tree",
    description:
      "Every node keeps smaller values to its left and larger ones to its right, so each comparison rules out a whole branch.",
    complexity: {
      time: {
        title: "It depends on the height",
        text: "Search, insert and delete go down a single path: O(h). In a balanced tree the height is log n; if the values arrived sorted, the tree is a list and the height is n.",
      },
      space: {
        title: "Linear space",
        text: "Each value takes a node with two links: O(n). The recursive versions also use O(h) of stack.",
      },
    },
  },
  treeTraversals: {
    title: "Tree Traversals",
    description:
      "Four ways to visit every node: inorder, preorder and postorder with the call stack, and level by level with a queue.",
    complexity: {
      time: {
        title: "Linear time",
        text: "Each node is visited exactly once, whatever the order and the shape of the tree: O(n).",
      },
      space: {
        title: "What waits its turn",
        text: "The call stack holds the path from the root, O(h). The queue of a level-order traversal can hold a whole level, which in a full tree is half of the nodes: O(n).",
      },
    },
  },
  avlTree: {
    title: "AVL Tree",
    description:
      "A search tree that balances itself: after each change, it rotates the nodes whose two sides differ by more than one level.",
    complexity: {
      time: {
        title: "Guaranteed logarithmic time",
        text: "The height never goes over about 1.44 · log n, so search, insert and delete are O(log n) in the worst case too.",
      },
      space: {
        title: "Linear space",
        text: "Besides its value and its two links, each node keeps its height: O(n) in total.",
      },
    },
  },
  heap: {
    title: "Heap",
    description:
      "A complete tree stored in an array, with the largest or the smallest value always at hand. It is the usual way to build a priority queue.",
    complexity: {
      time: {
        title: "Logarithmic time",
        text: "When inserting or extracting, a value goes up or down a single path, and a complete tree has about log₂ n levels. Reading the top is O(1).",
      },
      space: {
        title: "Linear space",
        text: "All it needs is the array with the n values. The tree comes from the indices, with no links to store.",
      },
    },
  },
  heapSort: {
    title: "Heap Sort",
    description:
      "Turns the array into a max-heap and keeps moving its top to the end until everything is sorted.",
    customInputHint: "Enter values in any order. Heap Sort will sort them in place.",
    complexity: {
      time: {
        title: "Log-linear time, always",
        text: "Building the heap is O(n) and each of the n − 1 extractions costs O(log n). The total is O(n log n) in the worst case too.",
      },
      space: {
        title: "Constant space",
        text: "The heap and the sorted part share the same array: it only takes a few variables.",
      },
    },
  },
  graph: {
    title: "Graph",
    description:
      "Nodes joined by edges. Compare how an adjacency list and an adjacency matrix store them and what each operation costs.",
    complexity: {
      time: {
        title: "It depends on the representation",
        text:
          "With an adjacency list, adding a node is O(1), edge queries and changes are O(deg u) and removing a node is O(V + E). With a matrix, edge operations are O(1), listing neighbors or adding a node is O(V), and removing a node is O(V²).",
      },
      space: {
        title: "List: O(V + E), matrix: O(V²)",
        text:
          "A list only stores the edges that exist. A matrix reserves a cell for every possible pair of nodes, used or not.",
      },
    },
  },
  bfs: {
    title: "Breadth-First Search (BFS)",
    description:
      "Explore a graph layer by layer with a queue. BFS finds the path with the fewest edges from the start node.",
    complexity: {
      time: {
        title: "Linear in the graph size",
        text: "Each node is enqueued and dequeued once, and each edge is checked at most twice in an undirected graph, so BFS runs in O(V + E) with an adjacency list.",
      },
      space: {
        title: "Linear auxiliary space",
        text: "The visited set and the queue hold at most V nodes: O(V) extra space.",
      },
    },
  },
  dfs: {
    title: "Depth-First Search (DFS)",
    description:
      "Follow each path as deep as possible, then backtrack. DFS uses recursion, so the call stack holds the current path.",
    complexity: {
      time: {
        title: "Linear in the graph size",
        text: "Every node is visited once and every edge checked at most twice: O(V + E) with an adjacency list.",
      },
      space: {
        title: "Recursion depth up to V",
        text: "The visited set and the call stack can grow to V entries on a long path: O(V) extra space.",
      },
    },
  },
  topologicalSort: {
    title: "Topological Sort",
    description:
      "Order the nodes of a directed acyclic graph so every edge points forward, using in-degrees and a queue (Kahn's algorithm).",
    complexity: {
      time: {
        title: "Linear in the graph size",
        text: "Counting in-degrees touches every edge once, and each node enters the queue once: O(V + E).",
      },
      space: {
        title: "Linear auxiliary space",
        text: "The in-degree table, the queue and the result each hold at most V entries: O(V).",
      },
    },
  },
  kruskal: {
    title: "Kruskal's Algorithm",
    description:
      "Build a minimum spanning tree by taking edges from lightest to heaviest and skipping any that would close a cycle.",
    complexity: {
      time: {
        title: "Dominated by sorting the edges",
        text: "Sorting costs O(E log E). With union-find (path compression and union by rank) each find is almost O(1), so the total is O(E log E).",
      },
      space: {
        title: "Edges plus union-find",
        text: "The sorted edge list takes O(E) and the union-find parents O(V): O(V + E).",
      },
    },
  },
  prim: {
    title: "Prim's Algorithm",
    description:
      "Grow a minimum spanning tree from a start node, always adding the cheapest edge that leaves the tree.",
    complexity: {
      time: {
        title: "Logarithmic per edge",
        text: "With a binary heap, each edge is pushed and popped at most once: O(E log E), which equals O(E log V).",
      },
      space: {
        title: "Heap of candidate edges",
        text: "The priority queue can hold up to E edges and the tree set V nodes: O(V + E).",
      },
    },
  },
  dijkstra: {
    title: "Dijkstra's Algorithm",
    description:
      "Find the shortest path from one node to every other node in a graph with non-negative weights, using a priority queue.",
    complexity: {
      time: {
        title: "Logarithmic per relaxation",
        text: "With a binary heap, every node is settled once and every successful relaxation pushes one entry: O((V + E) log V).",
      },
      space: {
        title: "Distances plus heap",
        text: "Distances and predecessors take O(V), and the lazy heap can hold up to E entries: O(V + E).",
      },
    },
  },
  stack: {
    title: "Stack",
    description:
      "LIFO structure with O(1) push, pop, and peek. Bounded capacity triggers overflow on push.",
    complexity: {
      time: {
        title: "Constant Time Operations",
        text: "Push, pop, and peek access only the top pointer, executing in O(1) constant time regardless of element count. Operations requiring full structure traversal, such as clear, run in O(n) time.",
      },
      space: {
        title: "Linear Auxiliary Space",
        text: "Space complexity is O(n) proportional to the maximum stored elements, plus O(1) memory for the top pointer.",
      },
    },
  },
  codeLanguages: {
    aria: "Code language",
    names: {
      python: "Python",
      javascript: "JavaScript",
      java: "Java",
      c: "C",
      pseudocode: "Pseudocode",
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
    title: "Activity Selection",
    description:
      "One room and several activities: how to choose as many as possible without overlaps. The greedy strategy works, but only with the right rule.",
    complexity: {
      time: {
        title: "The cost of sorting",
        text: "Sorting by end time is O(n log n), and choosing is walking the list once: O(n). With the shortest-first rule each one has to be compared with all the chosen ones, and it is O(n²).",
      },
      space: {
        title: "Linear space",
        text: "The sorted list and the list of chosen ones hold all the activities at most: O(n).",
      },
    },
  },
  fibonacci: {
    title: "Fibonacci with Memoization",
    description:
      "The same calculation in three ways. Saving the results turns a huge tree of calls into just a few: that is the idea of dynamic programming.",
    complexity: {
      time: {
        title: "From exponential to linear",
        text: "Without a memory, each call makes two more and the work almost doubles with each number: O(2ⁿ). With a memory or a table, each F is worked out once: O(n).",
      },
      space: {
        title: "Linear space",
        text: "The memory or the table keep one number for each F: O(n). Without a memory it is O(n) too, because of the calls waiting on the stack.",
      },
    },
  },
  coinChange: {
    title: "Coin Change",
    description:
      "Pay an amount with as few coins as possible. Always taking the largest one looks like a good idea, until it fails.",
    complexity: {
      time: {
        title: "One sum per amount and coin",
        text: "Dynamic programming tries the n kinds of coin for each amount, from 1 to C: O(n · C). Greedy only goes through the coins and the ones it pays: O(n + C).",
      },
      space: {
        title: "One cell per amount",
        text: "The table has a cell for each amount up to C: O(C). Greedy only keeps the coins it pays, which are C at most too.",
      },
    },
  },
  knapsack: {
    title: "0/1 Knapsack",
    description:
      "Which items to pack in a knapsack to carry the most value without going over the weight. Each one goes in whole or not at all.",
    complexity: {
      time: {
        title: "One sum per cell",
        text: "The table has a row for each of the n items and a column for each kilo up to W, the capacity. Each cell compares two numbers: O(n · W).",
      },
      space: {
        title: "The whole table",
        text: "All of it is kept to be able to go back and know which items they are: O(n · W). If only the value matters, one row is enough: O(W).",
      },
    },
  },
  lcs: {
    title: "Longest Common Subsequence",
    description:
      "What two texts have in common, in the same order. It is the idea git diff uses to show what has changed.",
    complexity: {
      time: {
        title: "One sum per cell",
        text: "The table crosses the n letters of one text with the m of the other, and each cell only looks at three neighbors: O(n · m).",
      },
      space: {
        title: "The whole table",
        text: "All of it is kept to be able to go back and know which letters they are: O(n · m). If only how many matters, two rows are enough.",
      },
    },
  },
} as const;
