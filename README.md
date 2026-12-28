<p align="center">
  <a href="https://www.dsavision.dev/">
    <img src="docs/images/cover.png" alt="DSAVision. Learn algorithms by watching them run: a weighted graph, a bar chart being sorted and the Python code that is running." />
  </a>
</p>

<h1 align="center">DSAVision</h1>

<p align="center">
  Learn data structures and algorithms by watching them run.<br />
  A guided route of 31 interactive lessons, in English and Spanish.
</p>

<p align="center">
  <a href="https://www.dsavision.dev/"><strong>Open dsavision.dev →</strong></a>
</p>

---

Every lesson runs a real algorithm one step at a time. You see the structure change, read what happened and why, and follow the exact line of code that caused it. No account and nothing to install.

![Dijkstra's algorithm finding the shortest paths of a graph, with its priority queue, the explanation of each step and the running line of code](docs/images/dijkstra.gif)

## The route

Follow it in order, or jump straight to what you need.

| Module | Lessons |
| --- | --- |
| **01 Fundamentals** | [Big-O notation](https://www.dsavision.dev/big-o-notation), in eight short chapters with a quiz |
| **02 Linear structures** | [Array](https://www.dsavision.dev/array) · [Linked list](https://www.dsavision.dev/linked-list) (singly, doubly, circular) · [Stack](https://www.dsavision.dev/stack) · [Queue](https://www.dsavision.dev/queue) |
| **03 Searching** | [Sequential search](https://www.dsavision.dev/sequential-search) · [Binary search](https://www.dsavision.dev/binary-search) |
| **04 Sorting** | [Selection sort](https://www.dsavision.dev/selection-sort) · [Insertion sort](https://www.dsavision.dev/insertion-sort) · [Merge sort](https://www.dsavision.dev/merge-sort) · [Quick sort](https://www.dsavision.dev/quick-sort) |
| **05 Hash tables and sets** | [Hash table](https://www.dsavision.dev/hash-table) · [Open addressing](https://www.dsavision.dev/open-addressing) (linear probing and double hashing) · [Set](https://www.dsavision.dev/set) (duplicates, union, intersection, difference) |
| **06 Trees and heaps** | [Binary search tree](https://www.dsavision.dev/binary-search-tree) · [Tree traversals](https://www.dsavision.dev/tree-traversals) (inorder, preorder, postorder, level order) · [AVL tree](https://www.dsavision.dev/avl-tree) · [Heap](https://www.dsavision.dev/heap) (max and min) · [Heap sort](https://www.dsavision.dev/heap-sort) |
| **07 Graphs** | [Graph](https://www.dsavision.dev/graph) (adjacency list and matrix) · [BFS](https://www.dsavision.dev/bfs) · [DFS](https://www.dsavision.dev/dfs) · [Topological sort](https://www.dsavision.dev/topological-sort) · [Kruskal](https://www.dsavision.dev/kruskal) · [Prim](https://www.dsavision.dev/prim) · [Dijkstra](https://www.dsavision.dev/dijkstra) |
| **08 Greedy and dynamic programming** | [Activity selection](https://www.dsavision.dev/activity-selection) · [Fibonacci with memoization](https://www.dsavision.dev/fibonacci) (recursion, memory, table) · [Coin change](https://www.dsavision.dev/coin-change) (greedy and dynamic programming) · [0/1 knapsack](https://www.dsavision.dev/knapsack) · [Longest common subsequence](https://www.dsavision.dev/longest-common-subsequence) |

There is also a [complexity cheat sheet](https://www.dsavision.dev/big-o-cheat-sheet) that compares everything on one page.

## What you can do

- **Go at your own pace.** Play, pause, change the speed, or move one step forward and back.
- **Use your own data.** Type your own values, generate random ones, or edit the graph.
- **Read the code as it runs.** The active line is highlighted in Python, JavaScript, Java, C and pseudocode.
- **See recursion as a tree.** Merge sort, quick sort and Fibonacci unfold on a canvas you can pan, zoom and open full screen.
- **Pick up where you left off.** Your last lesson and its data are saved in your browser.
- **Study anywhere.** Light and dark themes, and a layout made for phones as well as desktops.

| Recursion tree of merge sort | Growth curves in the Big-O lesson |
| --- | --- |
| ![Merge sort splitting an array into a tree of subarrays, dark theme](docs/images/merge-sort-dark.png) | ![Curves of the usual complexity families, from O(1) to O(2ⁿ), light theme](docs/images/big-o-curves.png) |

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| <kbd>←</kbd> <kbd>→</kbd> | Previous or next step |
| <kbd>Space</kbd> | Play or pause |
| <kbd>⌘</kbd> <kbd>K</kbd>, <kbd>Ctrl</kbd> <kbd>K</kbd> or <kbd>/</kbd> | Search lessons, also by complexity (`O(n log n)`) |

## How it works

The algorithms are separate from the interface. Each one is a plain function that receives the data and returns the full list of steps, and the interface only draws the step you are on. That is why going back is as easy as going forward.

1. **Steps.** `src/algorithms/` builds every step: the state of the structure, its explanation and the key of the instruction that runs.
2. **Code.** `src/data/` holds each snippet in five languages. Lines are tagged with those same keys, so the right line lights up in every language.
3. **Stage.** `src/components/` draws the current step as bars, cells, linked nodes, buckets, a timeline, a table, a tree, a graph or a recursion tree.
4. **Text.** `src/i18n/` keeps all the copy in English and Spanish, step explanations included.

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and react-i18next. The visualizers are plain SVG and HTML, with no charting or animation library.

## Tests

Since every algorithm is a function that takes data and returns steps, the tests need no browser. They run each lesson many times with random data and check three things:

- **The result is right.** Sorts are compared with JavaScript's own sort, hash tables with a `Map`, sets with a `Set`, and what the greedy and dynamic programming lessons find with every possible answer. AVL trees have to stay balanced and spanning trees have to be minimal.
- **Every step lights a line of code** in Python, JavaScript, Java, C and pseudocode.
- **Every text exists** in English and Spanish, with all its gaps filled in.

The random data comes from a fixed seed, so a failure can always be repeated.

```bash
pnpm install
pnpm test
VITE_TEST_SEED=2 pnpm test   # the same checks with other data
```

## Author

Made by **Aarón Méndez**: [portfolio](https://aaronmendez.es) · [GitHub](https://github.com/aarxnmendez) · [LinkedIn](https://www.linkedin.com/in/aaronmendezz)

The project is in continuous development and inspired by the book *Grokking Algorithms*. If you find a mistake or miss a lesson, [open an issue](https://github.com/aarxnmendez/dsa-vision/issues).
