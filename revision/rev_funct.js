// function as a value 

function sub(a,b){
    return a-b;
}

function s(a,b,sub){
    // function as a paramter to another function
    console.log(sub(a,b))
    //Returning functions from functions
    return a+b;

}

let add=s
console.log(add(2,3,sub))


function test_return(Property){
    return function(a,b){
            let x=a[Property]
            let y=b[Property]

    if (x > y) {
      return 1;
    } else if (x < y) {
      return -1;
    } else {
      return 0;
    }
   
        }
}



console.log(test_return(a=30,b=90))


//anonymous function 

const value = (a, b) => a + b;

console.log(value(500, 2)); 



setTimeout(() => {
   console.log("Setting timeout") 
}, 1000);

let pen = {
    firstname: "Priya",
    lastname: "Lal"
};

(function(p) {
    console.log(p.firstname + " " + p.lastname);
})(pen);



// let po = {
//     firstName: 'John',
//     lastName: 'Doe'
// };

// (function () {
//     con
// sole.log(person.firstName + ' ' + person.lastName);
// })(po);



let na=()=>console.log("My name is Priya")
console.log(na())


let add_ana=(a,b)=>a+b
console.log(add_ana(3,6))




let p1={
  name:"Priya",
  age:32
}


function increase(p1){
 
 age=p1.age+1
 console.log("defining age ",age)
}

increase(p1)
console.log(p1)



// recursive function 


let prod=1
function recur(a){
      prod=prod*a
      
      for(let i=0;i<a;i++){

          if (a<0){
            
      }
      }
    
  
}