function twoStrings(s1, s2) {
    let chars = new Set();

    for (let char of s1) {
        chars.add(char);
    }
    for (let char of s2) {
        if (chars.has(char)) {
            return "YES";
        }
    }
    return "NO";
}

// Example
console.log(twoStrings("hello", "world"));  // YES ('o' is common)
console.log(twoStrings("hi", "world"));     // NO
console.log(twoStrings("abc", "def"));      // NO
console.log(twoStrings("abc", "cde"));      // YES ('c' is common)