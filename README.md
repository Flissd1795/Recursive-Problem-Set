# Recursive-Problem-Set

Recursion is a technique where a function solves a problem by calling itself with a smaller version of the same problem until it reaches a stopping point.

Base case → the condition where the function stops calling itself

Recursive case → the part where the function calls itself with a smaller in


The call stack → the memory structure JavaScript uses to keep track of active function calls.
    Each function call adds a new stack frame to the top.
    When a function finishes, its frame is popped off the stack.


Good Use Cases for Recursion:
    Nested data
    Divide-and-conquer algorithms
    Problems defined in terms of smaller subproblems


Bad Use Cases for Recursion: 
    Very large inputs (risk of stack overflow)
    Each recursive call uses a new frame on the call stack.
    JavaScript has a limited stack size, so deep recursion can cause:
