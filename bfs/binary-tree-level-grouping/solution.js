/**
 * Pattern: Breadth-First Search (BFS) / Level Order Traversal
 * Time Complexity: O(N) - Every node in the tree is visited once using an O(1) index pointer queue.
 * Space Complexity: O(W) - Where W is the maximum width of the tree (up to N/2 nodes in the worst case for a complete binary tree).
 */

function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
}

function groupByLevel(root) {
    const queue = []
    let head = 0
    const order = []

    if (!root) {
        return []
    }

    queue.push(root)

    while (head < queue.length) {
        const levelSize = queue.length - head
        const currentLevel = []

        for (let i = 0; i < levelSize; i++) {
            const node = queue[head++]
            currentLevel.push(node.val)

            if (node.left) {
                queue.push(node.left)
            }

            if (node.right) {
                queue.push(node.right)
            }
        }

        order.push(currentLevel)
    }

    return order
}

// Local Test Cases
const tree1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
);
console.log("Test 1 (Expected [[3], [9, 20], [15, 7]]):", JSON.stringify(groupByLevel(tree1)));

const tree2 = new TreeNode(1);
console.log("Test 2 (Expected [[1]]):", JSON.stringify(groupByLevel(tree2)));

console.log("Test 3 (Expected []):", JSON.stringify(groupByLevel(null)));