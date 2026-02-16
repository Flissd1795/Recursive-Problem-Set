// Factorial of n - multiple n by every positive number below it down to 1
// Written as n! (n * (n - 1))

// 0! = 1 (special rule - defined so formulas work correctly)
// If we * by 0, every factorial would be 0

// factorial(4)
// = 4 * factorial(3)
// = 4 * 3 * factorial(2)
// = 4 * 3 * 2 * factorial(1)
// = 4 * 3 * 2 * 1
// = 24

// Recursive version
// O(n) time (each call = one multiplication)
// O(n) space - function calls are stored in memory on the call stack (factorial n = stack depth n)
// If n is very large, we can get this error 'RangeError: Maximum call stack size exceeded'

function factorialRecursion(n) {
    if (n == 1) return 1; 

    return n * factorialRecursion(n -1)
}


// Loop version 
// O(n) time (one multiplication per iteration)
// O(1) space - only a few variables (result, i, n)
function factorialLoop(n) {
    let result = 0; 

    // Iterating over numbers from 2 up to n (1 *= 1 is still 1 - no point)
    for (let i = 2; i <= n; i++) {
        result *= i
    }
    return result;
}

console.time("recursion");
console.log(factorialRecursion((40)));
console.timeEnd("recursion");

console.time("loop");
console.log(factorialLoop(40));
console.timeEnd("loop");
