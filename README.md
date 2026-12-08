# JavaScript Algorithms & Problem Solving

A structured repository of algorithmic challenges, problem statements, and optimized solutions written in **JavaScript (Node.js)**. 

This project serves as a continuous study log and technical portfolio focused on mastering time/space complexity (Big O), pattern recognition, and clean code without relying on external libraries.

## Repository Structure

Each challenge is organized into directories based on the core algorithmic pattern or data structure used to solve it:

- **`/greedy`** – Single-pass optimization, counting inversions, and interval scheduling.
- **`/hash-maps-sets`** – $O(1)$ lookups, frequency counters, and prefix pre-computation using native `Map` and `Set`.
- **`/two-pointers-sliding-window`** – Subarray/substring optimization and sorted array traversal.
- **`/binary-search`** – Logarithmic search ($O(\log n)$) and sorted insertion techniques.
- **`/stacks-queues`** – LIFO/FIFO structures, bracket matching, and pointer-based queues (`head++`) for optimal performance.
- **`/trees-graphs-bfs-dfs`** – Binary tree traversals, matrix grid exploration, and Flood Fill algorithms.
- **`/dynamic-programming`** – Memoization and bottom-up tabulation for optimization problems.

*(Note: Unclassified challenges are initially placed in `/unclassified` and moved to their respective pattern folders once solved and analyzed.)*

## File Convention

Every exercise consists of two files:
1. **`problem.md`**: The problem description, examples, input/output formats, and constraints.
2. **`solution.js`**: The pure JavaScript implementation, local test cases, and time/space complexity analysis.

## Running Locally

Make sure you have [Node.js](https://nodejs.org/) installed, then run any solution directly from the terminal:

```bash
node <folder-name>/<challenge-name>/solution.js