/**
 * Pattern: Flood Fill / Depth-First Search (DFS) on 2D Matrix
 * Time Complexity: O(M * N) - Each cell in the M x N grid is visited at most once.
 * Space Complexity: O(M * N) - Worst-case recursion call stack depth when the entire grid is land.
 */

function countIslands(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    let islandCount = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === "1") {
          islandCount++
          sinkIsland(r, c)
        }
      }
    }

    function sinkIsland(r, c) {
      if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
        return
      }
      grid[r][c] = "0"
      sinkIsland(r - 1, c)
      sinkIsland(r + 1, c)
      sinkIsland(r, c - 1)
      sinkIsland(r, c + 1)
    }

    return islandCount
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