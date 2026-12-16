export const algorithms = {
  binarySearch: {
    notFound: {
      statusTitle: "{{target}} is not in the array",
      statusDetail: "Every element was ruled out.",
      stepExplanation:
        "low has passed high: there is nothing left to check, so the search returns -1.",
    },
    initial: {
      statusTitle: "Set up the search range",
      statusDetail: "low = {{low}}, high = {{high}}",
      stepExplanation:
        "low starts at the first index and high at the last one: the target can be anywhere.",
    },
    calculateMid: {
      statusTitle: "Calculate the middle (mid)",
      statusDetail: "mid = ({{low}} + {{high}}) // 2 = {{mid}}",
      stepExplanation: "The middle index splits what is left to search in two.",
      stepFormula: "mid = ({{low}} + {{high}}) // 2 = {{mid}}",
    },
    compare: {
      statusTitle: "{{arrayValue}} == {{target}}?",
      statusDetail: {
        equal: "Yes! {{arrayValue}} equals {{target}}.",
        less: "No. {{arrayValue}} is less than {{target}}.",
        greater: "No. {{arrayValue}} is greater than {{target}}.",
      },
      stepExplanation: "The middle element decides which half to keep.",
    },
    found: {
      statusTitle: "Found {{target}}",
      statusDetail: "{{target}} is at index {{mid}}.",
      stepExplanation: "The middle element is the target, so the search ends.",
      stepFormula: "return {{mid}}",
    },
    moveLowPointer: {
      statusTitle: "Move low",
      statusDetail:
        "The left half is discarded. Still to search: indices {{low}} to {{high}}.",
      pointerMovement: "low goes from {{previousLow}} to {{low}}.",
      stepExplanation:
        "The middle value is less than the target. Since the array is sorted, the target can only be to its right.",
    },
    moveHighPointer: {
      statusTitle: "Move high",
      statusDetail:
        "The right half is discarded. Still to search: indices {{low}} to {{high}}.",
      pointerMovement: "high goes from {{previousHigh}} to {{high}}.",
      stepExplanation:
        "The middle value is greater than the target. Since the array is sorted, the target can only be to its left.",
    },
  },
  sequentialSearch: {
    intro: {
      statusTitle: "Search for {{target}}",
      statusDetail: "Go through the {{length}} elements from left to right.",
      stepExplanation:
        "Linear search checks each position in order until it finds the target or reaches the end.",
    },
    compare: {
      statusTitle: "Compare arr[{{index}}] with {{target}}",
      statusDetail: {
        match: "{{arrayValue}} equals {{target}}.",
        noMatch: "{{arrayValue}} is not equal to {{target}}.",
      },
      stepExplanation:
        "Linear search does not need sorted data: it checks the elements one by one.",
    },
    found: {
      statusTitle: "Found {{target}} at index {{index}}",
      statusDetail: "arr[{{index}}] = {{arrayValue}} matches the target.",
      stepExplanation:
        "The first match is enough: the rest of the array is not checked.",
    },
    complete: {
      statusTitle: "Search complete",
      statusDetail: "The function returns {{index}}, the index of {{target}}.",
      stepExplanation:
        "In the worst case the target is at the end and all n elements are checked: O(n).",
    },
    notFound: {
      statusTitle: "{{target}} is not in the array",
      statusDetail: "Every element was checked.",
      stepExplanation: "None of them equals {{target}}, so the search returns -1.",
    },
  },
  selectionSort: {
    complete: {
      statusTitle: "Sorting complete",
      statusDetail: "The array is sorted from smallest to largest.",
      stepExplanation: "Only the largest value is left, and it is already in its place.",
    },
    init: {
      statusTitle: "Ready to sort",
      statusDetail: "Unsorted array of {{n}} elements.",
      stepExplanation: "No element is in its final position yet.",
    },
    startPass: {
      statusTitle: "Pass {{pass}} begins",
      statusDetail: "Initial minimum: {{value}} at index {{index}}.",
      stepExplanation:
        "Look for the minimum from index {{index}} to the end. For now it is {{value}}.",
    },
    comparing: {
      statusTitle: "Compare {{current}} and {{minimum}}",
      statusDetail: {
        less:
          "{{current}} < {{minimum}}. There is a smaller value at index {{comparingIdx}}.",
        greater:
          "{{current}} > {{minimum}}. The current minimum is still {{minimum}}, at index {{minIdx}}.",
        equal:
          "{{current}} == {{minimum}}. The current minimum is still {{minimum}}, at index {{minIdx}}.",
      },
      stepExplanation: {
        less:
          "The value at index {{j}} is less than the current minimum, so it becomes the new minimum.",
        notLess:
          "The value at index {{j}} is not less than the current minimum, so nothing changes.",
      },
    },
    newMinimum: {
      statusTitle: "New minimum",
      statusDetail:
        "{{current}} < {{previousMinimum}}. The minimum is now {{current}}, at index {{j}}.",
      stepExplanation:
        "Only index {{j}} is saved: the swap happens at the end of the pass.",
    },
    placingMinimum: {
      statusTitle: "Place the minimum",
      statusDetail:
        "Swap {{minimumValue}} with {{valueAtOuterIndex}} to settle position {{i}}.",
      stepExplanation:
        "Indices {{i}} and {{minIdx}} are swapped. It is the only swap of the pass.",
    },
    passComplete: {
      statusTitle: "Pass {{pass}} complete",
      statusDetail: {
        swap:
          "{{sortedValue}} is settled at index {{i}}. Indices 0..{{i}} are sorted.",
        noSwap:
          "{{sortedValue}} was already at index {{i}}. Indices 0..{{i}} are sorted.",
      },
      stepExplanation: {
        swap_one:
          "Swap complete. Index 0 now holds the smallest value of the array.",
        swap_other:
          "Swap complete. Indices 0 to {{i}} now hold the {{count}} smallest values, in order.",
        noSwap: "The minimum was already in its place, so no swap is needed.",
      },
    },
  },
  insertionSort: {
    complete: {
      statusTitle: "Sorting complete",
      statusDetail: "The array is sorted from smallest to largest.",
      stepExplanation: "The last key is in its place and there is nothing left to insert.",
    },
    init: {
      statusTitle: "Ready to sort",
      statusDetail:
        "Array of {{n}} elements. The sorted part starts as index 0 alone.",
      stepExplanation:
        "A single element is already sorted. Everything from index 1 on is still to sort.",
    },
    selectKey: {
      statusTitle: "Pick key {{key}}",
      statusDetail:
        "Key {{key}} at index {{i}}. Sorted part: indices 0..{{lastSorted}}.",
      stepExplanation:
        "The key is the next element to insert into the sorted part on the left.",
    },
    comparing: {
      statusTitle: "Compare {{compareValue}} with key {{key}}",
      statusDetail: {
        shift:
          "{{compareValue}} > {{key}} at index {{j}}. {{compareValue}} will move one position to the right.",
        stop:
          "{{compareValue}} <= {{key}} at index {{j}}. The key goes at index {{insertIndex}}.",
      },
      stepExplanation: {
        shift:
          "It is greater than the key, so it must end up to its right: it moves to index {{jPlusOne}}.",
        stop:
          "It is not greater than the key. The rest is already sorted, so there is no need to keep comparing.",
      },
    },
    extractKey: {
      statusTitle: "Take out key {{key}}",
      statusDetail: "It is kept aside and leaves a gap at index {{i}}.",
      stepExplanation:
        "That gap lets the larger values shift to the right without losing the key.",
    },
    shifting: {
      statusTitle: "Shift {{compareValue}} to the right",
      statusDetail:
        "Copied from index {{j}} to {{jPlusOne}}: arr[{{jPlusOne}}] = arr[{{j}}].",
      stepExplanation:
        "The gap moves to index {{j}}, closer to where the key belongs.",
    },
    inserting: {
      statusTitle: "Insert key {{key}} at index {{targetIndex}}",
      statusDetail: "The key fills the gap: arr[{{targetIndex}}] = {{key}}.",
      stepExplanation: "The sorted part grows by one element.",
    },
    insertingInPlace: {
      statusTitle: "Key {{key}} stays at index {{i}}",
      statusDetail:
        "No value to its left is greater, so it goes back to its place.",
      stepExplanation:
        "Nothing was shifted. The sorted part grows by one element.",
    },
    passComplete: {
      statusTitle: "Pass {{i}} complete",
      statusDetail: "Indices 0..{{i}} are sorted.",
      stepExplanation: {
        next: "The next pass takes the element at index {{nextIndex}} as its key.",
        last: "It was the last element to insert.",
      },
    },
  },
  mergeSort: {
    ready: {
      statusTitle: "Ready to divide",
      statusDetail:
        "{{n}} values at the root of the tree. First divide, then merge.",
      stepExplanation:
        "The array is split in half again and again, down to pieces of one element.",
    },
    divide: {
      statusTitle: "Divide the subarray",
      statusDetail:
        "Split at index {{mid}} into {{leftRange}} and {{rightRange}}.",
      stepExplanation:
        "Each half of [{{low}}..{{high}}] becomes a child node of the tree.",
    },
    baseCase: {
      statusTitle: "Base case",
      statusDetail: "A single element at index {{low}} is already sorted.",
      stepExplanation: "A subarray of one element cannot be divided any further.",
    },
    mergeStart: {
      statusTitle: "Start merging",
      statusDetail: "Join the two sorted halves into range [{{low}}..{{high}}].",
      stepExplanation:
        "Both halves are already sorted, so comparing the first remaining value of each one is enough.",
    },
    mergeCompare: {
      statusTitle: "Compare {{leftValue}} and {{rightValue}}",
      statusDetail: "They are the first values of each half not copied yet.",
      stepExplanation:
        "The smaller one is copied next. If they are equal, the left one goes first.",
    },
    mergeCopy: {
      statusTitle: "Copy {{value}}",
      statusDetail: "{{value}} goes to position {{position}} of the merged range.",
      stepExplanation: "The copied value shows in green in the parent node.",
    },
    mergeComplete: {
      statusTitle: "Merge complete",
      statusDetail: "Range [{{low}}..{{high}}] is fully sorted.",
      stepExplanation: "The parent node now has its part in order.",
    },
    complete: {
      statusTitle: "Sorting complete",
      statusDetail: "The array is sorted from smallest to largest.",
      stepExplanation: "There are no levels left to merge: the root holds the sorted array.",
    },
  },
  quickSort: {
    complete: {
      statusTitle: "Sorting complete",
      statusDetail: "The array is sorted from smallest to largest.",
      stepExplanation: "Every pivot ended in its final position, so there is nothing to combine.",
    },
    singleElement: {
      statusTitle: "Sorting complete",
      statusDetail: "An array of one element is already sorted.",
      stepExplanation: "Base case: arrays with one element are already sorted.",
    },
    init: {
      statusTitle: "Ready to sort",
      statusDetail:
        "Array of {{count}} elements. Each partition puts a pivot in its place and leaves two smaller sides to sort.",
      first:
        "The pivot will always be the first element. On sorted data, the recursion goes many levels deep.",
      last:
        "The pivot will always be the last element. On sorted data, the partitions are very uneven.",
      middle:
        "The pivot will always be the middle element. On sorted data, the partitions are balanced.",
      random: "Each partition picks a random pivot within its subarray.",
    },
    pivot: {
      first: {
        statusTitle: "Pivot: first element",
        statusDetail:
          "Subarray {{range}}. At index {{pivotPick}} (first element) the pivot is {{pivotValue}}.",
        stepExplanation:
          "A first-element pivot always uses index {{low}}. On sorted data one side is always empty: the recursion goes O(n) levels deep and the time reaches O(n²).",
      },
      last: {
        statusTitle: "Pivot: last element",
        statusDetail:
          "Subarray {{range}}. At index {{pivotPick}} (last element) the pivot is {{pivotValue}}.",
        stepExplanation:
          "A last-element pivot always uses index {{high}}. On data sorted forward or backward, one side is always empty and the time reaches O(n²).",
      },
      middle: {
        statusTitle: "Pivot: middle element",
        statusDetail:
          "Subarray {{range}}. At middle index {{pivotPick}} the pivot is {{pivotValue}}.",
        stepExplanation:
          "On sorted data, the middle element splits {{range}} in half, and the recursion stays at about O(log n) levels.",
      },
      random: {
        statusTitle: "Random pivot",
        statusDetail:
          "Subarray {{range}}. At random index {{pivotPick}} the pivot is {{pivotValue}}.",
        stepExplanation:
          "Picking at random within {{range}} makes it very unlikely that every split is uneven: the expected time is O(n log n).",
      },
    },
    movePivotToEnd: {
      statusTitle: "Move the pivot to the end",
      statusDetail: "Swap indices {{pivotPick}} and {{high}}.",
      stepExplanation:
        "The pivot waits at index {{high}} while the rest of the subarray is checked.",
    },
    initPartition: {
      statusTitle: "Start the partition",
      statusDetail:
        "The pivot is {{pivotValue}}, at index {{high}}. Start with i = {{i}}.",
      stepExplanation:
        "i marks where the group of values less than or equal to the pivot ends. There are none yet.",
    },
    compare: {
      statusTitle: "Compare index {{j}}",
      statusDetail: {
        left: "{{currentValue}} <= {{pivotValue}}. It goes on the left side.",
        right: "{{currentValue}} > {{pivotValue}}. It stays on the right side.",
      },
      stepExplanation: {
        left:
          "j = {{j}}. The value {{currentValue}} is less than or equal to the pivot, so the left group grows.",
        right:
          "j = {{j}}. The value {{currentValue}} is greater than the pivot, so i does not move.",
      },
    },
    swapIntoLeft: {
      statusTitle: "Move to the left side",
      statusDetail: "i moves to {{i}}, and indices {{i}} and {{j}} are swapped.",
      stepExplanation:
        "Swapping arr[{{i}}] and arr[{{j}}] adds a value to the left group.",
    },
    advanceBoundary: {
      statusTitle: "Advance i",
      statusDetail: "i moves to {{i}}. Index {{j}} is already on the left side.",
      stepExplanation: "No swap is needed, because i and j are the same index.",
    },
    placePivot: {
      statusTitle: "Place the pivot",
      statusDetail:
        "Swap indices {{high}} and {{pivotIndex}}. The pivot is now in its final position.",
      stepExplanation:
        "The pivot goes right after the left group: at index {{pivotIndex}}.",
    },
    partitionComplete: {
      statusTitle: "Partition complete",
      statusDetail: {
        both:
          "Pivot {{pivotValue}} is settled at index {{pivotIndex}}. Still to sort: {{left}} and {{right}}.",
        one:
          "Pivot {{pivotValue}} is settled at index {{pivotIndex}}. Still to sort: {{range}}.",
      },
      stepExplanation:
        "Everything to the left of index {{pivotIndex}} is less than or equal to the pivot; everything to the right is greater.",
    },
    baseCase: {
      statusTitle: "Base case",
      statusDetail: "A single element at index {{low}} is already sorted.",
      stepExplanation: "A subarray of one element needs no more partitions.",
    },
    recursiveCall: {
      statusTitle: "New recursive call",
      statusDetail:
        "Sort subarray [{{low}}..{{high}}], which has {{count}} elements.",
      stepExplanation:
        "Each call is a new node of the tree, with its own subarray.",
    },
    recurseLeft: {
      statusTitle: "Recurse on the left",
      statusDetail:
        "The left side, [{{low}}..{{high}}], only has values less than or equal to the pivot.",
      stepExplanation:
        "The whole process repeats on that side: it is the left branch of the tree.",
    },
    recurseRight: {
      statusTitle: "Recurse on the right",
      statusDetail:
        "The right side, [{{low}}..{{high}}], only has values greater than the pivot.",
      stepExplanation:
        "The whole process repeats on that side: it is the right branch of the tree.",
    },
  },
  arrayOperations: {
    operations: {
      access: "Access by index",
      "linear-search": "Linear search",
      "insert-start": "Insert at the start",
      "insert-middle": "Insert in the middle",
      "insert-end": "Insert at the end",
      "delete-start": "Delete at the start",
      "delete-middle": "Delete in the middle",
      "delete-end": "Delete at the end",
    },
    access: {
      empty: {
        statusTitle: "Empty array",
        statusDetail: "There are no elements to access.",
        stepExplanation: "Access by index needs at least one element.",
      },
      intro: {
        statusTitle: "Direct access by index",
        statusDetail: "The element at index {{index}} is requested.",
        stepExplanation:
          "Elements sit next to each other in memory, so the position of any of them is calculated from its index.",
      },
      read: {
        statusTitle: "arr[{{index}}] = {{value}}",
        statusDetail: "It is O(1): nothing has to be scanned or moved.",
        pointerMovement: "address = base + {{index}} × size",
        stepExplanation:
          "Reading the first element costs the same as reading the last one: a single operation.",
      },
      complete: {
        statusTitle: "Access complete",
        statusDetail: "Index {{index}} holds the value {{value}}.",
        stepExplanation: "Direct access by index is the great advantage of arrays.",
      },
    },
    linearSearch: {
      empty: {
        statusTitle: "{{target}} is not in the array",
        statusDetail: "The array is empty.",
        stepExplanation: "There are no elements to check.",
      },
      intro: {
        statusTitle: "Search for {{target}}",
        statusDetail: "Go through the array from left to right.",
        stepExplanation:
          "The index is not known here, so the elements are checked one by one.",
      },
      compare: {
        statusTitle: "Compare arr[{{index}}] with the target",
        statusDetail: "arr[{{index}}] = {{value}}{{matchSuffix}}",
        matchSuffix: ", a match!",
        pointerMovement: "i = {{index}}",
        stepExplanation: {
          match: "It is the value we were looking for.",
          noMatch: "It does not match, so i moves to the next index.",
        },
      },
      found: {
        statusTitle: "Found at index {{index}}",
        statusDetail_one:
          "Found {{target}} at index {{index}} after {{count}} comparison.",
        statusDetail_other:
          "Found {{target}} at index {{index}} after {{count}} comparisons.",
        stepExplanation:
          "In the worst case every element has to be checked: O(n).",
      },
      notFound: {
        statusTitle: "{{target}} is not in the array",
        statusDetail: "Every index was checked.",
        stepExplanation:
          "When the value is missing, all n elements are always checked: O(n).",
      },
    },
    insert: {
      intro: {
        statusDetail: "{{value}} will go at index {{index}}.",
        stepExplanation: {
          end: "There is nothing after the last element, so no element has to move.",
          middle:
            "To open a gap, the elements from index {{index}} on move one position to the right.",
        },
      },
      writeEnd: {
        statusTitle: "Write {{value}} at index {{index}}",
        statusDetail: "It is O(1) if the array has free room at the end.",
        stepExplanation: "The value is written straight into the first free position.",
      },
      completeEnd: {
        statusTitle: "Insertion complete",
        statusDetail: "The array length is now {{length}}.",
        stepExplanation: "Inserting at the end is fast because no element moves.",
      },
      shift: {
        statusTitle: "Shift {{value}} to the right",
        statusDetail: "It goes from index {{sourceIndex}} to {{targetIndex}}.",
        pointerMovement: "j = {{targetIndex}}",
        stepExplanation: "It starts from the last one so that no value is overwritten.",
      },
      write: {
        statusTitle: "Write {{value}} at index {{index}}",
        statusDetail: "The new value fills the gap.",
        stepExplanation: "The other elements keep their order.",
      },
      complete: {
        statusTitle: "Insertion complete",
        statusDetail: "The array length is now {{length}}.",
        stepExplanation:
          "The closer to the start, the more elements move: up to n, O(n).",
      },
    },
    delete: {
      empty: {
        statusTitle: "Nothing to delete",
        statusDetail: "The array is already empty.",
        stepExplanation: "Deleting needs at least one element.",
      },
      intro: {
        statusDetail: "The {{value}} at index {{index}} is deleted.",
        stepExplanation: {
          end: "There is nothing after the last element, so no element has to move.",
          middle:
            "To close the gap, the elements on its right move one position to the left.",
        },
      },
      completeEnd: {
        statusTitle: "Deletion complete",
        statusDetail: "The array length is now {{length}}.",
        stepExplanation: "Deleting at the end is O(1), because no element moves.",
      },
      shift: {
        statusTitle: "Shift {{value}} to the left",
        statusDetail: "It goes from index {{sourceIndex}} to {{targetIndex}}.",
        pointerMovement: "j = {{targetIndex}}",
        stepExplanation:
          "Each element takes the place of the previous one, and the gap moves toward the end.",
      },
      complete: {
        statusTitle: "Deletion complete",
        statusDetail: "{{value}} was deleted. The array length is now {{length}}.",
        stepExplanation:
          "The closer to the start, the more elements move: up to n, O(n).",
      },
    },
  },
  stackOperations: {
    operations: {
      push: "Push",
      pop: "Pop",
      peek: "Peek",
      clear: "Clear",
    },
    push: {
      intro: {
        statusTitle: "Push {{value}} onto the stack",
        statusDetail: "Place the new element on top of the current stack.",
        stepExplanation:
          "Preparing to push value {{value}}. Stacks always insert new elements at the top.",
      },
      overflow: {
        statusTitle: "Stack overflow!",
        statusDetail:
          "Stack overflow! Maximum capacity of {{maxCapacity}} elements reached. Push operation rejected.",
        stepExplanation:
          "Push rejected in O(1): the bounded stack already holds {{maxCapacity}} elements at maximum capacity. No slot remains above TOP for a new write.",
      },
      incoming: {
        statusTitle: "Incoming element",
        statusDetail: "Place {{value}} on TOP.",
        stepMessage: "Incoming value {{value}} placed at TOP.",
        stepExplanation:
          "Value {{value}} pushed to index {{topIndex}}. The top pointer advances to track the new uppermost element.",
      },
      complete: {
        statusTitle: "Push complete",
        statusDetail:
          "Push complete: Element '{{value}}' added to TOP. Stack updated in O(1) time (TOP index: {{topIndex}}).",
        stepExplanation:
          "Push complete. Accessing or removing this element next maintains the LIFO order.",
      },
    },
    pop: {
      intro: {
        statusTitle: "Pop the top element",
        statusDetail: "Remove and return the most recently pushed value.",
        stepExplanation: {
          withTop:
            "Preparing to pop from the stack. The operation targets index {{topIndex}} (the current top).",
          empty:
            "Preparing to pop from the stack. The operation targets the current top index.",
        },
      },
      underflow: {
        statusTitle: "Stack underflow!",
        statusDetail:
          "Stack underflow! Cannot execute pop or peek on an empty stack.",
        stepExplanation:
          "Pop rejected in O(1): the stack is empty — there is no top index to remove.",
      },
      lift: {
        statusTitle: "Lift TOP element",
        statusDetail: "TOP = {{value}}",
        stepMessage: "Highlight {{value}} before removal.",
        stepExplanation: {
          withNewTop:
            "Targeting TOP element {{value}} at index {{topIndex}} before executing stack.pop(). After removal, the top pointer will move to index {{newTopIndex}}.",
          emptyAfter:
            "Targeting TOP element {{value}} at index {{topIndex}} before executing stack.pop(). After removal, the stack becomes empty.",
        },
      },
      complete: {
        statusTitle: "Pop complete",
        statusDetail:
          "Pop complete: Element '{{value}}' removed from TOP in O(1) time.",
        stepExplanation: {
          withNewTop:
            "Element {{value}} removed from top. The top pointer moves down to index {{newTopIndex}}. Pop completes in O(1) without shifting remaining elements.",
          emptyAfter:
            "Element {{value}} removed from top. The stack is now empty. Pop completes in O(1) without shifting remaining elements.",
        },
      },
    },
    peek: {
      intro: {
        statusTitle: "Peek at TOP",
        statusDetail: "Inspect the top element without removing it.",
        stepExplanation: {
          withTop:
            "Reading top element at index {{topIndex}} (value: {{value}}). Peek inspects top without mutating the stack.",
          empty: "Preparing to peek at the top element without mutating the stack.",
        },
      },
      underflow: {
        statusTitle: "Stack underflow!",
        statusDetail:
          "Stack underflow! Cannot execute pop or peek on an empty stack.",
        stepExplanation:
          "Peek rejected in O(1): the stack is empty — there is no top index to read.",
      },
      read: {
        statusTitle: "Read TOP",
        statusDetail: "TOP = {{value}}",
        stepMessage: "Observe {{value}} — stack size unchanged.",
        stepExplanation:
          "Reading top element at index {{topIndex}} (value: {{value}}). Peek inspects top without mutating the stack.",
      },
      complete: {
        statusTitle: "Peek complete",
        statusDetail: "Value {{value}} at TOP. Size still {{size}}.",
        stepMessage: "No elements were removed.",
        stepExplanation:
          "Peek complete. Stack size and LIFO order are unchanged — only the top value was inspected.",
      },
    },
    clear: {
      intro: {
        statusTitle: "Clear the stack",
        statusDetail: "Remove every element until the structure is empty.",
        stepExplanation: {
          withElements:
            "Preparing to clear the stack. {{count}} stored element(s) will be dropped from TOP down to the base.",
          empty: "Preparing to clear the stack. No elements are currently stored.",
        },
      },
      alreadyEmpty: {
        statusTitle: "Already empty",
        statusDetail: "Nothing to remove.",
        stepMessage: "Clear on an empty stack is a no-op.",
        stepExplanation:
          "Clear on an empty stack completes in O(1) — no elements require removal.",
      },
      discard: {
        statusTitle: "Discard all elements",
        statusDetail: "Removing {{count}} element(s).",
        stepMessage: "Every slot from TOP down to the base is cleared.",
        stepExplanation:
          "Clearing all {{count}} elements from memory sequentially (O(n)).",
      },
      complete: {
        statusTitle: "Stack cleared",
        statusDetail: "Stack cleared: All elements removed in O(n) time.",
        stepExplanation:
          "Clear complete. Every slot was emptied in O(n) time — push can resume from an empty stack in O(1).",
      },
    },
  },
  queueOperations: {
    operations: {
      enqueue: "Enqueue",
      dequeue: "Dequeue",
      peek: "Peek",
      clear: "Clear",
    },
    enqueue: {
      intro: {
        statusTitle: "Enqueue {{value}}",
        statusDetail: "Add the new element at the rear of the queue.",
        stepExplanation:
          "Preparing to enqueue value {{value}}. Queues always insert at the rear end.",
      },
      overflow: {
        statusTitle: "Queue overflow!",
        statusDetail:
          "Queue overflow! Maximum capacity of {{maxCapacity}} elements reached. Enqueue rejected.",
        stepExplanation:
          "Enqueue rejected in O(1): the bounded queue already stores {{maxCapacity}} elements. No free slot remains at the rear.",
      },
      incoming: {
        statusTitle: "Incoming element",
        statusDetail:
          "Placing value {{value}} at the end of the queue.",
        stepMessage:
          "Placing value {{value}} at the end of the queue.",
        stepExplanation:
          "The new value {{value}} occupies the next free slot at the rear. The rear pointer still marks the previous last element until enqueue finishes.",
      },
      complete: {
        statusTitle: "Enqueue complete",
        statusDetail:
          "Enqueue completed: rear now points to the new element {{value}}.",
        stepExplanation:
          "Enqueue completed: rear now points to the new element {{value}}. The front element is still the next value to dequeue.",
      },
    },
    dequeue: {
      intro: {
        statusTitle: "Dequeue front element",
        statusDetail: "Remove and return the oldest enqueued value.",
        stepMessage: "Preparing to dequeue the front element.",
        stepExplanation: {
          withFront:
            "Preparing to dequeue. The operation targets the front element with value {{value}}.",
          empty: "Preparing to dequeue the front element.",
        },
      },
      underflow: {
        statusTitle: "Queue underflow!",
        statusDetail:
          "Queue underflow! Cannot dequeue or peek on an empty queue.",
        stepExplanation:
          "Dequeue rejected in O(1): the queue is empty and there is no front element to remove.",
      },
      advanceFront: {
        statusTitle: "Advance front pointer",
        statusDetail: "Move the front pointer to the next element in the queue.",
        stepMessage:
          "Front advances to the next element. {{value}} stays visible as outgoing until consolidation.",
        stepExplanation: {
          withNext:
            "The front pointer moves to index 1 (value {{nextValue}}). Value {{value}} at index 0 is marked outgoing toward the exit.",
          emptyAfter:
            "Value {{value}} at index 0 is marked outgoing. After consolidation the queue becomes empty.",
        },
      },
      complete: {
        statusTitle: "Dequeue complete",
        statusDetail:
          "Dequeue complete: element {{value}} removed from the front in O(1) time.",
        stepExplanation: {
          withNext:
            "Element {{value}} left the queue. FIFO order advances and the next dequeue will read the new front.",
          emptyAfter:
            "Element {{value}} left the queue. The structure is now empty.",
        },
      },
    },
    peek: {
      intro: {
        statusTitle: "Peek at front",
        statusDetail: "Inspect the front element without removing it.",
        stepExplanation: {
          withFront:
            "Reading the front element (value {{value}}). Peek inspects without mutating the queue.",
          empty: "Preparing to peek at the front without mutating the queue.",
        },
      },
      underflow: {
        statusTitle: "Queue underflow!",
        statusDetail:
          "Queue underflow! Cannot dequeue or peek on an empty queue.",
        stepExplanation:
          "Peek rejected in O(1): the queue is empty and there is no front element to read.",
      },
      read: {
        statusTitle: "Read front",
        statusDetail: "Front = {{value}}",
        stepMessage: "Observe {{value}}: queue size unchanged.",
        stepExplanation:
          "Reading front value {{value}}. Peek does not change FIFO order or size.",
      },
      complete: {
        statusTitle: "Peek complete",
        statusDetail: "Value {{value}} at front. Size still {{size}}.",
        stepMessage: "No elements were removed.",
        stepExplanation:
          "Peek complete. Queue order and size are unchanged.",
      },
    },
    clear: {
      intro: {
        statusTitle: "Clear the queue",
        statusDetail: "Remove every element until the structure is empty.",
        stepExplanation: {
          withElements:
            "Preparing to clear the queue. {{count}} stored element(s) will be dropped from front to rear.",
          empty: "Preparing to clear the queue. No elements are currently stored.",
        },
      },
      alreadyEmpty: {
        statusTitle: "Already empty",
        statusDetail: "Nothing to remove.",
        stepMessage: "Clear on an empty queue is a no-op.",
        stepExplanation:
          "Clear on an empty queue completes in O(1): no elements require removal.",
      },
      discard: {
        statusTitle: "Discard all elements",
        statusDetail: "Removing {{count}} element(s).",
        stepMessage: "Every slot from front to rear is cleared.",
        stepExplanation:
          "Clearing all {{count}} elements sequentially (O(n)).",
      },
      complete: {
        statusTitle: "Queue cleared",
        statusDetail: "Queue cleared: all elements removed in O(n) time.",
        stepExplanation:
          "Clear complete. Enqueue can resume from an empty queue in O(1).",
      },
    },
  },
  graphStructure: {
    invalid: {
      explanation:
        "The operation is rejected before changing anything, so the graph stays as it was.",
      selfLoopTitle: "Self-loops are not supported",
      selfLoopDetail: "Pick two different nodes.",
    },
    lookup: {
      matrix: {
        title: "Read cell [{{from}}][{{to}}]",
        found: "The cell is not 0: {{from}} and {{to}} are connected.",
        missing: "The cell is 0: there is no edge from {{from}} to {{to}}.",
        explanation:
          "A matrix answers with a single access, no matter how big the graph is: O(1).",
      },
      list: {
        title: "Check {{neighbor}} in {{from}}'s list",
        match: "{{neighbor}} is the node we were looking for.",
        noMatch: "{{neighbor}} is not {{to}}: keep going.",
        emptyTitle: "{{from}}'s list is empty",
        emptyDetail: "{{from}} has no neighbors to check.",
        explanation:
          "A list has to be read entry by entry, so the cost is the degree of {{from}}: O(deg u).",
      },
    },
    addNode: {
      intro: {
        title: "Add node {{id}}",
        detail: "The new node starts with no edges.",
        explanation:
          "The smallest unused label is taken, so names of removed nodes become available again.",
      },
      done: {
        title: "{{id}} added",
        listDetail: "{{id}} gets an empty list.",
        matrixDetail: "{{id}} adds a row and a column: {{count}} new cells.",
        listExplanation:
          "Adding an empty list costs the same whatever the size of the graph: O(1).",
        matrixExplanation:
          "Every existing row grows by one cell and a new row is added: O(V).",
      },
      full: {
        title: "The graph is full",
        detail: "The visualizer supports up to {{max}} nodes.",
      },
    },
    removeNode: {
      intro: {
        title: "Remove node {{id}}",
        detail_zero: "{{id}} has no edges: only the node disappears.",
        detail_one: "{{id}} and its edge must disappear.",
        detail_other: "{{id}} and its {{count}} edges must disappear.",
        explanation:
          "Removing a node also removes every edge that touches {{id}}, so other rows have to be updated.",
      },
      scan: {
        title: "Search {{row}}'s list",
        found: "{{id}} appears in {{row}}'s list: remove it.",
        missing: "{{id}} is not in {{row}}'s list.",
        explanation:
          "Any list could mention {{id}}, so all of them are scanned: O(V + E).",
      },
      matrix: {
        title: "Delete row and column {{id}}",
        detail: "The remaining cells shift to close the gap.",
        explanation:
          "Shifting cells in every row costs up to V × V operations: O(V²).",
      },
      done: {
        title: "{{id}} removed",
        detail_zero: "{{id}} is no longer in the graph.",
        detail_one: "{{id}} and its edge are gone.",
        detail_other: "{{id}} and its {{count}} edges are gone.",
        listExplanation: "Every list was scanned once: O(V + E).",
        matrixExplanation:
          "The matrix was rebuilt without that row and column: O(V²).",
      },
      last: {
        title: "Cannot remove the last node",
        detail: "The graph needs at least one node.",
      },
    },
    addEdge: {
      intro: {
        title: "Add edge {{edge}}",
        detail: "First check that the edge does not exist.",
        explanation:
          "This is a simple graph: at most one edge between two nodes in each direction.",
      },
      duplicate: {
        title: "{{edge}} already exists",
        detail: "A simple graph does not allow duplicate edges.",
      },
      insert: {
        title: "Store {{neighbor}} in {{row}}'s row",
        listDetail: "{{neighbor}} is added to {{row}}'s list.",
        matrixDetail: "Cell [{{row}}][{{neighbor}}] becomes {{value}}.",
        explanation:
          "Writing the entry itself takes constant time. Lists are shown sorted to make them easier to read.",
      },
      mirror: {
        title: "Mirror it in {{row}}'s row",
        detail: "Undirected: {{to}} also has {{from}} as a neighbor.",
        explanation:
          "In an undirected graph each edge is stored twice, once per endpoint.",
      },
      done: {
        title: "{{edge}} added",
        detail_one: "Done with {{count}} memory access.",
        detail_other: "Done with {{count}} memory accesses.",
        listExplanation:
          "The insertion is O(1); checking for duplicates makes it O(deg u).",
        matrixExplanation:
          "Both the check and the write are direct accesses: O(1).",
      },
    },
    removeEdge: {
      intro: {
        title: "Remove edge {{edge}}",
        detail: "First find where it is stored.",
        explanation: "The nodes stay: only the connection disappears.",
      },
      missing: {
        title: "{{edge}} does not exist",
        detail: "There is nothing to remove.",
      },
      drop: {
        title: "Delete {{neighbor}} from {{row}}'s row",
        detail: "{{row}} no longer points to {{neighbor}}.",
        explanation:
          "In a list the entry is removed; in a matrix its cell goes back to 0.",
      },
      mirror: {
        detail: "Undirected: {{from}} must also leave {{to}}'s row.",
        explanation: "The edge was stored twice, so it has to be deleted twice.",
      },
      done: {
        title: "{{edge}} removed",
        detail_one: "Done with {{count}} memory access.",
        detail_other: "Done with {{count}} memory accesses.",
        listExplanation:
          "Finding the entry in each list dominates: O(deg u + deg v).",
        matrixExplanation: "Each cell is reached directly: O(1).",
      },
    },
    hasEdge: {
      intro: {
        title: "Is there an edge from {{from}} to {{to}}?",
        listDetail: "Read {{from}}'s list.",
        matrixDetail: "Look at cell [{{from}}][{{to}}].",
        explanation:
          "This is the operation where the two representations differ the most.",
      },
      yes: {
        title: "Yes: {{from}} and {{to}} are connected",
      },
      no: {
        title: "No edge from {{from}} to {{to}}",
      },
      cost_one: "Answered with {{count}} memory access.",
      cost_other: "Answered with {{count}} memory accesses.",
      true: "true",
      false: "false",
      listExplanation: "In the worst case the whole list is read: O(deg u).",
      matrixExplanation: "One cell is enough: O(1).",
    },
    neighbors: {
      intro: {
        title: "Neighbors of {{id}}",
        listDetail: "Read {{id}}'s list from start to end.",
        matrixDetail: "Read {{id}}'s whole row.",
        explanation:
          "Traversals such as BFS and DFS repeat this operation for every node.",
      },
      found: {
        title: "{{neighbor}} is a neighbor",
        detail: "There is an edge from {{id}} to {{neighbor}}.",
      },
      skip: {
        title: "Cell [{{row}}][{{column}}] is 0",
        detail:
          "{{neighbor}} is not a neighbor of {{id}}, but it had to be checked.",
      },
      done: {
        title_zero: "{{id}} has no neighbors",
        title_one: "{{id}} has {{count}} neighbor",
        title_other: "{{id}} has {{count}} neighbors",
        detail_one: "Read with {{count}} memory access.",
        detail_other: "Read with {{count}} memory accesses.",
      },
      none: "none",
      listExplanation:
        "Only real neighbors are stored, so the cost is the degree: O(deg u).",
      matrixExplanation: "The row has one cell per node, connected or not: O(V).",
    },
  },
  graphAlgorithms: {
    bfs: {
      init: {
        title: "BFS from {{start}}",
        detail: "Enqueue {{start}} and mark it as discovered.",
        explanation:
          "Breadth-first search explores the graph in layers. It starts by putting {{start}} in a FIFO queue and marking it as discovered, so it is never enqueued twice.",
      },
      dequeue: {
        title: "Dequeue {{node}}",
        detail: "Take {{node}} from the front of the queue and visit it.",
        explanation:
          "{{node}} leaves the front of the queue. Its unvisited neighbors will be enqueued behind every node of the current layer, which is what keeps BFS level by level.",
      },
      enqueue: {
        title: "Discover {{neighbor}}",
        detail: "{{neighbor}} has not been seen yet: enqueue it.",
        explanation:
          "The edge from {{node}} reaches a new node. {{neighbor}} is marked as discovered and joins the back of the queue; the edge becomes part of the BFS tree.",
      },
      skip: {
        title: "Skip {{neighbor}}",
        detail: "{{neighbor}} was already discovered.",
        explanation:
          "{{neighbor}} is already in the queue or visited, so the edge from {{node}} adds nothing new and is ignored.",
      },
      done: {
        title: "BFS complete",
        detail: "Visited {{count}} nodes in order: {{order}}.",
        explanation:
          "The queue is empty. Every reachable node was visited once and every edge checked at most twice, so the total work is O(V + E). The highlighted edges form the BFS tree, which gives the fewest-edges path from the start.",
      },
    },
    dfs: {
      init: {
        title: "DFS from {{start}}",
        detail: "Call dfs({{start}}) to start the recursion.",
        explanation:
          "Depth-first search follows one path as deep as possible before backtracking. The recursion keeps the current path on the call stack.",
      },
      visit: {
        title: "Visit {{node}}",
        detail: "Mark {{node}} as visited and push it onto the call stack.",
        explanation:
          "{{node}} is marked as visited the moment the call starts, so a cycle can never lead back into it.",
      },
      recurse: {
        title: "Go deeper into {{neighbor}}",
        detail: "{{neighbor}} is unvisited: call dfs({{neighbor}}).",
        explanation:
          "Instead of finishing {{node}}'s other neighbors first, DFS immediately follows the edge to {{neighbor}}. The edge becomes part of the DFS tree.",
      },
      skip: {
        title: "Skip {{neighbor}}",
        detail: "{{neighbor}} was already visited.",
        explanation:
          "{{neighbor}} has already been visited, so following the edge from {{node}} again would only revisit it.",
      },
      backtrack: {
        title: "Backtrack from {{node}}",
        detailToParent: "All neighbors of {{node}} are done: return to {{parent}}.",
        detailToRoot: "All neighbors of {{node}} are done: the first call returns.",
        explanation:
          "dfs({{node}}) returns and is popped from the call stack. Execution resumes in the caller, which continues with its next neighbor.",
      },
      done: {
        title: "DFS complete",
        detail: "Visited {{count}} nodes in order: {{order}}.",
        explanation:
          "Every reachable node was visited once and every edge checked at most twice: O(V + E) time, with recursion depth up to O(V).",
      },
    },
    topologicalSort: {
      indegree: {
        title: "Count in-degrees",
        detail: "Count how many edges point into each node.",
        explanation:
          "Kahn's algorithm needs the in-degree of every node, shown above each node. A node with in-degree 0 has no unfinished prerequisites.",
      },
      seed: {
        title: "Queue nodes with in-degree 0",
        detail: "{{nodes}} have no incoming edges.",
        explanation:
          "Nodes without prerequisites can go first, so they all start in the queue.",
      },
      dequeue: {
        title: "Take {{node}}",
        detail: "Append {{node}} to the topological order.",
        explanation:
          "All of {{node}}'s prerequisites are already in the order, so it can be placed next. Now its outgoing edges are removed.",
      },
      decrement: {
        title: "Remove edge {{node}}→{{neighbor}}",
        detail: "The in-degree of {{neighbor}} drops to {{inDegree}}.",
        explanation_one: "{{neighbor}} still has one prerequisite left, so it must wait.",
        explanation_other:
          "{{neighbor}} still has {{count}} prerequisites left, so it must wait.",
      },
      enqueue: {
        title: "{{neighbor}} is ready",
        detail: "Removing {{node}}→{{neighbor}} leaves {{neighbor}} with in-degree 0: enqueue it.",
        explanation:
          "All of {{neighbor}}'s prerequisites are done, so it joins the queue.",
      },
      done: {
        title: "Topological order found",
        detail: "Order: {{order}}.",
        explanation:
          "Every node was placed after all of its prerequisites. Each node and edge was processed once: O(V + E).",
      },
      cycle: {
        title: "Cycle detected",
        detail: "Some nodes never reached in-degree 0, so no topological order exists.",
        explanation:
          "A topological order only exists for directed acyclic graphs. The remaining nodes depend on each other in a cycle.",
      },
    },
    kruskal: {
      sort: {
        title: "Sort edges by weight",
        detail: "{{count}} edges, from lightest to heaviest.",
        explanation:
          "Kruskal's algorithm greedily tries the cheapest edges first. Each node starts in its own component (union-find).",
      },
      add: {
        title: "Add {{edge}} ({{weight}})",
        detail: "{{from}} and {{to}} are in different components: no cycle.",
        explanation:
          "The edge {{edge}} joins two separate components, so it cannot close a cycle. It enters the tree and the components are merged with union.",
      },
      skip: {
        title: "Skip {{edge}} ({{weight}})",
        detail: "{{from}} and {{to}} are already connected: it would create a cycle.",
        explanation:
          "find({{from}}) and find({{to}}) return the same root, so adding {{edge}} would close a cycle. It is discarded.",
      },
      done: {
        title: "Minimum spanning tree complete",
        detail: "{{count}} edges, total weight {{total}}.",
        explanation:
          "A spanning tree of {{nodes}} nodes has exactly {{count}} edges. Sorting dominates the cost: O(E log E).",
      },
    },
    prim: {
      init: {
        title: "Prim from {{start}}",
        detail: "Add {{start}} to the tree and queue its edges.",
        explanation:
          "Prim's algorithm grows one tree. The priority queue holds every edge that leaves the tree, ordered by weight.",
      },
      add: {
        title: "Add {{edge}} ({{weight}})",
        detail: "Cheapest edge leaving the tree: {{to}} joins it.",
        explanation:
          "{{edge}} is the lightest edge crossing from the tree to the rest of the graph, so it is safe to add. The edges of {{to}} enter the queue.",
      },
      skip: {
        title: "Skip {{edge}} ({{weight}})",
        detail: "{{to}} is already in the tree.",
        explanation:
          "Both ends of {{edge}} are already in the tree, so adding it would create a cycle. Stale entries like this are discarded when popped.",
      },
      done: {
        title: "Minimum spanning tree complete",
        detail: "{{count}} edges, total weight {{total}}.",
        explanation:
          "Every node joined the tree. With a binary heap, each edge enters and leaves the queue once: O(E log V).",
      },
    },
    dijkstra: {
      init: {
        title: "Dijkstra from {{start}}",
        detail: "dist[{{start}}] = 0 and every other distance is ∞.",
        explanation:
          "The distance above each node is the shortest path found so far. The priority queue always returns the closest unsettled node.",
      },
      settle: {
        title: "Settle {{node}} at {{distance}}",
        detail: "{{node}} is the closest node in the queue: its distance {{distance}} is final.",
        explanation:
          "With non-negative weights, no later path can reach {{node}} more cheaply, so its distance is settled. Now its edges are relaxed.",
      },
      relax: {
        title: "Relax {{node}}→{{neighbor}}",
        detail: "{{distance}} + {{weight}} = {{candidate}} < {{old}}: update {{neighbor}}.",
        explanation:
          "Going through {{node}} gives {{neighbor}} a shorter path ({{candidate}} instead of {{old}}). The distance and predecessor are updated and {{neighbor}} is queued.",
      },
      keep: {
        title: "Keep {{neighbor}}",
        detail: "{{distance}} + {{weight}} = {{candidate}} ≥ {{old}}: no improvement.",
        explanation:
          "The path through {{node}} is not shorter than the one already known for {{neighbor}}, so nothing changes.",
      },
      skip: {
        title: "Skip stale entry {{node}}",
        detail: "Queued at {{queued}}, but {{node}} already has {{best}}.",
        explanation:
          "{{node}} was queued again when a shorter path was found. The old entry is outdated and is ignored.",
      },
      done: {
        title: "Shortest paths found",
        detail: "Final distances from {{start}}.",
        explanation:
          "Every reachable node is settled. The highlighted edges form the shortest-path tree. With a binary heap the cost is O((V + E) log V).",
      },
    },
  },
  linkedListOperations: {
    operations: {
      "insert-at-head": "Insert at Head",
      "insert-at-tail": "Insert at Tail",
      "insert-at-index": "Insert at Index",
      "delete-head": "Delete Head",
      "delete-tail": "Delete Tail",
      "delete-value": "Delete by Value",
      search: "Search",
      reverse: "Reverse",
    },
    insertAtHead: {
      intro: {
        statusDetail: "Insert {{value}} before the current head.",
        stepExplanation:
          "Creating a new node and pointing it to the former head takes O(1) time.",
      },
      allocate: {
        statusTitle: "Allocate new node",
        statusDetail: "Created node({{value}}) in memory.",
        stepMessage:
          "New node ({{value}}) sits inline before the current head — not linked yet.",
        stepExplanation:
          "Node allocation is O(1). Pointers are assigned in the next step.",
      },
      link: {
        statusTitle: "Link new node",
        statusDetail: "node.next = formerHead",
        stepMessage: "Connect {{value}} → {{formerHeadValue}}.",
        stepExplanation:
          "The new node points to the previous head. Head pointer updates next.",
      },
      complete: {
        statusTitle: "Update head pointer",
        statusDetail: "Head pointer updated. Operation finished in O(1).",
        stepMessage: "{{value}} is now the head of the list.",
        stepExplanation:
          "Head insertion is constant time for all three list variants.",
      },
    },
    insertAtTail: {
      intro: {
        statusDetail: "Append {{value}} after the current tail.",
        stepExplanation: {
          circular:
            "Tail pointer gives O(1) access — append, then reconnect tail.next to head.",
          default:
            "An explicit tail pointer makes append O(1) without walking from head.",
        },
      },
      allocate: {
        statusTitle: "Allocate new node",
        statusDetail: "Created node({{value}}) in memory.",
        stepMessage:
          "New node ({{value}}) sits inline to the right of the tail — not linked yet.",
        stepExplanation:
          "Node allocation is O(1). The tail pointer targets the current last node directly.",
      },
      link: {
        statusTitle: "Link new node",
        statusDetail: "tail.next = newNode",
        stepMessage: "Connect {{tailValue}} → {{value}}.",
        stepExplanation:
          "Only the tail's next pointer changes — still O(1), no traversal.",
      },
      complete: {
        statusTitle: "Update tail pointer",
        statusDetail: "Tail pointer now references the new last node.",
        stepMessage: {
          circular: "{{value}} is the new tail — next reconnects to head.",
          default: "{{value}} is the new tail — next is null.",
        },
        stepExplanation: {
          circular:
            "Circular lists set newTail.next = head after advancing the tail pointer.",
          default: "null on the new tail's next port marks the end of the list.",
        },
      },
    },
    insertAtIndex: {
      intro: {
        statusDetail: "Insert {{value}} at index {{index}}.",
        stepExplanation:
          "Walk to the node before the insertion point, then relink pointers.",
      },
      traverse: {
        statusTitle: "Traverse to index {{index}}",
        statusDetail: "curr at node with value {{value}}.",
      },
      reachPredecessor: {
        statusTitle: "Reach predecessor at index {{index}}",
        statusDetail: "curr at node with value {{value}}.",
      },
      traverseMessage:
        "Advance until the insertion gap is found.",
      traverseExplanation:
        "Insertion at index i requires i pointer hops from the head.",
      splice: {
        statusTitle: "Splice new node",
        statusDetail: "prev.next = newNode; newNode.next = next",
        stepMessage:
          "Inserted {{value}} between {{prevValue}} and the successor.",
        stepExplanation:
          "Two or three pointer updates splice the node in O(1) after traversal.",
      },
      complete: {
        statusTitle: "Insert complete",
        statusDetail: "Value {{value}} now sits at index {{index}}.",
        stepMessage: "Middle insertion finished.",
        stepExplanation:
          "Overall time is O(n) due to traversal to the index.",
      },
    },
    deleteHead: {
      empty: {
        statusTitle: "List is empty",
        statusDetail: "Nothing to delete.",
        stepMessage: "Head deletion requires at least one node.",
        stepExplanation: "Head deletion requires at least one node.",
      },
      intro: {
        statusDetail: "Remove head node ({{value}}).",
        stepExplanation:
          "Advance head to head.next and discard the old node.",
      },
      unlink: {
        statusTitle: "Unlink head",
        statusDetail: {
          circularSingle:
            "Break the self-loop — head and tail become null.",
          default: "head = head.next",
        },
        stepMessage: {
          circularSingle: "Breaking the circular self-link on {{value}}.",
          default: "Breaking link from {{value}} to the successor.",
        },
        stepExplanation: {
          circularSingle:
            "A one-node circular list clears both head and tail when the loop breaks.",
          circular:
            "Advance head first, then reconnect tail.next to the new head.",
          default: "Head deletion is O(1) once the next pointer is read.",
        },
      },
      relinkTail: {
        statusTitle: "Relink tail → head",
        statusDetail:
          "tail.next must target the new head in a circular list.",
        stepMessage:
          "Point tail ({{tailValue}}) to new head ({{headValue}}).",
        stepExplanation:
          "Without this update, tail.next would still reference the removed head node.",
      },
      complete: {
        statusTitle: "Delete complete",
        statusDetail: {
          circularSingle: "Removed {{value}}. List is now empty.",
          default: "Removed {{value}}. Head advanced in O(1).",
        },
        stepMessage: {
          circularSingle: "Head and tail are null — circular list cleared.",
          circular: "Head advanced and tail.next points to the new head.",
          doubly: "New head prev is null — forward link intact.",
          default: "Head advanced to the next node.",
        },
        stepExplanation: {
          circularSingle:
            "Single-node circular lists require clearing both entry points.",
          circular:
            "Tail.next must follow the head pointer after every head removal.",
          doubly:
            "Doubly lists also clear the new head's prev pointer to null.",
          default: "Only pointer updates — no traversal required.",
        },
      },
    },
    deleteTail: {
      doublyIntro: {
        statusDetail: "Remove the last node using tail.prev — O(1).",
        stepExplanation:
          "Doubly linked lists expose the predecessor directly from the tail node.",
      },
      singlyIntro: {
        statusDetail: {
          circular: "Remove the last node in the circular chain.",
          default: "Remove the last node in the chain.",
        },
        stepExplanation:
          "Singly linked lists must walk from head to the penultimate node — O(n) time.",
      },
      accessTail: {
        statusTitle: "Access tail and predecessor",
        statusDetail: "tail.prev points to {{value}}.",
        stepMessage:
          "No traversal needed — jump to tail and follow prev in O(1).",
        stepExplanation:
          "No traversal needed — jump to tail and follow prev in O(1).",
      },
      walk: {
        statusTitle: "Walk from head",
        statusDetail: "curr at node {{value}}.",
        stepExplanation:
          "Each hop costs O(1), but finding the penultimate node requires O(n) hops.",
      },
      penultimate: {
        statusTitle: "Penultimate node reached",
        statusDetail: "Node {{value}} is before the tail.",
        stepMessage: "Stop here — this is the node whose next pointer must be updated.",
        stepExplanation:
          "Singly lists cannot delete the tail in O(1) without a tail pointer and backward links.",
      },
      walkMessage: "Advance curr toward the tail one node at a time.",
      breakLink: {
        statusTitle: "Break tail link",
        statusDetail: {
          doubly: "Set penultimate.next = null.",
          circular: "Set penultimate.next = head.",
          default: "Set penultimate.next = null.",
        },
        stepMessage: {
          doubly: "Unlink {{tailValue}} — penultimate.next becomes null.",
          circular:
            "Unlink {{tailValue}} — penultimate.next points to head.",
          default: "Unlink {{tailValue}} — penultimate.next becomes null.",
        },
        stepExplanation: {
          circular:
            "Circular singly lists reconnect the penultimate node to head instead of null.",
          default:
            "The last node is removed when its predecessor's next pointer becomes null.",
        },
      },
      complete: {
        statusTitle: "Delete complete",
        statusDetail: {
          doubly: "Tail removed in O(1) time.",
          default: "Tail removed and predecessor relinked.",
        },
        stepMessage: {
          doubly: "Penultimate.next is null — tail node freed.",
          circular: "Penultimate now points to head — tail node freed.",
          default: "Penultimate.next is null — tail node freed.",
        },
        stepExplanation: {
          doubly:
            "Doubly linked tail deletion avoids the O(n) walk required in singly lists.",
          circular:
            "Circular lists reconnect the penultimate node to head.",
          default:
            "null on the penultimate next port marks the new list termination.",
        },
      },
    },
    deleteValue: {
      intro: {
        statusDetail: "Delete the first node with value {{target}}.",
        stepExplanation:
          "Traverse while tracking prev to splice out the matching node.",
      },
      empty: {
        statusTitle: "Value not found",
        statusDetail: "Empty list.",
        stepMessage: "Cannot delete {{target}} from an empty list.",
        stepExplanation: "Search and delete require at least one node.",
      },
      scanning: {
        statusTitle: "Scanning nodes",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Advance curr (and prev) until the target appears.",
        stepExplanation:
          "Deletion by value requires O(n) search in the worst case.",
      },
      match: {
        statusTitle: "Match found",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Splice out node with value {{target}}.",
        stepExplanation: "Rewire prev.next to skip the deleted node.",
      },
      complete: {
        statusTitle: "Delete complete",
        statusDetail: "Removed first occurrence of {{target}}.",
        stepMessage: "Pointers rewired around the deleted node.",
        stepExplanation: "Time is O(n) for search plus O(1) splice.",
      },
      notFound: {
        statusTitle: "Value not found",
        statusDetail: "No node stores {{target}}.",
        stepMessage: "Traversal finished without a match.",
        stepExplanation: "Every node was inspected — target absent.",
      },
    },
    search: {
      intro: {
        statusDetail: "Search for value {{target}}.",
        stepExplanation:
          "Walk node by node — there is no random access by index.",
      },
      compare: {
        statusTitle: "Compare at node {{index}}",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Advance curr along next pointers.",
        stepExplanation: "Linear scan — O(n) worst case.",
      },
      found: {
        statusTitle: "Target found",
        statusDetail: "curr.value = {{value}}",
        stepMessage: "Match at node index {{index}}.",
        stepExplanation: "Search stops at the first matching node.",
      },
      notFound: {
        statusTitle: "Target not found",
        statusDetail: "{{target}} is not in the list.",
        stepMessage: "Every node was visited.",
        stepExplanation: "Search cost is O(n) when the value is absent.",
      },
    },
    reverse: {
      intro: {
        statusDetail: {
          trivial: "Reverse pointer direction for every node.",
          default: "Reverse the linked list in place.",
        },
        stepExplanation: {
          trivial: "Lists with zero or one node are already reversed.",
          default:
            "Track prev, curr, and temp while flipping each next pointer one node at a time.",
        },
      },
      trivialComplete: {
        statusTitle: "Nothing to reverse",
        statusDetail: "List unchanged.",
        stepMessage: "Reversal complete trivially.",
        stepExplanation: "Iterate only when at least two nodes exist.",
      },
      breakLink: {
        statusTitle: "Step {{step}}: break curr → next",
        statusDetail: {
          withPrev:
            "Disconnect {{value}} from its successor — next becomes null.",
          head: "Disconnect head from its successor — next becomes null.",
        },
        stepMessage:
          "curr at {{value}}. The forward link is severed before relinking to prev.",
        stepExplanation:
          "Explicit null marks termination while the old forward edge breaks.",
      },
      relink: {
        statusTitle: "Step {{step}}: relink {{value}} backward",
        statusDetail: {
          withPrev:
            "curr.next now targets {{prevValue}}.",
          head: "Head now points to null — former first link reversed.",
        },
        stepMessage: "Forward edge removed; backward edge established.",
        stepExplanation:
          "Advance prev ← curr and curr ← temp after each flip.",
      },
      complete: {
        statusTitle: "Reverse complete",
        statusDetail: {
          circular:
            "Visual order flipped — head → successor and tail → head restored.",
          default: "Visual order flipped — new head at the start.",
        },
        stepMessage: {
          circular:
            "Every node links forward; the tail closes the loop back to head.",
          default:
            "Nodes reorder left-to-right to match the reversed pointer chain.",
        },
        stepExplanation: {
          circular:
            "Circular lists never terminate in null — tail.next must target the new head.",
          default:
            "The old tail becomes head; the grid now reflects natural traversal order.",
        },
      },
    },
  },
} as const;
