First, it checks if buying black gifts directly (bc) is cheaper than converting white gifts into black (wc + z).
Then, it checks if buying white gifts directly (wc) is cheaper than converting black gifts into white (bc + z).
After deciding the cheapest cost for each gift type, it multiplies by the number of black (b) and white (w) gifts needed.
It uses BigInt to handle very large numbers, then returns the total cost as a string.