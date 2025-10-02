function countSort(arr) {
    let n = arr.length;

    let maxKey = 0;
    for (let [key] of arr) {
        maxKey = Math.max(maxKey, parseInt(key));
    }

    let buckets = Array.from({ length: maxKey + 1 }, () => []);

    for (let i = 0; i < n; i++) {
        let [key, value] = arr[i];
        key = parseInt(key);
        if (i < n / 2) {
            buckets[key].push("-");
        } else {
            buckets[key].push(value);
        }
    }
    let result = [];
    for (let bucket of buckets) {
        for (let val of bucket) {
            result.push(val);
        }
    }

    return result.join(" ");
}

// Example
let arr = [
    ["0", "ab"],
    ["6", "cd"],
    ["0", "ef"],
    ["6", "gh"],
    ["4", "ij"],
    ["0", "ab"],
    ["6", "cd"],
    ["0", "ef"],
    ["6", "gh"],
    ["0", "ij"],
    ["4", "that"],
    ["3", "be"],
    ["0", "to"],
    ["1", "be"],
    ["5", "question"],
    ["1", "or"],
    ["2", "not"],
    ["4", "is"],
    ["2", "to"],
    ["4", "the"],
];

// Run function and print output
console.log(countSort(arr));