# Container Storage Optimization

## Problem Description

A logistics fulfillment center organizes cargo on a linear conveyor belt represented by an integer array `weights` of size $N$. Due to weight-balancing rules, all **even** items must be grouped at the beginning of the conveyor belt (on the left) and all **odd** items must be placed at the end (on the right) — or vice-versa (all odd items on the left and all even items on the right).

In a single operation, you can swap **two adjacent items** on the conveyor belt. Return the **minimum** number of operations required to separate the two groups.

## Examples

### Example 1
* **Input:** `weights = [4, 1, 3, 2]`
* **Output:** `2`
* **Explanation:** You can move `2` two positions to the left (swapping with `3` and then with `1`), resulting in `[4, 2, 1, 3]` (2 moves). Moving the odd numbers to the left would also require 2 moves (`[1, 3, 4, 2]`).

### Example 2
* **Input:** `weights = [1, 2, 3, 4]`
* **Output:** `3`

## Constraints

* $1 \le \text{weights.length} \le 10^5$
* $1 \le \text{weights}[i] \le 10^9$

## Function Signature (JavaScript)

```javascript
function minSwapsToGroup(weights) {
    // Write your solution here
}