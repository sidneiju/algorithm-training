# Server Patch Propagation

## Problem Description

A cloud data center region is represented by an $M \times N$ grid `grid`, where:

* `0` represents an empty room.
* `1` represents an outdated server.
* `2` represents an already updated server.

Every minute, any updated server (`2`) transmits the security patch to outdated servers (`1`) that are **4-directionally adjacent** (up, down, left, right), turning them into `2`.

Return the minimum number of minutes required until **no** outdated server (`1`) remains in the grid. If it is impossible to update all servers, return `-1`.

## Examples

### Example 1
* **Input:** 
  ```javascript
  grid = [
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1]
  ]
  ```
* **Output:** `4`

### Example 2
* **Input:** 
  ```javascript
  grid = [
    [2, 1, 0],
    [0, 0, 1]
  ]
  ```
* **Output:** `-1`
* **Explanation:** The server in the bottom-right corner is isolated by empty rooms (`0`).

## Constraints

* $1 \le M, N \le 500$
* `grid[i][j]` can be `0`, `1`, or `2`.

## Function Signature (JavaScript)

```javascript
function minMinutesToUpdate(grid) {
    // Write your solution here
}
```