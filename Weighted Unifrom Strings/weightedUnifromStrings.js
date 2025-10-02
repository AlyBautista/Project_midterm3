function weightedUniformStrings(s, queries) {
    let weights = new Set(); 
    let prevChar = '';
    let count = 0;

    for (let char of s) {
        if (char === prevChar) {
            count++; 
        } else {
            count = 1; 
            prevChar = char;
        }
        let weight = (char.charCodeAt(0) - 96) * count;
        weights.add(weight);
    }
    return queries.map(q => (weights.has(q) ? "Yes" : "No"));
}

// Example
let s = "abccba";
let queries = [1, 3, 9, 5, 6];

let result = weightedUniformStrings(s, queries); //  Output [ 'Yes', 'Yes', 'Yes', 'Yes', 'No' ]