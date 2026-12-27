export const explanations = {
  binarySearch: {
    howItWorks:
      "Binary search repeatedly halves a sorted array to locate a target value. Start with low and high covering the full array, compute mid, compare array[mid] with the target, then discard the left or right half and repeat until the target is found or the range becomes empty.",
    keyConcepts: [
      "Sorted array: binary search only works when elements are in ascending order.",
      "Pointers low / mid / high: track the active search interval and the middle candidate.",
      "Divide and conquer: each step halves the search space by comparing against the midpoint.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(1)" },
      { label: "Average Case", value: "O(log n)" },
      { label: "Worst Case", value: "O(log n)" },
      { label: "Space", value: "O(1)" },
    ],
    whenToUse: [
      "Searching sorted arrays with O(1) random access, such as static lookup tables.",
      "Large datasets where a linear scan would be too slow and memory is limited.",
      "Repeated lookups on the same ordered collection (e.g. dictionaries, indexes).",
    ],
  },
  sequentialSearch: {
    howItWorks:
      "Linear search walks the array from the lowest index upward. At each position it compares the current element with the target; if they match, it returns that index. If the loop finishes without a match, the target is absent.",
    keyConcepts: [
      "No ordering requirement: works on sorted or unsorted arrays.",
      "Index i: scans 0, 1, 2, … until a match or end of array.",
      "Early exit: stops as soon as the target is found.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(1)" },
      { label: "Average Case", value: "O(n)" },
      { label: "Worst Case", value: "O(n)" },
      { label: "Space", value: "O(1)" },
    ],
    whenToUse: [
      "Small or unsorted collections where simplicity beats preprocessing.",
      "Single lookups when sorting for binary search is not worth the cost.",
      "Linked structures without random access where scanning is natural.",
    ],
  },
  selectionSort: {
    howItWorks:
      "Selection Sort maintains a sorted prefix on the left and an unsorted suffix on the right. Each outer pass scans the unsorted region for the minimum value and swaps it into the next sorted position.",
    keyConcepts: [
      "Sorted prefix: indices 0 through i - 1 are locked in final order after each pass.",
      "Outer index i: marks the boundary between the sorted prefix and unsorted suffix.",
      "Minimum scan: it keeps the index of the smallest value seen during the inner loop.",
      "In-place swaps: only a constant amount of extra memory is needed beyond the array.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(n²)" },
      { label: "Average Case", value: "O(n²)" },
      { label: "Worst Case", value: "O(n²)" },
      { label: "Space", value: "O(1)" },
      { label: "Stability", value: "Unstable" },
    ],
    whenToUse: [
      "Small arrays where simplicity matters more than raw performance.",
      "Educational contexts to illustrate in-place selection and comparison passes.",
      "Memory-constrained environments where O(1) auxiliary space is required.",
    ],
  },
  insertionSort: {
    howItWorks:
      "Insertion Sort builds a sorted prefix on the left one element at a time. Each pass picks a key from the unsorted suffix, compares it right-to-left against the sorted partition, shifts larger values one position to the right, and inserts the key into its correct position.",
    keyConcepts: [
      "Sorted part: before pass i, indices 0 to i - 1 are sorted among themselves, but they can still move.",
      "Key element: the value at index i that will be inserted into the sorted partition.",
      "Right-to-left scan: compare the key with sorted elements and shift larger values right.",
      "In-place insertion: only a constant amount of extra memory is needed for indices and the key.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(n)" },
      { label: "Average Case", value: "O(n²)" },
      { label: "Worst Case", value: "O(n²)" },
      { label: "Space", value: "O(1)" },
      { label: "Stability", value: "Stable" },
    ],
    whenToUse: [
      "Small or nearly sorted arrays where adaptive O(n) best-case performance helps.",
      "Educational contexts to illustrate incremental sorting and shifting.",
      "Online sorting scenarios where elements arrive one at a time.",
    ],
  },
  mergeSort: {
    howItWorks:
      "Merge Sort repeatedly splits the array into halves until every segment has one element, then merges sibling segments bottom-up. Each merge compares the front elements of two sorted lists and copies the smaller value into the combined buffer until both lists are exhausted.",
    keyConcepts: [
      "Divide: split ranges in half until base cases of length one are reached.",
      "Conquer: merge sorted siblings with two pointers, always picking the smaller front value.",
      "Stable merge: equal values keep their relative order from the left segment.",
      "Auxiliary space: typical implementations copy into temporary buffers during merge.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(n log n)" },
      { label: "Average Case", value: "O(n log n)" },
      { label: "Worst Case", value: "O(n log n)" },
      { label: "Space", value: "O(n)" },
      { label: "Stability", value: "Stable" },
    ],
    whenToUse: [
      "Linked lists or external sorting where stable O(n log n) time is required.",
      "Large datasets where predictable log-linear performance beats quadratic sorts.",
      "Scenarios where stability matters and auxiliary memory is available.",
    ],
  },
  quickSort: {
    howItWorks:
      "Quicksort applies divide-and-conquer on an array. On each active subarray, a pivot index is chosen according to a strategy, the array is partitioned so elements less than or equal to the pivot sit on the left and greater elements on the right, then each side is sorted recursively until subarrays contain at most one element.",
    keyConcepts: [
      "Divide and conquer: all the work happens while partitioning, so there is nothing to combine at the end.",
      "Pivot selection: on sorted input, a first or last pivot leads to O(n²); a middle or random one keeps the O(n log n) average.",
      "Partitioning: scan with indices i and j to rearrange elements around the pivot in O(n) time per level.",
      "Base case: subarrays with zero or one element are already sorted.",
    ],
    complexityRows: [
      { label: "Best Case", value: "O(n log n)" },
      { label: "Average Case", value: "O(n log n)" },
      { label: "Worst Case", value: "O(n²)" },
      { label: "Space", value: "O(log n) avg, O(n) worst" },
      { label: "Stability", value: "Unstable" },
    ],
    whenToUse: [
      "General-purpose in-place sorting when average O(n log n) performance is required.",
      "Large datasets where randomized or middle pivots avoid pathological O(n²) behavior on nearly sorted input.",
      "Systems with limited auxiliary memory where O(log n) recursion stack is acceptable.",
    ],
  },
  array: {
    howItWorks:
      "An array stores elements in a single contiguous block of memory. Each slot has a fixed index starting at 0, so the machine can jump directly to any position using base address + index × size. That makes reading by index extremely fast, but inserting or deleting away from the end forces neighboring elements to shift and make room.",
    keyConcepts: [
      "Contiguous memory: indices 0, 1, 2... are consecutive positions in memory.",
      "O(1) index access: arr[i] computes the address in one step without scanning.",
      "O(n) shifts: inserting or deleting at the start or in the middle moves every element after it.",
      "Linear search: when you do not know the index, you must inspect elements one by one.",
    ],
    complexityRows: [
      { label: "Access by Index", value: "O(1)" },
      { label: "Linear Search", value: "O(n)" },
      { label: "Insert / Delete (end)", value: "O(1)" },
      { label: "Insert / Delete (middle)", value: "O(n)" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "Frequent random access by index, such as lookup tables or buffers.",
      "Sequential iteration when cache locality and memory density matter.",
      "If you insert or delete a lot at the start, a linked list is usually a better fit.",
    ],
  },
  linkedList: {
    howItWorks:
      "A linked list stores elements in nodes scattered across memory. Each node holds a value and one or two pointers to its neighbors instead of sitting in one contiguous block. The head pointer marks the entry point; traversal follows next (and prev in doubly lists) until null or back to head in circular variants.",
    keyConcepts: [
      "Nodes & pointers: data lives in node objects linked by address references.",
      "Singly linked: each node stores value + next. It uses the least memory and only goes forward.",
      "Doubly linked: adds prev for O(1) backward steps at the cost of extra pointer space.",
      "Circular: tail.next points back to the head. Useful for taking turns in a loop.",
      "No random access: reaching index i requires O(i) pointer hops from the head.",
    ],
    complexityRows: [
      { label: "Insert at Head / Tail", value: "O(1) with head & tail pointers" },
      { label: "Delete at Head", value: "O(1)" },
      { label: "Delete at Tail (Singly)", value: "O(n): find the node before it" },
      { label: "Delete at Tail (Doubly)", value: "O(1) with tail pointer" },
      { label: "Search / Access by Index", value: "O(n)" },
      { label: "Reverse (in place)", value: "O(n) time, O(1) space" },
      { label: "Space", value: "O(n) nodes + pointer overhead" },
    ],
    whenToUse: [
      "Frequent insert/delete at the head or at known node references.",
      "Unknown or highly variable size where contiguous reallocation is costly.",
      "Implementing adjacency lists, LRU caches, or playlist-style sequences.",
      "Prefer arrays when you need O(1) index access, cache locality, or binary search on sorted data.",
    ],
  },
  queue: {
    howItWorks:
      "A queue is a linear FIFO (First In, First Out) structure. Values enter at the rear and leave from the front. With explicit front and rear pointers (or a circular buffer), enqueue and dequeue are O(1). A plain dynamic array that uses shift or pop(0) at the front is still FIFO logically, but each dequeue costs O(n) because remaining elements move.",
    keyConcepts: [
      "FIFO order: the oldest enqueued element is removed first.",
      "Pointer-based or circular-buffer queues: O(1) enqueue and dequeue at the ends without shifting the whole array.",
      "Array with shift at index 0: the result is the same, but dequeue becomes O(n) because elements move.",
      "Bounded capacity: enqueue on a full queue triggers overflow.",
      "Underflow: dequeue or peek on an empty queue is invalid and must not mutate the structure.",
      "BFS preview: graph breadth-first search uses a queue to visit nodes level by level.",
    ],
    complexityRows: [
      { label: "Enqueue", value: "O(1)" },
      { label: "Dequeue", value: "O(1) pointers / O(n) array shift" },
      { label: "Peek", value: "O(1)" },
      { label: "Clear", value: "O(n)" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "Breadth-first search (BFS) on graphs and trees.",
      "Task schedulers, print job buffers, and customer service lines.",
      "Rate limiting, message brokers, and any workload that must preserve arrival order.",
    ],
  },
  hashTable: {
    howItWorks:
      "A hash table stores pairs of keys and values in an array of buckets. To know which bucket a key goes in there is no searching, only a calculation. The hash function turns the key into a number, and the remainder of dividing it by the number of buckets is the index. If two keys land in the same bucket there is a collision, and both are kept in a list inside it. When there are too many pairs for its buckets, the table grows: it doubles them and places every key again.",
    keyConcepts: [
      "Hash function: it always gives the same number for the same key, and has to spread different keys well.",
      "Collision: two keys in the same bucket. They cannot be fully avoided, so the table has to deal with them.",
      "Chaining: each bucket holds a list with everything that lands in it. This is what this lesson does.",
      "Load: pairs divided by buckets. Over 0.75 the table doubles its size, just like HashMap in Java.",
      "Amortized cost: growing is O(n), but it happens so rarely that each insertion comes to O(1).",
      "Adding up letters is easy to follow, but “stop” and “pots” always collide. Real functions take the order into account too.",
    ],
    complexityRows: [
      { label: "Put", value: "O(1) on average, O(n) in the worst case" },
      { label: "Get", value: "O(1) on average, O(n) in the worst case" },
      { label: "Remove", value: "O(1) on average, O(n) in the worst case" },
      { label: "Grow", value: "O(n), spread over the insertions" },
      { label: "Walk through all of it", value: "O(n)" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "To look things up by a name or an identifier instead of a position: users, prices, caches.",
      "To count how many times each thing appears, or remember what has already been worked out.",
      "If you need the data in order, or the smallest and the largest, a search tree is a better fit.",
      "Almost every language comes with one: dict in Python, Map in JavaScript and HashMap in Java.",
    ],
  },
  openAddressing: {
    howItWorks:
      "With open addressing each slot holds a single key, inside the array itself. The hash function gives the slot to start from. If another key has taken it, it jumps to another one, and then to another, always in the same order: that is probing. A search follows the same path until it reaches the key or an empty slot. Deleting cannot empty the slot, because that would cut the path of other keys: it leaves a mark.",
    keyConcepts: [
      "Linear probing: if the slot is taken, try the next one. It is the simplest and the one that makes the most of the cache.",
      "Clustering: with linear probing, taken slots pile up in groups, and the longer a group is, the more likely it is to grow.",
      "Double hashing: a second function gives the jump of each key, so the ones that collide take different paths.",
      "Deletion mark, or tombstone: it says there was a key there. A search goes past it, and an insertion can use the place.",
      "Marks make paths longer too. When there are many, the table is built again without them.",
      "The table never fills up: it usually grows when it is somewhere between half and three quarters full.",
    ],
    complexityRows: [
      { label: "Insert", value: "O(1) on average, O(n) in the worst case" },
      { label: "Search", value: "O(1) on average, O(n) in the worst case" },
      { label: "Delete", value: "O(1) on average, O(n) in the worst case" },
      { label: "Linear probing, half full", value: "About 1.5 slots if the key is there and 2.5 if not" },
      { label: "Linear probing, 90% full", value: "About 5.5 slots if it is there and 50 if not" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "With small keys and few deletions: as everything is in one array, the processor reads it very fast.",
      "When memory matters: there is no need for pointers or separate lists.",
      "If a lot gets deleted, or there is no telling how many keys there will be, the lists of the previous lesson are less trouble.",
      "It is what Python dictionaries and sets have inside, and so do the hash tables of Rust.",
    ],
  },
  set: {
    howItWorks:
      "A set stores values with no repeats and no order. Inside it is a hash table that only has keys, so knowing whether it holds a value is a calculation and not a search. Everything else is built on that question. To remove repeats, it is asked for each value of the list before adding it. For the intersection and the difference, one set is walked and the other one is asked.",
    keyConcepts: [
      "Membership: asking whether a value is there is O(1) on average. A list has to be walked: O(n).",
      "No repeats: adding a value that is already there changes nothing.",
      "No order: there is no first or last, and no way to ask for the value at a position.",
      "Union (A ∪ B): what is in one, in the other or in both.",
      "Intersection (A ∩ B): only what is in both. It is best to walk the smaller one.",
      "Difference (A − B): what is in A and not in B. It is the only one of the three where the order matters.",
    ],
    complexityRows: [
      { label: "Ask, add or remove", value: "O(1) on average, O(n) in the worst case" },
      { label: "Remove repeats from a list", value: "O(n) on average" },
      { label: "Union", value: "O(n + m) on average" },
      { label: "Intersection", value: "O(min(n, m)) if the smaller one is walked" },
      { label: "Difference", value: "O(n) on average" },
      { label: "The same with lists", value: "O(n²) or O(n · m)" },
    ],
    whenToUse: [
      "To remember what has already been seen. It is what BFS and DFS do with the visited nodes.",
      "To remove duplicates, or to know if there are any without comparing everything with everything.",
      "To compare two groups: friends in common, missing permissions, new files.",
      "Python has it built in with the operators |, & and −, and JavaScript with the union, intersection and difference methods of Set.",
    ],
  },
  binarySearchTree: {
    howItWorks:
      "A binary search tree (BST) keeps each value in a node with up to two children. The rule is always the same: everything below a node to the left is smaller, and everything to the right is larger. A search starts at the root and each comparison tells which side to follow, like binary search. Inserting means searching until a gap shows up. Deleting has three cases, depending on whether the node has zero, one or two children.",
    keyConcepts: [
      "The height (h) is the number of levels. It is what almost everything costs: each operation goes down a single path.",
      "Balanced tree: the height is about log n levels. With a million nodes, some 20 comparisons are enough.",
      "Degenerate tree: if values go in already sorted, each node hangs from the previous one and the tree is a list.",
      "Successor: the value that comes right after another. If there is a right child, it is the smallest of that branch.",
      "Deleting with two children: copy the successor into the node, then take out the successor, which has one child at most.",
      "Inorder traversal: left, node, right. It gives the values in sorted order.",
    ],
    complexityRows: [
      { label: "Search", value: "O(log n) on average, O(n) worst case" },
      { label: "Insert", value: "O(log n) on average, O(n) worst case" },
      { label: "Delete", value: "O(log n) on average, O(n) worst case" },
      { label: "Minimum / maximum", value: "O(h)" },
      { label: "Walk it in order", value: "O(n)" },
      { label: "Space", value: "O(n), plus the links" },
    ],
    whenToUse: [
      "When values are inserted and deleted all the time and you also need them in order.",
      "To find the minimum, the maximum, the next value or everything in a range.",
      "If the data may arrive sorted, use a tree that balances itself, such as an AVL or red-black tree.",
      "If all you need is to know whether a value is there, a hash table is usually faster.",
    ],
  },
  treeTraversals: {
    howItWorks:
      "Traversing a tree means visiting each of its nodes once. There are two ways to do it. Depth first, the function calls itself with each child and goes all the way down before coming back; depending on when the node is visited, the traversal is preorder (before its children), inorder (between the left and the right one) or postorder (after both). Level by level, a queue keeps the pending nodes and the tree is visited from top to bottom.",
    keyConcepts: [
      "Inorder (left, node, right): in a search tree it gives the values in sorted order.",
      "Preorder (node, left, right): parents go before children. It is used to copy a tree or save it.",
      "Postorder (left, right, node): children go before their parent. It is used to free memory or work out heights and sizes.",
      "Level order: from top to bottom and from left to right. It is breadth-first search (BFS) on a tree.",
      "The call stack does the job of remembering the way back. It can also be written with a loop and a stack of your own.",
    ],
    complexityRows: [
      { label: "Time", value: "O(n) for all four" },
      { label: "Depth-first space", value: "O(h): the call stack" },
      { label: "Level-order space", value: "O(n): the queue" },
      { label: "h in a balanced tree", value: "O(log n)" },
      { label: "h in a degenerate tree", value: "O(n)" },
    ],
    whenToUse: [
      "Inorder: get the values of a search tree in order, or find the k-th smallest.",
      "Preorder: copy, save or print the structure of a tree, such as an outline or a folder tree.",
      "Postorder: delete a tree, add up folder sizes or evaluate an expression.",
      "Level order: find the node closest to the root, or work one level at a time.",
    ],
  },
  avlTree: {
    howItWorks:
      "An AVL tree is a binary search tree with one more rule: at every node, the heights of its two sides differ by one level at most. Search, insert and delete work as in a plain search tree. Then, on the way back to the root, each node on the path is checked, and any that has gone out of balance is fixed with one or two rotations. It is named after its authors, Adelson-Velsky and Landis, who published it in 1962.",
    keyConcepts: [
      "Balance factor: left height minus right height. It has to be −1, 0 or +1.",
      "Rotation: a child goes up, its parent goes down and the subtree between them changes parent. The order stays the same.",
      "Left-left or right-right case: the weight is on the outside and one rotation is enough.",
      "Left-right or right-left case: the weight is on the inside. First rotate the child, then the node.",
      "Each node keeps its height, so working out its balance is O(1).",
      "Red-black trees follow a similar idea, with looser balance and fewer rotations.",
    ],
    complexityRows: [
      { label: "Search", value: "O(log n)" },
      { label: "Insert", value: "O(log n), with 2 rotations at most" },
      { label: "Delete", value: "O(log n), with up to O(log n) rotations" },
      { label: "One rotation", value: "O(1)" },
      { label: "Height", value: "Under 1.45 · log n" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "When data may arrive sorted and a plain tree would turn into a list.",
      "When you search far more often than you change it: it is lower than a red-black tree.",
      "When no operation can be slow, not even in the worst case.",
      "In practice, many libraries use red-black trees (TreeMap in Java, std::map in C++), which rotate less when they change.",
    ],
  },
  heap: {
    howItWorks:
      "A heap is a binary tree with two rules. First, it is complete: it fills up level by level with no gaps, so it fits in an array with no links to store. Second, every parent goes ahead of its children: it is larger or equal in a max-heap, and smaller or equal in a min-heap. That is why the top is always the most important value. When inserting, the value goes in at the end and climbs to its place. When extracting the top, the last value takes its place and sinks.",
    keyConcepts: [
      "Indices: the parent of i is at (i − 1) / 2, rounded down, and its children are at 2i + 1 and 2i + 2.",
      "Sift up: a value just inserted swaps places with its parent while it goes ahead of it.",
      "Sift down: a value swaps places with the child that goes ahead, the larger or the smaller one, until neither does.",
      "It is not sorted: you only know how each parent compares with its children, not how siblings compare with each other.",
      "Build: sinking the nodes from the last one with children up to the root turns any array into a heap in O(n).",
    ],
    complexityRows: [
      { label: "Read the top", value: "O(1)" },
      { label: "Insert", value: "O(log n)" },
      { label: "Extract the top", value: "O(log n)" },
      { label: "Build from an array", value: "O(n)" },
      { label: "Search for another value", value: "O(n)" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "Priority queues: always serve the most urgent item, as task schedulers do.",
      "Algorithms that ask for the minimum again and again, such as Dijkstra or Prim.",
      "Keeping the k largest of many values without sorting them all.",
      "If you need to search for any value, or go through them in order, a search tree is a better fit.",
      "Many languages already include one: heapq in Python and PriorityQueue in Java, both min-heaps.",
    ],
  },
  heapSort: {
    howItWorks:
      "Heap sort has two phases. In the first one it turns the array into a max-heap, sinking the nodes from the last one with children up to the root. In the second one it swaps the top, which is the largest value, with the last element of the heap: that value is now in its place, the heap loses one element and the new top sinks. By repeating this, the sorted part grows from the end until it takes up the whole array.",
    keyConcepts: [
      "Two parts in one array: the heap on the left and what is already sorted on the right.",
      "Max-heap: to sort from smallest to largest, the largest is taken out and goes to the end.",
      "It is selection sort with a trick: instead of searching for the maximum in O(n), the heap always has it on top.",
      "Sift down: after each swap, the new top goes down a single path, O(log n).",
    ],
    complexityRows: [
      { label: "Best case", value: "O(n log n)" },
      { label: "Average case", value: "O(n log n)" },
      { label: "Worst case", value: "O(n log n)" },
      { label: "Space", value: "O(1)" },
      { label: "Stability", value: "Unstable" },
    ],
    whenToUse: [
      "When you need guaranteed O(n log n) with no extra memory.",
      "As a safety net for quicksort: introsort switches to it when the recursion gets too deep.",
      "When you only need the k largest: just stop after k extractions.",
      "In practice quicksort usually beats it, because it goes through memory in order and makes better use of the cache.",
    ],
  },
  graph: {
    howItWorks:
      "A graph is a set of nodes (vertices) joined by edges. Edges can be directed (one way) or undirected (both ways), and can carry a weight such as a distance or a cost. An adjacency list keeps, for every node, the list of its neighbors. An adjacency matrix is a V × V grid where the cell [u][v] says whether there is an edge from u to v, or its weight.",
    keyConcepts: [
      "Degree: how many edges touch a node. In a directed graph there is an in-degree and an out-degree.",
      "Undirected edges are stored twice, so the matrix is symmetric.",
      "Sparse graphs have few edges (E close to V): a list wastes nothing.",
      "Dense graphs have many edges (E close to V²): a matrix is compact and answers in O(1).",
      "With hash sets instead of lists, checking an edge becomes O(1) on average.",
    ],
    complexityRows: [
      { label: "Add node", value: "List O(1) · Matrix O(V)" },
      { label: "Remove node", value: "List O(V + E) · Matrix O(V²)" },
      { label: "Add edge", value: "List O(deg u) · Matrix O(1)" },
      { label: "Remove edge", value: "List O(deg u + deg v) · Matrix O(1)" },
      { label: "Has edge?", value: "List O(deg u) · Matrix O(1)" },
      { label: "Neighbors", value: "List O(deg u) · Matrix O(V)" },
      { label: "Space", value: "List O(V + E) · Matrix O(V²)" },
    ],
    whenToUse: [
      "Adjacency list: the default choice for BFS, DFS, Dijkstra and almost any real (sparse) graph.",
      "Adjacency matrix: small or dense graphs, or when you constantly ask whether two nodes are connected.",
      "Model social networks, maps, web links, dependencies or any set of relationships.",
    ],
  },
  bfs: {
    howItWorks:
      "Breadth-first search starts at one node and visits all its neighbors before going any deeper. A FIFO queue keeps the frontier: the start node is marked as discovered and enqueued, then the algorithm repeatedly dequeues a node and enqueues every neighbor it has not discovered yet. Nodes are therefore visited in order of their distance (in edges) from the start.",
    keyConcepts: [
      "Queue (FIFO): nodes are processed in the order they were discovered, layer by layer.",
      "Mark nodes when they are enqueued, not when they are dequeued, so no node enters the queue twice.",
      "The edges that discover new nodes form the BFS tree: it gives the fewest-edges path from the start to every node.",
      "On weighted graphs BFS does not find the cheapest path; use Dijkstra for that.",
      "Works on directed and undirected graphs: in a directed graph only outgoing edges are followed, so some nodes may be unreachable from the start.",
    ],
    complexityRows: [
      { label: "Time", value: "O(V + E)" },
      { label: "Space", value: "O(V)" },
      { label: "Shortest path", value: "Fewest edges (unweighted)" },
    ],
    whenToUse: [
      "Shortest paths in unweighted graphs: mazes, grids, social networks (degrees of separation).",
      "Level-order traversal of trees and checking whether a graph is connected or bipartite.",
      "Web crawlers and broadcasting, where closer nodes should be reached first.",
    ],
  },
  dfs: {
    howItWorks:
      "Depth-first search follows one path as far as it can before backtracking. The recursive version marks the current node as visited, then calls itself on the first unvisited neighbor; when a node has no unvisited neighbors left, the call returns and the search resumes from the previous node. The call stack always holds the current path from the start.",
    keyConcepts: [
      "Recursion (or an explicit stack, LIFO) decides the next node: always the most recently discovered one.",
      "Backtracking happens when a call returns: the search continues with the caller's next neighbor.",
      "The edges used to go deeper form the DFS tree; other edges lead to already visited nodes.",
      "DFS is the basis for cycle detection, topological sorting and strongly connected components.",
      "Works on directed and undirected graphs: in a directed graph only outgoing edges are followed, so some nodes may be unreachable from the start.",
    ],
    complexityRows: [
      { label: "Time", value: "O(V + E)" },
      { label: "Space", value: "O(V) recursion depth" },
      { label: "Order", value: "Deep first, then backtrack" },
    ],
    whenToUse: [
      "Exploring every option: puzzles, mazes, generating permutations and backtracking problems.",
      "Detecting cycles, finding connected components and checking reachability.",
      "Prefer an iterative version with an explicit stack on very deep graphs to avoid stack overflow.",
    ],
  },
  topologicalSort: {
    howItWorks:
      "A topological order lists the nodes of a directed acyclic graph (DAG) so that every edge u → v has u before v. Kahn's algorithm counts the in-degree of each node, puts every node with in-degree 0 in a queue, and repeatedly removes a node from the queue, appends it to the order and deletes its outgoing edges. Any node whose in-degree drops to 0 joins the queue.",
    keyConcepts: [
      "In-degree: how many edges point into a node, that is, how many prerequisites it still waits for.",
      "Only nodes with in-degree 0 can go next; there can be several valid topological orders.",
      "If some nodes never reach in-degree 0, the graph has a cycle and no topological order exists.",
      "A DFS-based variant also works: list nodes in reverse order of when their calls finish.",
    ],
    complexityRows: [
      { label: "Time", value: "O(V + E)" },
      { label: "Space", value: "O(V)" },
      { label: "Requires", value: "Directed acyclic graph (DAG)" },
    ],
    whenToUse: [
      "Scheduling tasks with dependencies: build systems, course prerequisites, job pipelines.",
      "Resolving package or module dependencies before installing or compiling them.",
      "Detecting cycles in dependency graphs.",
    ],
  },
  kruskal: {
    howItWorks:
      "Kruskal's algorithm builds a minimum spanning tree (MST): a set of edges that connects every node with the smallest possible total weight. It sorts all edges by weight and goes through them from lightest to heaviest, adding an edge only if its two ends are still in different components. A union-find structure answers that question and merges the components after each addition.",
    keyConcepts: [
      "Greedy choice: the lightest edge that does not create a cycle is always safe to add.",
      "Union-find: find(x) returns a component's representative, union(a, b) merges two components.",
      "An MST of V nodes has exactly V - 1 edges; the algorithm can stop as soon as it has them.",
      "Works well on sparse graphs and also builds a minimum spanning forest when the graph is disconnected.",
    ],
    complexityRows: [
      { label: "Time", value: "O(E log E)" },
      { label: "Space", value: "O(V + E)" },
      { label: "Strategy", value: "Greedy + union-find" },
    ],
    whenToUse: [
      "Designing the cheapest network that connects every point: cables, roads, pipelines.",
      "Clustering: removing the heaviest MST edges splits the nodes into groups.",
      "Sparse graphs where the edge list is already available.",
    ],
  },
  prim: {
    howItWorks:
      "Prim's algorithm also builds a minimum spanning tree, but it grows a single tree from a start node. A priority queue holds every edge that leaves the tree; the algorithm repeatedly takes the cheapest one, and if it reaches a node outside the tree, adds that node and edge and pushes the new node's edges. Edges whose two ends are already in the tree are discarded when popped.",
    keyConcepts: [
      "Cut property: the cheapest edge crossing from the tree to the rest of the graph always belongs to some MST.",
      "Priority queue (min-heap) ordered by edge weight.",
      "Lazy version: outdated edges stay in the heap and are simply skipped when popped.",
      "Produces the same total weight as Kruskal; the chosen edges may differ when weights tie.",
    ],
    complexityRows: [
      { label: "Time", value: "O(E log V)" },
      { label: "Space", value: "O(V + E)" },
      { label: "Strategy", value: "Greedy + priority queue" },
    ],
    whenToUse: [
      "Minimum spanning trees on dense graphs, especially with an adjacency list or matrix.",
      "When you want the tree to grow from a specific node.",
      "Network design problems, like Kruskal.",
    ],
  },
  dijkstra: {
    howItWorks:
      "Dijkstra's algorithm finds the shortest path from a start node to every other node when all edge weights are non-negative. It keeps a tentative distance for every node (0 for the start, ∞ for the rest) and a priority queue of nodes by distance. It repeatedly settles the closest node and relaxes its edges: if going through it gives a neighbor a shorter path, the neighbor's distance and predecessor are updated and it is queued again.",
    keyConcepts: [
      "Relaxation: if dist[u] + w < dist[v], update dist[v] and remember u as v's predecessor.",
      "Once a node is popped with its current distance, that distance is final.",
      "Lazy deletion: outdated queue entries are skipped instead of updated in place.",
      "Negative weights break the algorithm; use Bellman-Ford for those graphs.",
      "Works on directed and undirected graphs: in a directed graph only outgoing edges are followed, so some nodes may be unreachable from the start.",
    ],
    complexityRows: [
      { label: "Time", value: "O((V + E) log V)" },
      { label: "Space", value: "O(V + E)" },
      { label: "Requires", value: "Non-negative weights" },
    ],
    whenToUse: [
      "Route planning and navigation: the cheapest path in road or transit networks.",
      "Network routing protocols (for example OSPF) and latency-based paths.",
      "Any shortest-path problem with non-negative costs, from one source to many targets.",
    ],
  },
  stack: {
    howItWorks:
      "A stack is a linear LIFO (Last In, First Out) data structure. Elements are added and removed strictly from the top. Push inserts an element onto the top, pop removes the most recent element, and peek accesses the top element without mutating the stack.",
    keyConcepts: [
      "LIFO order: the most recently pushed element is removed first.",
      "Top pointer: push, pop, and peek all reference the top index in O(1) time.",
      "Bounded capacity: pushing onto a full stack triggers overflow.",
      "Underflow: pop or peek on an empty stack is invalid and must not mutate the structure.",
    ],
    complexityRows: [
      { label: "Push", value: "O(1)" },
      { label: "Pop", value: "O(1)" },
      { label: "Peek", value: "O(1)" },
      { label: "Clear", value: "O(n)" },
      { label: "Space", value: "O(n)" },
    ],
    whenToUse: [
      "Undo / redo mechanisms and browser history navigation.",
      "Function call stacks during recursion and expression parsing (e.g., postfix evaluation).",
      "Backtracking algorithms and Depth-First Search (DFS) graph traversal.",
    ],
  },
  activitySelection: {
    howItWorks:
      "There is one room and several activities, each with a start and an end, and as many as possible have to fit without overlapping. The solution is a greedy strategy: sort them by end time, walk them in that order and take each one that starts once the last one chosen is over. It works because the one that ends first leaves as much time as possible for the rest. With other rules that also look good, such as starting with the shortest, the result can be worse.",
    keyConcepts: [
      "Greedy strategy: each step takes what looks best and never goes back.",
      "The rule is everything: with the end time it is always right, and with the start time or the length it can fail.",
      "It can be proven: if an optimal solution does not have the one that ends first, its first activity can be swapped for it and it is still optimal.",
      "One example against a rule is enough to discard it. One example in favor does not prove it.",
      "An activity can start at the same time another one ends: they do not overlap.",
    ],
    complexityRows: [
      { label: "Sort by end time", value: "O(n log n)" },
      { label: "Walk and choose", value: "O(n)" },
      { label: "Total", value: "O(n log n)" },
      { label: "Space", value: "O(n)" },
      { label: "Try every combination", value: "O(2ⁿ)" },
    ],
    whenToUse: [
      "To share something only one can use at a time: a room, a machine, a court.",
      "When what matters is how many activities fit. If each one has a different value, it takes dynamic programming.",
      "As a model of a greedy strategy: Dijkstra, Prim and Kruskal also take the best at each step.",
    ],
  },
  fibonacci: {
    howItWorks:
      "Each Fibonacci number is the sum of the two before it. Written just like that, with recursion, the function calls itself twice and ends up working out the same thing many times: the tree of calls keeps growing. Dynamic programming fixes it by saving each result. It can be done with recursion and a memory (top-down) or without recursion, filling a table from the smallest cases (bottom-up). Either way, each value is worked out only once.",
    keyConcepts: [
      "Overlapping subproblems: F(5) needs F(3) twice. It is the sign that dynamic programming helps.",
      "Memoization: before working something out, check if it is saved, and save it when it is done.",
      "Bottom-up: a table is filled in an order in which whatever is needed is already there.",
      "Base cases: F(0) = 0 and F(1) = 1. Without them the recursion would never end.",
      "Time in exchange for memory: one number is saved for each F, and almost all the work is spared.",
    ],
    complexityRows: [
      { label: "Without a memory", value: "O(2ⁿ) time and O(n) stack" },
      { label: "With a memory", value: "O(n) time and O(n) space" },
      { label: "With a table", value: "O(n) time and O(n) space" },
      { label: "With a table, keeping only the last two", value: "O(n) time and O(1) space" },
    ],
    whenToUse: [
      "When a recursion is called several times with the same data.",
      "With a memory, if only some of the subproblems are needed or the recursion is already written.",
      "With a table, if all of them are needed: it uses no stack and it can keep only the last ones.",
      "Python has it built in: the functools.cache decorator saves the results of a function.",
    ],
  },
  coinChange: {
    howItWorks:
      "The goal is to pay an amount with as few coins as possible. The greedy strategy always takes the largest coin that fits: it is fast but, depending on the coins, it can use more than needed or get stuck. Dynamic programming works out the best for each amount, from 0 to the one asked for. For each amount it tries every coin and adds 1 to the best for the rest, which is already in the table. Then it goes all the way back to know which coins they are.",
    keyConcepts: [
      "Why greedy fails: to pay 6 with 1, 3 and 4 it takes 4 + 1 + 1, when 3 + 3 is better.",
      "Optimal substructure: if the best way to pay 6 ends with a 3, the rest is the best way to pay 3.",
      "The sum in each cell: best[t] is the minimum of best[t − coin] + 1 among the coins that fit.",
      "Infinity (∞) marks the amounts that cannot be paid.",
      "The way back: the coin that won is kept next to each cell, and that is how the solution is recovered.",
    ],
    complexityRows: [
      { label: "Greedy, with the coins sorted", value: "O(n + C)" },
      { label: "Dynamic programming", value: "O(n · C)" },
      { label: "Space", value: "O(C)" },
      { label: "n and C", value: "Kinds of coin and amount to pay" },
    ],
    whenToUse: [
      "Greedy, if the coins are known to allow it, such as euros or dollars.",
      "Dynamic programming, with any other set of coins, stamps or packs of a fixed size.",
      "To see when a greedy strategy is good enough: if an example makes it fail, all the options have to be compared.",
    ],
  },
  knapsack: {
    howItWorks:
      "There is a knapsack that holds a weight and several items, each with its weight and its value. The goal is the most value without going over, and each item goes in whole or not at all: hence the name 0/1. A table is filled in which each row adds an item and each column is a capacity. Each cell has only two options: leave the item out, and it is worth the same as the cell above, or pack it, and it is worth its value plus the best for the kilos that are left. The last cell is the answer.",
    keyConcepts: [
      "Two options per cell: without the item or with it. The larger one stays.",
      "Without it, the cell above is copied. With it, look at the row above, as many columns to the left as the item weighs.",
      "Always looking at the row above makes sure each item is used once at most.",
      "Choosing by value, or by value per kilo, is a greedy strategy, and here it can fail.",
      "The way back: if a cell is different from the one above, that item is in the solution.",
    ],
    complexityRows: [
      { label: "Fill the table", value: "O(n · W)" },
      { label: "Know which items they are", value: "O(n)" },
      { label: "Space", value: "O(n · W)" },
      { label: "Space if only the value matters", value: "O(W), with a single row" },
      { label: "Try every combination", value: "O(2ⁿ)" },
    ],
    whenToUse: [
      "To share a budget, some time or some room among things that cannot be split.",
      "If the weights are whole numbers and the capacity is not huge: the table has a column for each unit.",
      "If things can be split, like a liquid, a greedy strategy by value per kilo is enough.",
    ],
  },
  lcs: {
    howItWorks:
      "Given two texts, it looks for the longest series of letters that is in both in the same order, even if they are not next to each other. A table is filled with the letters of one in the rows and those of the other in the columns. If the two letters of a cell are the same, it is worth one more than the one on the diagonal. If they are different, it is worth the larger of the one above and the one on the left. Going back from the last cell recovers the subsequence, and also what each text is missing or has extra. It is the idea behind git diff.",
    keyConcepts: [
      "Subsequence: letters in the same order, even with others in between. In a substring they have to be next to each other.",
      "If they match: diagonal + 1.",
      "If they do not: the larger of leaving out a letter of the first one (above) and a letter of the second one (left).",
      "The way back: along the diagonal, the letter is common. Going up it is only in the first one, and going left, only in the second one.",
      "There may be several of the same length. The table gives one of them.",
    ],
    complexityRows: [
      { label: "Fill the table", value: "O(n · m)" },
      { label: "The way back", value: "O(n + m)" },
      { label: "Space", value: "O(n · m)" },
      { label: "Space if only the length matters", value: "O(min(n, m)), with two rows" },
      { label: "Try every subsequence", value: "O(2ⁿ · m)" },
    ],
    whenToUse: [
      "To compare two versions of a file, line by line, as diff and git do.",
      "To measure how similar two DNA strings or two texts are.",
      "As the base of similar problems, such as the edit distance that spell checkers use.",
    ],
  },
} as const;
