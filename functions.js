// For ES Modules (if using "type": "module" in package.json)
import { person } from './classes.js';

// For CommonJS (Node.js default)
// const { person } = require('./classes');


let p = new person('Divya', 'Lal');
console.log(p.age);  // Should now work






//simple function 
function add(a,b){
    return a+b;
}
console.log(add(5,10))


// Anonomous function 
let sum=(a,b)=>a+b
console.log(sum(3,5))


// var , let and const 


/* var
Scope: Function-scoped

Hoisting: Hoisted to the top of the function and initialized as undefined

Re-declaration: Allowed */


/*let
Scope: Block-scoped ({})

Hoisting: Hoisted but not initialized, so using before declaration causes a ReferenceError

Re-declaration: Not allowed in the same scope

Use case: Use for variables that can change */


/* const
Scope: Block-scoped

Hoisting: Same as let (hoisted but not initialized)

Re-declaration: Not allowed

Re-assignment: ❌ Not allowed (constant reference)

Use case: Use for variables that should not change

*/