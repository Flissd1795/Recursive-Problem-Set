// A fibonacci number is the sum of the two previous numbers 
// Eg 0 + 1 = 1, 1 + 2 = 3, 2 + 3 = 5
// Function that takes in positive numbers (index of fibonacci number we want to return)


// Function takes in the index of the number, returns the sum of the two numbers prior
// fibonacci(6) = what is the fibonacci number at position 6?

function fibonacciRecursion(index) {
    if (index <= 1) { // fibonacci index:value is 0:0 and 1:1 (known base conditions)
        return index;
    } else {
        return fibonacciRecursion(index - 1) + fibonacciRecursion(index-2)
    }
}

// Recursion issue: O(n2) - very slow for big nums due to re-calculation
// Function doesn't loop, but calls itself with smaller index values e.g. (6) does 5 + 4
// But this means when we call fibonacci(n), we calculate the two numbers prior, but to get those numbers we calculate the ones prior etc.
// Recursion uses the index to reach the base cases, which return real values. The final Fibonacci number is built by combining those values as the call stack unwinds



// Iterative version O(n)
// Calculates each fibonacci number once
// Stores in prev and current, moves forward
function fibonacciLoop(index) {
    if (index <= 1) return index;

    let prev = 0; // Fibonacci no. at position i - 2
    let current = 1; // Fibonacci no. at position i - 1

    for (let i = 2; i <= index; i++) {
        const next = prev + current; // Fibonacci no. at position i
        prev = current;
        current = next;
    }
    return current;
}

console.time("recursion");
console.log(fibonacciRecursion((40)));
console.timeEnd("recursion");

console.time("loop");
console.log(fibonacciLoop(40));
console.timeEnd("loop");
