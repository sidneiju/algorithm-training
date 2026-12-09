# Island Cluster Counter

## Problem Description

Given an $M \times N$ 2D binary grid `grid` which represents a map of `'1'`s (land) and `'0'`s (water), return the total number of **islands**.

An island is surrounded by water and is formed by connecting adjacent lands **horizontally or vertically** (4-directionally). You may assume all four edges of the grid are surrounded by water.

## Examples

### Example 1
* **Input:**
  ```javascript
  grid = [
    ["1", "1", "1", "1", "0"],
    ["1", "1", "0", "1", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "0", "0", "0"]
  ]
  ```
* **Output:** `1`

### Example 2
* **Input:**
  ```javascript
  grid = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
  ]
  ```
* **Output:** `3`

## Constraints

* $1 \le M, N \le 300$
* `grid[i][j]` is `'0'` or `'1'`.

## Function Signature (JavaScript)

```javascript
function countIslands(grid) {
    // Write your solution here
}
```