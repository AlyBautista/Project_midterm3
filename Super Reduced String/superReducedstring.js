function superReducedString(s) {
    let stack = [];

    for (let char of s) {
        if (stack.length > 0 && stack[stack.length - 1] === char) {
            stack.pop(); 
        } else {
            stack.push(char);
        }
    }

    return stack.length === 0 ? "Empty String" : stack.join('');
}

// Example
console.log(superReducedString("aaabccddd")); // "abd"
console.log(superReducedString("aa"));       // "Empty String"
console.log(superReducedString("baab"));     // "Empty String"
console.log(superReducedString("abc"));      // "abc"
