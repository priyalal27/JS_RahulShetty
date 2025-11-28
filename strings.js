let s = "banana";
console.log(s.slice(0, 2));         // Output: "ba"
console.log(s.indexOf('a'));        // Output: 1
console.log(s.split("a"));          // Output: [ 'b', 'n', 'n', '' ]

let count = 0;
let val = s.indexOf('a');

while (val !== -1) {
  count++;
  val = s.indexOf('a', val + 1);   
}

console.log(count); 