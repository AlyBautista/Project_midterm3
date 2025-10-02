
function simpleArraySum(ar) {
       let sum = 0;
    for (let num of ar) {
        sum += num;
    }
    return sum;
}



// Example
let numbers = [1, 2, 3, 4, 10, 11];
let result = simpleArraySum(numbers);