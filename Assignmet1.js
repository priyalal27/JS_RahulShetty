expenses=[4,8,2,1,4]

val=expenses.reduce((a,b)=>a+b)
console.log(val)

let s= expenses.sort((a,b)=>a-b)
console.log(s)

console.log(s[0])
console.log(s[s.length-1])