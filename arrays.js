//array declaration 
let marks= Array(5)
let marks_2=new Array(30,50,70,32,10)


let m=[20,50,21,21,90]
console.log(m)
//update element
m[3]=99
console.log("After changed value --> ",m)

//len of the array
console.log(m.length)

// add new eleemnt to the array 
m.push(44)
console.log("After changed value --> ",m)

// delete the last element from array 
m.pop()
console.log("After changed value --> ",m)

// add array at the start of an array 
m.unshift(39.33)
console.log("After changed value --> ",m)


// to find the index of the array 
console.log(m.indexOf(50))

// check element is present in the array or not 
console.log(m.includes(21))


//create a sub array [kind of subset] from main array 
let m_new=m.slice(2,4)
console.log("Subset array ",m_new)


// print all the elemnts of the array and get the summation
sum=0
for(let i=0;i<m.length;i++){
    console.log(m[i])
    sum=sum+m[i]
}
console.log("Summation is ",sum)


// reduce filter and map
let total=m.reduce((sum,totalmarks)=>sum+totalmarks,0)
console.log(total)



// filter : get new array with only even numbers 
let newA=[ 20, 50, 21, 99, 90 ,50,33, 44, 55 ]
let newfilterdscore=newA.filter(newA1=>newA1%2==0)
console.log(newfilterdscore)


// multiply all even numbers with 3 ---> map functionality 
let threeval=newfilterdscore.map(threemult=>threemult*3)
console.log(threeval)



// get an array, filter out the even elements , multiply by 3 and so the summation of all 
let aa = [13, 22, 35, 18, 29, 40];

let aa1 = aa
  .filter(num => num % 2 === 0)       // Step 1: Keep only even numbers
  .map(num => num * 3)                // Step 2: Multiply each by 3
  .reduce((sum, num) => sum + num, 0) // Step 3: Sum them up

console.log(aa1);



// sorting an array : Numbers and String 
// sort method is only appicable for string not for numbers 
let fruit =['banana','mango','pomogrante','apple']
console.log(fruit.sort())
//decending order 
console.log(fruit.reverse())

// to sort number
let num = [5,3,8,4,2]
console.log(num.sort((a,b)=>a-b))
// sort in reverse order 
console.log(num.sort((a,b)=>b-a))


