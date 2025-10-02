function taumBday(b, w, bc, wc, z) {
    let costBlack;
    let costWhite;

    if (bc < wc + z) {
        costBlack = bc;
    } else {
        costBlack = wc + z;
    }
    if (wc < bc + z) {
        costWhite = wc;
    } else {
        costWhite = bc + z;
    }
    let total = (BigInt(b) * BigInt(costBlack)) + (BigInt(w) * BigInt(costWhite));

    return total.toString();
}

// Example 
console.log(taumBday(10, 10, 1, 1, 1));  // Output: 20
console.log(taumBday(5, 9, 2, 3, 4));    // Output: 37
console.log(taumBday(3, 6, 9, 1, 1));    // Output: 12