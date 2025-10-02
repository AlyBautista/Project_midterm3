function theLoveLetterMystery(s) {
    let operations = 0;
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        let leftChar = s.charCodeAt(left);
        let rightChar = s.charCodeAt(right);

        operations += Math.abs(leftChar - rightChar);

        left++;
        right--;
    }
    return operations;
}

// Example
let test1 = "abc";    // Expected 2 (b→a and c→a)
let test2 = "abcba";  // Expected 0 (already palindrome)
let test3 = "abcd";   // Expected 4 (d→c, c→b, etc.)

console.log(theLoveLetterMystery(test1));
console.log(theLoveLetterMystery(test2));
console.log(theLoveLetterMystery(test3));