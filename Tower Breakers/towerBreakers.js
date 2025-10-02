function towerBreakers(n, m) {
    if (m === 1) return 2;

    if (n % 2 === 0) return 2;

    return 1;
}

// Example
console.log(towerBreakers(2, 2)); // 2
console.log(towerBreakers(1, 4)); // 1
console.log(towerBreakers(3, 1)); // 2