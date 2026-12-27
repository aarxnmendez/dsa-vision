/** Narration of the lessons about greedy algorithms and dynamic programming. */
export const techniqueAlgorithms = {
  activitySelection: {
    sort: {
      detail: "Order: {{order}}.",
      end: {
        title: "First, the ones that end earliest",
        explanation:
          "This is a greedy strategy: it always takes what looks best according to a rule, and never goes back. Here the rule is the time an activity ends, so the first thing is to sort by it.",
      },
      start: {
        title: "First, the ones that start earliest",
        explanation:
          "It looks like a good rule: the room is busy as soon as possible. But an activity that starts early may be very long. Let's see what happens.",
      },
      shortest: {
        title: "First, the shortest ones",
        explanation:
          "It looks like a good rule: short ones take up little. But a short one may fall right between two that could have gone together. Let's see what happens.",
      },
    },
    fits: {
      title: "{{id}} fits",
      detail: {
        first: "It goes from {{start}} to {{end}}, and the room is free all day.",
        last: "It goes from {{start}} to {{end}}. End of the last one chosen, {{other}}: {{otherEnd}}.",
        shortest: "It goes from {{start}} to {{end}} and overlaps none of the chosen ones.",
      },
      explanation: {
        first: "Nothing has been chosen yet, so the first one always fits.",
        last: "One comparison is enough: if it starts once the last one chosen is over, it cannot overlap any of the ones before.",
        shortest:
          "With this rule the chosen ones are spread over the day, so it has to be compared with each of them. That also makes it slower: O(n²).",
      },
    },
    take: {
      title: "{{id}} is chosen",
      detail_one: "{{count}} chosen so far.",
      detail_other: "{{count}} chosen so far.",
      end: "Of the ones that still fit, it is the one that ends first: the one that leaves the most time for the rest. That is why choosing it never spoils the result.",
      start: "The room is busy until it ends, at {{end}}. Everything that starts before that is left out.",
      shortest:
        "It is short, but where it falls matters too: everything that overlaps it is left out.",
    },
    clash: {
      title: "{{id}} overlaps {{other}}",
      detail: "{{id}} goes from {{start}} to {{end}}, and {{other}} from {{otherStart}} to {{otherEnd}}.",
      end: "It cannot be chosen, because the room is taken. Swapping them would not help either: the one already chosen ends before, or at the same time.",
      start:
        "It cannot be chosen, even if it is shorter or ends earlier. A greedy strategy never changes what it has already decided.",
      shortest:
        "It cannot be chosen. A greedy strategy never changes what it has already decided, even if taking one out made room for two.",
    },
    done: {
      detail: "Chosen: {{chosen}}.",
      best: {
        title_one: "{{count}} activity fits, and that is the most",
        title_other: "{{count}} activities fit, and that is the most",
        explanation:
          "Sorting costs O(n log n), and then each activity is looked at once. Trying every combination would be O(2ⁿ): with 30 activities, over a billion.",
      },
      worse: {
        title_one: "It gets {{count}}, but {{best}} fit",
        title_other: "It gets {{count}}, but {{best}} fit",
        detail: "Chosen: {{chosen}}. Better: {{best}}.",
        start:
          "One that starts early and lasts long leaves several out. A greedy strategy is only good if its rule is proven never to fail, and the only one of the three that never fails here is the earliest end.",
        shortest:
          "A short one that falls between two leaves both out. A greedy strategy is only good if its rule is proven never to fail, and the only one of the three that never fails here is the earliest end.",
      },
      lucky: {
        title_one: "It gets {{count}}, and that is the most",
        title_other: "It gets {{count}}, and that is the most",
        start:
          "It works this time, but that is luck: with other activities, this rule fails. Try 8-18, 9-11 and 12-14.",
        shortest:
          "It works this time, but that is luck: with other activities, this rule fails. Try 8-12, 11-13 and 12-16.",
      },
    },
  },
  fibonacci: {
    asked: "Times it has been asked for: {{count}}.",
    call: {
      title: "F({{n}}) is asked for",
      detail: "It needs F({{first}}) and F({{second}}).",
      root: "Each Fibonacci number is the sum of the two before it. To know F({{n}}), the function calls itself with {{first}} and with {{second}}.",
      waiting:
        "The call that asked for it waits for the answer. This one does the same: first it asks for F({{first}}) and, once it has it, for F({{second}}).",
      repeated:
        "F({{n}}) had already been worked out, but nobody saved the result. All the work is done again, with every call that comes out of here.",
      memo: "It is not in the memory, so it has to be worked out. It will be saved as soon as it is known.",
    },
    base: {
      title: "F({{n}}) = {{result}}",
      detail: "It is a base case: there is nothing to work out.",
      explanation:
        "Base cases stop the recursion. Without them, the function would call itself forever.",
    },
    saved: {
      title: "F({{n}}) = {{result}}, already in the memory",
      detail: "No more calls are needed.",
      base: "F(0) and F(1) are in the memory from the start. They are the base cases, the ones that stop the recursion.",
      explanation:
        "It was worked out before, so the whole branch that would come out of here is gone. That is the idea of dynamic programming: never solve the same problem twice.",
    },
    sum: {
      title: "F({{n}}) = {{first}} + {{second}} = {{result}}",
      naive: "F({{first}}) and F({{second}}) are back.",
      memo: "It is saved in the memory.",
      naiveExplanation:
        "The result goes back to the call that asked for it, but it is not saved anywhere. If it is needed again, it will have to be worked out again.",
      memoExplanation:
        "From now on, if F({{n}}) is asked for again, the answer is already written down.",
      repeated:
        "It is the same as the other time. Everything that hangs from this call could have been spared.",
    },
    table: {
      base: {
        title: "F(0) = 0 and F(1) = 1",
        detail: "They are the base cases: the table starts with them.",
        explanation:
          "Instead of going down from F(n) with recursion, it starts with the smallest ones. When it is time to work one out, the ones it needs are already in the table.",
      },
      sum: {
        detail: "Cells {{first}} and {{second}} are added up.",
        first:
          "Each cell is the sum of the two before it, which are already known. There are no calls and nothing to wait for.",
        explanation:
          "F({{before}}) has just been worked out and it is already being used. This is bottom-up dynamic programming: each problem leans on smaller ones that are already solved.",
      },
    },
    done: {
      title: "Result: F({{n}}) = {{result}}",
      naive: {
        detail: "It took {{count}} calls. With a memory it would be {{other}}.",
        explanation:
          "Each number more multiplies the work by about 1.6. Asking for F(40) this way takes 331 million calls; with a memory, 79.",
      },
      memo: {
        detail: "It took {{count}} calls. Without a memory it would be {{other}}.",
        explanation:
          "Each F is worked out only once: O(n). Using recursion and saving the results is called memoization, or top-down dynamic programming.",
      },
      table: {
        detail_one: "{{count}} sum was enough. Recursion without a memory would take {{calls}} calls.",
        detail_other: "{{count}} sums were enough. Recursion without a memory would take {{calls}} calls.",
        explanation:
          "Each cell is filled once: O(n). And since only the last two are looked at, keeping two numbers would be enough: O(1) memory.",
      },
    },
  },
  coinChange: {
    greedy: {
      start: {
        title: "Pay {{amount}} with as few coins as possible",
        detail: "Coins: {{coins}}. There are as many as needed of each one.",
        explanation:
          "The greedy strategy is the one used to give change in a shop: always take the largest coin that fits.",
      },
      take: {
        title: "One coin of {{coin}}",
        detail: "Left to pay: {{before}} − {{coin}} = {{left}}.",
        first:
          "It is the largest one that fits. Nobody checks whether other coins would take fewer: a greedy strategy decides with what it sees at that moment, and never goes back.",
        explanation: "The same again with what is left: the largest coin that fits.",
      },
      skip: {
        title: "The one of {{coin}} does not fit",
        detail: "Left to pay: {{left}}.",
        explanation:
          "On to the next one. As they go from largest to smallest and what is left only goes down, this one will not fit again.",
      },
      best: {
        title_one: "Paid with {{count}} coin",
        title_other: "Paid with {{count}} coins",
        detail: "{{paid}} = {{amount}}. It cannot be done with fewer.",
        explanation:
          "This time the greedy strategy gets it right. With euros it always does, because the coins were designed that way, but with others it can fail: try paying 6 with 1, 3 and 4.",
      },
      worse: {
        title_one: "Paid with {{count}} coin, and fewer were enough",
        title_other: "Paid with {{count}} coins, and fewer were enough",
        detail_one: "With {{count}} coin: {{best}} = {{amount}}.",
        detail_other: "With {{count}} coins: {{best}} = {{amount}}.",
        explanation:
          "Taking the largest one looked best, but it left something expensive to pay. To get it right every time, all the options have to be compared, and that is what dynamic programming does.",
      },
      stuck: {
        title: "No coin works for what is left: {{left}}",
        detail: "And it could be paid: {{best}} = {{amount}}.",
        explanation:
          "A greedy strategy never goes back, so it gets stuck even when there is a solution. Dynamic programming does find it.",
      },
      impossible: {
        title: "No coin works for what is left: {{left}}",
        detail: "With these coins there is no way to pay {{amount}}.",
        explanation:
          "This is not the strategy's fault, because no combination works. With a coin of 1 it can always be done.",
      },
    },
    dynamic: {
      option: "One of {{coin}}",
      base: {
        title: "Paying 0 takes no coins",
        detail: "The table has a cell for each amount, from 0 to {{amount}}.",
        explanation:
          "Each cell will say the fewest coins that amount takes. It starts with the easiest one, and each cell leans on the ones before it.",
      },
      choose: {
        title_one: "Paying {{total}} takes {{count}} coin",
        title_other: "Paying {{total}} takes {{count}} coins",
        detail: "One of {{coin}} and the best for {{rest}}, which is already known: {{before}}.",
        single:
          "Only one kind of coin fits, so there is nothing to choose: one of those and the best for the rest, which is already in the table.",
        explanation:
          "One of the coins has to be one of those that fit. All of them are tried: that coin and the best for the rest, which is already in the table. The one that takes the fewest wins.",
      },
      none: {
        title: "{{total}} cannot be paid",
        detail: "No coin leaves a rest that can be paid.",
        explanation:
          "It is written down as infinity (∞). That way, no larger amount will lean on this cell.",
      },
      impossible: {
        title: "{{amount}} cannot be paid with these coins",
        detail: "No combination adds up to that amount.",
        explanation:
          "The table proves it, because every way has been tried. With a coin of 1 there would always be a solution.",
      },
      take: {
        title: "For {{left}}, one coin of {{coin}}",
        detail: "Left to pay: {{left}} − {{coin}} = {{rest}}.",
        first:
          "The table says how many coins, but not which ones. To find out, it goes all the way back: each cell kept the coin that won in it.",
        explanation:
          "It jumps to the cell of what is left and looks at the coin that won there, until it gets to 0.",
      },
      done: {
        title_one: "{{amount}} is paid with {{count}} coin",
        title_other: "{{amount}} is paid with {{count}} coins",
        same: "The greedy strategy would have used {{count}} too, but without knowing if it was the best. Here it is certain, and it takes one sum for each amount and coin: O(n · C).",
        greedyWorse:
          "The greedy strategy would have used {{count}}. Here all the options have been compared, with one sum for each amount and coin: O(n · C).",
        greedyStuck:
          "The greedy strategy would have got stuck. Here all the options have been compared, with one sum for each amount and coin: O(n · C).",
      },
    },
  },
  knapsack: {
    without: "Without {{id}}",
    with: "With {{id}}",
    base: {
      title: "With no items or no room, the value is 0",
      detail: "Each row adds an item, and each column is a capacity.",
      explanation:
        "Each cell will say the most value that can be carried with the items up to that row and that many kilos as the limit. The last one, at the bottom right, is the answer.",
    },
    tooHeavy: {
      title: "{{id}} does not fit in {{room}} kg",
      detail: "It weighs {{weight}} kg, so the cell above is copied: €{{result}}.",
      explanation:
        "If the item does not fit, the best is the same as without it. That is right in the cell above.",
    },
    take: {
      title: "With {{room}} kg, {{id}} is worth it: €{{result}}",
      detail: "With {{id}} it is €{{with}}, and without {{id}}, €{{without}}.",
      explanation:
        "{{id}} weighs {{weight}} kg, so {{rest}} are left. The best for {{rest}} kg with the items before it is already in the row above: €{{before}}. The €{{value}} of {{id}} are added to that.",
    },
    leave: {
      title: "With {{room}} kg, {{id}} does not help: €{{result}}",
      detail: "Without {{id}} it is €{{without}}, and with {{id}}, €{{with}}.",
      explanation:
        "Packing it means leaving out something worth the same or more. Looking at what an item is worth is not enough: it has to be compared with what it pushes out.",
    },
    back: {
      first:
        "The table says how much, but not which items. To find out, it goes back row by row: if the number is not the one above, that item went in.",
      taken: {
        title: "{{id}} goes in the knapsack",
        detail: "Here there is €{{value}}, and above €{{above}}. {{rest}} kg are left.",
        explanation:
          "Taking it uses up its weight, so it goes on in the row above, with the kilos that are left.",
      },
      left: {
        title: "{{id}} stays out",
        detail: "The one above is the same: €{{above}}.",
        explanation: "The same is reached without it, so it goes up a row without using any kilos.",
      },
    },
    done: {
      title: "The knapsack carries €{{total}}, and that is the most",
      empty: "No item fits.",
      detail: "{{items}}: {{weight}} of {{capacity}} kg.",
      explanation:
        "One sum for each cell: O(n · W), where W is the capacity. Trying every combination of items would be O(2ⁿ), which doubles with each one.",
      greedyWorse:
        "Starting with the items worth the most per kilo would get €{{greedy}}. The table compares all the options with one sum for each cell: O(n · W), where W is the capacity.",
    },
  },
  lcs: {
    option: {
      both: "With {{letter}}",
      without: "Without {{letter}}",
    },
    base: {
      title: "With an empty text there is nothing in common",
      detail: "The first row and the first column are 0.",
      explanation:
        "Each cell will say how many letters the two texts have in common up to there, in the same order. They do not have to be next to each other: that is why it is called a subsequence.",
    },
    match: {
      title: "{{letter}} is in both",
      detail: "One more than on the diagonal: {{before}} + 1 = {{result}}.",
      explanation:
        "If the two letters are the same, they are matched. The best there was before both of them is added to that, and it is on the diagonal.",
    },
    differ: {
      title: "{{a}} and {{b}} are different",
      detail: "There is {{above}} above and {{left}} on the left: {{result}} stays.",
      equal: "Above and on the left there is the same: {{result}}.",
      explanation:
        "They cannot be matched, so one of the two is not needed. It copies the best between leaving out {{a}} (above) and leaving out {{b}} (on the left).",
    },
    back: {
      first:
        "The table says how many letters, but not which ones. To find out, it goes back from the last cell: if the letters are the same, they belong to the solution; if not, it goes to the cell the number came from.",
      take: {
        title: "{{letter}} belongs to both",
        detail: "In common so far: {{common}}.",
        explanation:
          "As they are the same, it jumps along the diagonal: that letter is already used in both texts.",
      },
      up: {
        title: "This {{letter}} is only in the first one",
        detail: "It goes up a row.",
        explanation:
          "In a diff it would be a removed line: it was in the old version and it is not in the new one.",
      },
      left: {
        title: "This {{letter}} is only in the second one",
        detail: "It goes one column to the left.",
        explanation:
          "In a diff it would be an added line: it was not in the old version and it is in the new one.",
      },
    },
    done: {
      title_one: "They have {{count}} letter in common",
      title_other: "They have {{count}} letters in common, in the same order",
      detail: "The longest common subsequence is {{common}}.",
      empty: "No letter is in both.",
      explanation:
        "One sum for each cell: O(n · m). It is the idea behind git diff, with lines instead of letters: what they have in common stays the same, and the rest are removed or added lines.",
    },
  },
} as const;
