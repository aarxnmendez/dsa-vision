/**
 * Titles and descriptions for search engines and link previews. Titles stay under
 * 60 characters with the suffix and descriptions under 160, so results do not cut them.
 */
export const seo = {
  siteUrl: "https://www.dsavision.dev",
  titleSuffix: " | DSAVision",
  home: {
    title: "DSAVision - Data Structures & Algorithms Visualizer",
    description:
      "Learn data structures and algorithms by watching them run: interactive step-by-step lessons with code in Python, JavaScript, Java and C.",
  },
  pages: {
    bigO: {
      title: "Big-O Notation Visualizer: Time Complexity",
      description:
        "Learn Big-O notation interactively: count operations, compare growth curves, best and worst cases and extra memory, then check yourself with a quiz.",
    },
    cheatSheet: {
      title: "Big-O Cheat Sheet: Time and Space Complexity",
      description:
        "Time and space complexity of arrays, lists, stacks, queues, hash tables, trees, heaps, searching, sorting and graphs, linked to an interactive lesson for each.",
    },
    array: {
      title: "Array Data Structure Visualizer",
      description:
        "See how an array reads, inserts and deletes elements step by step, why index access is O(1) and why inserting in the middle shifts everything after it.",
    },
    linkedList: {
      title: "Linked List Visualizer: Singly, Doubly, Circular",
      description:
        "Insert, delete and search in singly, doubly and circular linked lists step by step, watching every pointer change with the code next to it.",
    },
    stack: {
      title: "Stack Data Structure Visualizer (LIFO)",
      description:
        "Push, pop and peek on a stack step by step. See why every operation is O(1) and what happens on overflow, with code in Python, JavaScript, Java and C.",
    },
    queue: {
      title: "Queue Data Structure Visualizer (FIFO)",
      description:
        "Enqueue, dequeue and peek on a queue step by step. See why each operation is O(1) and how a queue drives breadth-first search, with real code.",
    },
    sequentialSearch: {
      title: "Linear Search Visualizer, Step by Step",
      description:
        "Watch linear search compare each element with the target, step by step, with the running line of code highlighted in Python, JavaScript, Java and C.",
    },
    binarySearch: {
      title: "Binary Search Visualizer, Step by Step",
      description:
        "Watch binary search halve a sorted array until it finds the target, step by step, with the running line of code highlighted. Use your own numbers.",
    },
    selectionSort: {
      title: "Selection Sort Visualizer, Step by Step",
      description:
        "Watch selection sort find the minimum and swap it into place, step by step, with every comparison explained and the code in Python, JavaScript, Java and C.",
    },
    insertionSort: {
      title: "Insertion Sort Visualizer, Step by Step",
      description:
        "Watch insertion sort shift each element into the sorted part, step by step, with every comparison explained and the code in Python, JavaScript, Java and C.",
    },
    mergeSort: {
      title: "Merge Sort Visualizer, Step by Step",
      description:
        "Watch merge sort split the array and merge the sorted halves, step by step, with the recursion tree and the code in Python, JavaScript, Java and C.",
    },
    quickSort: {
      title: "Quicksort Visualizer, Step by Step",
      description:
        "Watch quicksort partition the array around a pivot, step by step, with the recursion and the running line of code in Python, JavaScript, Java and C.",
    },
    hashTable: {
      title: "Hash Table Visualizer: Hash Map Step by Step",
      description:
        "Put, get and remove in a hash table step by step: the hash function, collisions with chaining, the load factor and resizing, with code in four languages.",
    },
    openAddressing: {
      title: "Open Addressing: Linear Probing and Double Hashing",
      description:
        "Resolve hash collisions without lists, step by step: linear probing, double hashing and why deleting leaves a tombstone, with code in four languages.",
    },
    set: {
      title: "Set Operations: Union, Intersection and Difference",
      description:
        "Remove duplicates and work out the union, intersection and difference of two sets step by step, with code in Python, JavaScript, Java, C and pseudocode.",
    },
    binarySearchTree: {
      title: "Binary Search Tree Visualizer, Step by Step",
      description:
        "Search, insert and delete in a binary search tree step by step: the three deletion cases, how height sets the cost, and code in Python, Java and C.",
    },
    treeTraversals: {
      title: "Tree Traversal Visualizer: Inorder to BFS",
      description:
        "Walk a binary tree inorder, preorder, postorder and level by level, step by step, with the call stack or queue in sight and the code in four languages.",
    },
    avlTree: {
      title: "AVL Tree Visualizer: Rotations Step by Step",
      description:
        "Insert into and delete from an AVL tree and watch it balance itself with single and double rotations, with the balance factor of every node in sight.",
    },
    heap: {
      title: "Heap Visualizer: Insert and Extract Step by Step",
      description:
        "Insert, extract the top and build a max-heap or a min-heap, and watch every swap both in the tree and in the array that stores it.",
    },
    heapSort: {
      title: "Heap Sort Visualizer: Step by Step",
      description:
        "Watch heap sort turn the array into a heap and move its top to the end again and again, in the tree and in the array, with code in Python, JavaScript, Java and C.",
    },
    graph: {
      title: "Graph Data Structure: Adjacency List vs Matrix",
      description:
        "Build your own graph and compare how an adjacency list and an adjacency matrix store it, and what adding, removing and finding edges costs in each.",
    },
    bfs: {
      title: "Breadth-First Search (BFS) Visualizer",
      description:
        "Watch breadth-first search explore a graph layer by layer with a queue and find the path with the fewest edges, step by step, with real code.",
    },
    dfs: {
      title: "Depth-First Search (DFS) Visualizer",
      description:
        "Watch depth-first search follow each path as deep as it can and backtrack, step by step, with the call stack and the code next to the graph.",
    },
    topologicalSort: {
      title: "Topological Sort (Kahn's Algorithm) Visualizer",
      description:
        "Watch Kahn's algorithm order a directed acyclic graph using in-degrees and a queue, step by step, with the running line of code highlighted.",
    },
    kruskal: {
      title: "Kruskal's Minimum Spanning Tree Visualizer",
      description:
        "Watch Kruskal's algorithm build a minimum spanning tree from the lightest edges, skipping those that close a cycle, step by step with union-find.",
    },
    prim: {
      title: "Prim's Minimum Spanning Tree Visualizer",
      description:
        "Watch Prim's algorithm grow a minimum spanning tree from one node, always adding the cheapest edge that leaves the tree, step by step with real code.",
    },
    dijkstra: {
      title: "Dijkstra's Shortest Path Visualizer",
      description:
        "Watch Dijkstra's algorithm find the shortest path to every node with a priority queue, step by step, with the code in Python, JavaScript, Java and C.",
    },
    activitySelection: {
      title: "Activity Selection: Greedy Algorithm",
      description:
        "Watch a greedy algorithm choose the most activities without overlaps, and why other rules fail, step by step and with code in Python, Java and C.",
    },
    fibonacci: {
      title: "Fibonacci: Recursion, Memoization and Table",
      description:
        "See the call tree of Fibonacci and how dynamic programming cuts it down by saving results: recursion, memoization and tabulation, step by step.",
    },
    coinChange: {
      title: "Coin Change: Greedy vs Dynamic",
      description:
        "Pay an amount with the fewest coins: see when the greedy algorithm fails and how dynamic programming solves it, step by step and with code.",
    },
    knapsack: {
      title: "0/1 Knapsack: Dynamic Programming",
      description:
        "Fill the 0/1 knapsack table cell by cell and find out which items go in, step by step, with code in Python, JavaScript, Java and C.",
    },
    lcs: {
      title: "Longest Common Subsequence (LCS)",
      description:
        "Fill the LCS table letter by letter and recover what two texts have in common, the idea behind git diff, with code in Python, JavaScript, Java and C.",
    },
  },
  notFound: {
    title: "Page not found",
    description: "This address does not match any page of DSAVision.",
  },
  /** Text that search engines and AI tools read before the app starts. */
  fallback: {
    lessonsHeading: "Lessons",
    otherLanguage: "Leer en español",
  },
  /** The image link previews show: its description, and the labels drawn on it. */
  previewImage: {
    homeAlt: "DSAVision. Learn algorithms by watching them run.",
    lessonAlt: "{lesson} step by step in DSAVision",
    time: "Time",
    space: "Space",
  },
} as const;
