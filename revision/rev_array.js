//array declaration 
let arr=[10,20,30,40,30,202]
console.log(arr)


//update element
arr[4]=22
console.log(arr)


//len of the array
console.log(arr.length)



// add new eleemnt to the array 
arr.push(343)
console.log(arr)

// delete the last element from array 
arr.pop()
console.log(arr)


// add array at the start of an array 
arr.unshift(303)
console.log(arr)

// to find the index of the array 
console.log(arr.indexOf(10))



//create a sub array [kind of subset] from main array 
console.log(arr.slice(2,4))



// print all the elemnts of the array and get the summation

let sum=0;
for(let i =0;i<arr.length;i++){
    sum=sum+arr[i]
}
console.log(sum)



// reduce

let sum_arr=arr.reduce((sum,total)=>sum+total)
console.log(sum_arr)


//// filter : get new array with only even numbers 
let newA=[ 20, 50, 21, 99, 90 ,50,33, 44, 55 ]
let ev=newA.filter(evn=>evn%2==0)
console.log(ev)


// multiply all even numbers with 3 ---> map functionality 
let mult_value=ev.map(mul=>mul*2)
console.log(mult_value)


// sort method is only appicable for string not for numbers 
let fruit =['banana','mango','pomogrante','apple']
console.log(fruit.sort())
// reverse sorting 
console.log(fruit.reverse())
let newB=[ 20, 50, 21, 99, 90 ,50,33, 44, 55 ]
let s=newB.sort((a,b)=>a-b)
console.log(s)



//Assignhment
/**You are given an array of product prices. Your task is to:

Apply a 10% discount to each product price.

From the discounted prices, filter out the products that are affordable (i.e., prices less than ₹50).

Calculate the total cost of all affordable products after the discount.

Print:

The list of discounted prices,

The list of affordable products,

The final total sum of affordable products. */


let productPrices=[30,80,60,55,3]

let discounterprice=productPrices.map(dis=>dis*0.10+dis)
console.log("Discounted Price ",discounterprice)

let affordable_items=discounterprice.filter(aff=>aff<60)
console.log(affordable_items)

let tot=affordable_items.reduce((a, b) => a + b)
console.log(tot)