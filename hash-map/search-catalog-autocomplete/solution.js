/**
 * Pattern: Hash Map / Prefix Pre-computation
 * Time Complexity: O(N * K) - Where N is the number of logs and K is the max word length (K <= 25, effectively O(N)). Each "count" query runs in O(1).
 * Space Complexity: O(N * K) - Stores all strict prefixes of searched words in the Map.
 */

function catalogAutocomplete(logs) {
    const map = new Map();
    const results = []

    logs.forEach(log => {
        const [command, input] = log;
        if (command === "search") {
            for (let i = 1; i < input.length; i++) {
                const prefix = input.slice(0, i);
                map.set(prefix, (map.get(prefix) ?? 0) + 1);
            }
        } else if (command === "count") {
            const count = map.get(input) ?? 0
            results.push(count);
        }
    });

    return results;
}

// Local Test Cases
console.log(
  "Test 1 (Expected [1, 2]):",
  catalogAutocomplete([
    ["search", "reader"],
    ["search", "read"],
    ["count", "read"],
    ["search", "readerpro"],
    ["count", "read"]
  ])
);

console.log(
  "Test 2 (Expected [0]):",
  catalogAutocomplete([
    ["search", "book"],
    ["count", "book"] // Exact match must not count
  ])
);

console.log(
  "Test 3 (Expected [0, 2]):",
  catalogAutocomplete([
    ["count", "app"],
    ["search", "apple"],
    ["search", "application"],
    ["count", "app"]
  ])
);