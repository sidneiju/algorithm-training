function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
}

function groupByLevel(root) {
    // Write your solution here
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