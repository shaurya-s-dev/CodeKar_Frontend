export const contracts={
  "two-sum": {
    "topic": "Arrays",
    "args": "nums, target",
    "example": "solve([2,7,11,15], 9) → [0,1]",
    "input": [
      [
        2,
        7,
        11,
        15
      ],
      9
    ],
    "expected": [
      0,
      1
    ]
  },
  "mirror-check": {
    "topic": "Strings",
    "args": "word",
    "example": "solve(\"level\") → true",
    "input": [
      "level"
    ],
    "expected": true
  },
  "coin-change": {
    "topic": "Dynamic programming",
    "args": "coins, amount",
    "example": "solve([1,2,5], 11) → 3",
    "input": [
      [
        1,
        2,
        5
      ],
      11
    ],
    "expected": 3
  },
  "minimum-window": {
    "topic": "Strings",
    "args": "text, pattern",
    "example": "solve(\"ADOBECODEBANC\", \"ABC\") → \"BANC\"",
    "input": [
      "ADOBECODEBANC",
      "ABC"
    ],
    "expected": "BANC"
  },
  "peak-profit": {
    "topic": "Arrays",
    "args": "prices",
    "example": "solve([7,1,5,3,6,4]) → 5",
    "input": [
      [
        7,
        1,
        5,
        3,
        6,
        4
      ]
    ],
    "expected": 5
  },
  "max-streak": {
    "topic": "Arrays",
    "args": "nums",
    "example": "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6",
    "input": [
      [
        -2,
        1,
        -3,
        4,
        -1,
        2,
        1,
        -5,
        4
      ]
    ],
    "expected": 6
  },
  "trap-rain": {
    "topic": "Arrays",
    "args": "heights",
    "example": "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6",
    "input": [
      [
        0,
        1,
        0,
        2,
        1,
        0,
        1,
        3,
        2,
        1,
        2,
        1
      ]
    ],
    "expected": 6
  },
  "unique-span": {
    "topic": "Strings",
    "args": "text",
    "example": "solve(\"abcabcbb\") → 3",
    "input": [
      "abcabcbb"
    ],
    "expected": 3
  },
  "first-unique": {
    "topic": "Hashing",
    "args": "word",
    "example": "solve(\"codekar\") → 0",
    "input": [
      "codekar"
    ],
    "expected": 0
  },
  "anagram-pair": {
    "topic": "Hashing",
    "args": "first, second",
    "example": "solve(\"listen\", \"silent\") → true",
    "input": [
      "listen",
      "silent"
    ],
    "expected": true
  },
  "majority-vote": {
    "topic": "Hashing",
    "args": "nums",
    "example": "solve([3,2,3]) → 3",
    "input": [
      [
        3,
        2,
        3
      ]
    ],
    "expected": 3
  },
  "pair-diff": {
    "topic": "Hashing",
    "args": "nums, k",
    "example": "solve([1,2,2,1], 1) → 4",
    "input": [
      [
        1,
        2,
        2,
        1
      ],
      1
    ],
    "expected": 4
  },
  "bracket-balance": {
    "topic": "Stacks",
    "args": "text",
    "example": "solve(\"()[]{}\") → true",
    "input": [
      "()[]{}"
    ],
    "expected": true
  },
  "postfix-eval": {
    "topic": "Stacks",
    "args": "expr",
    "example": "solve(\"2 1 + 3 *\") → 9",
    "input": [
      "2 1 + 3 *"
    ],
    "expected": 9
  },
  "binary-locate": {
    "topic": "Binary search",
    "args": "nums, target",
    "example": "solve([-1,0,3,5,9,12], 9) → 4",
    "input": [
      [
        -1,
        0,
        3,
        5,
        9,
        12
      ],
      9
    ],
    "expected": 4
  },
  "insert-slot": {
    "topic": "Binary search",
    "args": "nums, target",
    "example": "solve([1,3,5,6], 5) → 2",
    "input": [
      [
        1,
        3,
        5,
        6
      ],
      5
    ],
    "expected": 2
  },
  "list-sum": {
    "topic": "Linked lists",
    "args": "head",
    "example": "solve([1,[2,[3,[4,null]]]]) → 10",
    "input": [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              null
            ]
          ]
        ]
      ]
    ],
    "expected": 10
  },
  "list-middle": {
    "topic": "Linked lists",
    "args": "head",
    "example": "solve([1,[2,[3,[4,[5,null]]]]]) → 3",
    "input": [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              [
                5,
                null
              ]
            ]
          ]
        ]
      ]
    ],
    "expected": 3
  },
  "tree-depth": {
    "topic": "Trees",
    "args": "tree",
    "example": "solve([1,[2],[3,[4]]]) → 3",
    "input": [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    "expected": 3
  },
  "tree-sum": {
    "topic": "Trees",
    "args": "tree",
    "example": "solve([1,[2],[3,[4]]]) → 10",
    "input": [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    "expected": 10
  },
  "tree-max": {
    "topic": "Trees",
    "args": "tree",
    "example": "solve([1,[9],[3,[4]]]) → 9",
    "input": [
      [
        1,
        [
          9
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    "expected": 9
  },
  "step-ways": {
    "topic": "Dynamic programming",
    "args": "steps",
    "example": "solve(1) → 1",
    "input": [
      1
    ],
    "expected": 1
  },
  "robber-line": {
    "topic": "Dynamic programming",
    "args": "houses",
    "example": "solve([1,2,3,1]) → 4",
    "input": [
      [
        1,
        2,
        3,
        1
      ]
    ],
    "expected": 4
  },
  "jump-reach": {
    "topic": "Dynamic programming",
    "args": "jumps",
    "example": "solve([2,3,1,1,4]) → true",
    "input": [
      [
        2,
        3,
        1,
        1,
        4
      ]
    ],
    "expected": true
  },
  "edit-steps": {
    "topic": "Dynamic programming",
    "args": "source, target",
    "example": "solve(\"horse\", \"ros\") → 3",
    "input": [
      "horse",
      "ros"
    ],
    "expected": 3
  }
};
