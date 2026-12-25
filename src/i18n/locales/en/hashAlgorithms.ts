/** Narration of the lessons about hash tables and sets. */
export const hashAlgorithms = {
  hashTable: {
    quoted: "“{{key}}”",
    sum: {
      title: "“{{key}}” adds up to {{total}}",
      detail: "Each letter has a code: {{codes}}.",
      explanation:
        "A hash function turns the key into a number. This one adds up the codes of its letters, so the same key always gives the same number. Its cost is the length of the key, not the size of the table.",
    },
    index: {
      title: "{{total}} % {{capacity}} = {{index}}",
      detail: "“{{key}}” can only be in bucket {{index}}.",
      explanation:
        "The remainder of dividing by {{capacity}} goes from 0 to {{last}}: it is always one of the buckets. One calculation leads to the right place, without looking at the rest of the table. That is where the O(1) comes from.",
    },
    compare: {
      title: "“{{other}}” is not “{{key}}”",
      first: "“{{other}}” has landed in bucket {{index}} too.",
      next: "Bucket {{index}} has more keys: go on along the chain.",
      explanation:
        "Two different keys can end up in the same bucket: that is a collision. This is why the table also stores the key, which has to be compared with the ones in the bucket.",
    },
    append: {
      title: "“{{key}}” goes into bucket {{index}}",
      empty: "The bucket was empty: there is no collision.",
      collision: "It shares the bucket with {{others}}: a collision.",
      explanation:
        "Each bucket holds a list with every pair that lands in it. This is called chaining. As long as the lists are short, walking one costs next to nothing.",
    },
    load: {
      fits: {
        title: "“{{key}}” is in the table",
        detail: "Load: {{size}} / {{capacity}} = {{load}}. It is not over {{limit}}, so the table does not grow.",
        explanation:
          "The load is the number of pairs divided by the number of buckets: how many each one gets. While it stays low, the lists are short and everything is still O(1) on average.",
      },
      over: {
        title: "Load {{load}}: the table is getting too small",
        detail: "{{size}} / {{capacity}} = {{load}}, and the limit is {{limit}}.",
        explanation:
          "With too many pairs for so few buckets, the lists get long and searching becomes slow. Once over the limit, the table grows before anyone notices.",
      },
    },
    grow: {
      title: "The table goes from {{from}} to {{to}} buckets",
      detail: "Now every pair has to be placed again.",
      explanation:
        "The bucket comes from dividing by the number of buckets. If that number changes, the remainder may change too, so copying is not enough: the calculation has to be done again for each key.",
    },
    move: {
      title: "“{{key}}”: {{total}} % {{capacity}} = {{index}}",
      stays: "It stays in bucket {{to}}.",
      moves: "It moves from bucket {{from}} to {{to}}.",
      explanation:
        "When the buckets double, a key has only two places to go: the bucket it was in or the one {{before}} further on. That way, keys that shared a bucket spread out.",
    },
    grown: {
      title: "“{{key}}” is in the table, which now has {{capacity}} buckets",
      detail: "Load: {{size}} / {{capacity}} = {{load}}. There is room again.",
      explanation:
        "Growing costs O(n), because everything moves. But since the table doubles, it takes longer and longer to happen again. Spread over all the insertions it comes to O(1) each: an amortized cost.",
    },
    update: {
      title: "“{{key}}” was already there: its value changes",
      detail: "It goes from {{from}} to {{to}}. No pair is added.",
      explanation:
        "Each key appears only once in the table. So before adding a pair, the table has to check that the key is not in its bucket yet.",
    },
    found: {
      title: "“{{key}}” is worth {{value}}",
      detail_one: "With {{count}} comparison, in a table of {{total}}.",
      detail_other: "With {{count}} comparisons, in a table of {{total}}.",
      explanation:
        "Only the keys of its bucket were looked at. With a hash function that spreads them well, that is one or two even if the table holds millions: O(1) on average.",
    },
    missing: {
      title: "“{{key}}” is not in the table",
      empty: "Bucket {{index}} is empty: there is nothing to compare.",
      compared: "No key in bucket {{index}} is “{{key}}”.",
      explanation:
        "The hash function always gives the same bucket for the same key. If the key is not in that one, it is not in any: there is no need to look further.",
    },
    leaving: {
      title: "“{{key}}” found in bucket {{index}}",
      detail: "This is the key to take out.",
      explanation:
        "Removing starts like searching: work out the bucket and compare its keys until the one to take out turns up.",
    },
    removed: {
      title: "“{{key}}” removed",
      empty: "Bucket {{index}} is left empty.",
      left_one: "Bucket {{index}} still holds {{count}} pair.",
      left_other: "Bucket {{index}} still holds {{count}} pairs.",
      explanation:
        "Taking the pair out of its list does not affect the other buckets: O(1) on average. The table does not shrink as it empties, because it will most likely fill up again.",
    },
  },
  openAddressing: {
    home: {
      detail: "The slot of {{key}} is {{index}}: that is where it starts.",
      explanation:
        "The hash function is the remainder of dividing the key by the number of slots. There are no lists here: each slot holds a single key, so if it is taken, the key has to go somewhere else.",
    },
    stride: {
      title: "Jump: 1 + {{key}} % {{rest}} = {{stride}}",
      detail: "If there is a collision, it moves in jumps of {{stride}}.",
      explanation:
        "This is a second hash function, hence the name double hashing. The 1 avoids jumps of zero. As {{capacity}} is prime, any jump ends up going through every slot.",
    },
    look: {
      first: "It is the first slot where {{key}} is looked for.",
      next: "({{from}} + {{stride}}) % {{capacity}} = {{index}}",
    },
    taken: {
      title: "Slot {{index}} holds {{other}}",
      linear:
        "This is a collision. The next slot is tried and, at the end of the table, it goes back to the start. That is what the remainder is for.",
      double:
        "This is a collision. This key moves in jumps of {{stride}}; another one colliding here would use a jump of its own. At the end of the table it goes back to the start.",
    },
    mark: {
      title: "Slot {{index}} has a deletion mark",
      free: "There was a key here, so {{key}} can take the place. But first it has to go on: it might already be stored further along.",
      again:
        "Another mark. There is already a place for {{key}}, so all that is left is to check that it is not further along.",
      pass: "There was a key here that got deleted. {{key}} may have gone in while the slot was taken and ended up further along, so the search goes on.",
    },
    empty: {
      title: "Slot {{index}} is empty",
      explanation:
        "A slot that has never been used ends the search: if {{key}} were in the table, it would have been stored here or earlier.",
    },
    placed: {
      title: "{{key}} is stored in slot {{index}}",
      detail_one: "After looking at {{count}} slot.",
      detail_other: "After looking at {{count}} slots.",
      reused: "It takes the first deletion mark on the way.",
      linear:
        "Linear probing is very fast, because neighboring slots are together in memory. The price is that taken slots pile up in groups, and every collision makes them longer.",
      double:
        "With double hashing, each key has its own jump. Two that start in the same slot soon part ways, and no groups form.",
    },
    duplicate: {
      title: "{{key}} was already in the table",
      detail: "It is in slot {{index}}: it is not added again.",
      explanation:
        "Each key appears only once. This is why inserting always starts with a search, even if it finds a free place on the way.",
    },
    found: {
      title: "{{key}} is in slot {{index}}",
      detail_one: "After looking at {{count}} slot.",
      detail_other: "After looking at {{count}} slots.",
      explanation:
        "Searching follows the same path as inserting did. With the table half empty, one or two slots are usually enough: O(1) on average.",
    },
    missing: {
      title: "{{key}} is not in the table",
      detail_one: "Looking at {{count}} slot was enough.",
      detail_other: "Looking at {{count}} slots was enough.",
      all: "Every slot has been looked at.",
      explanation:
        "Empty slots are what ends a search. The fewer there are, the longer the paths: this is why these tables grow long before they fill up.",
    },
    leaving: {
      title: "{{key}} found in slot {{index}}",
      detail: "This is the key to delete.",
      explanation:
        "Deleting starts with a search, along the same path as inserting. Now comes the trick: the slot cannot simply be emptied.",
    },
    marked: {
      title: "{{key}} deleted",
      detail: "Slot {{index}} is left with a mark.",
      explanation:
        "If it were emptied, the keys that once went past it could no longer be found. The mark says: there was something here, keep looking. Another key can take the place.",
      example:
        "If it were emptied, a search for {{other}} would stop at slot {{index}}, as if it were not there. The mark says: there was something here, keep looking. Another key can take the place.",
    },
  },
  set: {
    empty: "It is the empty set: { }",
    add: {
      title: "{{value}} goes into the result",
      detail_one: "It has {{count}} value now.",
      detail_other: "It has {{count}} values now.",
      explanation:
        "Adding to a set is O(1) on average too: the hash function says where it goes. The order does not matter, because a set has no positions.",
    },
    unique: {
      keep: {
        title: "{{value}} is new",
        detail: "The set does not have it yet.",
        explanation:
          "A set is a hash table that only stores keys. Asking it for a value takes one calculation: whether it has three values or three million, it is O(1) on average.",
      },
      skip: {
        title: "{{value}} is repeated",
        detail: "The set already has it, so it is skipped.",
        explanation:
          "A set stores each value only once. In real languages there is no need to even ask: adding a value that is already there changes nothing.",
      },
      done: {
        title_one: "The list has {{count}} distinct value",
        title_other: "The list has {{count}} distinct values",
        explanation:
          "One question per value: O(n). With a list instead of a set, each value would have to be compared with all the ones seen before, and it would be O(n²).",
      },
    },
    union: {
      copy: {
        title: "The result starts as a copy of A",
        detail_one: "{{count}} value goes in with no questions.",
        detail_other: "{{count}} values go in with no questions.",
        explanation:
          "The union has everything that is in A, in B or in both. All of A is sure to go in, so what is left is to add what is missing from B.",
      },
      keep: {
        title: "{{value}} is only in B",
        detail: "The result does not have it yet.",
        explanation:
          "The question goes to the result, which already has all of A. It takes one calculation, however large it is: O(1) on average.",
      },
      skip: {
        title: "{{value}} is in both",
        detail: "It went in with A, so it is skipped.",
        explanation:
          "A value that is in A and in B appears only once in the union, because a set does not store repeated values.",
      },
      done: {
        title_one: "A ∪ B has {{count}} value",
        title_other: "A ∪ B has {{count}} values",
        explanation:
          "Each value of A and B has been handled once: O(n + m). With lists, each value of B would be compared with the ones of A, and it would be O(n · m).",
      },
    },
    intersection: {
      keep: {
        title: "{{value}} is in A and in B",
        detail: "It is a common value.",
        explanation:
          "A is walked, and B is asked for each value. B answers with one calculation, with no need to walk it: O(1) on average.",
      },
      skip: {
        title: "{{value}} is not in B",
        detail: "It is only in A, so it stays out.",
        explanation:
          "Only what is in both goes into the intersection. There is no need to walk B to know it is missing either: it is enough to look where it would be.",
      },
      done: {
        title_one: "A ∩ B has {{count}} value",
        title_other: "A ∩ B has {{count}} values",
        explanation:
          "One question per value of A: O(n). As either of them can be walked, it is best to pick the smaller one. With lists it would be O(n · m).",
      },
    },
    difference: {
      keep: {
        title: "{{value}} is not in B",
        detail: "It is only in A, so it stays.",
        explanation:
          "The difference has what is in A but not in B. A is walked, and B is asked for each value, which it answers with one calculation: O(1) on average.",
      },
      skip: {
        title: "{{value}} is in B too",
        detail: "It is taken away: it does not go into the result.",
        explanation:
          "If B has it, it is out. The values that are only in B never show up, because A is the one that is walked.",
      },
      done: {
        title_one: "A − B has {{count}} value",
        title_other: "A − B has {{count}} values",
        explanation:
          "One question per value of A: O(n). The order does matter here: A − B and B − A are different sets.",
      },
    },
  },
} as const;
