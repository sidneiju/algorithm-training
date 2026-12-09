function countIslands(grid) {
    // Write your solution here
}

// Local Test Cases
console.log(
  "Test 1 (Expected 1):",
  countIslands([
    ["1", "1", "1", "1", "0"],
    ["1", "1", "0", "1", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "0", "0", "0"]
  ])
);

console.log(
  "Test 2 (Expected 3):",
  countIslands([
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
  ])
);

console.log(
  "Test 3 (Expected 0):",
  countIslands([
    ["0", "0"],
    ["0", "0"]
  ])
);