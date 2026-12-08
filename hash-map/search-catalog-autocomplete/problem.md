# Search Catalog Autocomplete

## Problem Description

A search engine team wants to measure the popularity of searched terms in their catalog. You will receive a list of events `logs` in the format `[type, term]`, where:

* `["search", word]`: records that a user searched for `word`.
* `["count", prefix]`: queries how many searches recorded up to that moment **start** with `prefix` **AND** have a length strictly greater than `prefix` (i.e., exact searches equal to the prefix itself do not count).

Return an array of integers containing the result of each `"count"` query.

## Examples

### Example 1
* **Input:** 
  ```javascript
  logs = [
    ["search", "reader"],
    ["search", "read"],
    ["count", "read"],
    ["search", "readerpro"],
    ["count", "read"]
  ]
  ```
* **Output:** `[1, 2]`
* **Explanation:** 
  * In the first `"count"`, only `"reader"` starts with `"read"` and has more characters than `"read"` (`"read"` has the same length, so it is excluded).
  * In the second `"count"`, both `"reader"` and `"readerpro"` satisfy the rule.

## Constraints

* $1 \le \text{logs.length} \le 10^5$
* $1 \le \text{word.length}, \text{prefix.length} \le 25$
* Strings consist only of lowercase English letters (`a`–`z`).

## Function Signature (JavaScript)

```javascript
function catalogAutocomplete(logs) {
    // Write your solution here
}
```