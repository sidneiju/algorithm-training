/**
 * Pattern: Greedy / Single-Pass Inversion Counting
 * Time Complexity: O(n) - Single pass through the array using constant-time operations.
 * Space Complexity: O(1) - Only four primitive counter variables are allocated.
 */
function minSwapsToGroup(weights) {
    let oddSeens = 0
    let evenSeens = 0
    let oddCount = 0
    let evenCount = 0

    for (let i = 0; i < weights.length; i++) {
        if (weights[i] % 2 === 0) {
            evenSeens++
            evenCount += oddSeens
        } else {
            oddSeens++
            oddCount += evenSeens
        }
    }

    return Math.min(oddCount, evenCount)
}

// Local Test Cases
console.log("Test 1 (Expected 2):", minSwapsToGroup([4, 1, 3, 2]));
console.log("Test 2 (Expected 3):", minSwapsToGroup([1, 2, 3, 4]));
console.log("Test 3 (Expected 0):", minSwapsToGroup([2, 4, 6, 1, 3]));
console.log("Test 4 (Expected 0):", minSwapsToGroup([5]));