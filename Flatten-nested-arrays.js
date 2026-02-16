const nested_array = [1, [2, 3], [4, [5, 6]], 7];


// Calls function on nested arrays automatically, don't need a 'stack' array as we have the recursive call stack 
function flattenArrayRecursion(nested_array) {
    let result = [];

    for (let item of nested_array) {
        if (Array.isArray(item)) {
            
            // Concat adds them altogether
            // Function is only called again on the nested arrays
            result = result.concat(flattenArrayRecursion(item)) // Run the function on the inner array, wait til it returns flat array, add those returned values to result
        } else {
            result.push(item); // Add numbers (non-array) to result
        }
    }
    return result; // returns new array 
}

// Example
// Call #1: result = []
//   sees 4 → result = [4]
//   sees [5,6] → pause and call function again

//     Call #2: result = []
//       sees 5 → [5]
//       sees 6 → [5,6]
//     return [5,6]

// Call #1 resumes:
//   result = [4].concat([5,6])
//   result = [4,5,6]
// return [4,5,6]




function flattenArrayLoop(nested_array) {
    const stack = [...nested_array]; // copy of original array - keeps track of items we still need to process
    const result = [];

    while (stack.length) { // whilst there's anything in stack
        const item = stack.pop(); // Remove number from end of nested arrays
        if (Array.isArray(item)) { // If it's an array, push it's contents back onto the stack 
            stack.push(...item); 
        } else {
            result.push(item); // Add it to the result if it's not an array
        }
    }
    return result.reverse(); // because we popped from end
}



console.time("recursion");
console.log(flattenArrayRecursion(([1, [2,3], [4,[5,6]], 7])));
console.timeEnd("recursion");

console.time("loop");
console.log(flattenArrayLoop(([1, [2,3], [4,[5,6]], 7])));
console.timeEnd("loop");
