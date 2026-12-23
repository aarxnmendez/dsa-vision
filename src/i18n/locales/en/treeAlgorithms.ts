/** Narration of the lessons about trees and heaps. */
export const treeAlgorithms = {
  searchTree: {
    compare: {
      left: {
        title: "{{value}} < {{node}}: go left",
        detail: "{{node}} has no right child: nothing to rule out.",
        detailDiscards: "Everything to the right of {{node}} is larger: rule it out.",
        explanation:
          "Only values smaller than {{node}} live to its left. {{value}} is smaller, so its place is on that side.",
      },
      right: {
        title: "{{value}} > {{node}}: go right",
        detail: "{{node}} has no left child: nothing to rule out.",
        detailDiscards: "Everything to the left of {{node}} is smaller: rule it out.",
        explanation:
          "Only values larger than {{node}} live to its right. {{value}} is larger, so its place is on that side.",
      },
    },
    notFound: {
      title: "{{value}} is not in the tree",
      detail: {
        search: "The path ends in a gap, right where {{value}} would be.",
        delete: "There is nothing to delete: the tree stays as it was.",
      },
      explanation:
        "If {{value}} were in the tree, it would be on this path and nowhere else. Reaching a gap is enough, without looking at the other nodes.",
    },
    search: {
      intro: {
        title: "Search for {{value}}",
        detail: "Start at the root, {{root}}.",
        explanation:
          "Each comparison picks one side and rules out the other, like binary search. It goes down at most as many times as the tree has levels: O(h), where h is the height.",
      },
      found: {
        title: "{{value}} found",
        detail_one: "With {{count}} comparison in a tree of {{total}} nodes.",
        detail_other: "With {{count}} comparisons in a tree of {{total}} nodes.",
        explanation:
          "Each comparison goes down one level, so it never takes more than the height of the tree: O(log n) if it is balanced, O(n) if it has turned into a list.",
      },
    },
    insert: {
      intro: {
        title: "Insert {{value}}",
        detail: "First find the gap for {{value}}.",
        explanation:
          "Inserting means searching for the value until a gap shows up. That gap is the only place where it fits without breaking the order of the tree.",
      },
      create: {
        title: "Gap found",
        detail: {
          left: "{{parent}} has no left child: {{value}} goes there.",
          right: "{{parent}} has no right child: {{value}} goes there.",
          root: "The tree is empty: {{value}} becomes the root.",
        },
        explanation:
          "The call has reached an empty node, so it creates the node and returns it. A new value always goes in as a leaf: no other node has to move.",
      },
      done: {
        title: "{{value}} inserted",
        detail: {
          left: "{{value}} is now the left child of {{parent}}.",
          right: "{{value}} is now the right child of {{parent}}.",
          root: "{{value}} is now the root of the tree.",
        },
        explanation:
          "Linking the node is O(1). The cost is in going down to its gap, which depends on the height of the tree: O(h).",
      },
      duplicate: {
        title: "{{value}} is already in the tree",
        detail: "It is not inserted again: the tree does not change.",
        explanation:
          "This tree stores each value only once. To allow repeated values, each node usually keeps a counter.",
      },
    },
    delete: {
      intro: {
        title: "Delete {{value}}",
        detail: "First search for {{value}}.",
        explanation:
          "Once it is found, what to do depends on how many children it has: none, one or two.",
      },
      found: {
        title: "{{value}} found",
        leaf: {
          detail: "It has no children: just take it out.",
          explanation:
            "A leaf does not hold any other node. It is enough to empty the link that led to it.",
        },
        oneChild: {
          detail: "It has a single child, {{child}}, which will take its place.",
          explanation:
            "Everything below that child was already on the correct side, so it can move up with its whole subtree without breaking the order.",
        },
        twoChildren: {
          detail: "It has two children: it needs a replacement.",
          explanation:
            "Taking the node out would leave two loose subtrees. The successor takes its place instead: the value that comes right after it, which is the smallest of its right subtree.",
        },
      },
      successor: {
        walk: {
          title: "{{node}} has a left child",
          detail: "There is something smaller than {{node}}: keep going left.",
          explanation:
            "We want the smallest value to the right of {{value}}. The smallest value of a subtree is always at the end of the path to the left.",
        },
        found: {
          title: "The successor is {{successor}}",
          detail: "It has no left child: it is the smallest on the right.",
          explanation:
            "{{successor}} comes right after {{value}} in order: it is larger than everything on the left and smaller than the rest of the right side. That is why it can take its place.",
        },
      },
      copy: {
        title: "Copy {{successor}} over {{value}}",
        detail: "The node does not move: only its value changes.",
        explanation:
          "{{value}} is gone, but now {{successor}} appears twice. The node it was copied from still has to go.",
      },
      removeSuccessor: {
        title: "Take out the repeated {{successor}}",
        leaf: "It is a leaf: just take it out.",
        oneChild: "Its right child, {{child}}, will take its place.",
        explanation:
          "The successor never has a left child, so taking it out is always one of the two easy cases.",
      },
      done: {
        title: "{{value}} deleted",
        leaf: "The rest of the tree does not change.",
        lastNode: "It was the only node: the tree is now empty.",
        oneChild: "{{child}} takes the place of {{value}}.",
        twoChildren: "{{successor}} takes the place of {{value}}.",
        explanation:
          "All the work is going down a single path, so deleting costs the height of the tree: O(h).",
      },
    },
    min: {
      intro: {
        title: "Find the minimum",
        detail: "Always go left, starting at the root.",
        explanation:
          "Smaller values are always to the left, so there is not even a need to compare.",
      },
      walk: {
        title: "{{node}} has a left child",
        detail: "There is something smaller to its left: keep going down.",
        explanation:
          "While there is a left child, the current node cannot be the minimum. Everything to its right is larger, so it is ruled out.",
      },
      found: {
        title: "The minimum is {{node}}",
        detail: "{{node}} has no left child: nothing is smaller.",
        explanation:
          "Only the left edge of the tree was walked, so it costs its height: O(h).",
      },
    },
    max: {
      intro: {
        title: "Find the maximum",
        detail: "Always go right, starting at the root.",
        explanation:
          "Larger values are always to the right, so there is not even a need to compare.",
      },
      walk: {
        title: "{{node}} has a right child",
        detail: "There is something larger to its right: keep going down.",
        explanation:
          "While there is a right child, the current node cannot be the maximum. Everything to its left is smaller, so it is ruled out.",
      },
      found: {
        title: "The maximum is {{node}}",
        detail: "{{node}} has no right child: nothing is larger.",
        explanation:
          "Only the right edge of the tree was walked, so it costs its height: O(h).",
      },
    },
  },
  traversals: {
    inorder: {
      name: "Inorder traversal",
      rule: "First the left side, then the node, and last the right side.",
      intro:
        "The function calls itself with each child. The only thing that sets inorder, preorder and postorder apart is when the node is visited.",
      call: "Everything to its left goes first. {{node}} waits on the stack until that ends.",
      callReady: "{{node}} has no left child, so nothing goes before it: it is its turn.",
      visit:
        "Everything to the left of {{node}} has been visited, and it is all smaller. That is why values come out from smallest to largest.",
      done: "In a search tree, inorder gives the values in sorted order. Each node is visited once: O(n) time.",
    },
    preorder: {
      name: "Preorder traversal",
      rule: "First the node, then the left side, and last the right side.",
      intro:
        "The function calls itself with each child. The only thing that sets inorder, preorder and postorder apart is when the node is visited.",
      call: "In preorder, each node is visited as soon as its call starts, before any of its children.",
      visit:
        "{{node}} comes out before everything below it. Now the call goes down to the left and, once that ends, to the right.",
      done: "Parents always come out before their children. Inserting the values in this order into an empty tree gives the same tree.",
    },
    postorder: {
      name: "Postorder traversal",
      rule: "First the left side, then the right side, and last the node.",
      intro:
        "The function calls itself with each child. The only thing that sets inorder, preorder and postorder apart is when the node is visited.",
      call: "Everything below it goes first. {{node}} waits on the stack until its children end.",
      callReady: "{{node}} is a leaf: it has no children to go first, so it is its turn.",
      visit:
        "Everything below {{node}} has been visited. That is why this order is used to free a tree or to work out heights.",
      done: "Children always come out before their parent, and the root is last. Each node is visited once: O(n) time.",
    },
    level: {
      name: "Level-order traversal",
      enqueueRoot: "The root, {{root}}, joins the queue.",
      intro:
        "A queue gives nodes back in the order they joined. Since children always go to the back, each level ends before the next one starts.",
      dequeue: "It leaves the front of the queue. It is on level {{level}}.",
      visit:
        "{{node}} was the node that had been waiting the longest. Now its children line up behind the rest of this level.",
      enqueue: {
        title: "{{child}} joins the queue",
        left: "It is the left child of {{node}}.",
        right: "It is the right child of {{node}}.",
        explanation:
          "{{child}} goes to the back. Its turn comes once every node that was already waiting has been visited.",
      },
      done: "The queue is empty and every node has been visited from top to bottom. It is breadth-first search (BFS) on a tree: O(n) time.",
    },
    call: {
      title: "Enter {{node}}",
      detail: {
        root: "First call, with the root of the tree.",
        left: "Call with the left child of {{parent}}.",
        right: "Call with the right child of {{parent}}.",
      },
    },
    visit: {
      title: "Visit {{node}}",
      detail: "It is number {{position}} in the order.",
    },
    return: {
      title: "{{node}} finished",
      detail: {
        parent: "Back to the call of {{parent}}.",
        root: "The first call ends.",
      },
      explanation:
        "The call of {{node}} leaves the stack. The stack only holds the nodes on the path to the root, so it takes the height of the tree at most: O(h).",
    },
    done: {
      title: "Traversal complete",
    },
  },
  avl: {
    balanced: {
      title: "Balance of {{node}}: {{balance}}",
      detail: "Left height {{left}}, right height {{right}}: it is fine.",
      explanation:
        "On the way back up, the balance of each node is worked out again: the height of its left side minus the height of its right side. With −1, 0 or +1 there is nothing to do.",
    },
    unbalanced: {
      title: "{{node}} is out of balance: {{balance}}",
      detail: "Left height {{left}}, right height {{right}}: they differ by 2.",
      left: {
        outer:
          "The left side of {{node}} is heavier, and {{child}} does not lean inwards. This is the left-left case: one rotation to the right is enough.",
        inner:
          "The left side of {{node}} is heavier, but {{child}} leans to the right. This is the left-right case: it takes two rotations.",
      },
      right: {
        outer:
          "The right side of {{node}} is heavier, and {{child}} does not lean inwards. This is the right-right case: one rotation to the left is enough.",
        inner:
          "The right side of {{node}} is heavier, but {{child}} leans to the left. This is the right-left case: it takes two rotations.",
      },
    },
    rotate: {
      left: {
        title: "Rotate {{node}} to the left",
        detail: "{{child}} goes up and {{node}} goes down to its left.",
      },
      right: {
        title: "Rotate {{node}} to the right",
        detail: "{{child}} goes up and {{node}} goes down to its right.",
      },
      first:
        "This first rotation moves the weight outwards. The node above is now in the easy case, and the second rotation fixes it.",
      explanation:
        "From left to right, the values keep the same order: all that changes is who hangs from whom. It only touches a few links, so rotating is O(1).",
      middle:
        "The subtree of {{middle}} was between the two, so it now hangs from {{node}}. The order of the values does not change, and rotating only touches a few links: O(1).",
    },
    done: {
      title: "Tree balanced",
      detail_zero: "No rotation was needed.",
      detail_one: "{{count}} rotation was enough.",
      detail_other: "It took {{count}} rotations.",
      insert:
        "Inserting leaves one node to fix at most, with one or two rotations. The rest is going down and back up the same path: O(log n).",
      delete:
        "Deleting sometimes takes rotations on several levels of the path. Since the tree is never tall, it is still O(log n).",
    },
  },
  heap: {
    top: {
      title: "The top is {{top}}",
      detail: {
        max: "The largest value is always at index 0.",
        min: "The smallest value is always at index 0.",
      },
      explanation: {
        max: "In a max-heap no child is larger than its parent, so the largest value of all can only be at the root. Reading it is O(1).",
        min: "In a min-heap no child is smaller than its parent, so the smallest value of all can only be at the root. Reading it is O(1).",
      },
    },
    peek: {
      detail: "It is read without removing it: the heap stays the same.",
    },
    insert: {
      append: {
        title: "{{value}} goes in at the end",
        detail: "It takes index {{index}}, the first free one.",
        explanation:
          "A heap is a complete tree: it fills up level by level, from left to right and with no gaps. That is why it fits in an array, and adding at the end is O(1).",
      },
      parent: "The parent of index {{child}} is at index {{index}}.",
      rises: {
        title: "{{value}} {{relation}} {{parent}}: it has to go up",
        explanation: {
          max: "The parent of index i is at (i − 1) / 2, rounded down. In a max-heap, a child cannot be larger than its parent.",
          min: "The parent of index i is at (i − 1) / 2, rounded down. In a min-heap, a child cannot be smaller than its parent.",
        },
      },
      stays: {
        title: "{{value}} {{relation}} {{parent}}: it stops here",
        explanation: {
          max: "Everything above {{parent}} is equal to it or larger, so there is no need to look at it.",
          min: "Everything above {{parent}} is equal to it or smaller, so there is no need to look at it.",
        },
      },
      swap: {
        title: "{{value}} and {{parent}} swap places",
        detail: "{{value}} goes up to index {{index}}.",
        explanation:
          "This level is now right, but {{value}} has a different parent: it has to be compared again.",
        top: "{{value}} has reached index 0, which has no parent: it cannot go any higher.",
      },
      done: {
        title: "{{value}} inserted",
        top: "It is the new top of the heap.",
        still: "It stays where it went in.",
        climbed_one: "It went up {{count}} level.",
        climbed_other: "It went up {{count}} levels.",
        explanation:
          "Only the path to the root is checked, with one comparison per level. A complete tree has about log₂ n levels, so inserting is O(log n).",
      },
    },
    child: {
      title: {
        max: "The larger child of {{value}} is {{child}}",
        min: "The smaller child of {{value}} is {{child}}",
      },
      detail: "Children: {{left}} (index {{leftIndex}}) and {{right}} (index {{rightIndex}}).",
      explanation: {
        max: "The children of index i are at 2i + 1 and 2i + 2. If one has to go up, it is the larger one, because it will end up above the other.",
        min: "The children of index i are at 2i + 1 and 2i + 2. If one has to go up, it is the smaller one, because it will end up above the other.",
      },
      only: {
        title: "{{value}} has only one child, {{child}}",
        detail: "It is at index {{leftIndex}}.",
        explanation:
          "The children of index i are at 2i + 1 and 2i + 2, but here the second one falls outside the heap.",
      },
    },
    swap: {
      title: "{{child}} {{relation}} {{value}}: they swap places",
      detail: "{{child}} goes up to index {{from}} and {{value}} goes down to {{to}}.",
      explanation:
        "The upper place is now right. What is left is whether {{value}} has to keep going down from its new place.",
      leaf: "At index {{index}}, {{value}} has no children left: it cannot go any lower.",
    },
    stop: {
      title: "{{value}} {{relation}} {{child}}: it stops here",
      detail: "{{value}} stays at index {{index}}.",
      explanation: {
        max: "If it is not smaller than its larger child, it is not smaller than the other one either. And everything below already followed the rule.",
        min: "If it is not larger than its smaller child, it is not larger than the other one either. And everything below already followed the rule.",
      },
    },
    extract: {
      moveLast: {
        title: "{{value}} moves to the top",
        detail: "It was the last one, at index {{index}}.",
        explanation:
          "Taking the last element out of an array is O(1), and it leaves no gaps in the tree. Now {{value}} has to sink to its place.",
      },
      done: {
        title: "{{top}} extracted",
        newTop: "The new top is {{value}}.",
        empty: "It was the only value: the heap is now empty.",
        explanation:
          "Going down one level takes two comparisons at most, and a complete tree has about log₂ n levels: extracting the top is O(log n).",
      },
    },
    build: {
      start: {
        title: "An unsorted array",
        detail_one: "{{count}} value, seen as a tree.",
        detail_other: "{{count}} values, seen as a tree.",
        explanation:
          "Index 0 is the root, and the children of index i are at 2i + 1 and 2i + 2. The tree is not stored anywhere else: it is another way to look at the array.",
      },
      loop: {
        title: "Index {{index}}: sink {{value}}",
        first: "It is the last node that has children.",
        next: "The subtrees of its children are already heaps.",
        explanation:
          "It goes backwards from the last node with children. Leaves are already heaps of a single value, so on reaching each node, that node is the only one left to place.",
      },
      done: {
        title: "Heap built",
        detail: {
          max: "{{top}} is the largest and it is at the top.",
          min: "{{top}} is the smallest and it is at the top.",
        },
        explanation:
          "Half of the nodes are leaves, which do not move, and almost all the others go down very little. It adds up to O(n), less than inserting the values one by one.",
      },
    },
  },
  heapSort: {
    start: {
      title: "An unsorted array",
      detail: "First it is turned into a max-heap.",
      explanation:
        "A max-heap always has the largest value on top. If you take the top out again and again, the values come out from largest to smallest.",
    },
    top: {
      title: "{{top}} is the largest one left",
      detail: "It belongs at index {{end}}, the last one of the heap.",
      built:
        "The array is now a max-heap: no child is larger than its parent. From here on, the top is taken out again and again, and each one goes to the end.",
      explanation:
        "Everything left in the heap is smaller than or equal to {{top}}, and everything already sorted is larger or equal. That is why this is its final place.",
    },
    place: {
      title: "{{top}} ends up at index {{end}}",
      detail: "{{last}} moves to the top and the heap loses one place.",
      last: "And {{last}}, the only one left, is already in its own.",
      explanation:
        "The place the heap gives up is just the one the sorted value needs, so there is no need for another array. Now {{last}} has to sink.",
      lastExplanation:
        "A heap with a single value is already sorted: {{last}} is the smallest of all.",
    },
    done: {
      title: "Array sorted",
      detail: "The heap is empty and every value is in its place.",
      explanation:
        "Building the heap is O(n). Then the top is taken out n − 1 times, and putting each new one in place costs O(log n): O(n log n) in total, whatever the initial order.",
    },
  },
} as const;
