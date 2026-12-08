# Minimum Cost Drone Routing

## Problem Description

A delivery drone must travel along a line of $N$ charging stations (indexed from `0` to `N - 1`). Each station `i` charges a landing fee `cost[i]`. 

You can start at either station `0` or station `1`. From any station `i`, the drone can fly to station `i + 1` or jump directly to station `i + 2`.

Return the **minimum total cost** to pass the last station (reach index `N`).

## Examples

### Example 1
* **Input:** `cost = [10, 15, 20]`
* **Output:** `15`
* **Explanation:** Start at index `1` (pay `15`) and jump 2 steps directly to the end (index `3`).

### Example 2
* **Input:** `cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]`
* **Output:** `6`

## Constraints

* $2 \le \text{cost.length} \le 10^5$
* $0 \le \text{cost}[i] \le 999$

## Function Signature (JavaScript)

```javascript
function minDroneCost(cost) {
    // Write your solution here
}
```