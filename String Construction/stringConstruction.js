function stringConstruction(s) {
    let seen = new Set();

    for (let char of s) {
        seen.add(char);
    }
    return seen.size;
}

// Example
console.log(stringConstruction("abcd"));   // 4
console.log(stringConstruction("abab"));   // 2
console.log(stringConstruction("abcabc")); // 3
console.log(stringConstruction("aaaa"));   // 1
