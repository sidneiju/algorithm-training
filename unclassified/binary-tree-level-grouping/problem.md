# Binary Tree Level Grouping

## Problem Description

Given the `root` of a binary tree, return the **level order traversal** of its nodes' values grouped by level (i.e., from left to right, level by level, as a 2D array).

Each node in the tree has the following structure:
```javascript
function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
}
```

## Examples

### Example 1
* **Input:** `root = [3, 9, 20, null, null, 15, 7]`
  ```text
      3
     / \
    9  20
      /  \
     15   7
  ```
* **Output:** `[[3], [9, 20], [15, 7]]`

### Example 2
* **Input:** `root = [1]`
* **Output:** `[[1]]`

### Example 3
* **Input:** `root = []` (`null`)
* **Output:** `[]`

## Constraints

* The number of nodes in the tree is in the range $[0, 2000]$.
* $-1000 \le \text{Node.val} \le 1000$

## Function Signature (JavaScript)

```javascript
function groupByLevel(root) {
    // Write your solution here
}
```