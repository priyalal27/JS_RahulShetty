

let person1 = {
    firstName: "Priya",
    lastName: "Lal",
    age: 24,
    fullName: function() {
        return this.firstName + this.lastName;
    }
};

//access the objects
console.log(person1.firstName)
console.log(person1['firstName'])

// update object
person1.firstName='Priya R'
console.log(person1.firstName)

// add new property
person1.gender ='Female'
console.log(person1)


// access function 
console.log(person1.fullName())


// delete the property
delete person1.gender
console.log(person1)


//check if a property exists in the object 
console.log('gender' in person1)

//print property value using for loop 
// for (key in person1){
//     console.log(person1[key])
// }
